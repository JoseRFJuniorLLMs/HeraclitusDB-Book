# Usar uma API CRUD sem perder o histórico

A aplicação que atende ao processo sintético P-2026-001 já possui telas de cadastro, consulta, edição e cancelamento. Sua equipe não pode reescrever todos os clientes apenas porque decidiu preservar um histórico canônico. O desafio é conservar a interface compreensível para usuários e integrações, enquanto muda a semântica interna das operações que antes sobrescreviam informação. CRUD continua útil como vocabulário de interação; o armazenamento precisa explicitar o significado histórico de cada mudança.

Uma edição de endereço pode continuar sendo apresentada como atualização. Internamente, o sistema registra uma correção com autor, motivo e referência à versão anterior. Um cancelamento pode continuar sendo apresentado como exclusão lógica. Internamente, um evento muda a visibilidade da entidade conforme a política. Essa tradução permite adotar preservação incrementalmente, sem afirmar que todas as APIs existentes precisam desaparecer.


## Fielding e a arquitetura da Web

Roy Thomas Fielding é um pesquisador e engenheiro de software que participou do desenvolvimento de tecnologias da Web e apresentou REST em sua tese de doutorado de 2000. Sua contribuição sistematizou um estilo arquitetural para sistemas distribuídos de hipermídia. REST não é apenas uma lista de métodos HTTP associados a operações de banco. [Tese de Fielding — Architectural Styles and the Design of Network-based Software Architectures](https://ics.uci.edu/~fielding/pubs/dissertation/), acesso em 1 out. 2026.

Essa história é útil porque a interface pode oferecer uma operação familiar de alteração sem exigir que o armazenamento canônico apague a versão anterior. A solicitação de trocar Pessoa A por Pessoa B pode produzir um evento de retificação e uma nova projeção. O comportamento da API e a representação física precisam ser descritos separadamente.

## CRUD, recurso, HTTP e idempotência

**CRUD** reúne _Create, Read, Update, Delete_: criar, ler, atualizar e excluir. Um **recurso** é aquilo que a interface identifica e manipula segundo seu contrato. **HTTP**, _Hypertext Transfer Protocol_, é o protocolo usado na comunicação de muitas APIs da Web. Um **endpoint** é um ponto de acesso a uma operação ou conjunto de recursos; seu caminho não define sozinho a semântica.

Uma operação **idempotente** pode ser repetida sem acrescentar um efeito diferente dentro das condições definidas. Isso não significa que toda tentativa produza o mesmo log operacional ou a mesma resposta de rede. **Exclusão lógica** altera visibilidade ou estado conforme uma regra, enquanto **remoção física** elimina uma representação armazenada. Se a API oferece exclusão, deve explicar qual dessas ações ocorre e como ela se relaciona com retenção e histórico.

## Separar comando, evento e estado

Um comando expressa o que alguém deseja fazer. Um evento registra algo que o sistema aceitou sob determinado contrato. Uma projeção apresenta o estado derivado desses eventos. A diferença evita registrar uma intenção negada como se fosse um efeito concluído. O comando atualizar beneficiário pode resultar em rejeição, pendência de aprovação ou correção aceita; cada desfecho precisa de representação adequada.

No processo contínuo, o cliente envia conta B e informa a versão que conhece. O servidor verifica identidade, autorização e pré-condição. Se aceita, produz um evento de alteração. A projeção passa a mostrar B, enquanto o histórico conserva A. Se a aprovação exigida falta, a projeção não deve mudar apenas porque a intenção foi registrada. A existência de um evento de solicitação não determina sozinha o novo estado de negócio.

Um contraexemplo é usar o mesmo evento `Atualizado` para proposta e confirmação externa. Depois de um timeout, a aplicação não sabe se a atualização realmente ocorreu. É preferível distinguir solicitação, autorização, início e resultado quando a operação atravessa fronteiras. O nível de detalhe depende do contrato; uma correção interna simples e um pagamento externo não precisam do mesmo fluxo.

## Traduzir Create

Criar uma entidade significa registrar sua identidade e os atributos iniciais aceitos. O evento deve ter identificador próprio e vínculo com o comando. A chave idempotente evita que um retry transforme a mesma intenção em duas entidades. A escolha de identidade precisa sobreviver à recuperação, e não depender somente de um contador mantido na memória do processo.

Para P-2026-001, o comando de abertura tem uma chave estável. Se o cliente perde a resposta e repete exatamente o pedido, o sistema deve devolver um resultado compatível com o contrato anterior. Se repete a chave com atributos diferentes, deve sinalizar conflito. Essa distinção protege a semântica da criação: idempotência não é licença para alterar silenciosamente o significado de uma chave já usada.

O cliente também precisa saber o que significa sucesso. Uma resposta pode informar que o comando foi aceito, que o evento foi confirmado ou que a projeção já está atualizada. Essas etapas podem coincidir em algumas configurações e divergir em outras. O contrato da API deve especificar a fronteira, para que o cliente não confunda aceitação assíncrona com disponibilidade imediata em todas as consultas.

## Traduzir Read

Uma leitura pode pedir estado atual, estado em uma fronteira histórica ou a sequência de acontecimentos. Essas são consultas diferentes. Uma API CRUD pode oferecer o estado atual como padrão e acrescentar filtros temporais explícitos para clientes que precisam de auditoria. O retorno deve informar watermark ou versão suficiente para interpretar a atualidade da projeção.

A leitura histórica de P-2026-001 antes da correção mostra A; depois da correção mostra B. A consulta dos eventos mostra como a transição foi aceita. Uma busca multimodal pode recuperar documentos associados, mas seu índice também precisa ter fronteira conhecida. Se o índice de texto está atrasado, ausência em busca não prova ausência no histórico.

Autorização temporal merece atenção. Ter acesso hoje não significa automaticamente poder ler todos os dados antigos, e uma permissão revogada não deve reaparecer porque a pessoa consulta uma projeção histórica. A política da aplicação precisa definir se avalia acesso atual, acesso histórico ou combinação dos dois. O armazenamento conserva acontecimentos; a API governa quem pode consultá-los.

## Traduzir Update

Atualizar uma entidade pode ser uma correção, uma transição de estado ou uma substituição de uma interpretação. O evento deve dizer qual dessas ações ocorreu. Uma correção de nome mantém referência ao valor anterior. Uma mudança de situação pode exigir pré-condição específica. Um documento substituído pode permanecer acessível para auditoria, enquanto a projeção operacional aponta para a versão vigente.

O problema de concorrência continua existindo. Dois clientes podem editar P-2026-001 a partir da mesma versão. O log consegue registrar ambos em sequência, mas essa ordem não define qual combinação é válida para o negócio. Precisamos de comparação de versão, política de merge ou rejeição do comando obsoleto. Append-only não elimina atualização perdida na interpretação se a aplicação simplesmente aceita toda mudança sem pré-condição.

Antes do pseudocódigo, explicitamos a finalidade: impedir que uma edição baseada em estado antigo substitua silenciosamente outra já aceita. O exemplo é didático, sem alegar um endpoint concreto do projeto.

```python
estado = consultar_estado(processo)
if pedido.versao_esperada != estado.versao:
	responder_conflito(estado.versao)
evento = aceitar_correcao(pedido, estado)
confirmacao = anexar_evento(evento)
responder_com_versao(confirmacao.lsn)
```

A comparação e o append precisam integrar uma fronteira de concorrência apropriada. Fazer a leitura e depois gravar sem proteção pode introduzir uma janela TOCTOU. O pseudocódigo mostra a intenção lógica, não uma solução completa para todos os motores. A implementação precisa garantir que a pré-condição avaliada corresponda ao estado sobre o qual o comando é aceito.

## Traduzir Delete

Excluir na interface pode significar ocultar da operação corrente, cancelar uma entidade, revogar acesso, expurgar conteúdo ou destruir material de chave. Esses efeitos não são equivalentes. Uma API deve nomear e documentar a escolha. Registrar um tombstone pode retirar P-2026-001 da lista ativa, mas não apaga automaticamente documentos de backups, exportações e índices externos.

O histórico também não autoriza preservar indefinidamente conteúdo que deveria ser eliminado sob uma política aplicável. Podemos separar metadados mínimos de auditoria e payload cifrado, com gestão de retenção e chaves. A escolha exige examinar finalidade e custódia. Destruir uma chave é um mecanismo técnico com alcance limitado às cópias dependentes dela; não deve ser descrito como apagamento universal sem inventário das réplicas.

Se existe uma obrigação de preservação, a exclusão pode exigir aprovação e entrar no protocolo privilegiado. A API deve explicar ao usuário a pendência em termos do negócio. Não é necessário expor detalhes do motor de log na tela; é necessário mostrar que a ação ainda não foi concluída e qual condição impede o término. O contrato técnico suporta uma interação clara.

## O caminho entre interface e histórico

A figura mostra que uma API familiar pode conservar um histórico de mudanças sem expor sua estrutura física a todos os clientes.

![Comandos CRUD passam por validação e geram eventos; as leituras consultam projeções com fronteira conhecida. {w=90%}](imagens/cap28-fluxo.png)

A projeção apresenta o estado apropriado ao uso cotidiano. O histórico permite investigação e reconstrução. Esses caminhos compartilham identidade e contrato, mas têm responsabilidades diferentes. O cliente não precisa pedir replay completo para exibir a conta vigente. O auditor não deve depender apenas da tela atual para explicar a mudança da conta.

A camada de compatibilidade deve preservar erros significativos. Uma aprovação ausente não é igual a uma falha de armazenamento. Uma versão obsoleta não é igual a uma identidade inexistente. Um resultado desconhecido no destino não é uma exclusão concluída. Se o adaptador converte tudo para HTTP 200 com uma mensagem genérica, perde a semântica que o histórico foi criado para conservar.

## Idempotência e efeitos externos

Clientes repetem pedidos por timeout, reconexão e retentativas de bibliotecas. O contrato precisa ligar chave, identidade, tenant e argumentos. Aceitar a mesma chave em outro tenant pode produzir confusão de escopo. Aceitar argumentos distintos como repetição pode esconder uma alteração indevida. A política de retenção do registro de idempotência também precisa acompanhar o prazo em que retries podem chegar.

Para efeitos externos, o destino deve cooperar. O log local pode registrar intenção e resultado, mas não controla atomicamente a rede e o serviço remoto. Se o destino oferece chave persistente e consulta de estado, podemos reconciliar. Se oferece apenas uma chamada sem deduplicação, a camada de compatibilidade deve assumir limites e exigir intervenção em resultados ambíguos.

No processo sintético, o simulador de pagamento conserva uma chave por intenção. O retry devolve o recibo existente se os argumentos correspondem. Se os argumentos mudam, recusa. Assim, a API pode apresentar uma experiência previsível mesmo quando a resposta inicial foi perdida. A estabilidade do efeito vem do contrato conjunto, e não de uma propriedade mágica do append.

## Migração de uma aplicação existente

A primeira etapa inventaria operações e pergunta quais mudanças exigem histórico. Nem todos os dados têm o mesmo valor de auditoria. A equipe escolhe uma fatia como correção de beneficiário e registra os eventos correspondentes. Uma projeção reproduz a consulta atual, permitindo comparar o novo caminho com a aplicação existente antes de trocar a leitura principal.

O histórico anterior não pode ser reconstruído com precisão se a fonte só conserva estado atual. A migração inicial deve registrar um evento de importação ou baseline, deixando claro que ele representa a fotografia disponível. Inventar autores e timestamps de alterações antigas produziria uma história falsa. A partir da fronteira de adoção, novas mudanças passam a ter a proveniência definida pelo contrato.

O modo paralelo precisa evitar dois escritores concorrentes sem autoridade definida. Se a aplicação grava no banco antigo e no novo log de maneira independente, uma falha entre gravações pode gerar divergência. Estratégias como outbox, captura controlada ou troca gradual de autoridade devem ter garantias e limites documentados. O objetivo é escolher uma fonte de aceitação para cada operação durante a transição.

## Evolução de schema e projeções

Eventos antigos continuam existindo quando o schema muda. A projeção precisa saber como interpretar cada versão ou aplicar transformações explícitas. Corrigir um bug no materializador pode mudar o estado reconstruído; por isso, registramos versão da lógica e comparamos resultados em fronteiras conhecidas. Replay com código novo não significa necessariamente identidade com a interpretação antiga.

Para P-2026-001, a versão inicial armazena conta como texto, e a próxima separa banco e identificador. A migração precisa explicar como tratar valores antigos que não podem ser decompostos com segurança. Marcar um campo como desconhecido é melhor do que inventar uma conta válida. A reconstrução deve conservar a possibilidade de voltar ao evento fonte e verificar a transformação aplicada.

Índices também têm ciclo de vida. Um rebuild pode produzir uma projeção nova em paralelo e trocar a leitura quando alcançar a fronteira requerida. Durante esse período, a API deve informar atraso quando relevante. Prometer reconstrução instantânea independentemente de volume, hardware e lógica seria incompatível com o trabalho que o sistema realmente precisa realizar.

## Custos e escolhas

Preservar mudanças aumenta volume e exige política de armazenamento. Consultas históricas podem custar mais que leituras do estado corrente. Rebuild, backup, criptografia e verificação também consomem recursos. A arquitetura deve medir esses custos sob carga representativa e compará-los com o valor da auditabilidade requerida. Não existe benefício gratuito apenas por usar eventos.

Por outro lado, a separação entre histórico e projeção permite reconstruir vistas corrompidas, explicar transições e desenvolver novas leituras sem mudar os eventos aceitos. Esses benefícios são concretos quando o contrato é bem definido. A equipe deve evitar conservar ruído sem propósito, pois excesso de dados mal estruturados também dificulta investigação.

Uma API CRUD compatível pode ser a escolha mais simples para adoção. Novos endpoints de intenção explícita podem surgir onde o negócio exige aprovação, reversão ou reconciliação. Não precisamos substituir um vocabulário útil por slogans. Precisamos garantir que cada verbo tenha significado claro e que nenhuma operação destrutiva seja escondida sob uma atualização aparentemente comum.

## Exercício com solução comentada

Dois clientes editam P-2026-001 a partir da versão 10. Um altera endereço e outro altera beneficiário. O servidor registra ambos em sequência e a equipe afirma que o histórico resolveu a concorrência. O que ainda falta decidir?

O histórico conserva a ordem aceita, mas não define se a segunda edição era válida sobre o estado resultante da primeira. Precisamos de política de pré-condição ou merge. Se os campos forem independentes e a regra permitir combinação, o servidor pode aceitar explicitamente essa composição. Se a mudança de beneficiário depende da versão completa aprovada, deve recusar a edição obsoleta e pedir nova revisão.

A solução registra versão esperada, argumentos e decisão de aceitação. A fronteira de concorrência impede checar uma versão e gravar sobre outra sem perceber. A API responde com a nova versão ou com conflito significativo. Esse desenho conserva a interface de edição, melhora a explicação do resultado e mantém o histórico útil para auditoria.

## Fontes

O uso do log e das projeções foi conferido nos módulos de [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs) e [engine](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/engine.rs), consultados localmente em 1 de outubro de 2026. A camada de compatibilidade e os exemplos deste capítulo são propostas didáticas de aplicação, não a declaração de novos endpoints já presentes no projeto.
