# Conferência do padrão da editora

As fontes desta conferência são os cinco guias de `D:/DEV/BOOK/editora-guidelines`, especialmente `02-exemplo.md`, `03-mais_coisas.md`, `04-referencias.md` e `05-nossos_padroes.md`. O README daquela pasta descreve outro livro, NietzscheDB, e possui convenções específicas diferentes do guia geral; ele não foi copiado como especificação deste manuscrito.

## Regras aplicadas e evidência

| Orientação | Aplicação nesta entrega | Estado |
|---|---|---|
| Um arquivo Markdown por capítulo | `cap00.md` a `cap31.md` | Verificado |
| Título na primeira linha com `#`, sem número manual | 32 capítulos conferidos | Verificado |
| Títulos sem dois pontos e níveis até `###` | Validação sem ocorrências incompatíveis | Verificado |
| Motivar o problema antes de apresentar mecanismos | Cenas da equipe fictícia motivam os mecanismos ao longo dos capítulos | Aplicado; leitura editorial final pendente |
| Código curto e contextualizado | Verificação sem blocos acima de 20 linhas; exemplos explicados no texto | Verificado no manuscrito |
| Indentação com tabulações | Exemplos padronizados | Aplicado |
| Identificadores didáticos em português | Exemplos próprios em português; nomes reais de APIs mantidos para correspondência com o produto | Aplicado com distinção explícita |
| Ilustrações PNG, legenda e largura | 32 diagramas em `imagens`, com legenda e `{w=90%}`; fontes SVG preservadas | Verificado |
| Sumário com capítulos e seções | `sumario.afc` contém 32 capítulos e 359 seções de nível `##` | Verificado |
| Tradução e explicação de termos estrangeiros | Traduções, explicações e uso nas cenas, com índice auxiliar | Revisão narrativa de 26 out. 2026 aplicada; revisão da editora permanece própria |
| Referências virtuais com URL e data de acesso | Fontes identificadas nas passagens e relatório de fontes | Aplicado; uniformização bibliográfica final pendente |
| Dados e organização editorial | `book.properties`, arquivos de abertura e `COMPOSICAO-EDITORIAL.json` | Verificado |

## Abertura e arquivos de leitura

1. Informações editoriais — `intro/00-isbn.md`.
2. Dedicatória — `intro/01-dedicatoria.md`.
3. Sobre o autor — `intro/02-sobre-o-autor.md`.
4. Prefácio — `intro/03-prefacio.md`.
5. Sumário — produzido com base em `sumario.afc` e exibido integralmente na prévia.
6. Corpo — `cap00.md` a `cap31.md`.

A dedicatória foi atualizada por solicitação do autor para Lais Electra, Coraline Ximenes e Elizabeth Bedoya. A biografia original foi preservada. Os arquivos Word antigos `indice.docx` e `prefacil.docx` pertencem à versão anterior; a fonte editorial revisada é Markdown, conforme o guia. A divisão nas oito partes propostas pelo autor foi recuperada, conforme `ESTRUTURA-DA-OBRA.md` e `partes.json`.

## O que esta conferência não certifica

O manuscrito não foi compilado no sistema oficial da Casa do Código. A edição independente `book.pdf`, regenerada em 25 nov. 2026, tem 408 páginas e sumário paginado. O EPUB atual, da revisão de 26 out. 2026, passou pela conferência estrutural descrita em `VALIDACAO-EDICOES.md`; o EPUBCheck da edição anterior não foi reexecutado nesta revisão. Esses arquivos não certificam o projeto gráfico oficial, ficha catalográfica, ISBN ou aprovação editorial. A composição e a revisão da editora são etapas próprias. `VALIDACAO-EDICOES.md` descreve as verificações dos arquivos integrais.

O trabalho está salvo localmente em `D:/DEV/BOOK/HeraclitusDB`. A release pública v1.1.0 de `https://github.com/JoseRFJuniorLLMs/HeraclitusDB-Book` corresponde à edição anterior. A revisão narrativa de 26 out. 2026 está nos arquivos locais, sem publicação remota nesta etapa. HeraclitusDB e Agent-Atack foram fontes técnicas; seus repositórios não recebem as alterações do livro.
