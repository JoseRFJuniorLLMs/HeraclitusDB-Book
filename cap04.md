# Capítulo 4 — Append-Only ou Nada — A Anatomia do HRKL v6

> *"O rio não volta para trás. A água que passou não move mais o moinho — mas esculpiu para sempre o cânion por onde fluiu."*

---

## O coração da besta — O crate `heraclitus-log`

O **HRKL** (*Heraclitus Record-Keeping Log*) é o motor de persistência canônica do HeraclitusDB. Ele reside no crate `heraclitus-log` e representa o leito físico do rio por onde todos os dados transitam.

Diferente de bancos de dados baseados em árvores B+ (como Postgres e InnoDB/MySQL) ou árvores LSM mutáveis com compactação destrutiva (como RocksDB e Cassandra), o HRKL v6 foi desenhado especificamente para escrita sequencial estrita com garantias físicas de imutabilidade.

```text
ARQUITETURA DE DISCO DO HRKL v6
Diretório de Dados:
├── 00000000000000000001.hrkl   <- Segmento Selado 1 (LSN 0 a 99.999) [WORM / Imutável]
├── 00000000000000000001.hrkm   <- Manifesto Merkle BLAKE3 do Segmento 1
├── 00000000000000000001.hrki   <- Índice Lateral de Deslocamentos (Offset Index)
├── 00000000000000100000.hrkl   <- Segmento Ativo (LSN 100.000 em diante) [Append-Only]
└── catalog.manifest             <- Estado do Cluster e Raízes Globais Ancoradas
```

## Modos RAW vs. PACKED — Otimizando a física do hardware

O HRKL v6 opera em dois modos distintos de gravação física, configuráveis conforme a criticidade e o throughput do ambiente:

### Modo RAW (Audit-First / Forensic)
No modo RAW, cada evento é gravado diretamente no disco alinhado a páginas físicas de 4.096 bytes (4 KB), acompanhado de sua soma de verificação física CRC-32C e hash criptográfico BLAKE3 individual.

É o modo ideal para ambientes de alta regulação judiciária e militar. Um corte súbito de energia que aconteça no exato momento da escrita compromete, no máximo, a página física corrente. Todas as páginas anteriores permanecem matematicamente intactas e verificáveis byte a byte.

### Modo PACKED (High-Throughput / Edge SOC)
No modo PACKED, eventos de pequeno porte (como telemetria de sensores de segurança, pings de firewall e logs de acesso web) são comprimidos em blocos de alta densidade utilizando o algoritmo Zstandard (Zstd) em bloco antes de receberem o envelope criptográfico.

O cabeçalho do bloco PACKED carrega a contagem de registros, o menor LSN e o maior LSN contidos no lote. Isso permite que consultas analíticas pulem blocos inteiros de eventos durante varreduras de leitura (*block skipping*), alcançando taxas de ingestão superiores a 500.000 eventos por segundo em uma única máquina commodity.

## A estrutura binária de um registro HRKL v6

Cada registro no arquivo `.hrkl` segue uma disciplina binária milimetricamente calculada para evitar corrupção por desalinhamento:

```rust
// heraclitus-log/src/record.rs
#[repr(C, packed)]
pub struct RecordHeader {
    /// Número mágico de identificação do formato ('H', 'R', 'K', '6')
    pub magic: [u8; 4],
    /// Checksum físico CRC-32C do cabeçalho e payload
    pub crc32c: u32,
    /// LSN monótono absoluto
    pub lsn: u64,
    /// Timestamp HLC físico (microssegundos)
    pub physical_time_micros: u64,
    /// Contador lógico HLC
    pub logical_counter: u32,
    /// Tamanho da carga útil comprimida/bruta em bytes
    pub payload_len: u32,
    /// Flags de modo (bit 0: RAW/PACKED, bit 1: Cifrado, bit 2: Legal Hold)
    pub flags: u16,
    /// Hash BLAKE3 do registro anterior na cadeia (blockchain interna)
    pub prev_hash: [u8; 32],
}
```

### Por que CRC-32C e BLAKE3 juntos?

Uma dúvida frequente de engenheiros juniores é: *"Se já usamos o hash criptográfico BLAKE3, por que gastar ciclos de CPU calculando também o CRC-32C?"*

A resposta reside na separação entre **falhas físicas de hardware** e **adulteração maliciosa deliberada**:

1. **CRC-32C (Camada Física):** É executado diretamente por instruções de hardware da CPU (instruções SSE 4.2 / ARMv8 CRC). Ele detecta com custo computacional quase nulo se um bit virou no disco rígido devido a degradação magnética, falha de controladora SATA/NVMe ou mau contato no barramento PCIe (*bit rot*).
2. **BLAKE3 (Camada Criptográfica):** É uma função de hash criptográfica moderna baseada em árvores Merkle internas, mais rápida que SHA-256 e SHA-3, imune a ataques de extensão de comprimento e desenhada para paralelismo massivo em SIMD. O BLAKE3 garante que nenhum agente externo adulterou intencionalmente o registro.

Se o CRC-32C falha na leitura, o banco acusa falha física de armazenamento (*I/O Hardware Error*). Se o CRC-32C bate mas o BLAKE3 diverge, o banco acusa **violação deliberada de custódia** (*Security Tampering Alert*). Essa distinção é vital para laudos periciais.

## Segmentos selados e manifestos HRKM

Quando um segmento atinge o tamanho configurado (por exemplo, 1 GB ou 100.000 eventos), ele entra no processo de **selamento**:

1. Nenhuma nova escrita é permitida naquele arquivo;
2. As permissões de sistema de arquivos são alteradas para somente leitura (`chmod 0400` / Windows Read-Only ACL);
3. O crate constrói a árvore de Merkle completa de todos os registros do segmento;
4. A raiz de Merkle do segmento, juntamente com o menor LSN, o maior LSN e o hash do segmento anterior, é gravada no arquivo de manifesto `.hrkm`;
5. Se configurado, o manifesto recebe uma assinatura digital institucional Ed25519 e um carimbo do tempo RFC 3161 emitido por Autoridade Certificadora ICP-Brasil.

A partir desse instante, aquele segmento de dados torna-se **WORM** (*Write Once, Read Many*). Ele pode ser copiado para um bucket S3, armazenado em fita magnética ou transferido para um data lake analítico: qualquer pessoa no planeta poderá verificar a integridade daquela fatia de história sem precisar consultar o servidor do banco de dados original.
