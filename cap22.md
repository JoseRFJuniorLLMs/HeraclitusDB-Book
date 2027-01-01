# CarolinaDB: um nome, uma homenagem e uma arquitetura própria

> “De tudo o que se escreve, amo apenas o que se escreve com sangue.”
> — Friedrich Nietzsche, *Assim Falou Zaratustra* (1883–1885), primeira parte, “Do ler e escrever”

![O caminho deste capítulo](imagens/cap22-fluxo.png)


*Carimbo de versão: descrição de CarolinaDB conforme o estado conhecido em 1º de janeiro de 2027; projetos de ecossistema mudam mais rápido que este livro.*


CarolinaDB foi criado como homenagem à Dra. Ana Carolina de Oliveira Campos. O nome tem uma origem pessoal que não deve ser apagada nem transformada em exposição íntima. A história pública do projeto é a história de uma homenagem convertida em desafio técnico — e é só essa história que pertence a este livro. O que o nome guarda de pessoal fica fora destas páginas, por respeito e porque nada aqui precisa dele para ser compreendido: a arquitetura se explica, ou não se explica, pelos seus próprios contratos.

> — O nome carrega o projeto? — perguntou EVA.
> — O nome homenageia. Quem carrega é o contrato, o teste e a parte chata que ninguém fotografa.

O README apresenta CarolinaDB como um runtime distribuído que compila contratos versionados de operações, invariantes, requisitos de observação, regras de autoridade, políticas de durabilidade e hipóteses de falha em planos de execução qualificados. A palavra decisiva é "compila". Nos outros irmãos, as garantias moram em mecanismos: o log, o grafo, a simulação. Aqui, a proposta é que as garantias sejam declaradas antes, em contratos versionados, e que o runtime derive deles um plano de execução — escolhendo protocolos compatíveis com as invariantes e com as hipóteses de falha declaradas, em vez de impor um protocolo único a todos os problemas. Se o contrato pede uma garantia que nenhum plano disponível sustenta sob as falhas declaradas, a resposta correta do compilador é recusar, não improvisar. Recusa explícita é uma forma de correção que sistemas distribuídos raramente oferecem e quase sempre deveriam.

A pergunta é diferente da dos outros irmãos: como garantir que uma operação distribuída preserve não só um estado final válido, mas também o resultado exato, a identidade do pedido, os compromissos duráveis, as dependências causais e as regras de recuperação? Estado final válido é a garantia mais fraca e a mais vendida: dois caminhos diferentes podem chegar a estados igualmente válidos com histórias incompatíveis — um pedido executado duas vezes, uma dependência causal invertida, um compromisso durável assumido e depois esquecido na recuperação. Quem só confere o estado final confere a fotografia; quem confere identidade, causalidade e recuperação confere o filme. É a mesma desconfiança do HeraclitusDB diante da projeção sem log, levada para dentro do protocolo distribuído.

O repositório declara estado de research prototype. O MVP-0, MVP-1 e MVP-2 são descritos como implementados e testados; o MVP-3 cobre uma fatia C5 de um único IDC em perfil local de desenvolvimento, mas critérios de produção não estão todos satisfeitos. Os estágios MVP-4 a MVP-8 aparecem como não iniciados. Essa honestidade é parte da arquitetura. Um protótipo de pesquisa que marca, estágio por estágio, o que está implementado, o que está parcial e o que nem começou, está praticando em público a separação de estados que este livro exige de todos os projetos — inclusive, e sobretudo, dos que carregam um nome querido. A homenagem não afrouxa a régua. Se afrouxasse, deixaria de ser homenagem e viraria escudo.

— Você colocou o nome dela num banco de dados — disse EVA.

— Coloquei uma homenagem num projeto. Depois o projeto passou a ter suas próprias perguntas.

— E a homenagem não prova que o sistema está pronto.

— Nem deveria. Código precisa responder pelo código.

CarolinaDB não deve ser reduzido a lembrança sentimental. Sua contribuição intelectual é a consistência compilada a partir de contratos observáveis e limites explícitos. O nome explica a origem; a arquitetura precisa justificar a existência. E há uma simetria que o livro registra sem sublinhar demais: um projeto nascido de uma homenagem pessoal é justamente o que propõe que compromissos sejam declarados antes, por escrito, em contratos versionados — e que o sistema recuse executar o que não consegue sustentar. Promessa, aqui, é um objeto técnico com invariantes. O resto é literatura, e a literatura fica do lado de fora do runtime.

> — Promessa compilada vira o quê? — perguntou EVA.
> — Vira obrigação verificável. Homenagem bonita é a que aceita ser cobrada.
