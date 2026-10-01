# Conferência do padrão da editora

As fontes desta conferência são os cinco guias de `D:/DEV/BOOK/editora-guidelines`, especialmente `02-exemplo.md`, `03-mais_coisas.md`, `04-referencias.md` e `05-nossos_padroes.md`. O README daquela pasta descreve outro livro, NietzscheDB, e possui convenções específicas diferentes do guia geral; ele não foi copiado como especificação deste manuscrito.

## Regras aplicadas e evidência

| Orientação | Aplicação nesta entrega | Estado |
|---|---|---|
| Um arquivo Markdown por capítulo | `cap00.md` a `cap32.md`, com ordem definida por `COMPOSICAO-EDITORIAL.json` | Verificado |
| Título na primeira linha com `#`, sem número manual | 33 unidades de leitura conferidas | Verificado |
| Títulos sem dois pontos e níveis até `###` | Validação sem ocorrências incompatíveis | Verificado |
| Motivar o problema antes de apresentar mecanismos | Aberturas usam o processo fictício e sua necessidade | Aplicado; leitura editorial final pendente |
| Código curto e contextualizado | Verificação sem blocos acima de 20 linhas; exemplos explicados no texto | Verificado no manuscrito |
| Indentação com tabulações | Exemplos padronizados | Aplicado |
| Identificadores didáticos em português | Exemplos próprios em português; nomes reais de APIs mantidos para correspondência com o produto | Aplicado com distinção explícita |
| Ilustrações, legenda e largura | 32 diagramas PNG existentes e nova fonte SVG do capítulo Lean; o PNG correspondente é gerado no pipeline da v1.2.0 | Verificado no pipeline de release |
| Sumário com capítulos e seções | `sumario.afc` atualizado para 33 unidades de leitura; o capítulo Lean possui 15 seções de nível `##` | Verificado |
| Tradução e explicação de termos estrangeiros | Vocabulário integrado aos capítulos e índice auxiliar | Aplicado; revisão de estilo final pendente |
| Referências virtuais com URL e data de acesso | Fontes identificadas nas passagens e relatório de fontes | Aplicado; uniformização bibliográfica final pendente |
| Dados e organização editorial | `book.properties`, arquivos de abertura e `COMPOSICAO-EDITORIAL.json` | Verificado |

## Abertura e arquivos de leitura

1. Informações editoriais — `intro/00-isbn.md`.
2. Dedicatória — `intro/01-dedicatoria.md`.
3. Sobre o autor — `intro/02-sobre-o-autor.md`.
4. Prefácio — `intro/03-prefacio.md`.
5. Sumário — produzido com base em `sumario.afc` e exibido integralmente na prévia.
6. Corpo — ordem definida por `COMPOSICAO-EDITORIAL.json`, incluindo `cap32.md` na Parte III e `cap31.md` como laboratório complementar.

A dedicatória à Dra. Ana Carolina Campos e a biografia original foram preservadas, sem inventar novos agradecimentos. Os arquivos Word antigos `indice.docx` e `prefacil.docx` pertencem à versão anterior; a fonte editorial revisada é Markdown, conforme o guia. A divisão nas oito partes propostas pelo autor foi recuperada, conforme `ESTRUTURA-DA-OBRA.md` e `partes.json`.

## O que esta conferência não certifica

O manuscrito não foi compilado no sistema oficial da Casa do Código. A edição independente `book.pdf` tem 353 páginas e sumário paginado; `book.epub` foi validado pelo EPUBCheck 5.4.0 sem erros ou avisos. Esses arquivos não certificam o projeto gráfico oficial, ficha catalográfica, ISBN ou aprovação editorial. A composição e a revisão da editora são etapas próprias. `VALIDACAO-EDICOES.md` descreve as verificações dos arquivos integrais.

O trabalho está salvo localmente em `D:/DEV/BOOK/HeraclitusDB`. A publicação autorizada desta edição tem como destino `https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book`, com os arquivos completos na release v1.2.0. HeraclitusDB e Agent-Atack foram fontes técnicas; seus repositórios não recebem as alterações do livro.
