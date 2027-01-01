# O mapa do sistema

> “Não se pode entrar duas vezes no mesmo rio.”
> — Heráclito, *Crátilo* de Platão, 402a

Antes da história, o mapa. Este é o HeraclitusDB inteiro num desenho só: as fontes entram pelo Carontes ou pela API (a porta de entrada programática: outros programas pedem e leem por ela), tudo vira evento no log append-only (só acrescenta no fim; corrigir é registrar de novo, não rasurar), as views (leituras derivadas e reconstruíveis a partir do log) e geometrias leem do log, e auditoria, lago de dados e réplicas nascem dele.

![A arquitetura inteira num desenho só](imagens/arq-mestre.png)


Guarde três frases e o resto do livro vira detalhe: **o log é a fonte da verdade** — só acrescenta, nunca reescreve; **índices e views são derivados** — se caírem, renascem do log; **prova não é declaração** — recibo assinado, árvore de Merkle (impressões digitais combinadas em árvore até uma raiz única que denuncia adulteração) e auditor independente conferem sem confiar na palavra do servidor.

— E se eu me perder no meio? — perguntou EVA.

— Volta ao mapa. Quem se perde no rio pelo menos sabe que está no rio.

Nos capítulos técnicos, cada peça ganha desenho, código real e explicação do que é, para que serve e como funciona. Cada termo técnico é explicado onde aparece, porque leigo também lê este livro.
