# Auditoria do código do HeraclitusDB para a revisão de 25 nov. 2026

Arquivo auxiliar. Não integra a sequência de leitura. Registra o que foi lido no repositório do HeraclitusDB para reescrever o livro, com caminhos e afirmações conferidas, de modo que cada frase técnica dos capítulos possa ser rastreada até o código.

## Base consultada

- Repositório: `https://github.com/JoseRFJuniorLLMs/HeraclitusDB`, clonado em `C:\PROJETOS\HeraclitusDB` em 25 nov. 2026.
- Commit de referência desta revisão: `51aa95e4b30cbc383c720666ae51934a89b598b9` (branch `main`, 26 out. 2026, *Release v3.0.6*). Tag `v3.0.6`.
- Snapshot da edição anterior do livro: `e354a99c0651438981722600ddb5a0801a5c530d` (1 out. 2026). Entre os dois há **115 commits**.
- Tamanho: cerca de 217 mil linhas de Rust em 35 crates, além de ferramentas (`tools/`), laboratório adversarial (`labs/Agent-Atack-Heraclitus`), modelos Lean (`lean/`, 629 linhas), Verus (`verus/`), SDK Python, qualificação (`qa/qualification`) e documentação extensa (`docs/`).
- Licença: GPL-2.0-only (README e `LICENSE`).

## Método de leitura

O código foi lido em duas camadas. Na primeira, todos os arquivos `.rs` dos 35 crates foram inventariados: documentação de módulo (`//!`), itens públicos, contagem de testes e marcadores `todo!`, `unimplemented!`, `TODO` e `FIXME`. Na segunda, foram lidos por inteiro ou em trechos extensos os módulos dos quais dependem as afirmações do livro, listados por capítulo abaixo, e os documentos de estado do projeto: `README.md`, `docs/md/SPEC-new/STATUS.md`, `docs/BLOQUEIOS-PRODUCAO.md`, notas de release v3.0.0 a v3.0.6 e as auditorias de outubro de 2026. Afirmações que dependem de execução (desempenho, recuperação física) foram tomadas dos relatórios do próprio projeto e marcadas como tal; nenhum teste foi executado nesta revisão, porque o ambiente não tinha toolchain Rust.

## O que mudou desde o snapshot da edição anterior

Os 115 commits entre `e354a99` e `51aa95e` concentram-se em quatro frentes.

1. **Rodadas de auditoria e correção** (2, 3, 16 e 22 out.). Dezenas de correções `fix(audit-iN)` no log v6, no protocolo administrativo, no crypto-shred, na meta-auditoria, nas views, no Raft e na compliance, documentadas em `docs/CORRECOES-AUDITORIAS-2026-10-0{1,2,3}.md` e `docs/CORRECOES-AUDITORIA-2026-10-16-B1-B2-B5-B6.md`. A auditoria de 22 out. (`docs/GPT-AUDITORIA-2026-10-22.md`) é uma especificação de correções ainda não implementadas.
2. **Firewall documental contra prompt injection** (SPEC-0092) no Sentinel (`crates/heraclitus-sentinel/src/document_security.rs`).
3. **Desempenho e escala** (v3.0.4–v3.0.5): `AppendBatch` no gRPC; top-k limitado para `ORDER BY ... LIMIT`; top-k exato de `ORDER BY DIST_*` sobre vetores residentes do HNSW; consulta por `agent_id` pelo índice de atributos; teto configurável de memória dos índices; snapshot Raft em streaming; WAL Raft v2 com checksum.
4. **Autorização de efeitos externos** (v3.0.6): protocolo `external-intent-v1` (`crates/heraclitus-server/src/external_intent.rs`), usado pelo MachiavelliDB.

## Notas por tema e capítulo

### Episode, tempo de transação e tempo válido (capítulos 1, 4 e 13)

- `crates/heraclitus-core/src/event.rs`: `Episode { id, ts_hlc, agent_id, session_id, kind, content, embedding, attrs, parents, valid_from, valid_to }`. Os dois últimos campos são **bitemporalidade nativa** (comentário: "FORMAT v4, SQL:2011/XTDB"), intervalo meio-aberto `[valid_from, valid_to)`, `None` significando "desde sempre" e "ainda válido". O LSN e o `ts_hlc` são o tempo de transação.
- `EventKind`: `Observation, Action, Message, RetrievalFeedback, FactDerived, DemotionReceipt, Custom(String), SystemMetric`. O comentário exige que `SystemMetric` fique por último, porque a serialização é posicional: inserir uma variante no meio quebraria dados já gravados. Bom exemplo de "o formato também é história".
- `EventKind::label()` concentra o rótulo textual, que antes estava copiado em seis lugares; divergir fazia a busca por `_kind` devolver zero linhas.
- `Fact` (derivado por `heraclitus-distill`) também é evento (`FactDerived`) e tem `provenance` nunca vazia.

### Relógio híbrido (capítulo 6)

- `crates/heraclitus-core/src/hlc.rs`: layout `milissegundos físicos << 16 | contador lógico de 16 bits`. `now()` é estritamente crescente no processo, mesmo com relógio parado ou recuando; satura em `u64::MAX` em vez de voltar a zero.
- `observe(remote)` adota o máximo **sem teto de desvio**, de propósito: um carimbo já persistido é fato do histórico, e recusar sua adoção quebraria a monotonicidade de `ts` por LSN da qual `AS OF TIMESTAMP` depende (busca binária). Modelo de faltas não bizantino, como o do Raft. A métrica `skew_ms()` expõe quanto o HLC está à frente do relógio de parede.
- Desde 18 out. o Raft carimba `ts_hlc` de forma determinística no *apply* (commit `02a5842`, auditoria B3).

### Confirmação de escrita e política de fsync (capítulos 1 e 9)

- `crates/heraclitus-core/src/config.rs`: `FsyncPolicy::{Always, GroupCommit { interval_ms }}`. **O padrão é `GroupCommit { interval_ms: 5 }`**, e o comentário diz: "ACK provides visibility, not per-append durability; use Always or an explicit flush when a durable ACK is required." Em português do livro: o recibo padrão diz que a escrita ficou visível, não que já está no disco.
- `crates/heraclitus-log/src/v6/engine.rs`, `append_inner_locked`: se o fsync de um append falha, o motor é **envenenado** (`sync_error`) e recusa escritas até reiniciar; o arranque repara a cauda ativa. O comentário explica o motivo: depois de um fsync falhado o estado da cache de páginas é desconhecido, e continuar arriscaria o mesmo LSN em dois segmentos.
- O LSN só avança depois da gravação; `append_replicated` aceita LSN imposto pelo consenso; `append` com `expected_lsn` devolve `CasConflict` quando o LSN esperado diverge.

### HRKL v6 (capítulo 5)

- `crates/heraclitus-log/src/v6/mod.rs` documenta a separação em quatro camadas: verdade lógica (`CanonicalRecordV1` e `logical_root`), codificação física (RAW ou PACKED, com Zstd, LZ4 ou RAW por bloco), catálogo `.hrkm` e estruturas derivadas `.hrki`.
- Regra central, citável: "Nenhum registo lógico canónico pode desaparecer do histórico. A representação física desse histórico pode ser reorganizada, comprimida ou substituída por outra comprovadamente equivalente." A troca RAW→PACKED só é publicada quando a `logical_root` recalculada do arquivo publicado é igual à original.
- Três identidades: hash lógico do registro, raiz lógica do segmento, digest físico do objeto. `RAW physical_digest != PACKED physical_digest` e `RAW logical_root == PACKED logical_root` ao mesmo tempo.
- Oito invariantes declarados no módulo, entre eles: append nunca espera Zstd, HRKI, Parquet ou packing; o GC nunca remove a última geração capaz de reconstruir um segmento (`gc::assert_gc_invariant`, escrito independentemente da decisão); uma geração publicada nunca é sobrescrita.
- Cabeçalho `FileHeaderV6` de 64 bytes, footer `FooterV6` de 128 bytes, `BlockHeaderV1` de 64 bytes, varint ULEB128 canônico.
- A Fase 5 (object storage) mora em `heraclitus-tier`, não no log, que não conhece `async`.

### Recuperação de falhas (capítulo 9)

- `crates/heraclitus-log/src/v6/raw.rs`: o percurso em streaming informa por que terminou (fim limpo da cauda, footer íntegro, parada antecipada, ou corrupção). Um RAW selado precisa alcançar o footer depois de exatamente `record_count` registros; qualquer outro fim é corrupção (auditoria 16 out., B2).
- Auditoria de 16 out. (B1/B5), `docs/CORRECOES-AUDITORIA-2026-10-16-B1-B2-B5-B6.md`: um frame completo com CRC inválido é `Corruption` e **não altera bytes**; truncar só é permitido quando não há registros íntegros depois do rasgo. **Veto do footer no EOF**: se um footer íntegro depois do rasgo declara o LSN que o frame rasgado deveria ter, há história confirmada depois do rasgo, e o arranque **recusa** em vez de truncar. O documento registra a decisão do responsável: perda silenciosa de registro confirmado é P0; recusa de arranque sem perda é P2. O preço aceito: um cliente pode, em tese, provocar uma recusa de arranque; o operador corta o arquivo no offset indicado no erro.
- Regressões em `crates/heraclitus-log/tests/hrkl_v6_bitrot_nao_trunca.rs` e `hrkl_v6_crash.rs`.
- O doc-comment antigo dizia que a leitura quente usava mmap; era falso e foi corrigido (auditoria 5 set., A04). Bom exemplo para o capítulo de qualificação: documentação também envelhece.

### Merkle e provas (capítulo 10)

- `crates/heraclitus-log/src/v6/merkle.rs`: a árvore vê só a sequência de folhas por LSN; a divisão em blocos não entra na raiz, para que repackar com blocos de outro tamanho não mude a identidade.
- Separação de domínio com BLAKE3: `HRKL6:MERKLE:LEAF`, `HRKL6:MERKLE:NODE`, `HRKL6:MERKLE:ROOT`. Nível ímpar **promove** o último nó em vez de duplicá-lo (evita a ambiguidade do tipo CVE-2012-2459), e a raiz sela também a contagem de folhas: `root = BLAKE3("HRKL6:MERKLE:ROOT" || leaf_count || acumulador)`.
- Acumulador de 64 níveis, `O(log N)` de memória: um segmento de 20 milhões de registros custa 64 entradas de 32 bytes.
- `crates/heraclitus-log/src/v6/verify.rs`: níveis `Fast`, `Physical`, `Logical`, `Forensic`; `prove_lsn` devolve hash canônico, prova de inclusão, raiz lógica e envelope de atestação (comando `heraclitus prove --lsn X`).

### Projeções, views e leitura da própria escrita (capítulos 7 e 14)

- `crates/heraclitus-views/src/lib.rs`: trait `View { name, apply(lsn, event), watermark, checkpoint, restore, state_hash, reset }`. `apply` deve ser determinístico em `(lsn, event)`, sem relógio de parede nem aleatoriedade sem semente. `state_hash` é um digest BLAKE3 canônico do estado derivado, que deve ser idêntico bit a bit depois de apagar e reconstruir do LSN 0, independentemente de threads ou arquitetura.
- Se `restore` não restaura, o registro força replay desde 0, para não perder o intervalo `(0, watermark]`. Um `watermarks.json` ilegível não mata o arranque: as views são reconstruídas.
- Desde 3 out.: replay com fronteira superior exclusiva (`cur < head`), reinício determinístico quando o watermark é 0, checkpoints por view com CRC.
- `crates/heraclitus-memtable/src/lib.rs`: a memtable guarda tudo acima do watermark das views e toda consulta funde `memtable ∪ view` com deduplicação por LSN; "um agente tem de ver a própria escrita na consulta seguinte" é requisito declarado.
- `crates/heraclitus-index-attr`: índice secundário automático `(campo, valor) -> [LSN]` para todos os atributos; formato v9 desde a v3.0.5 (o hash de idempotência deixou de ser indexado; 446 → 236 bytes por evento).
- Teto de memória dos índices (v3.0.5): estimativa por índice, métrica `heraclitus_index_resident_bytes`, política `reject_writes` que devolve `RESOURCE_EXHAUSTED` aos appends de clientes, nunca às escritas internas ou à replicação.

### Dependências e proveniência (capítulo 8)

- `crates/heraclitus-index-graph/src/provenance.rs`: `why` (conjunto de ancestrais) e `minimal_causal_chain` (caminho mais curto no DAG de `parents`). Lê só a view derivada.
- `decision.rs`: regras determinísticas propõem ações que viram eventos `Action` no log, com `action_id` estável por conteúdo (idempotência).
- O append não confere se cada pai existe no log. A idempotência, por outro lado, **amarra os pais**: `crates/heraclitus-server/src/engine.rs` calcula o hash do payload incluindo `parents`; repetir a mesma chave com os mesmos pais devolve o LSN original, e com pais diferentes devolve `IdempotencyConflict`.
- A auditoria de 22 out. (IDEM-01) aponta que a chave de idempotência do append comum tem espaço de nomes global.

### Consultas temporais (capítulo 13)

- `crates/heraclitus-query/src/gql.pest`: `MATCH ... [VALID AT t] [AS OF LSN n | AS OF TIMESTAMP t]`. `VALID AT` filtra pelo tempo válido (`valid_from <= t < valid_to`, campos nativos do `Episode`), ortogonal ao `AS OF`.
- `AS OF LSN n` usa **fronteira exclusiva** (`lsn < n`), a mesma convenção do laboratório do livro. `AS OF TIMESTAMP` faz busca binária sobre `ts_hlc` (`engine.rs`, `lsn_for_timestamp`), o que só funciona porque o HLC é monotônico por LSN.
- A gramática inclui ainda `NEAREST`, `RECALL`, `PROVENANCE`, `NEIGHBORS`, `TRAVERSE`, `FUSE`, `RESOLVE`, `CLUSTER`, `HYPOTHESES`, `WHY`, `COMMUNITY`, `METRICS`, `DECIDE`, `ADAPT` e o prefixo contrafactual `SIMULATE ADD/REMOVE EDGE ... THEN`. Desde 3 out. o aninhamento de `SIMULATE` é limitado: cerca de 30 mil prefixos estouravam a pilha do parser e derrubavam o processo.

### Consistência e Raft (capítulo 12)

- `crates/heraclitus-raft/src/lib.rs`: dois modos. O padrão é *log shipping* de líder único com recuperação anti-entropia, sem promessa de failover. A feature `replication` liga consenso openraft 0.9 com eleição, quórum e failover, sobre TCP ou gRPC.
- Só bytes de episódios viajam; views e índices nunca atravessam a rede. O `ts_hlc` é carimbado no apply, igual em todos os nós: `max(ts_anterior + 1, relógio_da_entrada)`.
- `durable.rs`: `FileRaftLog`, WAL `entries.v2.wal` com CRC de cabeçalho e de payload (v3.0.4), fsync antes de `log_io_completed`; `meta.bin` com voto e `committed`. Um nó que esquecesse o voto poderia votar duas vezes no mesmo termo. Desde a v3.0.5, `committed` é gravado em lote; as entradas reconhecidas continuam com fsync.
- Snapshot em streaming desde a v3.0.5: antes, o snapshot (o log de episódios inteiro) podia ter três ou quatro cópias em memória.
- Limites declarados: snapshot de episódios crus em `bincode(Vec<Vec<u8>>)`, não transferência de segmentos HRKL com manifesto; operações administrativas destrutivas são **recusadas em nó replicado**; perda física de host e partição real exigem laboratório (gate `q5_node_loss`).

### CPU, GPU e vetores (capítulo 11)

- `crates/heraclitus-gpu/src/lib.rs`: a GPU faz distância em lote e emite um Top-M; a CPU arbitra com exatidão em f64. Distâncias passam por `OP_QUANTIZE` para que tremores de ponto flutuante abaixo do quantum não reordenem candidatos ("invariância ordinal"). O despacho wgpu real fica atrás da feature `gpu` e se autovalida contra a CPU. Uma cópia de métrica que se dizia "1:1" tinha divergido em silêncio (auditoria 5 set.); a equivalência agora é testada.
- `crates/heraclitus-index-vector`: HNSW próprio com métrica de variedade produto `H^a × S^b × E^c` e filtro por RoaringBitmap. `gate.rs` mede só o índice e avisa que não é benchmark do caminho vivo `Engine::nearest`.
- Medições do próprio projeto (soak nightly, carga `mixed`, cerca de 100 mil eventos), notas da v3.0.5: busca vetorial **855 → 67 ms de p50**; consulta por `agent_id` subia de 23 para 557 ms de p50 entre 9,6 mil e 81,8 mil eventos antes do caminho por índice; memória dos índices **4 198 → 3 476 bytes por evento**. O soak continuava reprovado na v3.0.4 por deriva de p99 (`docs/qualification/SOAK-NIGHTLY-2026-10-20-DIAGNOSTICO.md`).

### Busca multimodal (capítulo 15)

- `crates/heraclitus-retrieval/src/lib.rs`: ANN ∥ BM25 ∥ ativação, fundidos por RRF com `k = 60`, desempate determinístico; reranker plugável; feedback persistido como evento `RetrievalFeedback`.
- `crates/heraclitus-query/src/fusion.rs` (`FUSE`): soma ponderada determinística de grafo, vetor e texto normalizados por min-max, com pesos versionados. O doc-comment afirma que "nenhum banco comercial" faz essa fusão; é alegação de marketing, não verificada.

### Análises (capítulo 16)

- `crates/heraclitus-analytics/src/lib.rs`: o caminho vivo é `LogAnalytics` (DataFusion) em `POST /sql`, que materializa os episódios num `RecordBatch` Arrow e registra a tabela `events`; `AS OF LSN n` limita a `lsn < n`.
- `vectorized.rs` declara no topo: "REFERÊNCIA DE I&D — NÃO LIGADO AO CAMINHO VIVO" (decisão P1 de 16 jul.).
- Auditoria de 22 out.: SQL-01 (materialização integral das colunas antes do SQL, limitada por cotas) e FLT-01 (exportação de metadados no Flight hidrata episódios completos). O Flight `DoGet` passou a ser autenticado e auditado em 2 out.

### HUME e expressões (capítulo 17)

- `crates/hume-ir`: IR SSA, verificador e interpretador de referência; `jit.rs` traz um tier quente via **Cranelift**, mas nenhum outro crate o chama, e o doc-comment de `lib.rs` ainda diz que os tiers quentes "NÃO estão construídos". Documentação e código discordam.
- `crates/hume-kernel` é usado por `heraclitus-analytics` e `heraclitus-index-attr`, mas declara não estar no caminho de consulta vivo; `hume-sketches` não está ligado ao otimizador.

### Borda e ingestão (capítulos 18 a 21)

- O código do **Heraclitus-Forge não está neste repositório**. Aqui estão o contrato e o plano de homologação (`docs/md/PLANO-HOMOLOGACAO-FORGE.md`: envelope `forge-heraclitusdb/1`, fato `operational-fact/1.0`, fases 0 a 8, com a homologação externa do órgão como responsabilidade compartilhada), o ciclo de vida de pacotes `.hcx` no `heraclitus-content` (publicar e ativar são atos diferentes) e `crates/heraclitus-telemetry-health/tests/forge_contract.rs`. As afirmações dos capítulos 18 a 21 sobre o Forge continuam baseadas nos arquivos consultados para a edição anterior.
- `tools/heraclitus-ingestor`: ETL de dados abertos do governo federal (Despesas, Servidores SIAPE, Compras, Transferências, Licitações, Aposentados e Pensionistas SIAPE, Servidores BACEN). `crates/heraclitus-server/examples/ingest_governo.rs`: carga dos CSV do Portal da Transparência (ISO-8859-1, separador `;`), cada linha vira um `Episode`.

### Testes adversariais (capítulos 22 a 24)

- O repositório principal traz `labs/Agent-Atack-Heraclitus` (Python, **loopback-only**, sem `--allow-remote`; o stub não executa comandos) e `labs/Deep-RedTeam-Heraclitus` (isolamento de tenant, falha administrativa, substituição HRKL, pares Raft hostis). O runner envia metadados para `POST /api/v1/agent/red-team/events`, que devolve LSN; essa evidência `redteam_lab` nunca substitui `PolicyEvaluated`, `ToolDenied` ou efeitos externos nativos.
- A Arena do Agent-Atack-Heraclitus 2.0 (Bubblewrap, catálogo de 28 famílias) continua num repositório separado, não relido nesta revisão.
- Campanhas citadas nas notas da v3.0.0: 2 048 DENYs concorrentes sem efeito no upstream; corridas de aprovação com 48 e 128 concorrentes e exatamente uma execução válida; rejeição de replay persistente depois de `SIGKILL`.

### Governança de ferramentas (capítulo 25)

- `crates/heraclitus-agent-gateway/src/gateway.rs`: modos `observe` (não avalia), `shadow` (avalia e registra `would deny`, não bloqueia) e `enforce`. **O padrão é `shadow`** (`crates/heraclitus-agent/src/config.rs`). O arquivo declara o que não promete: impedir o contato direto com o upstream é topologia, por isso o estado aparece como `BYPASS PROTECTION: CONFIGURED / UNKNOWN`.
- Aprovações de uso único ligadas à identidade autenticada e ao digest exato dos argumentos; corpo JSON-RPC como autoridade; identidade da política derivada da topologia; modo `oidc` para identificar aprovadores.

### Sentinel e firewall de documentos (capítulo 26)

- `crates/heraclitus-sentinel/README.md`: plano opcional e isolado do append; fila só de LSNs; **nenhum conjunto de regras habilitado por padrão**; **Sentinel desligado por padrão**. L4 aceita um `ModelBackend` do host, com disjuntor; L5 devolve só `Deny`, `Approve` ou `RequireHumanApproval`; executores de produção vêm do host (o crate traz `DryRunExecutor` e executor reversível em memória). `AutonomousMode::try_enable` exige um conjunto completo de evidências e não liga executor nenhum.
- `crates/heraclitus-sentinel/src/document_security.rs` (SPEC-0092, desde 1 out.): `UNTRUSTED_DOCUMENT -> DATA_ONLY -> NO TOOL AUTHORITY`; visão diferencial humano×máquina; payload sanitizado com `tools_allowed=false`. **Ainda não ligado ao servidor** ("core implemented / integration pending").

### Integridade, chaves e confiança institucional (capítulo 27)

- `docs/BLOQUEIOS-PRODUCAO.md`: `production_mode = true` não arranca sem âncoras no trust store, sem CRLs, sem soberania `controlled` e sem OID de política da ACT. Carimbo de certificado revogado depois do `genTime` por motivo comum é aceito; `keyCompromise` e `cACompromise` invalidam em qualquer data. Aceita RSA PKCS#1 v1.5, RSASSA-PSS e ECDSA P-256 com SHA-256/384/512; impõe `nameConstraints`, `pathLenConstraint` e EKU crítico exclusivo; ainda não processa `policyMappings` nem `policyConstraints`.
- Novos comandos: `heraclitus trust-store <dir>` (âncoras com impressão digital e motivo de recusa) e `heraclitus verify-token` (testa um `.tst` real sem ligar a ancoragem). O gate `act_interoperability` fica `Inconclusive` até receber atestação externa assinada ligada ao binário exato.
- `crates/heraclitus-compliance/src/signer.rs`: `Pkcs11Signer` **devolve `Unsupported`** ("exige o provider homologado do órgão — não embutido no core aberto"); `SoftKeySigner` é só de desenvolvimento. A frase da nota v3.0.6 "produção assina no HSM via PKCS#11" descreve o desenho, não código presente no repositório aberto.
- `crates/heraclitus-crypto/src/lib.rs`: chave de 32 bytes por `agent_id`, fora do log; ChaCha20-Poly1305; envelope `HRKLENC2` (desde 4 out.) liga `agent_id`, `event_id` e finalidade na AAD, impedindo recortar e colar ciphertext entre eventos; `HRKLENC1` continua legível, mas não é mais escrito. O crypto-shred respeita `RetainForSeconds` regulatório desde 3 out.
- `crates/heraclitus-tier/src/immutable.rs`: modos `WormGovernance` e `WormCompliance` com `LocalWormBackend`; não há bucket WORM provisionado.

### Administração confiável e intenção externa (capítulo 28)

- **Mudança importante desde a edição anterior.** `crates/heraclitus-server/src/engine.rs`, `execute_admin`: grava a intenção com `append_internal`, chama `flush()` e só então executa o efeito; o resultado é gravado ou fica `UNKNOWN`. Dez chamadas em REST, gRPC, crypto-shred e intenção externa. O diário é reconstruído no arranque a partir dos episódios do agente `heraclitus-admin` (`trusted_admin.rs`, `recover`); `reconcile_admin` fecha operações `UNKNOWN` e é ela própria uma operação administrativa. O token de execução só existe depois de intenção durável, e o shred confere que a intenção era destruir a chave daquele titular.
- Continua igual: `ApprovalPolicy::default()` tem `min_distinct_approvers: 1` e `requester_may_approve: true`; `strict_four_eyes` existe, mas precisa ser escolhida. `execute_admin` recusa em nó replicado.
- `crates/heraclitus-server/src/external_intent.rs` (v3.0.6): `external-intent-v1`, `external-status-v1`, `external-result-v1` no RPC `Admin`. O recibo autoriza e não afirma que o efeito externo aconteceu; expiração entre 1 ms e 5 min; mesma chave com outro conteúdo é recusada; exige papel Admin (falta papel dedicado). Testado ponta a ponta com o MachiavelliDB 1.0.0-alpha.2, inclusive com `SIGKILL` do consumidor.
- `crates/heraclitus-forensic`: pacote forense (SPEC-0087) com verificador; `proofs/merkle.json` ausente vira `MissingFile`, e cadeia de custódia vazia é recusada.

### Interface de aplicação (capítulo 29)

- gRPC (`crates/heraclitus-proto/proto/heraclitus.proto`): `Append`, `AppendBatch`, `Query`, `Recall`, `Subscribe`, `Snapshot`, `Admin`. Não há `Update` nem `Delete`.
- REST mínimo (`crates/heraclitus-server/src/rest.rs`): estado, verificação, casos, conteúdo, relatórios do titular (`/titular/:id`, `/titular/:id/acessos`), Sentinel, `POST /sql`, tier frio. Casos: "Nao ha rota que MUTE um caso: o POST acrescenta um comando ao log e o GET reconstroi", com `expected_revision` e `command_id`.
- O ledger H-VM (`/hvm/upsert`, `/hvm/delete`, `/hvm/checkpoint`) é um KV durável sobre o log: `delete` vira evento, e o checkpoint materializa o ledger numa Bᵋ-tree.
- Papéis: `Reader`, `Writer`, `Auditor`, `Admin`; o `auth_token` legado é sempre Admin. AUTH-01 (22 out.): `Subscribe` lê episódios de todo o log com papel `Reader`.

### Memória cognitiva (capítulo 30)

- `heraclitus-activation` (ACT-R, aproximação de Petrov, atualização O(1), `top_k` por limite superior desde a v3.0.5); `heraclitus-manifold` (`H^a × S^b × E^c`); `heraclitus-distill` (feature opcional, emite `FactDerived` com proveniência total, nunca concorrente consigo mesmo).
- Não há integração de código com o NietzscheDB neste repositório; a única menção é um comentário de teste em `heraclitus-manifold`.

### Qualificação e verificação formal (capítulo 31)

- `docs/qualification/README.md` e `qa/qualification/`: planos `development`, `release-candidate`, `lab-preflight`, `government-production`. Automatizado: carga, crash-loop, corrupção, soak, restore, upgrade, SBOM e proveniência, fuzzing, doctor, monitor de egress. Exige laboratório: `power_loss`, `q5_node_loss`, `zero_egress`, `red_team` por outra equipe, soak de 168 h, DR, instalação e atualização air-gapped, runbooks executados por quem não os escreveu. Sem essas atestações, o plano governamental devolve `Unqualified` com código de saída 2. A pasta `qa/qualification/attestations/` contém só `README.md` e `example.json`.
- Publicação (v3.0.4): dois builds reprodutíveis e 40 ciclos de crash/restart no pacote extraído; pacotes `.deb`, `.rpm` e tarball.
- `lean/`: sete modelos Lean 4 (append-only, idempotência de aprovação, mapa denso, replay determinístico, HLC, Merkle, isolamento de tool call), sem `sorry` nem axiomas do projeto; o relatório marca `model_status=CHECKED` e mantém `status=NOT_VERIFIED` para a implementação Rust. `verus/` tem esboços para `hlc.rs` e `log.rs`.
- 2 309 testes anotados (`#[test]`/`#[tokio::test]`) nos crates e ferramentas, por contagem estática.
- Operação: `docs/runbooks/` com onze runbooks; `deploy/helm`, `deploy/compose.yaml`, `packaging/` (systemd), `windows/`, SDK Python, servidor MCP em Python.
- Não há PostgreSQL wire (SPEC-0090 continua roadmap).
