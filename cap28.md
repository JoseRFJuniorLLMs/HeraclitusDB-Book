# Usar uma API CRUD sem perder o histórico

> “Se uma mudança faz programas de usuário quebrarem, é um bug no kernel. Nós nunca, JAMAIS, culpamos os programas de usuário.”
>
> — Linus Torvalds, mensagem à lista linux-kernel, 2012

> “Jogue a abertura como um livro, o meio-jogo como um mágico e o final como uma máquina.”
>
> — Frase atribuída a Rudolf Spielmann

Gotardo abriu o cadastro de P-2026-001 para corrigir um endereço. Fred motinha abriu o mesmo processo para retificar o beneficiário. Os dois salvaram com a tranquilidade de quem apertou um botão conhecido. Quando compararam as telas, a correção de Gotardo havia sumido. Velho Satanico olhou para o botão “Salvar” e comentou: — A interface tem quatro verbos. O susto tem vários. A aplicação fictícia já oferece cadastro, consulta, edição e cancelamento; adotar um histórico canônico não pode exigir que todos os clientes sejam reescritos de uma vez. Precisamos conservar essa linguagem familiar e dar a cada operação um significado histórico preciso.

Esmyke propõe começar por dentro. A tela pode continuar dizendo “Atualizar endereço”, enquanto o sistema registra uma correção com autor, motivo e referência à versão anterior. “Excluir” pode representar um cancelamento ou uma mudança de visibilidade, conforme a política. Gotardo não precisa aprender o formato do log para trabalhar. Precisa entender se a alteração foi aceita, se ficou pendente e por que apareceu um conflito. A interface continua familiar; o histórico deixa de depender da memória de quem estava na sala.


## Fielding e a arquitetura da Web

Roy Thomas Fielding é um pesquisador e engenheiro de software que participou do desenvolvimento de tecnologias da Web e apresentou REST em sua tese de doutorado de 2000. Sua contribuição sistematizou um estilo arquitetural para sistemas distribuídos de hipermídia. REST não é apenas uma lista de métodos HTTP associados a operações de banco. [Tese de Fielding — Architectural Styles and the Design of Network-based Software Architectures](https://ics.uci.edu/~fielding/pubs/dissertation/), acesso em 1 out. 2026.

Fielding ajuda a separar duas conversas que Fred motinha havia juntado: como a aplicação pede uma alteração e como o armazenamento conserva o que aconteceu. A solicitação de trocar `Pessoa A` por `Pessoa B` pode produzir um evento de retificação e uma nova projeção. O verbo da interface não obriga o banco a apagar a versão anterior. Tampouco transformar uma lista de rotas em REST resolve, por si, a semântica histórica.

## CRUD, recurso, HTTP e idempotência

**CRUD** reúne _Create, Read, Update, Delete_: criar, ler, atualizar e excluir. **API**, _Application Programming Interface_, é uma interface de programação pela qual componentes se comunicam. Um **recurso** é aquilo que ela identifica e manipula segundo seu contrato. **HTTP**, _Hypertext Transfer Protocol_, significa protocolo de transferência de hipertexto e transporta a comunicação de muitas APIs da Web. Um **endpoint** é um ponto de acesso a uma operação ou a recursos. Velho Satanico pode colar “atualizar” na porta; a placa ainda não explica o que acontece quando alguém entra.

Uma operação **idempotente** pode ser repetida sem acrescentar um efeito diferente nas condições definidas. Se Gotardo reenvia o mesmo pedido porque a resposta se perdeu, repetir não deve virar outra alteração de negócio. As tentativas ainda podem deixar registros operacionais distintos e receber respostas de rede diferentes. **Exclusão lógica** altera visibilidade ou estado conforme uma regra; **remoção física** elimina uma representação armazenada. Quando a tela oferece exclusão, seu contrato precisa explicar o efeito e sua relação com retenção e histórico.

## Separar comando, evento e estado

— Então o clique já é um evento de atualização? — pergunta Gotardo. Esmyke distingue as peças: o **comando** expressa o que alguém deseja; o **evento** registra algo aceito sob determinado contrato; a **projeção** apresenta o estado derivado dos eventos. O pedido de mudar o beneficiário pode ser rejeitado, depender de aprovação ou resultar numa correção aceita. Se registramos uma intenção negada como alteração concluída, o histórico conserva o erro com muita organização e pouca utilidade.

No processo contínuo, o cliente envia conta B e informa a versão que conhece. O servidor verifica identidade, autorização e pré-condição. Se aceita, produz um evento de alteração. A projeção passa a mostrar B, enquanto o histórico conserva A. Se a aprovação exigida falta, a projeção não deve mudar apenas porque a intenção foi registrada. A existência de um evento de solicitação não determina sozinha o novo estado de negócio.

Kleber Giordani encontra o problema num evento genérico chamado `Atualizado`: ele foi usado tanto para a proposta quanto para uma confirmação externa. Depois de um *timeout*, o esgotamento do prazo de espera, ninguém sabe se houve alteração ou apenas silêncio na resposta. Quando a operação atravessa fronteiras, vale distinguir solicitação, autorização, início e resultado conforme o contrato. Uma correção interna simples e um pagamento externo podem exigir fluxos diferentes. A palavra curta no botão não dispensa a explicação do caminho.

## Traduzir Create

Criar uma entidade significa registrar sua identidade e os atributos iniciais aceitos. O evento deve ter identificador próprio e vínculo com o comando. A chave idempotente evita que um retry transforme a mesma intenção em duas entidades. A escolha de identidade precisa sobreviver à recuperação, e não depender somente de um contador mantido na memória do processo.

Fred motinha faz uma boa pergunta antes de abrir outro processo: e se o pedido chegou, mas a resposta não voltou? O comando de abertura de P-2026-001 precisa conservar uma chave estável. O *retry*, a nova tentativa de envio, repete essa identidade e recebe um resultado compatível com o contrato anterior. Se a mesma chave reaparece com atributos diferentes, o sistema sinaliza conflito. A chave não é uma senha para trocar discretamente o pedido que já foi aceito.

O cliente também precisa saber o que significa sucesso. Uma resposta pode informar que o comando foi aceito, que o evento foi confirmado ou que a projeção já está atualizada. Essas etapas podem coincidir em algumas configurações e divergir em outras. O contrato da API deve especificar a fronteira, para que o cliente não confunda aceitação assíncrona com disponibilidade imediata em todas as consultas.

## Traduzir Read

Kleber Giordani pede o cadastro usado na aprovação; Gotardo pede o cadastro para atender agora. Ambas dizem “consultar processo”, mas querem recortes diferentes. A leitura pode devolver estado atual, estado numa fronteira histórica ou sequência de acontecimentos. Uma API CRUD pode manter a consulta atual como padrão e oferecer filtros temporais explícitos. O retorno informa uma versão ou **watermark**, a posição até a qual a projeção foi atualizada, para que a pessoa saiba de que “agora” a tela está falando.

A leitura histórica de P-2026-001 antes da correção mostra A; depois da correção mostra B. A consulta dos eventos mostra como a transição foi aceita. Uma busca multimodal pode recuperar documentos associados, mas seu índice também precisa ter fronteira conhecida. Se o índice de texto está atrasado, ausência em busca não prova ausência no histórico.

Autorização temporal merece atenção. Ter acesso hoje não significa automaticamente poder ler todos os dados antigos, e uma permissão revogada não deve reaparecer porque a pessoa consulta uma projeção histórica. A política da aplicação precisa definir se avalia acesso atual, acesso histórico ou combinação dos dois. O armazenamento conserva acontecimentos; a API governa quem pode consultá-los.

## Traduzir Update

Atualizar uma entidade pode ser uma correção, uma transição de estado ou uma substituição de uma interpretação. O evento deve dizer qual dessas ações ocorreu. Uma correção de nome mantém referência ao valor anterior. Uma mudança de situação pode exigir pré-condição específica. Um documento substituído pode permanecer acessível para auditoria, enquanto a projeção operacional aponta para a versão vigente.

Voltemos às duas edições da abertura. Gotardo e Fred motinha partiram da mesma versão, e o log pode registrar seus pedidos em sequência. Isso conserva uma ordem; ainda falta decidir se a segunda mudança é válida sobre o resultado da primeira. A aplicação precisa comparar versões, combinar alterações por uma política de *merge* — mesclagem — ou rejeitar o comando obsoleto. *Append-only*, registro por acréscimo, não impede atualização perdida numa projeção que aceita qualquer mudança sem pré-condição. O histórico pode guardar, com fidelidade, uma decisão ruim.

Antes do pseudocódigo, explicitamos a finalidade: impedir que uma edição baseada em estado antigo substitua silenciosamente outra já aceita. O exemplo é didático, sem alegar um endpoint concreto do projeto.

```python
estado = consultar_estado(processo)
if pedido.versao_esperada != estado.versao:
	responder_conflito(estado.versao)
evento = aceitar_correcao(pedido, estado)
confirmacao = anexar_evento(evento)
responder_com_versao(confirmacao.lsn)
```

Velho Satanico aponta a distância entre a consulta e a gravação no pseudocódigo. Se outro pedido entra nesse intervalo, a versão conferida pode já ter envelhecido. A comparação e o *append*, o acréscimo ao log, precisam participar de uma fronteira de concorrência apropriada. É uma janela **TOCTOU**, _Time Of Check To Time Of Use_: o intervalo entre verificar uma condição e usá-la. O exemplo mostra a intenção lógica; a implementação ainda deve garantir que a pré-condição corresponda ao estado sobre o qual o comando foi aceito.

## Traduzir Delete

Fred motinha propõe “um Delete padrão”. Kleber Giordani pede que escolha o significado antes de escolher o nome: ocultar da lista corrente, cancelar a entidade, revogar acesso, expurgar conteúdo ou destruir material de chave? São efeitos diferentes. Um **tombstone**, marcador de exclusão lógica, pode retirar P-2026-001 da lista ativa. Não sai à procura de documentos em backups, exportações e índices externos para apagá-los também. A API precisa dizer qual trabalho realmente realizou.

O histórico também não autoriza preservar indefinidamente conteúdo que deveria ser eliminado sob uma política aplicável. Podemos separar metadados mínimos de auditoria e payload cifrado, com gestão de retenção e chaves. A escolha exige examinar finalidade e custódia. Destruir uma chave é um mecanismo técnico com alcance limitado às cópias dependentes dela; não deve ser descrito como apagamento universal sem inventário das réplicas.

Se existe uma obrigação de preservação, a exclusão pode exigir aprovação e entrar no protocolo privilegiado. A API deve explicar ao usuário a pendência em termos do negócio. Não é necessário expor detalhes do motor de log na tela; é necessário mostrar que a ação ainda não foi concluída e qual condição impede o término. O contrato técnico suporta uma interação clara.

## O caminho entre interface e histórico

A figura mostra que uma API familiar pode conservar um histórico de mudanças sem expor sua estrutura física a todos os clientes.

![Comandos CRUD passam por validação e geram eventos; as leituras consultam projeções com fronteira conhecida. {w=90%}](imagens/cap28-fluxo.png)

A projeção apresenta o estado apropriado ao uso cotidiano. O histórico permite investigação e reconstrução. Esses caminhos compartilham identidade e contrato, mas têm responsabilidades diferentes. O cliente não precisa pedir replay completo para exibir a conta vigente. O auditor não deve depender apenas da tela atual para explicar a mudança da conta.

O próprio HeraclitusDB mostra como ficam essas fronteiras numa API real. A interface gRPC da v3.0.6 tem sete operações: `Append`, `AppendBatch`, `Query`, `Recall`, `Subscribe`, `Snapshot` e `Admin`. Não há `Update` nem `Delete`; escrever é sempre acrescentar. A API REST é mínima e quase toda de leitura, e o comentário junto às rotas de casos dá a regra em uma linha: não há rota que altere um caso; o `POST` acrescenta um comando ao log, e o `GET` reconstrói o estado. Esses comandos levam `expected_revision`, para que duas edições concorrentes produzam um conflito explícito em vez de a última apagar a primeira, e `command_id`, para que repetir o mesmo comando devolva o resultado original. O exemplo mais próximo de um CRUD completo é o pequeno livro-razão H-VM, um armazenamento chave-valor sobre o log: `upsert` e `delete` viram eventos, e um checkpoint materializa o estado atual numa árvore Bᵋ. Fred motinha procurou o botão de apagar e encontrou um evento chamado apagar. Gotardo considerou isso a definição de maturidade institucional.

A equipe ensaia as respostas que Gotardo receberá. Falta de aprovação, versão obsoleta, identidade inexistente e falha de armazenamento exigem tratamentos diferentes. Um resultado desconhecido no destino também não é uma exclusão concluída. Se o adaptador traduz tudo para HTTP 200 com “pedido processado”, Gotardo terá de descobrir a diferença por telefone. A compatibilidade deve conservar esses erros significativos, para que a interface não esconda justamente a semântica que o histórico procura explicar.

## Idempotência e efeitos externos

Uma biblioteca pode tentar de novo antes mesmo de o usuário perceber a falha. Por isso, a chave de idempotência precisa estar ligada à identidade, aos argumentos e ao **tenant**, domínio de isolamento de um cliente ou grupo. A mesma chave em outro domínio não deve herdar o resultado do primeiro; argumentos diferentes não devem passar por repetição inocente. Esmyke pergunta ainda por quanto tempo uma nova tentativa pode chegar. A retenção desse registro precisa cobrir o prazo declarado, em vez de terminar quando a equipe se cansa de guardar chaves.

Para efeitos externos, o destino deve cooperar. O log local pode registrar intenção e resultado, mas não controla atomicamente a rede e o serviço remoto. Se o destino oferece chave persistente e consulta de estado, podemos reconciliar. Se oferece apenas uma chamada sem deduplicação, a camada de compatibilidade deve assumir limites e exigir intervenção em resultados ambíguos.

No processo sintético, o simulador de pagamento conserva uma chave por intenção. O retry devolve o recibo existente se os argumentos correspondem. Se os argumentos mudam, recusa. Assim, a API pode apresentar uma experiência previsível mesmo quando a resposta inicial foi perdida. A estabilidade do efeito vem do contrato conjunto, e não de uma propriedade mágica do append.

## Migração de uma aplicação existente

A primeira etapa inventaria operações e pergunta quais mudanças exigem histórico. Nem todos os dados têm o mesmo valor de auditoria. A equipe escolhe uma fatia como correção de beneficiário e registra os eventos correspondentes. Uma projeção reproduz a consulta atual, permitindo comparar o novo caminho com a aplicação existente antes de trocar a leitura principal.

Na migração, Kleber Giordani pede os autores das alterações de cinco anos atrás. A fonte antiga só guardou o estado atual. — Importar o cadastro é possível; importar lembranças que ninguém registrou é outro serviço — observa Velho Satanico. O evento inicial pode representar uma importação ou **baseline**, a linha de base disponível. Não devemos inventar autores nem *timestamps*, marcas de tempo, para mudanças antigas. A partir da fronteira de adoção, os novos acontecimentos passam a carregar a proveniência definida pelo contrato.

O modo paralelo precisa evitar dois escritores concorrentes sem autoridade definida. Se a aplicação grava no banco antigo e no novo log de maneira independente, uma falha entre gravações pode gerar divergência. Estratégias como outbox, captura controlada ou troca gradual de autoridade devem ter garantias e limites documentados. O objetivo é escolher uma fonte de aceitação para cada operação durante a transição.

## Evolução de schema e projeções

O **schema**, ou esquema dos dados, muda; os eventos antigos continuam existindo. Esmyke precisa ensinar a projeção a ler cada versão ou aplicar transformações explícitas. Se corrige um erro no materializador, o componente que calcula a visão, o estado reconstruído pode mudar. Registramos então a versão da lógica e comparamos resultados em fronteiras conhecidas. Um *replay*, a reaplicação dos eventos, executado com código novo pode produzir uma interpretação nova. Conservar os ingredientes não torna todas as receitas iguais.

Para P-2026-001, a versão inicial armazena conta como texto, e a próxima separa banco e identificador. A migração precisa explicar como tratar valores antigos que não podem ser decompostos com segurança. Marcar um campo como desconhecido é melhor do que inventar uma conta válida. A reconstrução deve conservar a possibilidade de voltar ao evento fonte e verificar a transformação aplicada.

Índices também têm ciclo de vida. Um rebuild pode produzir uma projeção nova em paralelo e trocar a leitura quando alcançar a fronteira requerida. Durante esse período, a API deve informar atraso quando relevante. Prometer reconstrução instantânea independentemente de volume, hardware e lógica seria incompatível com o trabalho que o sistema realmente precisa realizar.

## Custos e escolhas

Velho Satanico leva à revisão uma lista menos empolgante que a de funcionalidades: armazenamento, consultas antigas, reconstrução de índices, cópias de segurança, criptografia e verificação. Tudo consome recursos. A equipe precisa medir o custo sob carga representativa e compará-lo com a auditabilidade exigida. Saber reconstruir não faz a reconstrução terminar durante a pausa do atendimento. Preservar mudanças tem valor, mas também tem trabalho de operação.

Por outro lado, a separação entre histórico e projeção permite reconstruir vistas corrompidas, explicar transições e desenvolver novas leituras sem mudar os eventos aceitos. Esses benefícios são concretos quando o contrato é bem definido. A equipe deve evitar conservar ruído sem propósito, pois excesso de dados mal estruturados também dificulta investigação.

Uma API CRUD compatível pode ser a escolha mais simples para adoção. Novos endpoints de intenção explícita podem surgir onde o negócio exige aprovação, reversão ou reconciliação. Não precisamos substituir um vocabulário útil por slogans. Precisamos garantir que cada verbo tenha significado claro e que nenhuma operação destrutiva seja escondida sob uma atualização aparentemente comum.

## Exercício com solução comentada

Retome a manhã de Gotardo e Fred motinha. Ambos editam P-2026-001 a partir da versão 10: Gotardo altera endereço; Fred motinha, beneficiário. O servidor registra os dois pedidos em sequência e alguém conclui que o histórico resolveu a concorrência. Kleber Giordani pede que a equipe termine o raciocínio. O que ainda falta decidir?

Fred motinha identifica o que a ordem não respondeu: a segunda edição era válida sobre o estado produzido pela primeira? Precisamos de pré-condição ou de uma política de mesclagem. Se os campos forem independentes e a regra permitir, o servidor aceita explicitamente a composição. Se a retificação do beneficiário depender da versão completa aprovada, recusa a edição obsoleta e pede nova revisão. Guardar os dois pedidos permite examiná-los; não torna os dois compatíveis.

A solução conserva versão esperada, argumentos e decisão de aceitação. A fronteira de concorrência impede conferir uma versão e gravar sobre outra sem perceber; a API devolve uma versão nova ou um conflito que o cliente consegue tratar. Gotardo continua usando a tela de edição. Fred motinha sabe por que precisa revisar o pedido. E Velho Satanico pode finalmente aposentar a explicação “foi o último que salvou”, que descrevia o susto, mas nunca foi uma regra de negócio suficiente.

> **Lance de Kleber.** O xadrez também tem seus quatro verbos, e nenhum deles apaga a história. Criar é começar a partida. Ler é olhar o tabuleiro. Atualizar é fazer um novo lance, nunca reescrever o anterior. E o mais próximo de um DELETE é o abandono, que também entra na planilha, com o resultado. Fred motinha perguntou o que acontece quando um árbitro anula uma partida. A anulação vira registro, com motivo e responsável; a partida anulada não desaparece do relatório do torneio. Velho Satanico apontou para a frase de Torvalds na epígrafe e ofereceu a versão do banco: — A gente também não quebra o cliente. Traduz o verbo dele em evento.

## Fontes

O uso do log e das projeções foi conferido nos módulos de [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-views/src/lib.rs) e [engine](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-server/src/engine.rs), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`; as operações gRPC estão em `crates/heraclitus-proto/proto/heraclitus.proto`, e as rotas REST, inclusive casos e H-VM, em `crates/heraclitus-server/src/rest.rs`. A camada de compatibilidade e os exemplos deste capítulo são propostas didáticas de aplicação, não a declaração de novos endpoints já presentes no projeto.
