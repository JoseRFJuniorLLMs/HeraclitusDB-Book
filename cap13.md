# Capítulo 13 — Materializações Reconstruíveis — O Papel das Views

> *"A tabela é uma ilusão conveniente. O grafo é uma hipótese de trabalho. O log é a única rocha sólida sobre a qual a verdade repousa."*

---

## O desacoplamento supremo — Verdade vs. Representação

Um dos maiores avanços conceituais do HeraclitusDB é o desacoplamento estrito entre a **Verdade Canônica** e as **Projeções de Consulta**:

- **A Verdade Canônica:** É o HRKL v6 (`heraclitus-log`). Um log bruto, append-only, selado, com provas Merkle. É lento para buscas aleatórias complexas, mas é infinito, inalterável e sagrado.
- **A Representação (View Materializada):** São as tabelas, índices HNSW, grafos e índices BM25 gerenciados pelo crate `heraclitus-views`. São estruturas desenhadas para velocidade máxima de leitura em memória RAM e cache NVMe.

Se um raio cair no datacenter e corromper o arquivo de índice vetorial HNSW ou a tabela de saldos materializada, o administrador do HeraclitusDB não entra em pânico.

Ele não precisa restaurar backups incertos. Ele executa:

```bash
heraclitus views rebuild --view graph-temporal --from-lsn 0
```

O subsistema lê o log canônico sequencialmente desde a gênese, recalcula a topologia e reconstrói o índice com 100% de precisão determinística. A representação pode quebrar mil vezes; a verdade permanece incólume.

```text
CICLO DE VIDA DA VIEW MATERIALIZADA
HRKL (Log Canônico) ──► Event Replay Engine ──► Materialized View (RAM/NVMe)
        ▲                                                │
        │                                                ▼
   Única Fonte                                     Consultas Rápidas
   da Verdade                                     (Se corromper, descarte
                                                   e reconstrua do zero)
```

## Watermarks e semântica Read-Your-Own-Writes

Como o HeraclitusDB garante que uma aplicação que acabou de gravar um evento no log consiga lê-lo imediatamente na View antes mesmo que a projeção assíncrona termine de processá-lo?

Através do mecanismo de **High Watermark** coordenado com a **Memtable**:

```rust
// heraclitus-views/src/watermark.rs
pub struct ViewCoordinator {
    /// LSN até o qual a View em disco está totalmente materializada
    persisted_watermark: AtomicU64,
    /// Referência para a memtable em RAM com os eventos recentes
    recent_memtable: Arc<MemTable>,
}

impl ViewCoordinator {
    pub fn read_at_least(&self, required_lsn: u64) -> ViewSnapshot {
        // Se a View materializada ainda não processou o LSN requerido,
        // o motor combina a View existente com os eventos pendentes da Memtable
        if self.persisted_watermark.load(Ordering::Acquire) < required_lsn {
            self.catchup_from_memtable(required_lsn)
        } else {
            self.get_persisted_snapshot()
        }
    }
}
```

Isso garante a semântica rigorosa de **Read-Your-Own-Writes**: o cliente tem latência ultrabaixa para leituras imediatas enquanto a camada de persistência trabalha em segundo plano de forma contínua e sem pausas de bloqueio.
