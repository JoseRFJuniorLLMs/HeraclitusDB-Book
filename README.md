# HeraclitusDB — O banco que não esquece

Manuscrito em 34 capítulos (33 e um laboratório), com a voz narrativa inspirada no livro NietzscheDB: histórias de uma equipe fictícia, personagens recorrentes, humor de trabalho e termos em inglês explicados em português. O conteúdo conserva contexto histórico, diagramas e exercícios comentados. A revisão segue as orientações editoriais fornecidas em `editora-guidelines`.

## Livro completo

O [PDF](book.pdf) foi regenerado em 25 nov. 2026 e corresponde a esta revisão: 408 páginas no formato 16 × 23 cm, com capa, folha de rosto, informações editoriais, dedicatória, autor, sumário paginado com 420 entradas, prefácio, nove partes, 33 capítulos e o laboratório complementar, 34 diagramas, rodapé numerado e marcadores de navegação. O [EPUB](book.epub) ainda corresponde à revisão de 26 out. 2026. Para gerar o PDF de novo a partir dos Markdown, com Node.js 22 ou mais recente e o Microsoft Edge instalados, execute `node ferramentas/pdf/build.js . book.pdf` na raiz do repositório. O manuscrito é uma edição de trabalho e não representa aprovação ou composição oficial da editora.

A [release v1.1.0](https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book/releases/tag/v1.1.0) é a publicação anterior e antecede esta revisão narrativa local. Os arquivos Word da release v1.0.0 também pertencem à versão anterior.

A divisão temática está em [Estrutura da obra](ESTRUTURA-DA-OBRA.md). Os títulos foram revistos para explicar contratos e limites; o caso AGU/STF é uma simulação, sem atribuição de implantação institucional não demonstrada.

## Organização dos arquivos

Os capítulos estão em `cap00.md` a `cap33.md`, em ordem de leitura; `cap31.md` e `cap32.md` formam a Parte IX, e `cap33.md` é o laboratório. A pasta `intro` contém o prefácio e as informações editoriais. `imagens` contém PNGs utilizados no texto e suas fontes SVG editáveis. `exemplos` contém o laboratório independente em Python.

A abertura está separada em `intro/00-isbn.md`, `intro/01-dedicatoria.md`, `intro/02-sobre-o-autor.md` e `intro/03-prefacio.md`. A dedicatória é para Lais Electra, Coraline Ximenes e Elizabeth Bedoya. A biografia original foi preservada integralmente. O arquivo `COMPOSICAO-EDITORIAL.json` explicita a ordem de composição e os arquivos auxiliares. O sumário contém capítulos e seções.

O índice auxiliar está em `indice.md`, e o sumário auxiliar, em `sumario.afc`. Para composição editorial, utilizar os capítulos `cap*.md` e a pasta `intro`. Este README e o índice são auxiliares e não devem integrar a sequência como capítulos adicionais.

O arquivo `guia-de-historia-e-termos.md` apresenta o elenco fictício, localiza as apresentações de 19 pessoas históricas e organiza o vocabulário por tema. As explicações estão nos capítulos; o guia é um índice auxiliar e não deve ser tratado como capítulo adicional.

## Revisão de 25 nov. 2026

Esta revisão acrescenta epígrafes (Linus Torvalds, outros nomes da computação e da literatura, humoristas brasileiros e enxadristas) e um quadro de humor “Lance de Kleber” a cada capítulo, reescreve a abertura do prefácio e cria a Parte IX, *O tabuleiro do governo*, com dois capítulos: utilidade prática para o serviço público (`cap31.md`) e o que o HeraclitusDB ainda não tem (`cap32.md`). O laboratório passou a ser `cap33.md`. O diagnóstico, a lista de alterações e as pendências estão em [Análise da revisão](ANALISE-DA-REVISAO.md); a origem de cada citação está em [Fontes das epígrafes](FONTES-DAS-EPIGRAFES.md). Na mesma data, a base técnica foi refeita sobre a release v3.0.6 do HeraclitusDB (commit `51aa95e4b30cbc383c720666ae51934a89b598b9`), com o código relido e registrado em [Auditoria do código](AUDITORIA-CODIGO-2026-11-25.md). O PDF foi regenerado com esta revisão; o EPUB ainda corresponde à revisão de 26 out. 2026.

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

O HeraclitusDB foi relido na release v3.0.6 em 25 nov. 2026; o Agent-Atack-Heraclitus 2.0 e os arquivos do Forge continuam citados pela consulta local de 1 out. 2026. Referências de código e limitações estão nos capítulos. As edições locais têm composição independente; o sistema oficial da editora não foi executado.
