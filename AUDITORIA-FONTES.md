# Evidências da revisão dos fundamentos

Escopo entregue: `cap00.md` a `cap10.md`, em `outputs/HeraclitusDB-revisado`. Originais em D: não foram modificados por este agente. Consulta local em 1 de outubro de 2026. Base informada pelo coordenador: commit `e354a99c0651438981722600ddb5a0801a5c530d` do HeraclitusDB.

## Correções materiais

- Substituição de acusações a PostgreSQL e MongoDB por comparação de contratos de transação, retenção histórica, consulta e prova. MVCC não apresentado como histórico permanente, mas preservação em aplicações convencionais reconhecida.
- `Episode` real substitui `EventEnvelope`, `OperationalFact`, `BankingFact` e interfaces fictícias como referência de implementação. Modelos de domínio restantes identificados como exemplos didáticos.
- LSN representa ordem de admissão dentro de seu histórico. Não demonstra causalidade global, ocorrência no mundo ou efeito jurídico.
- HLC corrigido para milissegundos deslocados dezesseis bits, contador integrado, `observe` por máximo e ausência deliberada de teto de skew. Não atribuímos rejeição automática a quinhentos milissegundos.
- HRKL v6 corrigido para identidade lógica versus representação física. Registro RAW com cabeçalho de 24 bytes, cabeçalho de arquivo manual de 64 bytes. Removidos layout fictício `repr(C, packed)`, alinhamento universal de 4096 bytes e taxas não verificadas.
- Packing descrito como protocolo de publicação com reconferência da raiz. Coleta protege última geração verificada reconstruível. Índices e estruturas auxiliares não promovidos a log canônico.
- CRC e hash tratados como mecanismos de integridade que não atribuem intenção automaticamente. Permissões de leitura não tratadas como WORM físico.
- Encerramento do processo distinguido de perda de energia. Removidos mil testes executados e tempos de reinício não demonstrados. Recuperação de ativo distinguida de corrupção selada, que deve preservar evidência.
- Merkle corrigido para domínios, promoção de ímpares e contagem selada. Prova de inclusão exige raiz de referência; não comprova autoria, verdade de conteúdo, completude ou vigência sozinha.
- NietzscheDB comparado com limite de leitura. Removida afirmação universal de GPU obrigatória e episódio das 32 arestas sem relatório verificável. README local contém orientação CPU-only e toolchain nightly.
- Edição Rust 2021 distinguida de canal/versão do compilador. Removidos benchmarks promocionais e promessa de SIMD pelo simples formato de um laço.
- Caso contínuo padronizado `P-2026-001`, Pessoa A/Pessoa B. Convenção didática de corte exclusivo `lsn < n` explicitada. Cada capítulo inclui falha, exercício com resposta, figura referenciada e fontes.

## Código e documentação lidos

Todos os originais `D:/DEV/BOOK/HeraclitusDB/cap00.md` a `cap10.md`, `README.md` e `intro/01-prefacio.md`; diretrizes `01-como-escrever.md`, `02-exemplo.md`, `03-mais_coisas.md`, `05-nossos_padroes.md` de `D:/DEV/BOOK/editora-guidelines`.

- `D:/DEV/HeraclitusDB/crates/heraclitus-core/src/event.rs`, linhas 11–32 (`ProductPoint`), 76–110 (`Episode`, pais, validade e construtor).
- `D:/DEV/HeraclitusDB/crates/heraclitus-core/src/hlc.rs`, linhas 1–85 (layout, `now`, observação, desvio e premissas).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/mod.rs`, linhas 1–101 (fronteiras, invariantes e funcionalidades fora do módulo).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/raw.rs`, linhas 1–125 (layout e codec RAW), 751–806 (reparo condicionado e fechamento).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/header.rs`, linhas 1–93 (layout de arquivo, codificação manual).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/packer.rs`, linhas 1–100 (protocolo e contratos), 174–205 localizadas com rg (raízes reconferidas).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/gc.rs`, linhas 1–75 (última geração, pins, intervalo temporal).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/merkle.rs`, linhas 1–120 (domínios, contagem e acumulador); 140 e 244 localizadas com rg (fechamento e verificação).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/src/v6/canonical.rs`, linhas 1–75 (ordem, unidades, fonte única de codificação e tags).
- `D:/DEV/HeraclitusDB/crates/heraclitus-index-graph/src/lib.rs`, linhas 1–76 (direções e ancestrais); 148 e 224 localizadas com rg (View e pais).
- `D:/DEV/HeraclitusDB/crates/heraclitus-index-vector/src/lib.rs`, linhas 1–100 (estado derivado, limites e marcas de época); parâmetros restaurados localizados em 720–721.
- `D:/DEV/HeraclitusDB/crates/heraclitus-index-vector/benches/hnsw_search.rs`, linhas 1–45 (corpus sintético e tarefa de benchmark, sem execução).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/tests/bitrot_nao_trunca.rs`, linhas 1–90 (regressão selada e cauda ativa).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/tests/hrkl_v6_crash.rs`, linhas 1–50 (escopo de injeção, sem execução).
- `D:/DEV/HeraclitusDB/crates/heraclitus-log/examples/crash_writer_v6.rs`, linhas 1–45 (harness, sem execução).
- `D:/DEV/HeraclitusDB/Cargo.toml`, linhas 1–70; `heraclitus-gpu` em 17 e `edition` em 57.
- `D:/DEV/HeraclitusDB/README.md`, seção inicial de posicionamento; `docs/md/SPEC-new/STATUS.md`, linhas 1–60 (propostas, atualizações e necessidade de confronto).
- `D:/DEV/NietzscheDB/README.md`, trechos localizados com rg em 168, 1938 e 2095; `rust-toolchain.toml`, linha 2; `Cargo.toml`, consulta local sem análise integral do projeto.

## Fragmento semântico e figuras

`work/graphify-out/.graphify_chunk_01.json` contém 55 nós e 42 arestas EXTRACTED de menção explícita. Os textos originais são tratados como fontes de alegações do autor, não como prova do código. `source_file` mantém os caminhos absolutos originais. Não foram inferidas chamadas, relações causais novas ou incidentes factuais. Zero hyperedges. Contagens de tokens não medidas, mantidas em zero.

`work/diagramas-01.json` contém onze diagramas para geração PNG e SVG pelo coordenador, com legendas correspondentes às imagens Markdown dos capítulos. Este agente não gerou nem inspecionou os arquivos gráficos finais.

## Verificação editorial e limitações

Checagem local de existência dos onze arquivos, mínimo de palavras, títulos sem dois pontos ou numeração, profundidade máxima de títulos, exemplos abaixo de vinte linhas e referência correspondente à figura. Esta revisão não executou builds, benchmarks, recuperação de energia, provas HRKL ou integração administrativa. A fonte principal é código lido, não cache graphify. Documentação PostgreSQL oficial acrescentada por referência verificada pelo coordenador.

| Arquivo | Palavras por tokens separados por espaço |
|---|---|
| cap00.md | 2201 |
| cap01.md | 2197 |
| cap02.md | 2113 |
| cap03.md | 2142 |
| cap04.md | 2055 |
| cap05.md | 2062 |
| cap06.md | 2154 |
| cap07.md | 2225 |
| cap08.md | 2154 |
| cap09.md | 2181 |
| cap10.md | 2361 |


---

# Evidências da faixa 11–20

As fontes abaixo foram consultadas por leitura ou busca textual no checkout local. Não foram executados testes do produto, benchmarks, assinaturas, instalação de serviços, decifragem ou reprocessamento. Contagens usam tokens separados por espaço; incluem pequenos códigos e referências. O caso P-2026-001 é sintético.

## HeraclitusDB

Revisão de referência informada pelo coordenador e usada nos links e descrição editorial: e354a99c0651438981722600ddb5a0801a5c530d.

- `D:/DEV/HeraclitusDB/crates/heraclitus-raft/src/consensus.rs` linhas 71–82, 177–240, 299–355, 373–544 e referências 759, 1199, 1290–1358 — armazenamento em memória versus máquina durável, applied/membership, snapshot e testes de recuperação existentes. Não se afirmou execução desses testes.
- `D:/DEV/HeraclitusDB/crates/heraclitus-raft/src/durable.rs` linhas 49–54 e 181 — FileRaftLog, distinção da alternativa em memória.
- `D:/DEV/HeraclitusDB/crates/heraclitus-query/src/gql.pest` linhas 1–85 — subconjunto MATCH, WHERE, AS OF, REQUIRE, FUSE; corrigido mapa de propriedades no MATCH original e fronteira de sintaxe.
- `D:/DEV/HeraclitusDB/crates/heraclitus-query/src/backend.rs` linhas 752–770, 909 e 1659–1663 — AS OF LSN n exclusivo lsn<n; não equivale tempo de validade.
- `D:/DEV/HeraclitusDB/crates/heraclitus-query/src/ast.rs` linhas 111–114 — valid time ortogonal ao corte transacional.
- `D:/DEV/HeraclitusDB/crates/heraclitus-views/src/lib.rs` linhas 76–85, 118–145, 201–219, 253–305 e 565–681 — conteúdo+watermark, snapshot autoridade, reinício vazio força replay. Removidos ViewCoordinator/read_at_least e comando CLI não comprovados do original.
- `D:/DEV/HeraclitusDB/crates/heraclitus-retrieval/src/lib.rs` linhas 1–49, 142–182, 255–264 e 282–305 — ANN/BM25/activation, RRF k60, duplicatas por ranking e desempate; corrigido resultado perfeito e equivalência relevância/verdade.
- `D:/DEV/HeraclitusDB/crates/heraclitus-analytics/src/lib.rs` linhas 1–18, 65–140 e 191–210 — tabela events materializada Arrow, budgets, colunas reais, AS OF exclusivo. Removidos SQL de schema inventado, 300ms e impacto zero.
- `D:/DEV/HeraclitusDB/crates/heraclitus-analytics/src/flight.rs` linhas 1–20, 101–130 — IPC data plane, tickets, gRPC completo declarado próximo passo; não vendido como Flight completo de produção.
- `D:/DEV/HeraclitusDB/crates/hume-ir/src/lib.rs` linhas 1–110 e 185 — SSA linear, tipos e enum Op reais; comentário antigo de ausência JIT confrontado com jit.rs.
- `D:/DEV/HeraclitusDB/crates/hume-ir/src/jit.rs` linhas 1–45 e referências 109–186 — Cranelift feature jit, retorno Bool, n_columns/column_schema/module; não se afirmou integração universal.
- `D:/DEV/HeraclitusDB/crates/hume-ir/src/passes.rs` linhas 9,92,205 e `crates/hume-kernel/src/lib.rs`, `memory.rs`, `vector.rs`, `selection.rs` — primitivas e verificação; removida enum Instruction inexistente e limite teórico do silício.
- `D:/DEV/HeraclitusDB/docs/md/SPEC-new/STATUS.md` linhas 1–35 — propostas versus código, documento envelhece; código priorizado sobre alegações de SPEC.

## Forge consultado localmente

Sem hash Git fixado nesta faixa. Nenhuma inferência foi feita de que o checkout equivale ao Agent-Atack-Heraclitus-2.0 remoto. Descrições e fontes do Forge são expressamente consulta local.

- `D:/DEV/Heraclitus-Forge/INTEGRATION_CONTRACT.md` linhas 1–80 — envelope, versões, fotografia privada, HMAC, idempotência SHA256(source+lsn+fact_id), ACK antes checkpoint, origem attrs.producer, TLS/mTLS e dry-run.
- `D:/DEV/Heraclitus-Forge/README.md` linhas 46–90 e 228–303 — publisher.pub, schema, ingest começa fim, --from-start, identidades obrigatórias, quarentena obrigatória, configuração e teste opt-in.
- `D:/DEV/Heraclitus-Forge/bridge.py` linhas 225–254, 316–318, 365, 949–952, 989–1062 — HMAC sujeito/sessão, produtor, validação, append e deduplicação.
- `D:/DEV/Heraclitus-Forge/rust/src/hfb2.rs` linhas 1–62,85–119,259–284 — identidades estruturais, HFB2, CRC e domínio folha; integridade depois captura não detecta por si adulteração anterior na fonte.
- `D:/DEV/Heraclitus-Forge/forge_sign.py` linhas 1–42,65–77,188–231,250–281 e `rust/src/hcx.rs` linhas 18–79,140–153 — Ed25519, publisher.key fora repo não prova HSM, symlink/assinatura raiz/digest.
- `D:/DEV/Heraclitus-Forge/tools/forge_inventory.py` linhas 1–40 — classificação conservadora, binários demo versus produção; existência ferramenta não prova bloqueio universal do serviço.
- `D:/DEV/Heraclitus-Forge/rust/crates/heraclitus-security-schema/schema/security_event.proto` linhas 1–90 — JSON atual, contrato proto sem codegen, paridade, enums efetivos e presença optional. Corrigida mensagem protobuf original inventada e null automático.
- `D:/DEV/Heraclitus-Forge/rust/src/quarantine.rs` linhas 1–45 — XChaCha20Poly1305, AAD, envelope v2/kid e compatibilidade v1, limite leitura linha 8MiB. Removida garantia zero perda; chaves/retention/reprocessamento limitados.
- `D:/DEV/Heraclitus-Forge/rust/src/bin/ingest.rs` linhas 1–35 — ingest real versus demo destrutiva, checkpoint depois disco, linha completa, rotação.
- `D:/DEV/Heraclitus-Forge/windows/forge-ingest-service.ps1` linhas 1–60 — ações/parâmetros reais, conta virtual e localização binário. Corrigido -Db inventado; conta não prova proibição spawn nem isolamento universal.

## Arquivos originais e grafo

Lidos D:/DEV/BOOK/HeraclitusDB/cap11.md até cap20.md integralmente; fragmento extrai relações documentais, não verdade técnica. Nós AS OF conceitos de validade foram removidos da extração quando não explícitos no original. Diretrizes 01-como-escrever,02-exemplo,03-mais_coisas,05-nossos_padroes consultadas. Todos capítulos possuem figura introduzida/interpretada, exercício solucionado, headings até ### sem dois pontos, exemplos <20 linhas e fontes delimitadas.

## Contagens

| Arquivo | Palavras aproximadas |
| --- | --- |
| cap11.md | 2129 |
| cap12.md | 2224 |
| cap13.md | 2141 |
| cap14.md | 2023 |
| cap15.md | 2031 |
| cap16.md | 2061 |
| cap17.md | 2032 |
| cap18.md | 2033 |
| cap19.md | 2105 |
| cap20.md | 2219 |


---

# Evidências da revisão dos capítulos 21–30

Consulta local em 1 de outubro de 2026. Fontes de código lidas sem execução de ataques. Nenhum arquivo em D: foi editado por esta tarefa delegada. Saídas escritas em `outputs/HeraclitusDB-revisado` no workspace compartilhado.

## Versões de referência

- HeraclitusDB `e354a99c0651438981722600ddb5a0801a5c530d`.
- Agent-Atack-Heraclitus-2.0 `11ac5b834560351e3416f0caf89f4d258527201b`.
- Livros e diretrizes lidos nos caminhos fornecidos pelo usuário. Diretrizes 01,02,03,05 adotadas para motivação, headings, figuras e trechos pequenos.

## Contagens finais

Contagem por tokens separados por espaços, incluindo headings e fontes. Cada capítulo contém prosa própria, problema inicial, explicação da figura, exemplos e contraexemplos, falhas, exercício e solução comentada. Nenhum trecho de código chega a20linhas.

| Arquivo | Palavras |
|---|---|
| cap21.md | 2105 |
| cap22.md | 2067 |
| cap23.md | 2828 |
| cap24.md | 2084 |
| cap25.md | 2039 |
| cap26.md | 2061 |
| cap27.md | 2234 |
| cap28.md | 2171 |
| cap29.md | 2173 |
| cap30.md | 2281 |
| Total | 22043 |

## Fontes e decisões técnicas

`D:/DEV/Agent-Atack-Heraclitus-2.0/docs/ATTACK_MATRIX.md` separa smoke e janela controlada, limita provas diagnósticas e define catálogo. `config/attack-families.json` fornece28famílias reais e a exigência de oracle tipado em três arenas novas. Todas28 estão explicadas com IDs corretos no cap23. Não foi executada nenhuma campanha; não existem alegações de que todas resistiram.

`src/heraclitus_attack/models.py:36` define Verdict. `coordinator.py:239–270` usa confirmation_runs e interseção de pares oracle/fingerprint; repete o executor e não demonstra por si só restauração de fixture. Caps21–22 distinguem regra de arenas novas da implementação de repetição tipada. `oracles.py:202` é UpstreamEffectOracle; seus contadores medem efeito. `tests/test_coordinator_oracles.py:191–244` exercita promoção tripla, instabilidade e ausência de fingerprint. Foram lidos testes, não executados.

`D:/DEV/HeraclitusDB/crates/heraclitus-agent-gateway/src/gateway.rs:1–34` documenta modos e impossibilidade de prometer ausência de bypass por código isolado. Linhas115–127derivam recurso do upstream;138–154identidade OIDC;158–177validam JSON e retiram Authorization do encaminhamento. `heraclitus-agent/src/config.rs:208` defineObserve/Shadow/Enforce;490 exige flag de bypass em produção, sem que isso constitua prova independente de topologia. Cap24 não promete captura integral de chain-of-thought ou identidade binária comprovada do modelo remoto.

`heraclitus-sentinel/README.md:1–14` normalização/fila/recuperação/cursor;16–32baseline/correlação;34–44backend host-supplied/investigação;46–61política/executores host-supplied/dryrun;117–123tentativa durável e estado ambíguo sem retry;134–140credenciais e autonomia ainda dependem qualificação. Cap25 distingue fundações reais de operação universal pronta, não usa números fictícios SOC/98%.

`heraclitus-compliance/src/signer.rs:213–229` Pkcs11Signer retorna Unsupported; existe fronteira de integração, não backend HSM homologado. `docs/md/SPEC-new/STATUS.md:13–102` nota30ago2026 substitui conclusões anteriores sobre TSA.89–98declara âncoras ICP-Brasil ausentes e interoperabilidade ACT não provada;32–44integração SecureTsaClient/reverificação;46–72revogação/CRLs/guardoff. Cap26 distingue integridade, identidade, tempo, conteúdo e avaliação jurídica. LGPD oficial foi verificada pelo coordenador raiz e referenciada com escopo prudente, sem conformidade automática.

`heraclitus-server/src/trusted_admin.rs:1–7` explicita invariantes pretendidos;175–231tipos estados/intenção/token;291–306mapas em memória;311–375validate;424–435create_execution_token recebe LSN e não verifica persistência. `engine.rs:674` instancia new e798exibe getter. Busca execute_admin em server/src encontrou somente comentário no trusted_admin.rs232, sem caminho end-to-end. Cap27 apresenta fundação existente e protocolo proposto de piloto, não enforcement administrativo universal. Campo signature de aprovação opcional, política padrão permite autoaprovação;strictfour-eyes existe mas precisa ser escolhido.

`heraclitus-views/src/lib.rs:1–22` descreve replay e checkpoints;70–97contrato deterministic/statehash;170–183apply. Caps28–29 distinguem API CRUD e semântica física, concorrência e efeito externo; integraçãoNietzscheDB é proposta conceitual. Não foi examinada implementação do NietzscheDB; não se alega reconstrução instantânea/bitabit de cognição probabilística. Cap30 conecta contratos a qualificação/backup/restore e ao laboratório offline criado pelo coordenador como cap31.

## Correções editoriais de alto impacto

- Removidas alegações de implantação AGU/STF,40ataques/100%/4ms sem evidência.
- Corrigido catálogo inventado de cap23 paraT,D,C,A,L,P,R,S reais.
- Hash não chamado de assinatura;assinatura e histórico não tratados como prova de verdade material.
- CRUD permanece compatível por camada de aplicação;benefícios/custos e conflitos são discutidos.
- Propostas e componentes parciais não são vendidos como produção certificada.
- Exemplo contínuo exclusivamente sintéticoP-2026-001.

## Artefatos

- `work/diagramas-03.json` possui10planos, de5a6nós, arestas consecutivas. O coordenador geraPNG/SVG; legendas correspondem ao Markdown.
- `work/graphify-out/.graphify_chunk_03.json` captura52nós,43arestas,1hiperaresta. As relações extraídas representam referências textuais do manuscrito original, não verdade de implementação. Relação institucional ficaAMBIGUOUS;inferências marcadas separadamente.
- Lint simples verificou capítulos≥2000palavras, headings até###sem dois-pontos e códigos<20linhas.

## Limitações

Não foram executados ataques, benchmarks, servidores ou validação institucional. Fontes com notas históricas foram interpretadas com atualizações posteriores, evitando repetir estados superados. Os exemplos de pseudocódigo explicitamente não representam APIs publicadas. Diagramas serão gerados e verificados pelo coordenador; sua existência ainda não foi verificada por este agente.


---

# Contexto histórico e vocabulário técnico

As novas passagens incluem contexto e vocabulário em todos os 32 capítulos. Biografias breves apresentam função, contribuição e ligação com o tema. As fontes históricas ficam junto das passagens, com acesso em 1 out. 2026. Filosofia é identificada como analogia didática; não são atribuídos protocolos de software aos filósofos nem origem oficial de nomes sem evidência.

Fontes consultadas incluem a Stanford Encyclopedia of Philosophy para Heráclito, Nietzsche e Hume; artigos de Codd (1970), Lamport (1978), Diffie e Hellman (1976), Ongaro e Ousterhout (2014) e Malkov e Yashunin (2016); a tese de Merkle (1979); a tese de Fielding (2000); o livro temporal de Snodgrass (1999); registro de contribuição de Hoare no projeto Rust; referência biográfica de Gray na ACM; arquivo de Turing; trabalho de Robertson e Zaragoza sobre relevância; e especificação de Apache Arrow. URLs e escopo de cada contribuição estão nos capítulos correspondentes.

As analogias de pasta, ficha, lançamentos e percurso do processo são construções didáticas do livro. Não apresentam uma genealogia institucional comprovada nem determinam requisitos jurídicos. Os vocabulários explicam conceitos sem atribuir ao HeraclitusDB implementação adicional de Raft, REST, bitemporalidade integral ou certificação criptográfica.


---
