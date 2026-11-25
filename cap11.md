# Consistência que pode ser explicada e verificada

> “Um sistema distribuído é aquele em que a falha de um computador que você nem sabia que existia pode tornar seu próprio computador inutilizável.”
>
> — Leslie Lamport, mensagem eletrônica, 1987

> “Ajude suas peças, para que elas possam ajudar você.”
>
> — Frase atribuída a Paul Morphy

Fred motinha levou cinco canecas para a reunião e anunciou que a equipe tinha quorum. Velho Satanico, o DBA, contou as pessoas e apontou para a cadeira vazia: — Caneca não vota. O bom humor acabou quando Gotardo, a servidora do protocolo, abriu duas telas do laboratório fictício. Uma unidade pedia a retificação do beneficiário de P-2026-001; outra aprovava o pagamento com o cadastro anterior. Se cada lado confirmasse sozinho, alguém teria de escolher depois qual decisão prevaleceria. Antes de disputar velocidade, precisávamos saber em qual ordem as operações haviam sido aceitas e que informação sustentava cada resposta.

Esmyke, a engenheira, escreveu quatro verbos no quadro: receber, replicar, confirmar e projetar. Gotardo reconheceu a diferença: receber uma solicitação no balcão não a torna aprovada. No banco, uma entrada pode ter chegado, ter sido copiada para outra réplica, ter obtido confirmação do consenso ou já estar aplicada na projeção da tela. Chamar tudo de gravação economiza palavras na reunião e cobra juros no plantão. Vamos acompanhar cada etapa com o marcador que lhe pertence.


## Raft e a busca por um consenso compreensível

Diego Ongaro, pesquisador que desenvolveu seu trabalho de doutorado em Stanford, e John Ousterhout, professor e pesquisador de sistemas computacionais na mesma universidade, apresentaram Raft em 2014. Sua importância foi organizar a discussão de consenso em partes como eleição de líder, replicação do log e segurança, com atenção à compreensão do algoritmo. [Artigo — In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), acesso em 1 out. 2026.

Essa referência explica uma tradição técnica; não estabelece que o HeraclitusDB implemente Raft ou herde suas garantias. Quando o livro discute coordenação entre componentes, precisamos identificar o protocolo realmente usado. Copiar termos como líder e quorum sem implementar suas condições não transfere a segurança de um algoritmo para outro sistema.

## Consistência, réplica e quorum

Uma **réplica** conserva uma representação de dados em outro componente. **Consistência** descreve relações permitidas entre operações e respostas, e precisa de um modelo explícito. **Consistência eventual** admite divergência temporária e prevê convergência sob condições declaradas. **Linearizabilidade** exige que operações pareçam ocorrer em uma ordem única compatível com sua ordem observável em tempo real.

Um **quorum** é o conjunto de participantes cujo tamanho e composição permitem decidir segundo o protocolo. No Raft, importa alcançar a maioria apropriada; reunir máquinas numa lista não basta. Uma **máquina de estados replicada** aplica as operações acordadas para manter cópias de estado. Gotardo voltou às telas: — Então duas telas diferentes podem ser atraso, falha ou algo permitido? Podem. Precisamos do contrato e dos progressos observados para distinguir essas situações.

## Quando a rede separa as unidades

Esmyke desenhou cinco participantes e cortou a rede em grupos de três e dois. A maioria simples tem três. Sob as condições do protocolo, esse lado pode continuar confirmando entradas; os dois isolados não conseguem confirmar novas entradas sozinhos. — Nem com prioridade no chamado? — perguntou Fred motinha. Nem assim. O cliente pode observar redirecionamento, eleição, indisponibilidade ou *timeout*, o esgotamento do prazo de espera. A resposta concreta varia; anunciar uma confirmação inexistente viola o contrato.

Essa decisão troca disponibilidade de escrita por uma ordem comum durante a partição. Em outros problemas, aceitar operações independentes em diferentes regiões pode ser uma escolha legítima. Um contador aproximado de acessos e a aprovação de um benefício têm requisitos distintos. A arquitetura precisa partir desses requisitos; não devemos apresentar consistência eventual como defeito universal nem consenso como resposta universal.

Gotardo envia a retificação pela unidade que ficou na minoria e vê o pedido pendente. A maioria, nesse intervalo, registra a aprovação. Quando a rede retorna, Esmyke não pode encaixar a retificação antes da aprovação só para arrumar a história. Precisamos conservar a ordem efetivamente confirmada e realizar a revisão de domínio que couber. Consenso organiza registros. A validade do procedimento administrativo depende das regras do processo e de quem tem autoridade para decidir.

A figura apresenta essa separação entre conectividade e confirmação. As setas representam pedidos e respostas, não uma promessa de latência.

![Uma maioria pode confirmar entradas, enquanto a minoria precisa aguardar a recuperação da comunicação. {w=90%}](imagens/cap11-fluxo.png)

Na figura, acompanhe também a resposta de volta. Se ela se perder, a confirmação pode já ter ocorrido. — A tela ficou muda; o banco não assinou uma declaração de inocência — resume Velho Satanico. Um timeout informa que o cliente não recebeu a resposta no prazo. Para esclarecer o resultado sem duplicar efeitos, a repetição precisa conservar a identidade da operação: é a idempotência entrando na mesma conversa do consenso.

## O que o Raft coordena

Esmyke abre o *crate* `heraclitus-raft`, o pacote Rust que reúne essa parte do projeto. A integração usa OpenRaft e contém alternativas de armazenamento: `MemRaftLog` e `EpisodeStateMachine` aparecem em `consensus.rs`; `FileRaftLog`, em `durable.rs`. Kleber Giordani, a auditora, pergunta qual alternativa estava configurada. A pergunta muda o alcance da demonstração: executar com dados em memória pode mostrar o protocolo, mas não comprova recuperação durável depois que o processo desaparece.

O líder coordena a proposta de entradas e sua replicação. Termos e identificadores de log ajudam a distinguir lideranças e posições. Uma entrada confirmada é aplicada à máquina de estados. Essa aplicação pode produzir o episódio no log da aplicação. O índice Raft e o LSN do episódio pertencem a camadas diferentes. Mesmo quando um fluxo permite correlacioná-los, o software não deve tratá-los como números intercambiáveis sem um contrato explícito.

Durabilidade acrescenta outra pergunta. Quais arquivos foram persistidos, com quais operações de sincronização e sob qual modelo de falha do armazenamento? A maioria do protocolo não substitui essa investigação. Há diferença entre tolerar a queda de um processo, perder uma máquina e perder simultaneamente os discos de várias réplicas. O livro não pode prometer sobrevivência a qualquer desastre apenas porque o nome Raft aparece no repositório.

O código de `EpisodeStateMachine` prevê persistência de metadados como posição aplicada e composição do grupo em um diretório próprio. Esses metadados devem acompanhar o conteúdo recuperado. Se uma reinicialização restaurar episódios e esquecer até onde foram aplicados, poderá repetir efeitos. Se restaurar a posição aplicada sem restaurar o conteúdo correspondente, poderá pular efeitos. A consistência depende do par, não apenas de um arquivo de dados reconhecível.

A v3.0.6 dá respostas mais concretas a Kleber Giordani. O crate tem dois modos, e o padrão é o mais modesto: *log shipping* de líder único, sem promessa de failover. O consenso de verdade, com eleição, quórum e troca automática de líder, fica atrás da funcionalidade de compilação `replication`. Nesse modo, o `FileRaftLog` grava um WAL com CRC no cabeçalho e no payload de cada registro, desde a v3.0.4, e sincroniza antes de avisar o openraft de que a entrada está segura, porque um nó que reinicia sem lembrar o voto do termo atual pode votar duas vezes e produzir dois líderes. Só bytes de episódios viajam pela rede; views e índices são reconstruídos localmente em cada réplica. Fred motinha achou exagero tanto cuidado com um voto. Velho Satanico, que já presenciou uma eleição de síndico decidida por quem esqueceu que tinha votado, discordou.

## Confirmar não é disponibilizar em toda projeção

Gotardo recebe a confirmação e atualiza o painel. Nada muda. Fred motinha já procura uma expressão dramática para o incidente, mas Esmyke pede os marcadores: posição confirmada, posição aplicada na máquina de estados e progresso da projeção que respondeu. A aprovação pode estar confirmada enquanto a tela ainda mostra em análise. Isso pode ser atraso da projeção; a discrepância, sozinha, não prova que o grupo confirmou duas histórias incompatíveis.

Uma leitura que precisa observar determinada escrita deve carregar esse requisito. A gramática de consulta oferece `REQUIRE LSN >=` como parte do contrato de consistência. Isso permite expressar uma precondição; não autoriza inventar um mecanismo de espera automática universal. O resultado pode ser recusado quando o backend ainda não atingiu a posição necessária. A aplicação precisa traduzir essa recusa para uma experiência compreensível, como informação ainda em atualização.

Antes de consultar os fatos do produtor Forge, podemos exigir uma posição mínima. O número é ilustrativo e precisa vir do fluxo de confirmação real, não de uma estimativa baseada no relógio.

```text
REQUIRE LSN >= 104
MATCH (f:OperationalFact)
WHERE f.producer = "heraclitus-forge"
RETURN f LIMIT 20
```

O exemplo usa a sintaxe encontrada em `gql.pest`. O rótulo e o atributo precisam existir na modelagem carregada. Aceitar a sintaxe não cria dados nem certifica que toda interface expõe a mesma funcionalidade. Essa distinção evita transformar um exemplo didático em garantia de implantação.

## Recuperação e composição do grupo

A réplica que volta da pane não recebe alta porque tornou a responder ao ping. Precisa recuperar estado compatível antes de servir leituras que dependem dele. O código contém construção e instalação de *snapshots*, fotografias do estado acompanhadas dos metadados necessários à continuidade. Kleber Giordani pede precisão: essa evidência não demonstra, por si, um protocolo de transferência de segmentos HRKL e manifestos. A fotografia precisa ser entendida pelo que efetivamente contém. Na v3.0.6 ela contém o log de episódios inteiro, serializado como uma lista de episódios crus, e não segmentos HRKL com manifesto. A mudança da v3.0.5 foi de memória, não de formato: o snapshot deixou de ser montado inteiro na RAM, onde chegava a existir em três ou quatro cópias, e passou a ser escrito e lido em lotes, mantendo os mesmos bytes para que nós de versões diferentes continuem conversando durante uma atualização gradual.

Também precisamos planejar mudanças de composição. Substituir uma réplica não consiste apenas em copiar arquivos e alterar um endereço. O consenso precisa conhecer quais participantes fazem parte do grupo. Uma configuração incorreta pode afetar disponibilidade e comprometer as premissas sobre maiorias. Essa operação merece procedimento próprio, com observação dos participantes atuais, inclusão controlada e recuperação verificada. O repositório agora traz um runbook de troca de nó e outro de failover Raft, mas a perda física de um host, a partição real de rede e a parada de um disco continuam no grupo de testes que exigem laboratório externo. Há também uma recusa importante: operações administrativas destrutivas, como destruir chaves, são negadas em nó replicado, porque exigiriam reconciliação no grupo inteiro, e essa reconciliação ainda não existe.

No processo sintético, a unidade desconectada não deve emitir uma aprovação apenas porque conserva uma cópia legível. Ler dados antigos e confirmar uma operação nova são permissões distintas. A organização pode permitir consultas históricas naquela unidade, desde que o corte e a desatualização sejam apresentados. A interface deve evitar expressões como estado atual quando não consegue sustentar essa interpretação.

## Exercício com solução comentada

Gotardo envia a retificação, recebe timeout e repete a solicitação. A segunda resposta informa que o pedido já havia sido aceito, mas o painel continua parado. — Agora temos um sucesso que parece erro e uma tela que parece ontem — diz ela. Quais três observações permitem investigar o caso sem confundir perda da resposta com perda dos dados?

Esmyke começa pela identidade estável da solicitação: ela liga as tentativas à mesma intenção. Em seguida, procura o identificador ou posição devolvida pela confirmação; faltar a primeira resposta não demonstra ausência de *commit*, a confirmação da entrada pelo consenso. Por fim, verifica o progresso da projeção do painel. Com esses três elementos, podemos encontrar uma operação confirmada que a leitura ainda não alcançou, sem descartar a hipótese de falha em qualquer etapa.

Fred motinha sugere mandar outro pedido para ver se a tela acorda. Gotardo conhece esse expediente do balcão: duas capas não resolvem o mesmo processo. Reinserir com identidade nova cria outra solicitação e pode duplicar efeitos. Também seria precipitado declarar perda de dados por causa do painel atrasado. A investigação deve seguir os marcadores de cada camada e explicar a experiência de quem enviou o pedido, em vez de trocar a incerteza por uma certeza improvisada.

## Transformar o contrato em observação operacional

A primeira evidência útil para uma escrita é a resposta associada à identidade do pedido. Ela precisa permitir localizar o resultado sem depender de uma mensagem transitória do terminal. Durante uma investigação, a equipe deve reconstruir a sequência de tentativas, respostas e posições. Registrar apenas sucesso ou erro perde a ambiguidade dos timeouts. Também é inadequado registrar o payload completo quando ele contém dados sensíveis; a identidade técnica pode bastar para correlacionar o fluxo.

Na parede do plantão, cinco indicadores de processo estão verdes. Velho Satanico desenha uma linha entre dois grupos: — Cinco vivos também podem ser cinco incomunicáveis. Para avaliar o consenso, precisamos de liderança, composição, posição confirmada e posição aplicada, coletadas de modo compatível com a versão usada. A quantidade de processos ativos não demonstra maioria alcançável nem capacidade de persistir. O painel deve ajudar a localizar progresso, não apenas distribuir sinal verde.

O terceiro conjunto pertence às projeções. A distância entre o corte exigido e o progresso disponível explica certas recusas de leitura. Não devemos comparar automaticamente números de camadas diferentes. Um índice Raft não é necessariamente um LSN de episódio, e um contador de linhas de uma projeção também não é esse LSN. A correlação precisa ser estabelecida pelo software ou pelo procedimento de diagnóstico.

### A falha durante a resposta

Quando o sucesso se perde no caminho de volta, Gotardo quer uma instrução útil: aguardar, verificar ou repetir? A interface pode mostrar verificação em andamento e impedir uma solicitação independente enquanto esclarece a primeira. O cliente conserva a identidade e segue o contrato de consulta ou repetição. Esse cuidado visual não substitui a idempotência no servidor: outros clientes, reconexões e reinícios também podem reenviar o pedido.

No P-2026-001, a retificação precisa conservar o beneficiário solicitado e sua referência ao protocolo. Se a segunda tentativa enviar outro conteúdo com a mesma identidade, a aplicação deve tratar isso como conflito de uso da identidade, não como uma atualização silenciosa do pedido original. Uma chave idempotente tem significado precisamente porque identifica uma intenção estável. Reutilizá-la para intenções diferentes desfaz esse significado.

### A falha depois da eleição

Uma nova liderança não deve ser interpretada como reinício da história. Os mecanismos do protocolo organizam a continuidade conforme o estado persistido e as entradas conhecidas. O operador precisa conferir recuperação dos participantes e composição vigente, sem forçar a aceitação de entradas em uma minoria apenas para recuperar disponibilidade. Atalhos operacionais podem invalidar as premissas que sustentavam a confirmação comum.

A rede continua fora e Gotardo precisa atender alguém. Pode haver um procedimento para receber uma solicitação pendente, desde que o recibo diga exatamente isso. Escrever confirmado para aliviar a fila transfere a pane para a pessoa que confiará no recibo. — A palavra aceita tem de sobreviver até amanhã — observa Kleber Giordani. O protocolo de negócio deve distinguir recepção e confirmação canônica com a mesma clareza exigida do banco.

### A falha de armazenamento

Se uma réplica apresenta erro ao gravar, o diagnóstico precisa separar falha local de perda da capacidade de maioria. Um grupo pode continuar sob determinadas condições, mas a réplica defeituosa precisa de tratamento para retornar com estado coerente. Copiar um único arquivo de outra máquina sem os metadados correspondentes pode produzir uma recuperação enganosa. O procedimento deve respeitar os mecanismos de snapshot e persistência da implementação.

Na restauração, Velho Satanico encontra a pasta de dados e pergunta pelo restante da família: composição do grupo, metadados Raft e estado da máquina. Um backup precisa conservar esse contexto quando o objetivo é retomar consenso. Restaurar uma cópia para investigação isolada e fazê-la voltar ao grupo são tarefas diferentes. Antes de abrir rede para clientes, a equipe precisa declarar qual delas está executando e verificar o conjunto correspondente.

### Uma revisão de aceite

O aceite do sistema deve incluir expectativas observáveis. Quando a minoria não alcança maioria, nenhuma escrita deve ser anunciada como confirmada por ela. Quando a resposta se perde, uma repetição estável deve permitir esclarecer o resultado. Quando uma projeção fica atrás, a leitura que exige progresso maior deve expor essa condição. Esses casos são mais úteis do que uma afirmação genérica de consistência forte sem situação concreta.

Kleber Giordani encerra o aceite com perguntas que cabem num incidente real: a minoria anunciou alguma escrita sem confirmação? A repetição preservou a intenção? A leitura explicou que estava atrasada? Para P-2026-001, precisamos reconstruir a ordem da retificação e da aprovação, as tentativas e o corte consultado pelo agente. Fred motinha recolhe as canecas. O quorum da reunião pode ir embora; a evidência do experimento precisa ficar, com suas condições e seus limites.

> **Lance de Kleber.** Em 1999, Garry Kasparov jogou pela internet contra “o Mundo”: milhares de pessoas votavam, e o lance mais votado era jogado. Havia regras claras, prazo para votar e um único lance aceito por rodada. O Mundo perdeu mesmo assim, depois de cerca de quatro meses e 62 lances. Kleber Giordani usa essa partida para explicar o Raft a quem chega com expectativas mágicas: o consenso garante que o grupo escolheu um único lance, na ordem combinada; não garante que o lance foi bom. Fred motinha, ainda magoado com o episódio das canecas, perguntou se canecas poderiam ter votado pelo Mundo. Não podiam. Isso já tinha ficado claro.

## Fontes e limites da implementação

A análise deste capítulo usa `crates/heraclitus-raft/src/consensus.rs`, `crates/heraclitus-raft/src/durable.rs` e `crates/heraclitus-query/src/gql.pest`, relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. As mudanças de WAL, snapshot em streaming e gravação de `committed` estão descritas em `docs/md/RELEASE_NOTES_v3.0.4.md` e `docs/md/RELEASE_NOTES_v3.0.5.md`; os runbooks citados estão em `docs/qualification/runbooks/raft-failover.md` e `docs/runbooks/node-replacement.md`. A [máquina de estados e a integração Raft](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-raft/src/consensus.rs) mostram os mecanismos discutidos. A leitura do código não equivale a executar uma campanha de falhas. Latência, configuração efetivamente usada e capacidade de recuperação precisam de validação no ambiente escolhido.
