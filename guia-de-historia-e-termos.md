# Guia de personagens, história e termos técnicos

Este arquivo é um índice auxiliar de estudo. As explicações completas e as referências estão integradas aos capítulos. Não acrescentar este guia à sequência como um capítulo adicional.

## Personagens da narrativa

O elenco é formado por Esmyke, Velho Satanico, Gotardo, Fred motinha e Kleber Giordani. A equipe e suas histórias são fictícias. As pessoas históricas da seção seguinte apresentam ideias e contribuições reais, com referências nos capítulos.

| Personagem | Papel na história | O que ajuda a perguntar |
|---|---|---|
| Esmyke | Engenharia de sistemas | Quais entradas, regras e fronteiras produzem este resultado? |
| Velho Satanico | Administração do banco de dados | O que acontece depois da falha e como retomamos o trabalho? |
| Gotardo | Protocolo e atendimento do processo fictício | Como a regra funciona nas exceções e para quem espera atendimento? |
| Fred motinha | Análise de sistemas | O que esta tecnologia resolve e o que ainda preciso entender? |
| Kleber Giordani | Segurança e análise de evidências | Que evidência sustenta a afirmação e como testar a fronteira? |

O fio condutor é o processo sintético `P-2026-001`; seus beneficiários são identificados como `Pessoa A` e `Pessoa B`. Esses rótulos permanecem nos exemplos e nos diagramas para permitir comparação com o laboratório. O prefácio apresenta os cinco personagens; os capítulos desenvolvem as situações e suas consequências. Os diálogos são ficcionais.

## Pessoas e suas contribuições

| Pessoa | Atuação e contribuição relevante | Apresentação no livro |
|---|---|---|
| Heráclito | Filósofo grego de Éfeso; mudança, identidade e relação entre opostos | [Texto e referências](cap00.md) |
| Edgar Frank Codd | Matemático e pesquisador; modelo relacional e independência dos dados | [Texto e referências](cap01.md) |
| Friedrich Nietzsche | Filósofo e filólogo; crítica de valores, interpretação e usos da história | [Texto e referências](cap02.md) |
| Leslie Lamport | Cientista da computação; ordem lógica em sistemas distribuídos | [Texto e referências](cap05.md) |
| David Hume | Filósofo e historiador; experiência, indução e inferência causal | [Texto e referências](cap07.md) |
| Jim Gray | Cientista da computação; processamento transacional e recuperação | [Texto e referências](cap08.md) |
| Ralph Merkle | Pesquisador de criptografia; autenticação e árvores de hashes | [Texto e referências](cap09.md) |
| Diego Ongaro | Pesquisador; desenvolvimento e explicação do algoritmo Raft | [Texto e referências](cap11.md) |
| John Ousterhout | Professor e pesquisador de sistemas; coautor do trabalho sobre Raft | [Texto e referências](cap11.md) |
| Richard T. Snodgrass | Pesquisador; bancos temporais e aplicações orientadas ao tempo | [Texto e referências](cap12.md) |
| Stephen Robertson | Pesquisador de recuperação de informação; modelos de relevância | [Texto e referências](cap14.md) |
| Hugo Zaragoza | Pesquisador de recuperação de informação; exposição da família BM25 | [Texto e referências](cap14.md) |
| Yury Malkov | Pesquisador e autor; busca aproximada em grafos HNSW | [Texto e referências](cap14.md) |
| Dmitry Yashunin | Pesquisador e autor; busca aproximada em grafos HNSW | [Texto e referências](cap14.md) |
| Graydon Hoare | Programador; projeto e implementação inicial da linguagem Rust | [Texto e referências](cap16.md) |
| Whitfield Diffie | Pesquisador de criptografia; contribuição à criptografia de chave pública | [Texto e referências](cap18.md) |
| Martin Hellman | Pesquisador de criptografia; contribuição à criptografia de chave pública | [Texto e referências](cap18.md) |
| Alan Turing | Matemático; fundamentos da computação e avaliação de inteligência em máquinas | [Texto e referências](cap21.md) |
| Roy Thomas Fielding | Pesquisador e engenheiro; arquitetura da Web e estilo REST | [Texto e referências](cap28.md) |

## Vocabulário por tema

Cada passagem define os conceitos em português e os relaciona ao processo fictício. A lista a seguir é um roteiro para localizar essas explicações; nomes de algoritmos e siglas devem ser lidos conforme o contrato apresentado no capítulo.

### Preserve a história antes de calcular o estado

[Explicação no capítulo](cap00.md). estado, evento, log, projeção, canônico.

### Compare bancos pelo contrato que precisam cumprir

[Explicação no capítulo](cap01.md). transação, ACID, modelo documental, grafo, chave, índice.

### Integre memória adaptativa e preservação histórica

[Explicação no capítulo](cap02.md). vetor, adaptativa, histórica, embedding.

### Corrija informações sem apagar o que foi registrado

[Explicação no capítulo](cap03.md). Retificação, Supersessão, Proveniência, Validade, registro.

### Conheça o HRKL v6 sem confundir história e arquivo

[Explicação no capítulo](cap04.md). Serializar, Desserializar, cabeçalho, carga útil, segmento, offset, checksum, CRC, payload.

### Ordene registros sem inventar causalidade global

[Explicação no capítulo](cap05.md). LSN, HLC, contador lógico, relógio de parede, Log Sequence Number, Hybrid Logical Clock.

### Reconstrua o estado com eventos e projeções

[Explicação no capítulo](cap06.md). Determinismo, snapshot, checkpoint, Replay, reducer.

### Registre dependências sem confundir declaração e causa

[Explicação no capítulo](cap07.md). nó, aresta, DAG, pai, Directed Acyclic Graph.

### Recupere falhas sem destruir a evidência

[Explicação no capítulo](cap08.md). buffer, sincronização, Recuperação, prefixo válido, Flush.

### Verifique inclusão com uma raiz de confiança

[Explicação no capítulo](cap09.md). folha, nó interno, raiz, prova de inclusão, colisão, Hash.

### Escolha CPU e GPU com medidas reproduzíveis

[Explicação no capítulo](cap10.md). CPU, GPU, SIMD, Latência, vazão, percentil, benchmark.

### Consistência que pode ser explicada e verificada

[Explicação no capítulo](cap11.md). réplica, Consistência, Consistência eventual, Linearizabilidade, quorum, máquina de estados replicada.

### Consultar o passado com cortes temporais explícitos

[Explicação no capítulo](cap12.md). Tempo válido, Tempo de registro, Bitemporalidade, corte, intervalo semiaberto.

### Projeções que podem ser reconstruídas com segurança

[Explicação no capítulo](cap13.md). visão materializada, cache, invalidação, Defasagem, watermark.

### Recuperação multimodal sem confundir relevância com verdade

[Explicação no capítulo](cap14.md). BM25, ANN, HNSW, RRF, reclassificação, Approximate Nearest Neighbor, Hierarchical Navigable Small World, Reciprocal Rank Fusion.

### Análises sobre o histórico com orçamento de recursos

[Explicação no capítulo](cap15.md). OLTP, OLAP, layout colunar, IPC, Parquet, Zero-copy, Online Transaction Processing, Online Analytical Processing, batch.

### Hume e a execução de expressões sobre colunas

[Explicação no capítulo](cap16.md). AST, IR, JIT, ABI, Abstract Syntax Tree, Intermediate Representation, Just-In-Time, Application Binary Interface.

### Da observação na borda ao fato recebido pelo servidor

[Explicação no capítulo](cap17.md). envelope, UUID, Idempotência, Edge, Universally Unique Identifier.

### Conectores assinados e a administração da confiança

[Explicação no capítulo](cap18.md). assinatura digital, HMAC, AEAD, nonce, Rotação de chaves, Hash-based Message Authentication Code, Authenticated Encryption with Associated Data.

### Normalização de eventos e quarentena de observações desconhecidas

[Explicação no capítulo](cap19.md). esquema, parser, enum, Validação sintática, validação semântica, Quarentena, valor desconhecido, Canonicalização, schema.

### Operar a ingestão como serviço e recuperar seu progresso

[Explicação no capítulo](cap20.md). jitter, Backpressure, outbox, CDC, At-least-once, exactly-once, Retry, Backoff, Change Data Capture.

### Testes adversariais com agentes e resultados verificáveis

[Explicação no capítulo](cap21.md). agente, oráculo de teste, invariante, hipótese adversarial, PASS, FAIL, INCONCLUSIVE.

### A Arena e os limites de um laboratório confiável

[Explicação no capítulo](cap22.md). seed, sandbox, artefato, harness, Reprodução, fixture.

### Um catálogo de hipóteses para testar invariantes

[Explicação no capítulo](cap23.md). ataque de repetição, TOCTOU, Exaustão de recursos, limite de orçamento, replay attack, Time Of Check To Time Of Use.

### Governar chamadas de ferramentas com evidência

[Explicação no capítulo](cap24.md). gateway, política, capability, Escopo, Fail-closed, Shadow mode, recibo de execução, policy.

### Do evento ao incidente com o Sentinel

[Explicação no capítulo](cap25.md). Telemetria, Correlação, alerta, incidente, falso positivo, playbook, Escalonamento, Contenção, remediação.

### Integridade criptográfica e confiança institucional

[Explicação no capítulo](cap26.md). PKI, certificado, HSM, TSA, âncora de confiança, Revogação, ICP-Brasil, Public Key Infrastructure, Hardware Security Module, Time-Stamping Authority.

### Um estudo de caso simulado de auditoria pública

[Explicação no capítulo](cap27.md). Auditoria, Rastreabilidade, trilha de auditoria, Retenção, Minimização, Anonimização, pseudonimização, Dado sintético, Accountability.

### Usar uma API CRUD sem perder o histórico

[Explicação no capítulo](cap28.md). CRUD, recurso, HTTP, endpoint, idempotente, Exclusão lógica, remoção física, Create, Read, Update, Delete, Hypertext Transfer Protocol.

### Integrar memória cognitiva sem transformar hipótese em fato

[Explicação no capítulo](cap29.md). cognitivo, hipótese, observação, fato, Deriva, Versão do modelo, referência de evidência, embedding, drift.

### Qualificar uma plataforma que conserva a história

[Explicação no capítulo](cap30.md). critério de aceitação, SLI, SLO, RPO, RTO, Backup, restauração, Service Level Indicator, Service Level Objective, Recovery Point Objective, Recovery Time Objective.

### Reconstrua uma história e verifique uma prova no laboratório

[Explicação no capítulo](cap31.md). JSON, JSONL, CLI, argumento, SHA-256, Hexadecimal, assertiva, JavaScript Object Notation, Command-Line Interface.
