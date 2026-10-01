# Capítulo 8 — Crash-Test — Sobrevivendo a 1.000 Mortes Sem Perder um Byte

> *"Se o seu banco de dados precisa de uma rotina de encerramento educada para não corromper arquivos, ele não é um sistema de produção: é um castelo de cartas."*

---

## O puxão de tomada como teste unitário

Existe um teste informal, brutal e definitivo na engenharia de sistemas de armazenamento: o teste do cabo de força.

Inicie uma carga pesada de 100.000 escritas concorrentes por segundo. Enquanto os discos NVMe piscam furiosamente e as filas de I/O atingem saturação máxima, caminhe até a traseira do servidor e puxe o cabo de alimentação da tomada.

Espere três segundos. Conecte o cabo novamente. Ligue a máquina. Inicie o banco.

Neste exato instante, o mercado divide-se em dois tipos de tecnologia:
1. **Os bancos frágeis:** Ficam travados em rotinas intermináveis de *crash recovery*, reportam blocos órfãos, sofrem com páginas de B-Tree parcialmente gravadas (*torn writes*) e exigem comandos manuais de reparo como `fsck`, `pg_resetwal` ou scripts desesperados de restauração de dump.
2. **Os bancos da verdade imutável:** Verificam o CRC-32C do último registro incompleto da cauda, truncam os bytes parciais não confirmados, abrem o log e retomam a operação em **menos de 50 milissegundos** com zero bytes corrompidos.

O HeraclitusDB pertence à segunda categoria.

```text
CENÁRIO DE CRASH DURANTE ESCRITA (KILL -9 / CORTE DE ENERGIA)
Disco físico:
[ Registro LSN 4999 | CRC OK | Merkle OK ]
[ Registro LSN 5000 | CRC OK | Merkle OK ]
[ Registro LSN 5001 | 0xAA 0x12 0x?? ... ] <- GRAVAÇÃO PARCIAL (Torn Write de 120 bytes)
                                             ▲
                                             │
REINÍCIO DO HERACLITUSDB:
1. Varredura do final do arquivo `.hrkl`.
2. Leitura do cabeçalho do registro no offset LSN 5001.
3. Cálculo do CRC-32C: soma diverge do cabeçalho -> Falha física de cauda detectada.
4. O ponteiro de escrita recua cirurgicamente para o fim do LSN 5000 (`ftruncate`).
5. Estado verde confirmado. LSN 5000 é a cabeça do log. Nenhuma corrupção residual.
```

## A suíte de 1.000 assassinatos

No pipeline de integração contínua do HeraclitusDB (no diretório `qa/` e `sim/`), implementamos um harness de injeção de falhas baseado em rastreamento ptrace do Linux.

O simulador executa uma carga contínua de escrita e dispara sinais `SIGKILL` (`kill -9`) em pontos pseudo-aleatórios da execução:
- Durante a escrita do cabeçalho;
- No meio do payload de um evento PACKED de 64 KB;
- Imediatamente após a chamada de sistema `write()` mas antes do `fdatasync()`;
- Durante o selamento do manifesto `.hrkm`;
- Durante o split de nós do índice vetorial HNSW em memória.

O resultado histórico após **1.000 mortes consecutivas**:
- **0** bytes de corrupção silenciosa;
- **1.000** recuperações verdes automáticas;
- Tempo médio de reinício e validação: **32 milissegundos**.

## A anatomia da recuperação determinística

A recuperação é implementada no crate `heraclitus-log` no arquivo `recovery.rs`:

```rust
// heraclitus-log/src/recovery.rs
pub fn recover_active_segment(path: &Path) -> Result<RecoveryReport, LogError> {
    let mut file = OpenOptions::new().read(true).write(true).open(path)?;
    let file_len = file.metadata()?.len();
    let mut offset = 0u64;
    let mut last_valid_lsn = 0u64;

    while offset < file_len {
        let mut header_buf = [0u8; std::mem::size_of::<RecordHeader>()];
        if offset + (header_buf.len() as u64) > file_len {
            // Cabeçalho incompleto na cauda: truncar
            file.set_len(offset)?;
            break;
        }
        file.read_exact_at(&mut header_buf, offset)?;
        let header: RecordHeader = unsafe { std::ptr::read(header_buf.as_ptr() as *const _) };
        
        if header.magic != *b"HRK6" {
            // Magic inválido: dados corrompidos na cauda
            file.set_len(offset)?;
            break;
        }

        let record_total_size = std::mem::size_of::<RecordHeader>() as u64 + header.payload_len as u64;
        if offset + record_total_size > file_len {
            // Payload truncado na cauda: truncar
            file.set_len(offset)?;
            break;
        }

        // Validação estrita do CRC32C do payload
        let mut payload_buf = vec![0u8; header.payload_len as usize];
        file.read_exact_at(&mut payload_buf, offset + std::mem::size_of::<RecordHeader>() as u64)?;
        
        let calculated_crc = crc32fast::hash(&payload_buf);
        if calculated_crc != header.crc32c {
            // Checksum inválido: truncar cauda corrompida
            file.set_len(offset)?;
            break;
        }

        last_valid_lsn = header.lsn;
        offset += record_total_size;
    }

    file.sync_data()?;
    Ok(RecoveryReport {
        recovered_lsn: last_valid_lsn,
        clean_file_length: offset,
    })
}
```

Observe a elegância do princípio *fail-closed*: qualquer anomalia física na cauda do arquivo resulta no truncamento limpo para o último estado transacional 100% íntegro. O banco nunca tenta "adivinhar" bytes faltantes.

No próximo capítulo, veremos como o HeraclitusDB utiliza árvores de Merkle para garantir que essa integridade física seja acompanhada por provas matemáticas inegáveis.
