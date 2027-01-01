# O que a v6 não pode fingir

> “Toda guerra se baseia no engano.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 1 (“Avaliações”)

![O caminho deste capítulo](imagens/cap11-fluxo.png)



Concluir uma versão não significa que todas as promessas do projeto estejam demonstradas. A existência de módulos não equivale à qualificação integral. Uma especificação não é implementação. Um teste escrito não é um teste executado. Um build verde não prova semântica correta.

> — Mas o módulo existe — disse EVA.
> — Existe. Eu também existo e nem por isso estou qualificado para tudo que o meu nome sugere.

O HeraclitusDB precisa distinguir:

“Matemática Não É Verdade” era o aviso: modelo bonito não é promessa cumprida. Este capítulo é o aviso virando arquitetura.

## Termos deste capítulo, sem sair do livro

> **índices em disco** — Índices selados em disco, RAM só para o mapa; foi o que destravou a carga de 20 milhões.

> **Delta Lake / Iceberg (formatos de tabela)** — Formatos que versionam tabelas colunares no lakehouse; contagem igual não prova equivalência total.

> **Raft (OpenRaft)** — Consenso por maioria com líder; no livro, atrás de feature e com autenticação de nós pendente.

> **Sentinel / SOC** — Análise de segurança derivada dos eventos; observação organizada, não SOC operado.

> **falta de memória (OOM)** — Sem RAM para continuar; foi o teto dos índices residentes na carga de 20 milhões.

> **orçamento global de memória** — Teto de RAM coordenado entre componentes; pendência provada da issue #53.

> **compactação de segmentos** — Reorganizar segmentos sem mudar a história; na v4.1.0 é pendência provada da issue #53.

> **autenticação** — Provar quem está agindo, com credencial verificável; nome declarado não basta.

> **backup / manifesto de backup assinado** — Cópia com inventário verificável; na v4.1.0 ainda sem assinatura que prove a origem (pendência da issue #53).


1. mecanismo implementado;
2. mecanismo testado;
3. comportamento qualificado no ambiente declarado;
4. integração externa efetivamente operada;
5. proposta futura.

Essa disciplina vale também para o livro. Não vou descrever como certificação algo que é apenas uma intenção de compatibilidade. Não vou dizer que existe integração real com um serviço externo se o código só define uma interface. Não vou chamar benchmark de resultado sem registrar ambiente e metodologia.

Qualificar é juntar evidências do tamanho das promessas. Cada afirmação ganha uma ficha: pergunta, mecanismo, configuração, observação — e o que o teste deixa em aberto. Essa última coluna parece antipática no começo, até poupar a discussão inteira sobre uma integração que ninguém exercitou. Documentação de intenção não é prova de implementação, nome de especificação não é componente pronto, e aprovar uma bancada não aprova as outras.

Os pontos concretos que a Parte V vai relatar são estes, e convém anunciá-los com o método: carga de 20.000.000 de registros concluída depois da correção dos índices em disco, com RAM do servidor entre 0,87 e 1,20 GB, sobrevivendo a encerramento forçado e a reinícios sem perda nem duplicação; exportação Parquet/Iceberg/Delta verificada nas mesmas 20.000.000 de linhas; Raft exercitado com três nós atrás da sua feature; auditoria recursiva em que cada achado foi testado para reproduzir antes de corrigir, com cerca de 48 defeitos reproduzidos e corrigidos e os não reproduzidos registrados como não provados. E os limites, com o mesmo destaque: busca, grafo, SOC e agente juntos sobre os vinte milhões esgotaram a memória no replay das views; e quatro grandes defeitos provados aguardam correção na issue #53 — orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado.

— Então a v4.1.0 está qualificada? — perguntou EVA.

— Está medida em pontos concretos, com pendências nomeadas. É diferente, e é mais forte.

Uma matriz de aceitação honesta tem essas linhas escritas, com estado e responsável, em vez de substituí-las por linguagem de certeza. Inconclusivo não conta como aprovação, falha do laboratório não vira vulnerabilidade do banco, e candidato adversarial exige reprodução independente com estado inicial controlado. Corrigir só o que foi provado é a regra — e ela é narrável, porque foi exatamente o que separou os cerca de 48 defeitos corrigidos dos que foram registrados e não corrigidos por não terem sido reproduzidos.

É com essa régua que entramos na arquitetura v4. Cada capítulo seguinte nomeia a feature que liga a capacidade, o modo efetivamente construído e o limite conhecido. Onde o livro não puder sustentar a frase, ele dirá que não pode. EVA vigia.

> — Então a v6 está pronta? — perguntou EVA.
> — Está pronta para dizer, item por item, onde ainda não está. É o começo de qualquer prontidão séria.
