# HeraclitusDB — v1.2.0

Esta edição amplia o manuscrito com verificação formal e mantém a separação entre demonstração matemática, implementação, teste e evidência operacional.

## Destaques

- novo capítulo **Prove invariantes antes de confiar neles com Lean 4**;
- exemplos formais executáveis em `formal/`, verificados com `lake build`;
- formalização didática de append-only, corte temporal `AS OF`, replay determinístico e `DENY` sem efeito upstream;
- discussão explícita da lacuna de refinamento entre modelo Lean e implementação Rust;
- integração editorial das POCs **STF** e **LABRA-AGU** como estudos técnicos relacionados, sem alegação de implantação, homologação ou endosso institucional;
- novo diagrama de verificação formal;
- índice, sumário, estrutura da obra, guia de termos e composição editorial sincronizados.

## Escopo editorial

A v1.2.0 possui **33 unidades de leitura**, sendo **32 capítulos e um laboratório complementar**, e aproximadamente **81.080 palavras** nos arquivos `cap*.md`.

O capítulo Lean foi inserido na **Parte III — Engenharia sem ilusão**, depois da prova de inclusão Merkle e antes do capítulo de CPU/GPU.

## Artefatos

A release publica:

- `book.pdf`;
- `book.epub`;
- `SHA256SUMS.txt`.

Os artefatos são reconstruídos automaticamente a partir de `COMPOSICAO-EDITORIAL.json`. O pipeline também recompila os exemplos Lean antes da publicação.

Pipeline de release: Lean, PDF, EPUB e checksums validados antes da publicação.

Workflow de publicação corrigido e redisparado com validação Lean obrigatória.

Módulo raiz Lean adicionado para validar a biblioteca formal da edição.
