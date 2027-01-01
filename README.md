# HeraclitusDB — O banco que não esquece

Manuscrito em 31 capítulos e um laboratório complementar, com um apêndice técnico de arquitetura e catálogo dos crates do workspace. A voz narrativa usa personagens recorrentes, humor de trabalho e termos em inglês explicados em português. O conteúdo conserva contexto histórico, diagramas e exercícios comentados. A revisão segue as orientações editoriais fornecidas em `editora-guidelines`.

## Livro completo

As edições PDF e EPUB estão sendo regeneradas pela automação GitHub Actions a partir da composição atual, incluindo o apêndice técnico e as alterações narrativas de Carontes. A automação registra os hashes em `SHA256SUMS.txt`; a validação editorial e a inspeção final dos artefatos devem ser conferidas após a execução. A revisão narrativa de 26 out. 2026 está nos capítulos Markdown e nessas edições locais. O manuscrito é uma edição de trabalho e não representa aprovação ou composição oficial da editora.

A [release v1.1.0](https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book/releases/tag/v1.1.0) é a publicação anterior e antecede esta revisão narrativa local. Os arquivos Word da release v1.0.0 também pertencem à versão anterior.

A divisão temática está em [Estrutura da obra](ESTRUTURA-DA-OBRA.md). Os títulos foram revistos para explicar contratos e limites; o caso AGU/STF é uma simulação, sem atribuição de implantação institucional não demonstrada.

## Organização dos arquivos

Os capítulos estão em `cap00.md` a `cap31.md`, em ordem de leitura. O apêndice `apendice-tecnico-crates.md` integra a composição após o laboratório complementar. Ele cataloga os membros do workspace e explicita os limites da inspeção inicial; não altera a numeração dos capítulos. A pasta `intro` contém o prefácio e as informações editoriais. `imagens` contém PNGs utilizados no texto e suas fontes SVG editáveis. `exemplos` contém o laboratório independente em Python.

A abertura está separada em `intro/00-isbn.md`, `intro/01-dedicatoria.md`, `intro/02-sobre-o-autor.md` e `intro/03-prefacio.md`. A dedicatória é para Lais Electra, Coraline Ximenes e Elizabeth Bedoya. A biografia original foi preservada integralmente. O arquivo `COMPOSICAO-EDITORIAL.json` explicita a ordem de composição e os arquivos auxiliares. O sumário contém capítulos e seções.

O índice auxiliar está em `indice.md`, e o sumário auxiliar, em `sumario.afc`. Para composição editorial, utilizar os capítulos `cap*.md` e a pasta `intro`. Este README e o índice são auxiliares e não devem integrar a sequência como capítulos adicionais.

O arquivo `guia-de-historia-e-termos.md` apresenta o elenco fictício, localiza as apresentações de 19 pessoas históricas e organiza o vocabulário por tema. As explicações estão nos capítulos; o guia é um índice auxiliar e não deve ser tratado como capítulo adicional.

## Estado da revisão

O alcance por capítulo e a conferência desta etapa estão em [Revisão de voz humana](REVISAO-DE-VOZ-HUMANA.md) e [Validação das edições](VALIDACAO-EDICOES.md).

A revisão narrativa de 26 out. 2026 trabalha sobre a base técnica consultada em 1 out. 2026. Esmyke, Velho Satanico, Gotardo, Fred motinha e Kleber Giordani acompanham o processo fictício `P-2026-001`. Os beneficiários são identificados pelos rótulos `Pessoa A` e `Pessoa B`. A revisão de estilo não representa uma nova auditoria do código atual.

Os capítulos diferenciam exemplos didáticos, implementação verificada no snapshot consultado e propostas. O caso de auditoria pública é uma simulação com dados sintéticos. Não representa implantação em AGU/STF nem endosso governamental.

Os arquivos Word legados `indice.docx` e `prefacil.docx`, quando presentes na pasta original, pertencem à versão anterior. O manuscrito desta revisão está nos arquivos Markdown.

## Laboratório reproduzível

```bash
python exemplos/laboratorio.py --corte 3
python -m unittest discover -s exemplos -p 'test_*.py' -v
```

O laboratório utiliza SHA-256 e um formato didático próprio. Não é uma implementação do HRKL nem um verificador de seus segmentos. Suas verificações não equivalem à execução de testes do produto.

## Repositórios de referência

HeraclitusDB — https://github.com/JoseRFJuniorLLMs/HeraclitusDB

Agent-Atack-Heraclitus 2.0 — https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0

O apêndice técnico foi iniciado com leitura do workspace e de superfícies públicas do código atual. A inspeção interna completa de todos os crates, testes, benchmarks e histórico Git ainda está em andamento. As edições locais têm composição independente; o sistema oficial da editora não foi executado.
