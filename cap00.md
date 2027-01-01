# O mapa do sistema

> “Não se pode entrar duas vezes no mesmo rio.”
> — Heráclito, *Crátilo* de Platão, 402a

Antes da história, o mapa. Este é o HeraclitusDB inteiro num desenho só: as fontes entram pelo Carontes ou pela API, tudo vira evento no log append-only, as views e geometrias leem do log, e auditoria, lago de dados e réplicas nascem dele.

![A arquitetura inteira num desenho só](imagens/arq-mestre.png)

![Arquitetura geral](imagens/arq-geral.png)

Guarde três frases e o resto do livro vira detalhe: **o log é a fonte da verdade** — só acrescenta, nunca reescreve; **índices e views são derivados** — se caírem, renascem do log; **prova não é declaração** — recibo assinado, árvore de Merkle e auditor independente conferem sem confiar na palavra do servidor.

— E se eu me perder no meio? — perguntou EVA.

— Volta ao mapa. Quem se perde no rio pelo menos sabe que está no rio.

Nos capítulos técnicos, cada peça ganha desenho, código real e explicação do que é, para que serve e como funciona. Cada termo técnico é explicado onde aparece, porque leigo também lê este livro.
