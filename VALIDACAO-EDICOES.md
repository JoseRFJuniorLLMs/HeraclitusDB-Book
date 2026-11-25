# Verificação das edições completas

## Edição de 25 nov. 2026

O `book.pdf` desta edição tem 408 páginas no formato 16 × 23 cm. Contém capa recomposta, folha de rosto, informações editoriais, dedicatória, autor, sumário com 420 entradas paginadas, prefácio, nove partes, 33 capítulos, o laboratório complementar e 34 diagramas. Os capítulos somam 102.501 palavras por separação de espaços. O PDF foi gerado por `ferramentas/pdf/build.js`, que monta o livro em HTML a partir de `COMPOSICAO-EDITORIAL.json` e `partes.json` e o imprime pelo Microsoft Edge 158; a segunda passada usa os destinos nomeados lidos do próprio PDF para preencher os números de página do sumário, e o processo só termina quando duas passadas seguidas produzem os mesmos números. Todas as 420 entradas do sumário receberam página, em ordem crescente. Foram examinadas, por captura de tela do visualizador do Edge, a capa, a folha de rosto, uma página do sumário, a abertura de uma parte, a abertura de um capítulo com epígrafes, páginas com figura, tabela, bloco de código e quadro “Lance de Kleber”, e a última página. O `book.epub` não foi regenerado nesta edição.

As seções seguintes descrevem a verificação da edição anterior.

Revisão narrativa local — 26 out. 2026.

## Conteúdo

PDF com 340 páginas. Oito partes, 31 capítulos e um laboratório complementar. Inclui capa, informações editoriais, dedicatória, biografia, prefácio, sumário e 32 diagramas. Os capítulos contêm 84.343 palavras, contadas por separação de espaços, incluindo exemplos e referências. O prefácio e os auxiliares não entram nessa contagem.

Os 32 capítulos e o prefácio receberam cenas, diálogos e explicações dos termos ingleses. O elenco é fictício e acompanha o processo sintético P-2026-001. As apresentações históricas e os limites técnicos da base consultada em 1 out. 2026 foram conservados.

## PDF

As 340 páginas foram renderizadas em PNG e conferidas em 8 pranchas. Amostras de abertura, texto, tabela, código, diagrama e laboratório foram examinadas em maior resolução. A extração confirmou os títulos dos 32 capítulos, o elenco e 32 páginas com diagramas. Não encontrou texto fora dos limites físicos das páginas nem caracteres de substituição. Há sumário com páginas e links internos, marcadores de navegação e links externos.

## EPUB

EPUB 3 com conteúdo fluido, sumário navegável e imagens incorporadas. A conferência estrutural local verificou ZIP, mimetype sem compressão, documentos XML, manifesto, sequência de leitura e destinos de links e imagens, sem falhas. Foram encontrados 16 itens na sequência de leitura e 33 imagens PNG, incluindo capa e diagramas.

O EPUBCheck 5.4.0 foi usado na edição de 1 out. 2026. Não foi reexecutado nesta revisão; seu resultado anterior não deve ser atribuído ao EPUB atual.

## Alcance

A composição é independente do sistema oficial da Casa do Código e não representa aprovação editorial, atribuição de ISBN ou certificação institucional. A revisão narrativa não é uma nova auditoria da implementação atual. Os 12 testes existentes do laboratório didático passaram; eles não substituem testes do produto HeraclitusDB.

Os hashes dos arquivos locais estão em `SHA256SUMS.txt`. O alcance editorial por capítulo está em `REVISAO-DE-VOZ-HUMANA.md`.
