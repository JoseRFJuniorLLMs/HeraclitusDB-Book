# Apêndice A — Linha do tempo técnica documentada


| Data | Marco | Evidência |
|---|---|---|
| 2 jun. 2025 | Criação da EVA ("Entidade Virtual de Apoio"), conforme o README do EVA-Mind | Repositório EVA-Mind |
| 13 ago. 2026 | Publicação da linha Rust | `bc65cec8` |
| 13 ago. 2026 | Repositório público e documentação | `33852d73` |
| 15 ago. 2026 | Medição CPU/GPU: GPU 5× mais lenta abaixo do limiar | `2d9e821e` |
| 15–17 ago. 2026 | Decisão de produto sobre HUME/DataFusion | `2b149269`, `ebbb5076` |
| 17–18 ago. 2026 | Investigação do append O(n²) e redução do segmento | `ae746962`, `da134ef9` |
| 25 ago. 2026 | HRKL v6 como formato padrão e migração | `f5728cc7`, `9f80e4e5` |
| 16 set. 2026 | Release v3.0.0 | `d96d9d3e` |
| 18 set. 2026 | Especificações GOV-BR e correções | `9ec8167f`, `2bbaf4b0`, `ef662455` |
| 1 out. 2026 | Firewall documental contra prompt injection | `c5b3b10c` |
| 2–4 out. 2026 | Auditoria de log, índices, views e operações | `cda5ba5e`, `917732c5`, `8d3d78d0` |
| 18 out. 2026 | Release v3.0.2, com correções de auditoria | `16c84dc4` |
| 19 out. 2026 | Release v3.0.3, regressão de latência gRPC e cauda do log | `a4b638f4` |
| 26 out. 2026 | Release v3.0.6: external-intent, cadeia de fornecimento, teto de memória, Raft em streaming | `51aa95e4` |
| 31 dez. 2026 | Carga de 20M empaca em ~7,3M registros: índices em RAM (~880 bytes/registro) estouram a memória | Relatório de carga de 31/12/2026 |
| 31 dez. 2026 | Correção dos índices em disco (branch `fix/indices-em-disco`, PR #52; issue #49) | PR #52 |
| 31 dez. 2026 | Carga concluída: 20.000.000 de registros, RAM do servidor 0,87–1,20 GB, sobrevivendo a `kill -9` e reinícios sem perda nem duplicação | Relatório de carga de 31/12/2026 |
| 31 dez. 2026 | Fila de testes: exportação Parquet/Iceberg/Delta verificada em 20.000.000 de linhas; grafo, auditor, forense e Raft com 3 nós exercitados; limite registrado de RAM com busca+grafo+SOC+agente juntos no replay das views | Relatório de carga de 31/12/2026 |
| 1 jan. 2027 | Auditoria recursiva de código: ~348 iterações de leitura sobre os 41 membros do workspace | Relatório de auditoria recursiva de 01/01/2027 |
| 1 jan. 2027 | Cada achado testado para reproduzir antes de corrigir: ~48 defeitos reproduzidos e corrigidos; 4 não reproduzidos, não corrigidos | PR #52 |
| 1 jan. 2027 | Issue #53 criada com tudo o que não foi corrigido/provado, incluindo os 4 grandes defeitos provados e pendentes: orçamento global de memória, compactação de segmentos, autenticação de nós Raft, manifesto de backup assinado | Issue #53 |
| 1 jan. 2027 | Carontes consolidado na arquitetura v4: ponte de entrada HTTP/PostgreSQL (outbox transacional com trigger, fila persistente com fsync) entre os 41 membros | Apêndice D; capítulo 15 (primeira metade) |
| 1 jan. 2027 | Versão 4.1.0: merge da branch corrigida na main; 4.2.0 reservada para depois da correção dos 4 grandes defeitos da issue #53 | Merge na main, 01/01/2027 |
