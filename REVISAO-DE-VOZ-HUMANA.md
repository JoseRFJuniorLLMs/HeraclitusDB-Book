# Revisão narrativa de 26 out. 2026

## O pedido aplicado ao manuscrito

O livro NietzscheDB em `D:/DEV/BOOK/CAPITULOS/full_book.md` foi usado como referência de voz: imagens literárias, perguntas concretas, cenas e explicações ligadas aos mecanismos. A revisão do HeraclitusDB acrescenta histórias engraçadas e diálogos de uma equipe fictícia ao desenvolvimento dos 32 capítulos, além de reescrever o prefácio. Não se limita a inserir uma abertura em cada arquivo.

Foram retrabalhados 590 parágrafos do texto anterior. As novas passagens se distribuem por motivação, vocabulário, mecanismos, cenários de falha, exercícios e transições. A contagem dos capítulos passou de 77.776 para 84.343 palavras, incluindo exemplos e referências. Essa contagem não inclui o prefácio nem os auxiliares.

## Elenco e voz

O elenco escolhido pelo autor é Esmyke, Velho Satanico, Gotardo, Fred motinha e Kleber Giordani. Esmyke cuida da engenharia; Velho Satanico, do banco; Gotardo, do protocolo; Fred motinha, da análise; e Kleber Giordani, da segurança e das evidências. Os beneficiários do processo são identificados pelos rótulos técnicos Pessoa A e Pessoa B. O prefácio apresenta os cinco personagens, e `guia-de-historia-e-termos.md` organiza suas funções. Fred motinha também formula boas perguntas e encontra soluções.

Cada história serve a uma distinção técnica. As canecas de Fred motinha não formam quórum. Dois arquivos podem guardar a mesma sequência lógica e ter hashes físicos diferentes. Uma chave administrativa fora do gateway permite contornar a fronteira. Um ensaio de recuperação só termina quando a consulta necessária volta a funcionar. Termos em inglês recebem tradução e explicação no contexto em que produzem uma consequência.

A revisão cruzada corrigiu continuidade entre prefácio e capítulo inicial, retirou metatexto sobre versões anteriores e condensou repetições nos capítulos de recuperação, projeções, governança e Sentinel.

## Conferência

Os 32 capítulos foram comparados com a cópia anterior. Foram preservados exatamente títulos H1/H2/H3, blocos cercados de código, destinos dos links e marcação das figuras. Há 32 diagramas; os exemplos mantêm os identificadores usados pelo laboratório. Não foram encontrados caracteres de substituição Unicode nem cercas de código desequilibradas. Os 12 testes existentes do laboratório passaram.

O PDF tem 340 páginas, sumário paginado, links externos e marcadores internos. Todas as páginas foram renderizadas e conferidas em pranchas, com amostras ampliadas de texto, código, tabela, diagramas e laboratório. A extração confirmou os títulos dos 32 capítulos, os personagens e 32 páginas com diagramas; não encontrou texto fora dos limites físicos das páginas.

O EPUB 3 tem 16 itens de leitura e 33 imagens PNG, incluindo a capa. Foram conferidos ZIP, mimetype, XML, manifesto, sequência de leitura e destinos internos de links e imagens. Não houve falhas na validação estrutural local. O EPUBCheck da edição anterior não foi reaplicado a este arquivo.

## Versões e arquivos

A base técnica continua sendo a consulta de 1 out. 2026, identificada nos capítulos. Esta etapa é uma revisão editorial, não uma nova auditoria do código atual. Os cenários e o caso institucional continuam explicitamente sintéticos. A dedicatória foi atualizada por solicitação do autor para Lais Electra, Coraline Ximenes e Elizabeth Bedoya. A biografia mantém seu texto anterior.

As edições locais são `book.pdf` e `book.epub`, com hashes em `SHA256SUMS.txt`. A release pública v1.1.0 antecede esta revisão. A cópia de segurança do início do trabalho está em `D:/tmp/heraclitus-estilo-20261026-01/original`. Os arquivos de composição, renderização e conferência desta etapa permanecem no mesmo diretório temporário do D:.

## Alcance por capítulo

| Arquivo | Palavras anteriores | Palavras atuais | Parágrafos anteriores retrabalhados |
|---|---:|---:|---:|
| cap00.md | 2.513 | 2.787 | 14 |
| cap01.md | 2.478 | 2.611 | 15 |
| cap02.md | 2.372 | 2.480 | 17 |
| cap03.md | 2.419 | 2.519 | 15 |
| cap04.md | 2.322 | 2.502 | 16 |
| cap05.md | 2.340 | 2.483 | 14 |
| cap06.md | 2.418 | 2.584 | 16 |
| cap07.md | 2.484 | 2.625 | 17 |
| cap08.md | 2.416 | 2.547 | 17 |
| cap09.md | 2.446 | 2.618 | 16 |
| cap10.md | 2.620 | 2.824 | 20 |
| cap11.md | 2.375 | 2.491 | 17 |
| cap12.md | 2.493 | 2.616 | 17 |
| cap13.md | 2.405 | 2.535 | 19 |
| cap14.md | 2.273 | 2.442 | 17 |
| cap15.md | 2.271 | 2.401 | 18 |
| cap16.md | 2.332 | 2.556 | 19 |
| cap17.md | 2.278 | 2.477 | 17 |
| cap18.md | 2.293 | 2.494 | 20 |
| cap19.md | 2.337 | 2.549 | 20 |
| cap20.md | 2.480 | 2.707 | 21 |
| cap21.md | 2.348 | 2.642 | 17 |
| cap22.md | 2.308 | 2.583 | 16 |
| cap23.md | 3.078 | 3.283 | 28 |
| cap24.md | 2.322 | 2.582 | 19 |
| cap25.md | 2.281 | 2.598 | 23 |
| cap26.md | 2.316 | 2.546 | 17 |
| cap27.md | 2.483 | 2.777 | 20 |
| cap28.md | 2.438 | 2.830 | 20 |
| cap29.md | 2.430 | 2.867 | 22 |
| cap30.md | 2.520 | 2.813 | 21 |
| cap31.md | 2.887 | 2.974 | 25 |
