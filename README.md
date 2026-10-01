# HeraclitusDB — O banco que não esquece

Manuscrito ampliado em 32 capítulos, com contexto histórico, apresentações de pessoas importantes, explicações de termos técnicos, diagramas e exercícios comentados. A revisão segue as orientações editoriais fornecidas em `editora-guidelines`.

## Livro completo

As edições integrais estão na [release v1.1.0](https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book/releases/tag/v1.1.0): [PDF](https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book/releases/download/v1.1.0/book.pdf) e [EPUB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book/releases/download/v1.1.0/book.epub). Incluem dedicatória, autor, prefácio, sumário, oito partes, 31 capítulos e um laboratório complementar, com 32 diagramas. A edição é um manuscrito de trabalho; não representa aprovação ou composição oficial da editora.

A divisão temática está em [Estrutura da obra](ESTRUTURA-DA-OBRA.md). Os títulos foram revistos para explicar contratos e limites; o caso AGU/STF é uma simulação, sem atribuição de implantação institucional não demonstrada. Os arquivos Word da release v1.0.0 são da versão anterior.

## Organização dos arquivos

Os capítulos estão em `cap00.md` a `cap31.md`, em ordem de leitura. A pasta `intro` contém o prefácio e as informações editoriais. `imagens` contém PNGs utilizados no texto e suas fontes SVG editáveis. `exemplos` contém o laboratório independente em Python.

A abertura está separada em `intro/00-isbn.md`, `intro/01-dedicatoria.md`, `intro/02-sobre-o-autor.md` e `intro/03-prefacio.md`. A dedicatória original e a biografia foram preservadas integralmente. O arquivo `COMPOSICAO-EDITORIAL.json` explicita a ordem de composição e os arquivos auxiliares. O sumário contém capítulos e seções.

O índice auxiliar está em `indice.md`, e o sumário auxiliar, em `sumario.afc`. Para composição editorial, utilizar os capítulos `cap*.md` e a pasta `intro`. Este README e o índice são auxiliares e não devem integrar a sequência como capítulos adicionais.

O arquivo `guia-de-historia-e-termos.md` localiza as apresentações de 19 pessoas e o vocabulário por tema. As explicações estão nos capítulos; o guia é um índice auxiliar e não deve ser tratado como capítulo adicional.

## Estado da revisão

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

Snapshots locais consultados em 1 out. 2026; referências de código e limitações estão nos capítulos. A prévia HTML da entrega facilita leitura, mas a composição oficial da editora não foi executada.
