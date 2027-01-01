# Apêndice D — Os 41 membros do workspace v4.1.0




**Base conferida:** HeraclitusDB v4.1.0 — branch `v4/linux-only` head `983eba5` (tag `v4.1.0`), mergeada na `main` em `1d03d62`; PR #52 foi o veículo dos índices em disco e das correções da auditoria. Mesmo conteúdo nas duas referências, mais o commit de merge.
(`Cargo.toml` raiz: Rust 2021, licença GPL-2.0-only, `overflow-checks = true` no
release). Método: leitura de texto apenas — manifesto raiz, `Cargo.toml` de cada
membro, `src/lib.rs`/`src/main.rs` e módulos principais, contagem de
`#[test]`/`#[tokio::test]` e de arquivos `tests/`. **Nada foi compilado nem
executado nesta revisão**; contagem de testes é contagem de código de teste
existente, não prova de suíte verde. Linhas de código (LOC) contam só `src/`
(inclui testes embutidos), sem `tests/` nem `benches/`.

O manifesto declara **41 membros** e exclui explicitamente `sdk/python-embedded`
(binding PyO3, compila sozinho via maturin) e `fuzz`. Nem todo membro é biblioteca
nem entra no servidor: há binários, ferramentas e dois membros sem consumidor.

## O que "ativo" significa aqui

O servidor (`heraclitus-server`) tem `default = []`: a edição de núcleo grava,
consulta, prova e responde WHY/AS OF sem módulos opcionais. As features são
`search`, `graph` (vazia — o índice de grafo já é dependência obrigatória), `soc`,
`agent`, `replication` (juntas, `full`), e à parte `analytics`, `tier`
(+`tier-gcp`/`tier-aws`), `distill`, `gpu`, `linux-jemalloc`. Mesmo com a feature
compilada, a lista `modules` da configuração vem vazia por omissão e é ela que liga
os módulos em runtime. Portanto há três perguntas distintas: o membro existe no
workspace? foi compilado neste build? está ligado na configuração? A tabela-resumo
responde à segunda, em relação ao build default do servidor.

## Tabela-resumo dos 41

| # | Membro | Caminho | Estado | LOC (src) | Testes contados |
|---|---|---|---|---|---|
| 1 | `heraclitus-core` | `crates/heraclitus-core` | ativo (default) | 8.101 | 72 (72 em src + 0 em tests/) |
| 2 | `heraclitus-log` | `crates/heraclitus-log` | ativo (default) | 29.132 | 406 (268 em src + 138 em tests/) |
| 3 | `heraclitus-btree` | `crates/heraclitus-btree` | ativo (default) | 3.571 | 29 (18 em src + 11 em tests/) |
| 4 | `heraclitus-memtable` | `crates/heraclitus-memtable` | feature `search` | 429 | 8 (8 em src + 0 em tests/) |
| 5 | `heraclitus-views` | `crates/heraclitus-views` | ativo (default) | 1.162 | 21 (6 em src + 15 em tests/) |
| 6 | `heraclitus-manifold` | `crates/heraclitus-manifold` | ativo (default) | 1.366 | 21 (21 em src + 0 em tests/) |
| 7 | `heraclitus-query` | `crates/heraclitus-query` | ativo (default) | 10.226 | 107 (84 em src + 23 em tests/) |
| 8 | `heraclitus-index-attr` | `crates/heraclitus-index-attr` | ativo (default) | 3.835 | 38 (37 em src + 1 em tests/) |
| 9 | `heraclitus-index-graph` | `crates/heraclitus-index-graph` | ativo (default) | 4.911 | 69 (63 em src + 6 em tests/) |
| 10 | `heraclitus-index-text` | `crates/heraclitus-index-text` | feature `search` | 1.553 | 14 (14 em src + 0 em tests/) |
| 11 | `heraclitus-index-vector` | `crates/heraclitus-index-vector` | feature `search` | 2.828 | 34 (34 em src + 0 em tests/) |
| 12 | `heraclitus-activation` | `crates/heraclitus-activation` | feature `search` | 1.005 | 17 (17 em src + 0 em tests/) |
| 13 | `heraclitus-retrieval` | `crates/heraclitus-retrieval` | feature `search` | 650 | 14 (14 em src + 0 em tests/) |
| 14 | `heraclitus-distill` | `crates/heraclitus-distill` | feature `distill` | 880 | 5 (5 em src + 0 em tests/) |
| 15 | `heraclitus-crypto` | `crates/heraclitus-crypto` | ativo (default) | 2.751 | 31 (31 em src + 0 em tests/) |
| 16 | `heraclitus-compliance` | `crates/heraclitus-compliance` | ativo (default) | 17.009 | 184 (180 em src + 4 em tests/) |
| 17 | `heraclitus-proof` | `crates/heraclitus-proof` | ferramenta/biblioteca independente | 1.019 | 3 (0 em src + 3 em tests/) |
| 18 | `heraclitus-forensic` | `crates/heraclitus-forensic` | ativo (default) | 1.443 | 16 (16 em src + 0 em tests/) |
| 19 | `heraclitus-auditor` | `crates/heraclitus-auditor` | ferramenta (processo separado) | 912 | 8 (2 em src + 6 em tests/) |
| 20 | `heraclitus-proto` | `crates/heraclitus-proto` | ativo (default) | 250 | 2 (2 em src + 0 em tests/) |
| 21 | `heraclitus-client` | `crates/heraclitus-client` | biblioteca cliente (SDK) | 403 | 21 (2 em src + 19 em tests/) |
| 22 | `heraclitus-server` | `crates/heraclitus-server` | ativo (default) — o próprio servidor | 25.512 | 210 (173 em src + 37 em tests/) |
| 23 | `heraclitus-raft` | `crates/heraclitus-raft` | feature `replication` | 5.855 | 43 (43 em src + 0 em tests/) |
| 24 | `heraclitus-agent` | `crates/heraclitus-agent` | feature `agent` | 12.700 | 238 (203 em src + 35 em tests/) |
| 25 | `heraclitus-agent-gateway` | `crates/heraclitus-agent-gateway` | feature `agent` | 5.546 | 82 (26 em src + 56 em tests/) |
| 26 | `heraclitus-sentinel` | `crates/heraclitus-sentinel` | feature `soc` | 26.418 | 289 (271 em src + 18 em tests/) |
| 27 | `heraclitus-case` | `crates/heraclitus-case` | feature `soc` | 1.193 | 17 (17 em src + 0 em tests/) |
| 28 | `heraclitus-content` | `crates/heraclitus-content` | feature `soc` | 1.255 | 18 (18 em src + 0 em tests/) |
| 29 | `heraclitus-telemetry-health` | `crates/heraclitus-telemetry-health` | feature `soc` | 2.353 | 30 (28 em src + 2 em tests/) |
| 30 | `heraclitus-tier` | `crates/heraclitus-tier` | feature `tier` (+`tier-gcp`/`tier-aws`) | 7.543 | 108 (86 em src + 22 em tests/) |
| 31 | `heraclitus-analytics` | `crates/heraclitus-analytics` | feature `analytics` | 2.437 | 26 (26 em src + 0 em tests/) |
| 32 | `heraclitus-platform` | `crates/heraclitus-platform` | ativo (default) | 2.421 | 50 (50 em src + 0 em tests/) |
| 33 | `heraclitus-gpu` | `crates/heraclitus-gpu` | features `search`+`gpu` (CPU sem `gpu`) | 1.281 | 17 (17 em src + 0 em tests/) |
| 34 | `heraclitus-carontes` | `crates/heraclitus-carontes` | ferramenta (processo de entrada) | 1.915 | 14 (10 em src + 4 em tests/) |
| 35 | `heraclitus-cli` | `crates/heraclitus-cli` | ferramenta (binário `heraclitus`) | 9.425 | 61 (43 em src + 18 em tests/) |
| 36 | `heraclitus-ingestor` | `tools/heraclitus-ingestor` | ferramenta ETL | 3.671 | 0 (0 em src + 0 em tests/) |
| 37 | `heraclitus-qualifier` | `tools/heraclitus-qualifier` | ferramenta de qualificação | 9.320 | 85 (85 em src + 0 em tests/) |
| 38 | `heraclitus-sim` | `sim/heraclitus-sim` | ferramenta (feature `simulacao`) | 2.371 | 2 (1 em src + 1 em tests/) |
| 39 | `hume-kernel` | `crates/hume-kernel` | ativo transitivo (via index-attr) | 2.639 | 70 (66 em src + 4 em tests/) |
| 40 | `hume-ir` | `crates/hume-ir` | sem consumidor | 1.135 | 12 (12 em src + 0 em tests/) |
| 41 | `hume-sketches` | `crates/hume-sketches` | sem consumidor | 633 | 13 (13 em src + 0 em tests/) |
Totais: 41 membros, ≈219 mil linhas em `src/`, 2.505 testes contados
(2.082 em `src/` + 423 em `tests/`). Resumo por estado: 14 ativos no servidor
default (incluindo o próprio servidor), 1 ativo transitivo (`hume-kernel`, via
`heraclitus-index-attr`), 16 atrás de feature opcional, 8 ferramentas/bibliotecas
externas ao servidor, 2 sem consumidor (`hume-ir`, `hume-sketches`).

A regra de leitura continua a mesma: o log é a fonte da verdade; índices e views
são estado derivado reconstruível por replay; presença no workspace não é
participação no caminho de escrita.


## 1. Núcleo, persistência e consultas

## `heraclitus-core` — vocabulário e contratos (8.101 LOC, 72 testes)

**Função real.** Tipos compartilhados: `Episode` (o que entra no log), `Fact`
(derivado), IDs, HLC, erros, configuração completa (credenciais, papéis, escopos,
políticas de fsync/cursor, formato de armazenamento) e uma cauda longa de módulos
de infraestrutura: `canonical`, `consistency`, `contracts`, `capability`,
`runtime`, `vm`, `sandbox`, `streaming`, `telemetry`, `numa`, `ebr`, `mundo`
(a abstração de disco/relógio que o simulador troca), `dispatcher`, `cost`,
`artifact_registry`, `flight`, `format_version`, `condicao`, `ficheiros`,
`memoria`, `ir`, `data`. É a fronteira de tipos: nenhum subsistema inventa a
própria representação. **Dependências:** interna só `heraclitus-platform`;
externas `serde`, `serde_json`, `thiserror`, `ulid`, `toml`. É consumido por 28
membros — o mais acoplado do workspace. Feature `simulacao` (vazia de deps) troca
disco/relógio/acaso para o simulador. **Testes:** 72 embutidos (roundtrips de
ordenação i64 / f64, NaN, eviction LRU, detecção de host); sem `tests/`.
**Limites honestos:** a configuração recusa combinações não suportadas em vez de
fingir suporte — por exemplo, replicação e cifra em repouso juntas são recusadas
na validação (`config.rs`). O tamanho (35 arquivos) mistura contrato de domínio
com infraestrutura de runtime; nem todo módulo tem consumidor comprovado fora do
próprio crate, e este apêndice não o afirma.

## `heraclitus-log` — o único escritor da verdade (29.132 LOC, 406 testes)

**Função real.** Log segmentado append-only e imutável de `Episode`, em dois
formatos atrás de uma fachada: o legado e o HRKL v6 (`src/v6/`: manifesto,
header/footer, blocos PACKED/RAW, Merkle, GC, migração, doctor, auditoria,
receipts, `hrki`). CRC32 por registro, raiz Merkle BLAKE3 por segmento selado,
recuperação de torn-write ao abrir, mapas de zona, skip-scan, subscrição de cauda
(`subscribe`), trava de diretório, backends de I/O (portátil default;
`linux-io-uring` opcional). O LSN committed só avança depois de fsync confirmado.
**Dependências:** internas `core`, `btree`, `crypto`; externas `bincode`, `zstd`,
`lz4_flex`, `blake3`, `sha2`, `memmap2`, `crossbeam-channel`, `arc-swap`, `tokio`,
`metrics` etc. Consumido por 15 membros. **Testes:** os mais extensos do workspace
— 268 embutidos + 138 em 32 arquivos `tests/` (crash injection, corte de energia
v6, bitrot que não trunca, corrupção sem pânico, compatibilidade v1–v5, golden
v6, GC sob crash, trava entre processos, AAD v2) e 10 benchmarks (append, escala,
cargas 1M/20M, mmap vs read, io_uring A/B). **Limites honestos:** o hot path
**não** é zero-alloc — cada append clona o episódio para o payload e a cifra aloca
(o próprio cabeçalho diz). Não há TODO de implementação pendente; as ocorrências
da palavra são prosa ("o ficheiro todo").

## `heraclitus-btree` — Bε-tree de páginas (3.571 LOC, 29 testes)

**Função real.** Bε-tree/Fractal Tree orientada a escrita para persistência de
views materializadas: `PageStore`/`FilePageStore`, `BEpsilonTree`, Bloom filter
por página, shadow paging (CoW de dados e metadados), dirty page table, free-list
CoW, compressão por prefixo, métricas e relatório de integridade. Arquivo único
`src/lib.rs`. **Dependências:** nenhuma interna; externas `blake3`, `crc32fast`
(dev: `proptest`). Consumidores: `heraclitus-log` e `heraclitus-server` — ou seja,
está no caminho default, mas como persistência de páginas, não como substituto
dos índices de atributo/texto/vetor/grafo. **Testes:** 18 embutidos + 11 em 6
arquivos `tests/` (shadow paging, leituras históricas, integridade/contabilidade,
valores >64 KiB, splits com reload). **Limites honestos:** gerações históricas
**não** são retidas — `get_snapshot` só aceita `u64::MAX` (head); histórico é papel
do log, e o cabeçalho diz isso sem rodeio.

## `heraclitus-memtable` — cauda recente em memória (429 LOC, 8 testes) · feature `search`

**Função real.** Mantém em RAM os episódios acima do watermark das views para
read-your-own-writes: a consulta funde memtable ∪ views com deduplicação por LSN.
Fila de `Arc<Episode>`, adjacência em `DashMap`, limites por quantidade e bytes,
busca textual só na cauda recente (4.096 eventos). **Dependências:** internas
`core`, `manifold`; externa `dashmap`. Consumidores: `index-text`, `retrieval`,
`server` (todos no caminho `search`). **Testes:** 8 embutidos (RYOW, prune por
watermark, liberação de bytes/adjacência na evicção). Sem `tests/`.
**Limites honestos:** não é armazenamento durável; e só existe no build com
`search` — no default, quem cobre a cauda são as próprias views/índices
obrigatórios, sem esta camada.

## `heraclitus-views` — replay e checkpoints derivados (1.162 LOC, 21 testes)

**Função real.** Contrato `View` + `ViewRegistry`: toda view é derivada, assíncrona
e reconstruível do LSN 0 por replay determinístico (sem relógio de parede nem RNG
não semeado). Checkpoint é snapshot bincode com escrita atômica (temporário, fsync,
rename) e CRC/versão; acelera o boot, mas a correção não depende dele.
**Dependências:** internas `core`, `log`, `crypto`; externas `serde`, `bincode`,
`crc32fast`, `tracing`. Consumidores: os quatro índices, `activation`, `server`,
`telemetry-health`. **Testes:** 6 embutidos + 15 em 5 arquivos (integridade de
checkpoint, fast boot, rebuild que não salta buraco, skip-replay).
**Limites honestos:** persistência v0 em arquivos simples sob `<data_dir>/views/`;
checkpoint em RocksDB é declarado **planejado**, não implementado — e a
recuperação oficial continua sendo replay do zero.

## `heraclitus-manifold` — geometria de produto (1.366 LOC, 21 testes)

**Função real.** Espaço produto H^a × S^b × E^c com assinatura aprendida: projeções
para bola de Poincaré e esfera, distâncias hiperbólica/esférica/euclidiana
agregadas com pesos, pontos e consultas preparados, estimadores (`estimate`).
Matemática hiperbólica promovida a f64 com clamp perto da fronteira.
**Dependências:** interna `core`; externa só `serde` (dev: `proptest`, `criterion`).
Consumidores: `memtable`, `index-vector`, `retrieval`, `distill`, `query`,
`server`, `cli`. **Testes:** 21 embutidos (distância conhecida de Poincaré,
invariante da bola, centroide incremental bit-idêntico ao batch), 1 `#[ignore]`,
benchmark de distância. **Limites honestos:** é biblioteca matemática — não é
índice nem prova de qualidade semântica de embeddings; recall depende dos dados e
da assinatura, não do crate.

## `heraclitus-query` — linguagem e planejador (10.226 LOC, 107 testes)

**Função real.** Parser Pest de um **subconjunto** Cypher/GQL com `AS OF LSN`/
`AS OF TIMESTAMP`, AST, backend, fusão de canais, plano com `EXPLAIN` e
classificação de acesso (leitura/escrita) antes da execução para RBAC. `CREATE` e
`DECIDE` baixam para append no log; `SIMULATE ... THEN` roda contra backend
contrafactual que nunca escreve no log real. **Dependências:** internas `core`,
`log`, `index-graph`, `manifold`; externas `pest`, `pest_derive`, `blake3`,
`arc-swap`, `serde_json`. Consumidor único: `server` (obrigatório).
**Testes:** 84 embutidos + 23 em 5 arquivos (semântica de auditoria, duas datas,
índice por kind, regressões). **Limites honestos:** planejador rule-based v0;
não é implementação integral de Cypher nem de GQL, e o crate se apresenta assim.

## 2. Índices e recuperação

## `heraclitus-index-attr` — índice secundário automático (3.835 LOC, 38 testes)

**Função real.** View que indexa os atributos de cada evento,
`(campo, valor) -> [LSN]`, para consulta por igualdade em O(postings) em vez de
scan do log; módulo `segmento` com codec canônico, lookup paginado, diff por
janela temporal. Regras de indexabilidade excluem pseudocampos do cliente, hash de
idempotência e evidência de agente (que só avança watermark). **Dependências:**
internas `core`, `views`, `hume-kernel`; externas `serde`, `bincode`.
Consumidor: `server`, obrigatório — é o índice que o default realmente usa para
filtros. **Testes:** 37 embutidos + 1 em `tests/range_vazio.rs`; benchmark de
ganho de compressão; 2 `#[ignore]`. **Limites honestos:** "todos os atributos" vale
dentro das exclusões acima; checkpoint contaminado (mesmo com CRC correto) exige
replay — comportamento testado, não acidente.

## `heraclitus-index-graph` — adjacência causal (4.911 LOC, 69 testes)

**Função real.** Adjacência a partir de `Episode.parents` (pais/filhos/ancestrais e
LSN de entrada), mapa denso EventId→u32 (`dense_map`), e módulos `temporal`,
`entity` (resolução temporal de entidades), `provenance`, `decision`, `adaptive`
(regras/threshold aprendido). **Dependências:** internas `core`, `views`; externas
`dashmap`, `blake3`, `serde`, `leiden-rs`. Consumidores: `query`, `server`
(obrigatório; a feature `graph` do servidor é vazia). **Testes:** 63 embutidos +
6 em `tests/` de regressão; benchmark de threshold; 7 `#[ignore]` (medições).
**Limites honestos:** o antigo índice de propriedades `(campo,valor)->bitmap` foi
**removido** (issue #49): duplicava o `index-attr`, ninguém chamava o `filter_eq`
daqui, e os índices em RAM custavam ~880 B/registro na carga de 20M (OOM). Filtro
por atributo é do `index-attr`; descrever este crate como índice de propriedades
está errado na v4.1.0. Nem todo módulo (`decision`, `adaptive`, Leiden) tem
consumidor de runtime comprovado neste apêndice.

## `heraclitus-index-text` — BM25 derivado (1.553 LOC, 14 testes) · feature `search`

**Função real.** Índice invertido BM25 (k1=1,2; b=0,75), postings em blocos de 128
codificados por deltas/varints, estatísticas de bloco para salto WAND/block-max
sem decodificar tudo; tokenização compartilhada com a memtable; checkpoint com
degradação graciosa se incoerente. **Dependências:** internas `core`, `views`,
`memtable`; externa `serde`. Consumidores: `retrieval`, `server` (via `search`).
**Testes:** 14 embutidos (ranking BM25, block-max não muda o top-k, checkpoint
antigo continua restaurando), 3 `#[ignore]` (microbenchmarks). Sem `tests/`.
**Limites honestos:** só existe com `search`; sem a feature não há busca textual
no servidor default.

## `heraclitus-index-vector` — HNSW próprio (2.828 LOC, 34 testes) · feature `search`

**Função real.** HNSW implementado no crate (sem crate externo de HNSW), métrica de
produto do `manifold`, push-down de filtros com RoaringBitmap, defaults M=16 e
efConstruction=200, persistência por snapshot, módulo `gate` de validação de
artefato/layout. **Dependências:** internas `core`, `manifold`, `views`, `gpu`
(opcional via feature `gpu`); externas `roaring`, `serde`, `bincode`, `rand`,
`blake3`. Consumidores: `retrieval`, `server`, `cli` (bench). **Testes:** 34
embutidos (nearest em conjunto pequeno, filter push-down inclusive sob alta
seletividade, determinismo), benchmark HNSW, 3 `#[ignore]` de medição.
**Limites honestos:** estado derivado reconstruível; recall/latência/memória não
se afirmam sem benchmark reproduzível na máquina do leitor; GPU é opt-in.

## `heraclitus-activation` — ativação ACT-R (1.005 LOC, 17 testes) · feature `search`

**Função real.** Base-level activation B_i = ln Σ t_j^(−d) com aproximação híbrida
tipo Petrov: soma exata dos últimos K acessos + cauda em forma fechada; update e
score O(1), decaimento sai da fórmula, sem job em background. Integra-se como view.
**Dependências:** internas `core`, `views`; externas `arrayvec`, `serde`.
Consumidores: `retrieval`, `server` (via `search`). **Testes:** 17 embutidos
(recência vs frequência, limite de erro da aproximação, watermark fora de ordem),
1 `#[ignore]` de microbenchmark. **Limites honestos:** é aproximação com erro
limitado e testado, não a soma exata de todo o histórico de acessos.

## `heraclitus-retrieval` — fusão e reranking (650 LOC, 14 testes) · feature `search`

**Função real.** Dois estágios: recall paralelo (ANN ∥ BM25 ∥ ativação) fundido por
Reciprocal Rank Fusion (K=60, recall default de 200 candidatos) e reranking por
trait `Reranker`, com `LinearReranker` calibrado como padrão. Feedback vira evento
normal no log (`RetrievalFeedback`) para retreino offline. **Dependências:**
internas `core`, `log`, `manifold`, `memtable`, `index-vector`, `index-text`,
`activation`; externas `serde`, `serde_json`. Consumidor: `server` (via `search`).
**Testes:** 14 embutidos (RRF conta cada id uma vez por lista, BM25 forte não perde
para recência por saturação, NaN não envenena score). **Limites honestos:** a
feature `rerank-onnx` existe no manifesto **sem nenhuma dependência ONNX** — é um
nome reservado, não um runtime ONNX; não descrever como reranking neural ativo.
Feedback persistido não é treino automático em produção.

## `heraclitus-distill` — consolidação episódico→semântico (880 LOC, 5 testes) · feature `distill`

**Função real.** Agrupa embeddings episódicos no manifold (atribuição por limiar,
com índice de centroides equivalente à varredura) e emite `FactDerived` como novo
evento no log, com proveniência dos episódios de origem. Disparo por política,
nunca concorrente consigo mesmo, limitado por `max_facts_per_run`; no servidor é
tarefa periódica opt-in (`distill_interval_secs`). **Dependências:** internas
`core`, `log`, `manifold`; externa `serde_json`. Consumidor: `server` (feature).
**Testes:** apenas 5 embutidos (proveniência round-trip, rate limit, centroide
streaming = batch) — a cobertura mais fina entre os crates de índice/recuperação.
**Limites honestos:** HDBSCAN é declarado **upgrade planejado**; o agrupamento
atual é por limiar. Não altera episódios nem cria segunda fonte canônica.

## 3. Segurança, prova e conformidade

## `heraclitus-crypto` — cifra em repouso e crypto-shredding (2.751 LOC, 31 testes)

**Função real.** ChaCha20-Poly1305 com chave de 32 bytes por agente, guardada em
arquivo **fora** do log; conteúdo e envelope sensível (atributos/embedding) selados
em repouso. Envelope v2 (`HRKLENC2`) liga a AAD a agente, evento e finalidade do
blob — trocar ciphertexts entre eventos falha a decifragem; v1 (`HRKLENC1`) é
legado legível para migração, com a limitação de associação documentada. Módulos
`stream`, `assinatura`, `provider`. Apagar (LGPD/GDPR) é destruir a chave:
crypto-shredding, sem mutar o log. **Dependências:** interna `core`; externas
`chacha20poly1305`, `blake3`, `dashmap`, `rand`, `ring`, `zeroize`, `tracing`.
Consumidores: `log`, `views`, `tier`, `server`, `cli`, `sim`, `forensic`.
**Testes:** 31 embutidos (roundtrip, troca de ciphertext entre eventos falha,
chave sobrevive a reopen, shred com IDs longos/legados). **Limites honestos:**
destruir a chave não apaga bytes históricos; permissão de arquivo da chave é
best-effort no Unix (no-op documentado onde não há ACL). Replicação + cifra juntas
são recusadas na configuração (ver `core`).

## `heraclitus-compliance` — camada jurídica/de evidência (17.009 LOC, 184 testes)

**Função real.** Commitments sobre a raiz Merkle, carimbo de tempo RFC 3161 com
clientes TSA, verificação CMS/X.509, CRLs, trust store, assinatura, recibos,
worker de ancoragem, e módulos `icp`, `profiles`, `classification`, `privacy`,
`regulatory`, `sovereignty`, `model_bundle`, `dashboard`, `deferred`, `algoritmos`,
`nomes`, `constraints`, `secure_tsa`, `commit`, `receipt`, `verify`. O próprio
cabeçalho separa integridade matemática local (do motor) de validade jurídica de
token externo (depende de verificador, âncoras e política do operador) e chama a
camada de **evidência de desenvolvimento**: âncoras de uma ACT real nunca são
inventadas pelo software. **Dependências:** internas `core`, `log`; externas
pesadas de PKI (`der`, `const-oid`, `sha2`, `sha1`, `p256`, `fips204`, `x509-cert`,
`cms`, `rsa`, `pkcs1`, `rustls`) + `blake3`, `tokio`. Consumidores: `server`
(obrigatório), `cli`, `forensic`. **Testes:** 180 embutidos + 4 em
`tests/hrkl_v6_anchor.rs`; 2 `#[ignore]` (um manual, com variável de ambiente de
despejo). **Limites honestos:** o provedor concreto de assinatura **não** está no
crate aberto — é fornecido pelo hospedeiro (`signer.rs`); sem trust store
configurado, o cliente TSA seguro não liga a lugar nenhum, de propósito. Módulos
ICP no código não provam homologação nem integração operacional com ACT.

## `heraclitus-proof` — conferidor independente (1.019 LOC, 3 testes) · ferramenta

**Função real.** Verifica pacotes de prova JSON + chave pública recalculando as
contas, sem abrir o banco, sem rede e **sem nenhuma dependência interna** — é essa
independência que dá valor à conferência. Módulos `arvore`, `nota`, `prova`,
`registo`; binário `heraclitus-verify`. **Dependências:** externas `sha2`,
`blake3`, `ed25519-dalek`, `base64`, `serde`, `serde_json`. Consumidores:
`cli`, `auditor`, `sim`. **Testes:** 3 em `tests/vetores.rs`, mas bem mirados
(provas boas passam; nenhuma prova estragada passa; nenhum byte se troca).
**Limites honestos:** pacote e chave pública ainda precisam de cadeia de confiança
externa — o conferidor prova consistência matemática, não a origem da chave.

## `heraclitus-forensic` — pacote forense (1.443 LOC, 16 testes)

**Função real.** Manifesto de evidência (pacote/caso/tenant/base, build, intervalos
LSN/HLC, objetos com SHA-256 e BLAKE3, raiz Merkle, digest de custódia, carimbos e
assinaturas), construtor de pacote, sistema de arquivos seguro (`safe_fs`,
rejeita path traversal) e verificador (objeto adulterado, cadeia de custódia
quebrada e raiz divergente falham). Sem doc de crate no `lib.rs` — a superfície é
`manifest`/`package`/`verifier` reexportados. **Dependências:** internas `core`,
`crypto`, `compliance`; externas `p256`, `blake3`, `sha2`, `serde`, `hex`,
`tempfile`. Consumidor: `server` (obrigatório). **Testes:** 16 embutidos; sem
`tests/`. **Limites honestos:** pacote verificável não prova a verdade do conteúdo
nem substitui custódia, chaves e procedimento fora do crate.

## `heraclitus-auditor` — vigilância contínua (912 LOC, 8 testes) · ferramenta

**Função real.** Processo separado, pensado para outra máquina e outro dono:
guarda o último estado assinado em que confiou e, a cada volta, exige do servidor
um estado novo com prova de que continua o anterior; histórico reescrito, encolhido
ou mostrado diferente a outra pessoa não passa. O estado confiado só avança com
prova; após alarme, a resposta causadora fica guardada, assinada pelo servidor.
Módulo `aviso` (webhook, aviso de silêncio e de retorno). **Dependências:**
internas `client`, `proof`; externas `clap`, `tokio`, `serde`, `tokio-rustls`,
`rustls-native-certs`, `tracing`. **Testes:** 2 embutidos + 6 em `tests/auditor.rs`
(alarme quando a base muda, duas histórias se descobrem ao comparar, troca de
chave). **Limites honestos:** detecta divergência, não impede administrador de
alterar a origem; a garantia vale em relação ao estado confiado e à prova recebida.

## 4. Serviços, rede, agentes e replicação

## `heraclitus-proto` — contratos de fio (250 LOC, 2 testes)

**Função real.** Tipos Protobuf/gRPC gerados via `tonic-prost-build` + `protox`,
sem depender de `protoc` externo; módulos `v1`, `raft_v1` e conversões `json`.
**Dependências:** nenhuma interna; externas `tonic`, `tonic-prost`, `prost`,
`serde`, `base64`. Consumidores: `raft`, `server`, `client`, `carontes`.
**Testes:** 2 embutidos (um evento; vários e o que está errado). **Limites
honestos:** é contrato gerado — a semântica mora em quem implementa cada RPC.

## `heraclitus-client` — SDK Rust (403 LOC, 21 testes) · biblioteca cliente

**Função real.** Cliente assíncrono fino sobre gRPC: `Client`, `AppendResult`,
`Expect` (gravação com condição), `AppendOptions`, bearer token em todo pedido,
TLS e teto de timeout de conexão (servidor blackhole não pendura o cliente).
**Dependências:** interna só `proto`; externas `tonic`, `tokio`, `serde_json`.
As dependências de `server`/`log`/`crypto` são só de dev (testes de integração).
Consumidores: `auditor`, `carontes`, `ingestor` (e `qualifier`). **Testes:** 2
embutidos + 19 em 10 arquivos `tests/` contra servidor real (alcance por órgão,
comprovantes, limites, recusas e revogação, rede cifrada, lote tudo-ou-nada).
**Limites honestos:** SDK Rust apenas neste membro; outros clientes (Python
embedded) vivem fora do workspace.

## `heraclitus-server` — composição e superfícies (25.512 LOC, 210 testes)

**Função real.** Compõe o motor (`engine` com sub-módulos de busca/gravação/SOC) e
expõe gRPC (Tonic) + REST (Axum): boot, auth/RBAC por alcance, limites, recusas,
painel, trusted admin, telemetria, vigia, `embedded` (motor embutível), cluster e
Arrow Flight sob feature. Valida a configuração de segurança antes de subir
(produção sem TLS recusa bind público; anônimo recusado mesmo em loopback no
perfil enforce). Binário `heraclitus-server`. **Dependências:** 28 internas — 13
obrigatórias (`core`, `btree`, `compliance`, `crypto`, `log`, `platform`,
`manifold`, `views`, `index-graph`, `index-attr`, `query`, `proto`, `forensic`) e
15 opcionais por feature; externas `tonic`, `axum`, `tokio`, `rustls`, `blake3` etc.
**Testes:** 173 embutidos + 37 em 17 arquivos (checkpoint ilegível/no-op, skip de
replay, memória por índice, nada em claro, trava entre processos, Flight), 1
`#[ignore]` de medição. **Limites honestos:** `default = []` — search/SOC/agentes/
replicação/analytics/tier/distill **não** estão no build padrão, e mesmo compilados
dependem da lista `modules` da configuração; demote do tier legado ainda não
suporta `storage_format=v6` (recusa explícita no engine); `linux-jemalloc` é
experimental e exige benchmark A/B antes de virar default, por decisão registrada
no manifesto. O comentário do manifesto chama o plano de agentes de "produto
default", mas a feature `agent` não está em `default` — no build padrão ele não
entra.

## `heraclitus-raft` — replicação em dois modos (5.855 LOC, 43 testes) · feature `replication`

**Função real.** Modo v0 (sem feature): log shipping de líder único com catch-up
anti-entropy — seguidores puxam lotes e replayam preservando LSN/HLC, views
replayam localmente, **sem alegação de failover**. Com a feature `replication`:
consenso OpenRaft 0.9 real — eleição, ack só após quórum, failover automático,
raft-log durável em disco (`durable`, com recuperação de restart), snapshot de
episódios crus (`fotografia`), transportes TCP (`net`) e gRPC (`grpc`), e modo
`simulacao` para o simulador. Só bytes de episódios viajam; nenhuma view atravessa
a rede. **Dependências:** internas `core`, `log`, `proto`; externas quase todas
opcionais (`openraft`, `tokio`, `tonic`, `bincode`...). Consumidores: `server`
(feature, que já liga `raft/replication`), `sim`. **Testes:** 43 embutidos,
incluindo cluster in-process (líder morto → failover sem perda de ack; minoria
isolada não dá ack e rejoina limpa; seguidor atrasado apanha via install_snapshot).
Sem `tests/`. **Limites honestos:** no servidor, replicação é opt-in e o caminho
normal é nó único; replicação + cifra em repouso são recusadas juntas na
configuração; raft-log em memória (`MemRaftLog`) é referência de teste, não o modo
durável.

## `heraclitus-agent` — plano lógico de evidência de agentes (12.700 LOC, 238 testes) · feature `agent`

**Função real.** Agent Black Box sem sockets: identidade, canonização, deduplicação,
evidência, bundles exportáveis e verificador offline, política determinística de
autorização/delegação/aprovação humana (`policy`, com YAML), privacidade/redação,
MCP e OTLP (lógica), store, projeção, métricas, ações, doctor, demo, zip.
**Dependências:** internas `core`, `log`; externas `serde`, `blake3`, `sha2`,
`hmac`, `p256`, `rsa`, `prost`, `toml`, `ulid`, `crc32fast`. Consumidores:
`server` (feature), `cli` (feature), `agent-gateway`, `qualifier`. **Testes:** 203
embutidos + 35 em 4 arquivos (adulteração de pacote, propriedades de canonização,
golden vectors, evidência ponta a ponta) — incluindo binding de aprovação exata
(aprovar 5000 e executar 5001 é mismatch). **Limites honestos:** não abre sockets
por desenho; captura depende do gateway, e evidência de segmento ainda não selado
fica pendente de verificação até selar.

## `heraclitus-agent-gateway` — superfícies de rede de agentes (5.546 LOC, 82 testes) · feature `agent`

**Função real.** Abre os listeners do Agent Black Box: consola+API (8080 sugerida),
OTLP/HTTP (4318), OTLP/gRPC (4317) e proxy MCP com política (8787); módulos `api`,
`auth`, `console`, `gateway`, `grpc`, `ingest`, `platform`, `runtime`, `upstream`.
**Dependências:** internas `agent`, `core`, `log`; externas `axum`, `tonic`,
`hyper`/`hyper-rustls`, `tokio`, `serde` etc. Consumidor: `server` (feature).
**Testes:** 26 embutidos + 56 em 7 arquivos (CSRF/host/origin, basic auth da
consola, privacidade MCP, OTLP gRPC, quickstart). **Limites honestos:** proxy não
impede bypass de agente com credenciais ou rota direta externa; OIDC sem validador
configurado não degrada para "todos os papéis" (fail-closed, testado).

## `heraclitus-sentinel` — plano derivado de segurança (26.418 LOC, 289 testes) · feature `soc`

**Função real.** O maior crate depois do log. Runtime pequeno e conservador: o
subscriber só enfileira LSNs e workers normalizam fora do caminho de append; fases
0–6 com detecção, comportamento, correlação, grafo temporal/incidentes, política,
governança, execução com aprovação humana, Sigma, documento seguro, e plano de
ameaças (`threat/`: STIX, TLP, feed, sighting, sharing, trust). Adaptadores de
runtime das fases posteriores são opt-in e persistem por sink fornecido pelo host.
**Dependências:** internas `core`, `log`; externas `blake3`, `crossbeam-channel`,
`serde`, `sha2`, `thiserror`, `tracing`. Consumidor: `server` (feature `soc`).
**Testes:** 271 embutidos + 18 em 3 arquivos (execução uma-única-vez, adversarial,
sync de ameaças) e benchmark. **Limites honestos:** modo autônomo é fail-closed sem
todos os gates/benchmarks de evidência; nem todo módulo (IA, autonomia, ações) está
ativo por omissão — depende de adaptador e configuração do host. Não bloqueia nem
reescreve o log: deriva dele.

## 5. Domínios, operação e plataforma

## `heraclitus-case` — casos event-sourced (1.193 LOC, 17 testes) · feature `soc`

**Função real.** `CaseEvent` vai para o log; `CaseState` reconstrói-se para qualquer
LSN — não há tabela mutável de casos. Status, prioridade, SLA (prazos congelados na
política da abertura), tarefas, notas, bookmarks, evidência, reconstrução auditada.
Concorrência por `expected_revision` (divergência é conflito, não
último-a-escrever-ganha) e comandos idempotentes. **Dependências:** interna `core`;
externas `serde`, `serde_json`, `thiserror`. Consumidor: `server` (feature `soc`).
**Testes:** 17 embutidos. **Limites honestos:** é modelo de domínio sobre o log,
não sistema completo de gestão processual; entra só com `soc`.

## `heraclitus-content` — Content Hub event-sourced (1.255 LOC, 18 testes) · feature `soc`

**Função real.** Ciclo de vida de conteúdo por tenant: publicar não ativa em tenant
nenhum, shadow/validate-only não são ativos, revogar desativa em todo lado e não se
desfaz, rollback deixa rasto do digest anterior; módulo `playbook`. **Não** lê,
valida nem executa `.hcx` — isso é de outro projeto (Forge); aqui só há estado e
referências com digest, sem criar segundo formato executável. **Dependências:**
interna `core`; externas `serde`, `serde_json`, `thiserror`. Consumidor: `server`
(feature `soc`). **Testes:** 18 embutidos. **Limites honestos:** transformar
playbook em ação é de componente que ainda não existe aqui (dito no código).

## `heraclitus-telemetry-health` — saúde de sensores (2.353 LOC, 30 testes) · feature `soc`

**Função real.** Eventos de coletores + view determinística de saúde/confiança:
cobertura, frescura, completude, integridade, atividade; sensor só vira `Silent`
quando o event-time registrado cruza a cadência — consultar o relógio atual nunca
muda respostas históricas. Módulo `security_event`. **Dependências:** internas
`core`, `log`, `views`; externas `serde`, `blake3`. Consumidor: `server` (feature
`soc`). **Testes:** 28 embutidos + 2 em `tests/forge_contract.rs` (heartbeat no
futuro não é saudável para sempre; sem expectativa é Unknown, não saudável).
**Limites honestos:** confiança é derivada dos eventos registrados; sensor que não
reporta nada além da cadência é inferência temporal, não observação direta.

## `heraclitus-tier` — tier frio e lakehouse (7.543 LOC, 108 testes) · feature `tier`

**Função real.** Dois tiers frios deliberados: v1 (segmento selado → object storage
em `cold/{segment_id}.hrkl`, recibo `DemotionReceipt` com prova Merkle no log,
recall descarrega o segmento todo) e v6/SPEC-0050 (gerações imutáveis
`canonical/…/generation-N.hrkl`, range GET só dos blocos, recibos v2, recolha de
gerações com legal hold/pin). Módulos `compaction`, `demotion`, `generation`,
`immutable`, `object_source`, `receipts_v2` e `lakehouse` (Parquet, Iceberg, Delta,
Avro, publisher/worker). Nada é apagado sem recibo. **Dependências:** internas
`core`, `log`, `crypto`; externas `object_store` (features `gcp`/`aws` ligam os
providers), `parquet`, `arrow-array/schema`, `tokio`, `blake3`, `bincode`.
Consumidores: `server` (feature), `cli` (feature `lakehouse`). **Testes:** 86
embutidos + 22 em 4 arquivos (cifra no frio, repack v6, object storage fase 5,
lakehouse fase 6). **Limites honestos:** erasure estilo GDPR **neste crate** é
declarado planejado/não implementado (crypto-shredding mora no `crypto`); demote do
caminho legado não suporta `storage_format=v6` no engine; tier não prova bucket
WORM nem retenção institucional configurada — isso é do operador.

## `heraclitus-analytics` — SQL OLAP read-only (2.437 LOC, 26 testes) · feature `analytics`

**Função real.** DataFusion sobre o log imutável: materializa episódios em
`RecordBatch` Arrow (mesmo schema do espelho Parquet do tier) como tabela `events`,
snapshot `AS OF LSN`, orçamento de materialização, limite de saída; módulos
`planner`, `vectorized` e `flight` (Arrow Flight, inclusive `do_put` que ingere
lotes IPC como episódios). Recusa DDL/DML. **Dependências:** internas `core`, `log`,
`hume-kernel`; externas `datafusion`, `tokio`, `core_affinity`, `serde_json`.
Consumidor: `server` (feature; liga `POST /sql` e Flight). **Testes:** 26
embutidos; benchmarks fundido vs sequencial e HUME vs DataFusion. **Limites
honestos:** camada derivada e pesada (DataFusion), fora do default; materialização
tem orçamento — não é "SQL sobre tudo sem custo".

## `heraclitus-platform` — primitivas de SO Linux (2.421 LOC, 50 testes)

**Função real.** Fronteira de plataforma (SPEC-0073): detecção de capacidades
(kernel, io_uring e sysctl, SIMD, NUMA), cgroups v2, conselhos de memória,
O_DIRECT, ciclo de vida de processo, configuração Linux. Camadas acima não devem
espalhar `unsafe` de plataforma. **Dependências:** nenhuma interna; externas
`serde`, `thiserror`, `tracing`, `tokio`. Consumidores: `core`, `server`
(obrigatórios). **Testes:** 50 embutidos (kernel sem io_uring não é dado como
disponível; sysctl desligando manda sobre a versão). **Limites honestos:**
Linux-cêntrico por desenho da v4; fora de Linux há no-ops seguros declarados, não
equivalência de capacidades.

## `heraclitus-gpu` — distância em lote heterogênea (1.281 LOC, 17 testes) · features `search`+`gpu`

**Função real.** Distância em lote + Top-M quantizado: GPU (wgpu/WGSL) faz a força
bruta e emite candidatos; CPU arbitra exatamente, com quantização prévia para
invariância ordinal entre GPUs. Sem a feature `gpu`, o mesmo crate entrega o caminho
CPU (`default = []`). **Dependências:** interna `core`; externas opcionais `wgpu`,
`pollster`, `bytemuck`. Consumidor único: `index-vector` (feature `gpu`), que o
servidor só alcança com `search`+`gpu`. **Testes:** 17 embutidos, incluindo
equivalência GPU×CPU em hardware (`gpu_matches_cpu_on_hardware`) e fallback;
benchmark GPU vs CPU. **Limites honestos:** sem GPU ativa por omissão em build
nenhum; aceleração depende de hardware e do benchmark na máquina — presença do
crate não acelera consulta alguma.

## `heraclitus-carontes` — ponte de entrada HTTP/PostgreSQL (1.915 LOC, 14 testes) · ferramenta

**Função real.** Processo de entrada, não módulo do servidor; binários
`heraclitus-carontes` e `heraclitus-intake` (compatibilidade). Modo HTTP (Axum):
`POST /v1/events`, `GET /healthz`, `GET /status`, Bearer opcional comparado por
hash BLAKE3; eventos gravados primeiro em fila JSONL persistente (arquivos
numerados, cursor arquivo/byte, fsync antes de confirmar aceitação, limite de
espaço, linha veneno vai para quarentena) e entregues com chave de idempotência
(ULID `intake:` se o cliente não der uma estável). Modo PostgreSQL: instala
`heraclitus.outbox` + trigger `heraclitus.capture()` que registra
INSERT/UPDATE/DELETE na mesma transação da origem; agrupa por transação, entrega e
só então remove; falha permanente fica marcada para intervenção. Módulos `envio`,
`fila`, `http`, `pg`. **Dependências:** internas `client`, `proto`; externas
`axum`, `tokio-postgres`+Rustls, `clap`, `blake3`, `ring`, `ulid`. **Testes:** 10
embutidos + 4 em `tests/entrada.rs` ponta a ponta (destino indisponível, reinício,
repetição sem duplicar; PostgreSQL real só quando disponível no ambiente).
**Limites honestos:** é **transactional outbox por trigger — não é leitura de WAL
nem replicação lógica nativa**; não migra schema nem converte tipos universalmente
(JSONB na outbox); privilégios de trigger, retenção da outbox, TLS/credenciais e
backup são operação do instalador.

## `heraclitus-cli` — administração e inspeção (9.425 LOC, 61 testes) · ferramenta

**Função real.** Binário `heraclitus`: inspecionar log/segmento, verificar
diretórios e provas, reconstruir views, backup/cópia a quente, credenciais,
`top` (TUI ratatui com segurança), demo de agente, benchmark de índice vetorial e
exportação lakehouse — estes três últimos atrás das features `agent`, `bench`,
`lakehouse` (`full` junta as três; `default = []`). **Dependências:** internas
obrigatórias `core`, `compliance`, `crypto`, `proof`, `log`; opcionais `agent`,
`manifold`, `index-vector`, `tier`; externas `clap`, `tokio`, `ratatui`,
`crossterm`, `sysinfo`, `blake3`, `sha2`, `ulid`, `toml`. **Testes:** 43 embutidos +
18 em 4 arquivos (auditoria de backup, conferência v6, cópia a quente,
credenciais). **Limites honestos:** 2 testes `#[ignore]` marcados
"provado-pendente" da auditoria de 2027-01-01 (manifesto de backup sem assinatura;
incremental herdando corrupção via hardlink) — defeitos conhecidos e registrados no
próprio código, não escondidos. Comando que muta não é consulta: cada subcomando
tem efeito próprio e deve ser lido como tal.

## 6. Ferramentas e simulação

## `heraclitus-ingestor` — ETL de dados abertos federais (3.671 LOC, 0 testes) · ferramenta

**Função real.** Carrega dados abertos do governo federal via gRPC, detectando o
dataset pelo nome do diretório: despesas, servidores SIAPE, compras, transferências,
licitações, aposentados/pensionistas SIAPE, servidores BACEN, sócios; regras de
arestas (`edge_rules`), resolução e scan. Binários `ingestor`, `edge-builder`,
`carga_real_10k`, `probe_grpc`. **Dependências:** interna `client`; externas
`tokio`, `clap`, `csv`, `encoding_rs`, `anyhow`, `serde_json`, `tracing`.
**Testes:** **nenhum** — 0 `#[test]` em src e sem `tests/`. É o único membro sem
nenhum teste contado. **Limites honestos:** ferramenta de carga, fora do caminho de
append; chave estável de idempotência ainda não é usada por este ETL (comentário em
`utils.rs`), então recarga pode duplicar se o operador não controlar a origem.

## `heraclitus-qualifier` — harness de qualificação (9.320 LOC, 85 testes) · ferramenta

**Função real.** Qualificação reproduzível e evidência: compromisso, corrupção
determinística, crash, dashboard, doctor, egress, ambiente, evidência, histórico,
carga, manifesto, política, procstat, regressão, relatório, runner, SBOM, servidor,
soak, verificação, workload. Perfis development / release candidate / gov
production. **Dependências:** internas `client`, `agent`; externas `anyhow`,
`clap`, `serde`, `sha2`, `tokio`, `toml`, `ulid`. **Testes:** 85 embutidos
(compromisso muda com qualquer campo, corrupção nunca toca o input, instantes de
kill reproduzíveis); sem `tests/`. **Limites honestos:** existência de perfil não
é gate executado nem aprovado — cada relatório vale pelo ambiente e plano que
preserva; enumeração de sockets de egress não é implementada em toda plataforma
(erro explícito); qualificador próprio não substitui auditoria independente.

## `heraclitus-sim` — simulador determinístico de falhas (2.371 LOC, 2 testes) · ferramenta

**Função real.** Roda o código de produção dentro de uma máquina inventada
(`core::mundo`) e a estraga de propósito: desliga no meio da gravação, enche o
disco, faz fsync falhar, troca bits, atrasa o relógio; depois compara o que o
banco diz com o que tinha confirmado. Tudo sai de uma semente reproduzível.
Módulos `log` e `cluster` (partição de replicação). Sem a feature `simulacao` o
binário nem compila (`required-features`) — a troca de disco/relógio não pode ir
parar num binário de entrega. **Dependências:** interna obrigatória `core`;
opcionais `log`, `crypto`, `proof`, `raft` (com `simulacao`); dev `turmoil`.
**Testes:** 1 embutido + 1 em `tests/replication_partition.rs` (partição cura com
zero perda de ack; replay invariante a tamanho de lote) — poucos testes nomeados
porque o produto é o executável de campanhas por semente, não a suíte unitária.
**Limites honestos:** simulação prova os cenários modelados; não substitui teste
físico em hardware/filesystem reais.

## 7. HUME — infraestrutura, consumo desigual

## `hume-kernel` — primitivas de execução (2.639 LOC, 70 testes) · ativo transitivo

**Função real.** Fundação física HUME, `std`-only, sem dependência externa: buffer
alinhado a linha de cache, vetor de seleção adaptativo (Bitmap/Index16/Index32),
arena, chunk, compressão, morsel, partição, top-k, validade, vetores.
**Dependências:** nenhuma. Consumidores reais: `index-attr` (obrigatório no
servidor default — logo entra no build padrão por transitividade) e `analytics`
(feature). **Testes:** 66 embutidos + 4 em `tests/compressao_alocacao.rs`.
**Limites honestos:** primitivas de baixo nível; não é JIT universal nem motor de
consulta — quem o usa decide o quê.

## `hume-ir` — representação intermédia SSA (1.135 LOC, 12 testes) · sem consumidor

**Função real.** IR linear em SSA para expressões escalares colunares: `Function`/
`Builder`, verificador de invariantes (definição única, uso após definição,
boa-tipagem), interpretador vetorial, passes e, atrás da feature `jit`, geração
Cranelift. **Dependências:** nenhuma interna; externas opcionais `cranelift`,
`cranelift-jit`, `cranelift-module`. **Consumidores: nenhum** — o manifesto raiz
diz explicitamente que `hume-ir` e `hume-sketches` não têm consumidor hoje e são
infraestrutura para a SPEC-0043. **Testes:** 12 embutidos (JIT = interpretador,
rejeita uso antes de definição e erro de tipo), benchmark interpretador vs JIT.
**Limites honestos:** implementado e testado como biblioteca, mas **não** está em
caminho ativo algum do banco; apresentá-lo como otimização em produção seria falso.

## `hume-sketches` — estruturas probabilísticas (633 LOC, 13 testes) · sem consumidor

**Função real.** HyperLogLog (cardinalidade/NDV em O(2^p)) e CountMin (frequência,
nunca subestima; heavy-hitters), `std`-only, arquivo único. **Dependências:**
nenhuma. **Consumidores: nenhum** — o próprio cabeçalho diz "primitivas de
referência — não estão ligadas ao CBO vivo". **Testes:** 13 embutidos (erro do HLL,
merge = união, CountMin não subestima), 1 `#[ignore]`. **Limites honestos:** idem
`hume-ir`: presença no workspace ≠ integração; foram apagados numa limpeza e
restaurados no mesmo dia quando a SPEC apareceu — "sem dependentes" e "morto" não
são a mesma coisa, mas também não são "em uso".


## Correções em relação ao apêndice anterior

O apêndice antigo misturava uma primeira leitura da linha v3.0.6 (38 membros,
crates "a confirmar") com um dossiê v4.1.0 acrescentado depois. Contra o código
atual, as correções materiais são:

1. **Versão e contagem:** workspace é 4.1.0 (não 3.0.6) e tem **41 membros**;
   a parte antiga subcontava e tratava vários crates como não examinados.
2. **`heraclitus-index-graph` não tem mais índice de propriedades** — removido na
   issue #49 por duplicar o `index-attr` e custar memória na carga de 20M. O texto
   antigo ainda o descrevia com "índice de atributos com bitmaps".
3. **Estado no servidor default agora é explícito:** `default = []`; search, SOC,
   agentes, replicação, analytics, tier e distill são features, e a lista `modules`
   da configuração ainda precisa ligá-los. O dossiê antigo dizia parte disso, mas
   sem separar os 14 ativos dos 16 opcionais nem notar que a feature `graph` é
   vazia (grafo é obrigatório) e que o comentário "agente é produto default" não
   corresponde ao `default` real.
4. **`heraclitus-btree` tem papel e limite concretos:** persistência de páginas de
   views, consumido por `log` e `server`, sem retenção de gerações históricas —
   antes era "papel a confirmar".
5. **`heraclitus-retrieval`:** feature `rerank-onnx` é nome sem dependência ONNX;
   confirmado no manifesto, não é runtime neural.
6. **`heraclitus-ingestor` tem zero testes** e não usa chave estável de
   idempotência — o antigo não registrava nenhum dos dois.
7. **`heraclitus-cli` carrega 2 testes `#[ignore]` "provado-pendente"** de defeitos
   de backup conhecidos (auditoria 2027-01-01 #10).
8. **`heraclitus-qualifier` depende de `client` e `agent`** (o antigo não listava
   dependências internas dele); `heraclitus-proof` e `heraclitus-auditor`, ausentes
   da primeira parte, estão documentados com função e limites.
9. **Contagens reais de LOC e testes por membro** substituem impressões: 2.505
   testes contados no total, com os extremos nomeados (log 406; ingestor 0;
   distill 5; sim 2).
10. **Incompatibilidades e recusas explícitas registradas:** replicação+cifra
    recusadas na configuração; demote legado sem suporte a `storage_format=v6`;
    provedor de assinatura do compliance fora do crate aberto; HDBSCAN e checkpoint
    RocksDB como planejados, não implementados.

## Lacunas desta revisão

- Nenhum teste foi executado e nenhum build por feature foi feito (leitura de
  texto apenas, por instrução): "testes contados" não é "suíte verde", e combinações
  de features podem ter quebras que só a compilação revela.
- Módulos internos de crates grandes (`core`, `compliance`, `sentinel`, `agent`,
  `server`) foram mapeados pela superfície pública e cabeçalhos, não linha a linha;
  consumidores de submódulos específicos (ex.: `decision`/`adaptive` do grafo,
  partes do `core`) não foram provados um a um.
- Benchmarks foram inventariados por nome, sem resultados nem metodologia —
  nenhum número de desempenho deste apêndice deve ser citado como medição.
- `sdk/python-embedded` e `fuzz` estão fora do workspace e fora deste apêndice.
