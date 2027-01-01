# Apêndice C — Fontes primárias


- [HeraclitusDB — código e histórico](https://github.com/JoseRFJuniorLLMs/HeraclitusDB)
- [NietzscheDB — manifesto e arquitetura](https://github.com/JoseRFJuniorLLMs/NietzscheDB)
- [MachiavelliDB — arquitetura e estado](https://github.com/JoseRFJuniorLLMs/MachiavelliDB)
- [CarolinaDB — especificações e estado](https://github.com/JoseRFJuniorLLMs/CarolinaDB)
- [EVA-Mind — arquitetura da EVA](https://github.com/JoseRFJuniorLLMs/EVA-Mind)
- [NeuralIA — navegador](https://github.com/JoseRFJuniorLLMs/NeuralIA)
- Relatório da carga de 20.000.000 de registros e da fila de testes, 31/12/2026 (números citados com ambiente e método nos capítulos 24 e 26).
- Relatório da auditoria recursiva de código, 01/01/2027 (~348 iterações, 41 membros; ~48 defeitos reproduzidos e corrigidos).
- Issue #53 do HeraclitusDB — tudo o que não foi corrigido/provado, incluindo os quatro grandes defeitos pendentes.

**Regra editorial final:** a narrativa pode ser literária; as afirmações técnicas precisam continuar verificáveis. Não apresentar projeto futuro como produto concluído, benchmark como prova universal, README como auditoria independente, estudo simulado como implantação real, nem diálogo reconstruído como transcrição literal.

## Referências técnicas primárias

- RFC 9162 — Certificate Transparency Version 2.0 (árvores de Merkle e provas de inclusão).
- RFC 3161 — Internet X.509 Public Key Infrastructure Time-Stamp Protocol.
- Ongaro & Ousterhout, *In Search of an Understandable Consensus Algorithm* (Raft), USENIX ATC 2014.
- Malkov & Yashunin, *Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs* (HNSW), 2016.
- Robertson & Zaragoza, *The Probabilistic Relevance Framework: BM25 and Beyond*, 2009.
- Bender et al., trabalhos sobre Bε-trees e árvores de escrita otimizada.
- RFC 8439 — ChaCha20 and Poly1305 for IETF Protocols.
- Documentação do PostgreSQL: triggers, transactional outbox e recuperação (WAL/MVCC).
- Apache Arrow e Apache DataFusion: formatos colunares e motor de consulta.
- The Rust Programming Language (livro oficial) e documentação de `cargo`/features.
- Repositórios do autor com versão e commit citados no texto: HeraclitusDB v4.1.0 (`983eba5` na `v4/linux-only`, `1d03d62` na `main`), PR #52 e issue #53.

## Ensaios e rascunhos de ideias (LinkedIn)

Entre 2023 e 2026 o autor publicou cerca de 250 ensaios, de 2018 a 2026 no LinkedIn. Os que originaram perguntas arquiteturais do ecossistema — HeraclitusDB, compactação LSM, Arrow, fusão de rankings, memória da EVA, NeuralIA, NietzscheDB e geometria, soberania digital — são narrados no capítulo memorial, como origem, não como evidência. Ensaio não é evidência de implementação nem resultado matemático provado: os textos especulativos (Riemann, Erdős, Penrose/Hameroff, driver de NPU, "morte ao Postgres" como provocação) e os fora de escopo ficam registrados como o que são. Duplicidades de publicação foram citadas uma única vez.
