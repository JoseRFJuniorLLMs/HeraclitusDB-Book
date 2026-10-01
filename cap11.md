# Consistência que pode ser explicada e verificada

O protocolo do processo sintético P-2026-001 já foi registrado quando duas unidades recebem instruções diferentes. Uma solicita a retificação do beneficiário. A outra aprova o pagamento com o cadastro anterior. Se cada unidade confirmar sua operação sem consultar as demais, será necessário escolher posteriormente qual decisão prevalece. Essa escolha pode apagar uma intenção legítima ou produzir uma aprovação sem os requisitos necessários. O problema aparece antes de qualquer discussão sobre velocidade. Precisamos saber em qual ordem as operações foram aceitas e quais informações sustentaram cada resposta.

A consistência é um contrato observável. A aplicação precisa distinguir uma solicitação recebida, uma entrada replicada, uma entrada confirmada pelo consenso e uma projeção que já aplicou essa entrada. Chamar todos esses momentos de gravação esconde diferenças que reaparecem durante uma pane. Neste capítulo, vamos acompanhar o caminho entre a requisição e a leitura, sem assumir que um único marcador representa todas as etapas.


## Raft e a busca por um consenso compreensível

Diego Ongaro, pesquisador que desenvolveu seu trabalho de doutorado em Stanford, e John Ousterhout, professor e pesquisador de sistemas computacionais na mesma universidade, apresentaram Raft em 2014. Sua importância foi organizar a discussão de consenso em partes como eleição de líder, replicação do log e segurança, com atenção à compreensão do algoritmo. [Artigo — In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), acesso em 1 out. 2026.

Essa referência explica uma tradição técnica; não estabelece que o HeraclitusDB implemente Raft ou herde suas garantias. Quando o livro discute coordenação entre componentes, precisamos identificar o protocolo realmente usado. Copiar termos como líder e quorum sem implementar suas condições não transfere a segurança de um algoritmo para outro sistema.

## Consistência, réplica e quorum

Uma **réplica** conserva uma representação de dados em outro componente. **Consistência** descreve relações permitidas entre operações e respostas, e precisa de um modelo explícito. **Consistência eventual** admite divergência temporária e prevê convergência sob condições declaradas. **Linearizabilidade** exige que operações pareçam ocorrer em uma ordem única compatível com sua ordem observável em tempo real.

Um **quorum** é um conjunto de participantes cujo tamanho e composição permitem tomar uma decisão segundo um protocolo. Uma **máquina de estados replicada** mantém cópias de um estado aplicando operações acordadas. No processo sintético, duas telas mostrando beneficiários diferentes podem indicar uma projeção atrasada, uma falha ou um comportamento permitido pelo contrato. Só chamar ambas de réplicas não responde qual dessas situações ocorreu.

## Quando a rede separa as unidades

Considere cinco participantes de um grupo de consenso. Uma maioria simples contém três participantes. Se a rede formar grupos de três e dois, a parte majoritária pode continuar conforme as condições do protocolo, enquanto a parte minoritária não consegue confirmar novas entradas. Isso não significa que todo pedido receberá um erro instantâneo e com um nome específico. O cliente pode observar redirecionamento, tentativa de eleição, indisponibilidade ou timeout. O contrato relevante é não informar sucesso como se uma confirmação tivesse ocorrido quando ela não ocorreu.

Essa decisão troca disponibilidade de escrita por uma ordem comum durante a partição. Em outros problemas, aceitar operações independentes em diferentes regiões pode ser uma escolha legítima. Um contador aproximado de acessos e a aprovação de um benefício têm requisitos distintos. A arquitetura precisa partir desses requisitos; não devemos apresentar consistência eventual como defeito universal nem consenso como resposta universal.

No P-2026-001, a retificação é enviada à unidade que ficou na minoria. O atendente vê a solicitação pendente. Enquanto isso, a maioria registra uma aprovação. Quando a rede retorna, não basta inserir silenciosamente a retificação antes da aprovação. O sistema precisa preservar a ordem efetivamente confirmada e permitir uma nova decisão de domínio, como revisar a aprovação. O protocolo de consenso organiza registros; ele não decide sozinho qual procedimento administrativo é válido.

A figura apresenta essa separação entre conectividade e confirmação. As setas representam pedidos e respostas, não uma promessa de latência.

![Uma maioria pode confirmar entradas, enquanto a minoria precisa aguardar a recuperação da comunicação. {w=90%}](imagens/cap11-fluxo.png)

Observe que o cliente precisa interpretar a ausência de resposta. Um timeout não prova que a entrada deixou de existir. A confirmação pode ter ocorrido antes de a resposta se perder. Essa ambiguidade explica por que repetição e idempotência fazem parte do mesmo desenho que o consenso.

## O que o Raft coordena

O crate `heraclitus-raft` contém a integração com OpenRaft, estruturas de máquina de estados e implementações de armazenamento. Em `consensus.rs`, aparecem tanto `MemRaftLog` quanto `EpisodeStateMachine`; em `durable.rs`, aparece `FileRaftLog`. A existência dessas alternativas exige atenção à configuração usada. Um ensaio com armazenamento em memória demonstra o protocolo, mas não demonstra recuperação durável após a perda do processo.

O líder coordena a proposta de entradas e sua replicação. Termos e identificadores de log ajudam a distinguir lideranças e posições. Uma entrada confirmada é aplicada à máquina de estados. Essa aplicação pode produzir o episódio no log da aplicação. O índice Raft e o LSN do episódio pertencem a camadas diferentes. Mesmo quando um fluxo permite correlacioná-los, o software não deve tratá-los como números intercambiáveis sem um contrato explícito.

Durabilidade acrescenta outra pergunta. Quais arquivos foram persistidos, com quais operações de sincronização e sob qual modelo de falha do armazenamento? A maioria do protocolo não substitui essa investigação. Há diferença entre tolerar a queda de um processo, perder uma máquina e perder simultaneamente os discos de várias réplicas. O livro não pode prometer sobrevivência a qualquer desastre apenas porque o nome Raft aparece no repositório.

O código de `EpisodeStateMachine` prevê persistência de metadados como posição aplicada e composição do grupo em um diretório próprio. Esses metadados devem acompanhar o conteúdo recuperado. Se uma reinicialização restaurar episódios e esquecer até onde foram aplicados, poderá repetir efeitos. Se restaurar a posição aplicada sem restaurar o conteúdo correspondente, poderá pular efeitos. A consistência depende do par, não apenas de um arquivo de dados reconhecível.

## Confirmar não é disponibilizar em toda projeção

A aprovação pode estar confirmada enquanto a projeção usada pelo painel ainda mostra o protocolo em análise. Nesse instante, a discrepância não prova que duas histórias foram confirmadas. Ela pode indicar apenas atraso de aplicação da projeção. Para diagnosticar o caso, precisamos da posição confirmada no log, da posição aplicada na máquina de estados e do progresso da projeção que respondeu à consulta.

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

Um participante que retorna precisa recuperar um estado compatível antes de servir leituras que dependam desse estado. O código contém construção e instalação de snapshots da máquina de estados. Um snapshot representa estado e metadados necessários para continuar a aplicação; não deve ser descrito automaticamente como transferência de segmentos HRKL e manifestos por um protocolo que não foi demonstrado.

Também precisamos planejar mudanças de composição. Substituir uma réplica não consiste apenas em copiar arquivos e alterar um endereço. O consenso precisa conhecer quais participantes fazem parte do grupo. Uma configuração incorreta pode afetar disponibilidade e comprometer as premissas sobre maiorias. Essa operação merece procedimento próprio, com observação dos participantes atuais, inclusão controlada e recuperação verificada.

No processo sintético, a unidade desconectada não deve emitir uma aprovação apenas porque conserva uma cópia legível. Ler dados antigos e confirmar uma operação nova são permissões distintas. A organização pode permitir consultas históricas naquela unidade, desde que o corte e a desatualização sejam apresentados. A interface deve evitar expressões como estado atual quando não consegue sustentar essa interpretação.

## Exercício com solução comentada

Um cliente envia a retificação, recebe timeout e tenta novamente. A segunda resposta informa que o pedido já havia sido aceito. O painel permanece desatualizado por alguns instantes. Identifique três observações que precisam ser registradas para investigar o episódio sem confundir perda de resposta com perda de dados.

A primeira é a identidade estável da solicitação. Ela permite reconhecer a repetição e recuperar o resultado original. A segunda é o identificador ou posição devolvida pela confirmação, pois a ausência da primeira resposta não demonstra ausência de commit. A terceira é o progresso da projeção do painel. Com essas informações, conseguimos separar uma confirmação existente de uma consulta que ainda não a observa.

Uma resposta incorreta seria reinserir a retificação com nova identidade para forçar o painel a mudar. Isso cria dois pedidos independentes e pode duplicar os efeitos de domínio. Outra seria anunciar que o cluster perdeu dados apenas porque a projeção está atrasada. A investigação deve seguir os marcadores de cada camada. O objetivo é explicar a experiência do usuário com evidência, preservando a possibilidade de uma falha real em qualquer uma delas.

## Transformar o contrato em observação operacional

A primeira evidência útil para uma escrita é a resposta associada à identidade do pedido. Ela precisa permitir localizar o resultado sem depender de uma mensagem transitória do terminal. Durante uma investigação, a equipe deve reconstruir a sequência de tentativas, respostas e posições. Registrar apenas sucesso ou erro perde a ambiguidade dos timeouts. Também é inadequado registrar o payload completo quando ele contém dados sensíveis; a identidade técnica pode bastar para correlacionar o fluxo.

O segundo conjunto de sinais pertence ao grupo de consenso. Liderança, composição, posição de confirmação e posição aplicada ajudam a explicar o que ocorreu. Esses sinais devem ser coletados de forma compatível com a versão implantada. Um painel que mostra apenas quantos processos estão vivos não demonstra maioria alcançável nem progresso da máquina de estados. Cinco processos ativos podem estar divididos pela rede ou incapazes de persistir.

O terceiro conjunto pertence às projeções. A distância entre o corte exigido e o progresso disponível explica certas recusas de leitura. Não devemos comparar automaticamente números de camadas diferentes. Um índice Raft não é necessariamente um LSN de episódio, e um contador de linhas de uma projeção também não é esse LSN. A correlação precisa ser estabelecida pelo software ou pelo procedimento de diagnóstico.

### A falha durante a resposta

Uma resposta de sucesso pode se perder depois da confirmação. O cliente deve preservar a identidade da operação e consultar ou repetir conforme o contrato. Para o atendente, a interface pode mostrar verificação em andamento e bloquear uma nova solicitação independente até esclarecer a primeira. O bloqueio de interface não substitui idempotência no servidor, pois outros clientes e reinícios podem repetir o envio.

No P-2026-001, a retificação precisa conservar o beneficiário solicitado e sua referência ao protocolo. Se a segunda tentativa enviar outro conteúdo com a mesma identidade, a aplicação deve tratar isso como conflito de uso da identidade, não como uma atualização silenciosa do pedido original. Uma chave idempotente tem significado precisamente porque identifica uma intenção estável. Reutilizá-la para intenções diferentes desfaz esse significado.

### A falha depois da eleição

Uma nova liderança não deve ser interpretada como reinício da história. Os mecanismos do protocolo organizam a continuidade conforme o estado persistido e as entradas conhecidas. O operador precisa conferir recuperação dos participantes e composição vigente, sem forçar a aceitação de entradas em uma minoria apenas para recuperar disponibilidade. Atalhos operacionais podem invalidar as premissas que sustentavam a confirmação comum.

A indisponibilidade de escrita também precisa de um procedimento de negócio. O protocolo pode ser recebido como solicitação pendente fora da confirmação final, desde que a organização diferencie essas situações. Não devemos emitir um recibo que declara aceitação canônica se o pedido ainda aguarda o sistema. A linguagem da interface participa do contrato, pois é ela que o usuário utilizará para tomar a próxima decisão.

### A falha de armazenamento

Se uma réplica apresenta erro ao gravar, o diagnóstico precisa separar falha local de perda da capacidade de maioria. Um grupo pode continuar sob determinadas condições, mas a réplica defeituosa precisa de tratamento para retornar com estado coerente. Copiar um único arquivo de outra máquina sem os metadados correspondentes pode produzir uma recuperação enganosa. O procedimento deve respeitar os mecanismos de snapshot e persistência da implementação.

Backups também precisam conservar contexto. A composição do grupo, os metadados Raft e a máquina de estados não são acessórios descartáveis quando o objetivo é retomar consenso. Uma restauração para investigação isolada tem requisitos diferentes de uma restauração que voltará ao grupo. A equipe deve definir qual objetivo está executando antes de abrir portas de rede e permitir atendimento a clientes.

### Uma revisão de aceite

O aceite do sistema deve incluir expectativas observáveis. Quando a minoria não alcança maioria, nenhuma escrita deve ser anunciada como confirmada por ela. Quando a resposta se perde, uma repetição estável deve permitir esclarecer o resultado. Quando uma projeção fica atrás, a leitura que exige progresso maior deve expor essa condição. Esses casos são mais úteis do que uma afirmação genérica de consistência forte sem situação concreta.

O objetivo do aceite não é demonstrar ausência de toda falha possível. É verificar os contratos necessários ao uso pretendido e registrar as condições do experimento. Para P-2026-001, a ordem da retificação e da aprovação, a identidade das tentativas e o corte da decisão do agente precisam permanecer explicáveis. Esse critério permite avaliar um incidente com fatos de cada camada e localizar a próxima ação de recuperação.

## Fontes e limites da implementação

A análise deste capítulo usa `crates/heraclitus-raft/src/consensus.rs`, `crates/heraclitus-raft/src/durable.rs` e `crates/heraclitus-query/src/gql.pest`, na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. A [máquina de estados e a integração Raft](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-raft/src/consensus.rs) mostram os mecanismos discutidos. A leitura do código não equivale a executar uma campanha de falhas. Latência, configuração efetivamente usada e capacidade de recuperação precisam de validação no ambiente escolhido.
