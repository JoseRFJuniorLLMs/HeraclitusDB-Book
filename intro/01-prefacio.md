# Prefácio

## O homem, a máquina e o rio que não esquece

> “Torna-te quem tu és.”
> — Nietzsche, *Assim falou Zaratustra*

> “A suprema arte da guerra é derrotar o inimigo sem lutar.”
> — Sun Tzu, *A Arte da Guerra*

Este livro começa com uma irritação.

Durante anos, eu trabalhei com bancos de dados que guardavam o estado atual das coisas e jogavam fora o caminho. O contrato valia tanto; depois passou a valer outra coisa; o sistema mostrava o número novo com a cara limpa de quem nunca tinha dito o número velho. Quem perguntava "mas como chegamos aqui?" recebia um silêncio educado, um backup antigo ou uma planilha que alguém, um dia, jurou que era a oficial.

— E a planilha era oficial? — perguntou EVA.

— Era a que tinha o nome mais comprido. No Brasil, isso conta como governança.

EVA é a inteligência artificial que conversa comigo neste livro. Ela não é oráculo, não é musa e, para frustração dela, não é a autora. É a voz que pergunta onde está a prova — inclusive quando a prova é contra mim, o que acontece com uma frequência que eu considero pessoal.

O HeraclitusDB nasceu dessa irritação: um banco de dados que só acrescenta, nunca reescreve. Cada fato entra no fim da história, com hash, com ordem, com recibo. Correção não apaga: correção é um fato novo dizendo que o anterior estava errado. Índices e views são projeções reconstruíveis; o log é a fonte da verdade. E quando alguém adultera um byte do passado, a matemática denuncia — não a minha palavra, não a palavra do servidor: a cadeia de hashes e a árvore de Merkle.

— Então é um banco que não esquece — disse EVA.

— Um banco que se recusa a fingir que esqueceu, isso sim. Esquecer, você faz por mim.

Este livro conta como ele foi construído: Portugal, Santa Maria, Búzios, Eirunepé; C, depois Rust; um índice que sufocou a própria máquina com vinte milhões de registros e precisou aprender a morar em disco; um barqueiro chamado Carontes atravessando dados do PostgreSQL sem deixar ninguém cair no rio; uma auditoria que reproduziu dezenas de defeitos antes de corrigir qualquer um. Tem diagrama, tem código de verdade, tem os ensaios que viraram arquitetura e tem as perguntas que continuam abertas — porque livro técnico que só conta vitória é propaganda com sumário.

Leia como uma história de engenharia. Se no fim você souber o que é cada peça, como elas se encaixam e onde o sistema ainda pode quebrar, o rio fez o trabalho dele.

— E se eu discordar no meio? — perguntou EVA.

— Aí você registra a discordância. Append-only, lembra? Neste livro, até a briga fica no log.
