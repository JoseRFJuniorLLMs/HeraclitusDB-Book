# Da observação na borda ao fato recebido pelo servidor

O sistema que protocola P-2026-001 escreve uma linha em um arquivo local. A linha informa a operação, mas não chega imediatamente ao servidor central. A máquina pode ficar sem rede, o arquivo pode ser rotacionado e o formato pode mudar depois de uma atualização. Antes de discutir índices e agentes, precisamos acompanhar como essa observação se torna um registro que pode ser enviado, reconhecido e auditado.

O Heraclitus-Forge atua nessa fronteira de ingestão. Ele possui formatos de borda, conectores, runner, quarentena e ponte para o HeraclitusDB. A fronteira é importante: um LSN de borda não deve ser confundido com o LSN do servidor. A observação local e sua confirmação central são acontecimentos relacionados, com identidades e condições de persistência próprias.


## A fronteira entre observar e registrar

Uma anotação feita por um observador e uma entrada admitida no registro central ocupam lugares diferentes na história. Essa separação oferece uma maneira simples de compreender a ingestão: a origem declara algo, o transporte leva a declaração e o receptor decide se ela satisfaz seu contrato. Um sensor ou agente situado longe do servidor pode trabalhar com conexão intermitente e relógio diferente.

Essa dificuldade motiva separar tempo da observação, tempo do recebimento e identidade da mensagem. Se o mesmo aviso chega duas vezes porque a conexão caiu, a história não deve concluir automaticamente que o acontecimento ocorreu duas vezes. A confirmação recebida pela origem também precisa dizer qual etapa foi concluída.

## Edge, envelope, UUID e idempotência

_Edge_, ou borda, designa componentes próximos da fonte de dados ou do ambiente de execução, conforme a arquitetura. Um **envelope** reúne conteúdo e metadados necessários ao transporte e à interpretação. **UUID**, _Universally Unique Identifier_, designa uma família de identificadores cujo objetivo é permitir identificação sem um contador central para todos os participantes; suas propriedades dependem da versão e da geração adotadas.

**Idempotência** significa que repetir uma operação com a mesma identidade e condições definidas não acrescenta um efeito de negócio diferente. Não é simplesmente receber o mesmo texto. Duas retificações iguais podem ser atos legítimos distintos, enquanto duas entregas da mesma retificação podem ser retransmissões. Por isso, a identidade do acontecimento e a identidade da tentativa de entrega devem ser examinadas separadamente.

## Uma linha não chega pronta ao domínio

Uma linha de log pode conter o nome de um usuário, a operação executada e um horário da máquina. Nenhum desses campos é necessariamente suficiente para identificar o titular ou provar a autorização da operação. O parser reconhece uma forma; a regra do conector atribui significado aos campos. Se a origem mudou a mensagem, uma correspondência parcial pode interpretar o dado incorretamente. Por isso precisamos de casos positivos, negativos e observações desconhecidas.

No processo sintético, uma linha informa alteração do beneficiário. Ela pode representar uma tentativa, uma solicitação aceita ou uma alteração efetivamente concluída. O conector deve preservar essa diferença quando a fonte a oferece. Transformar qualquer ocorrência da palavra alteração em retificação concluída cria um fato mais forte do que a observação permite. Um formato canônico não corrige automaticamente uma interpretação exagerada.

O Forge exige identidades de tenant, datasource e sensor no caminho de ingestão descrito. O tenant ajuda a delimitar o contexto; o datasource identifica a fonte lógica; o sensor identifica o coletor. O caminho físico do arquivo pode mudar durante rotação e não substitui uma identidade estável. Usar um valor adivinhado compromete tanto isolamento quanto explicação da origem.

## A história de borda

O formato HDB2 e os registros HFB2 aparecem na implementação local do Forge. Eles preservam fatos e metadados de integridade. CRC-32C ajuda a detectar determinadas corrupções físicas; hashes e assinaturas sustentam verificações criptográficas com outro propósito. Esses mecanismos não devem ser tratados como sinônimos. Uma soma de verificação rápida não oferece a mesma evidência de autenticidade que uma assinatura validada com uma chave confiável.

Também precisamos delimitar o que a evidência cobre. Se alguém altera o arquivo de origem antes de o coletor observá-lo, a proteção do registro de borda não recupera por si só o texto anterior. Ela protege a representação que foi capturada e autenticada conforme o contrato. A integridade da fonte exige controles adicionais, como permissões, monitoração e coleta suficientemente próxima da emissão.

A figura mostra a observação, a persistência local e a confirmação central como etapas distintas. Uma seta representa transmissão, e não equivalência entre os formatos.

![O fato passa por interpretação e persistência de borda antes de receber confirmação do servidor central. {w=90%}](imagens/cap17-fluxo.png)

Observe o retorno da confirmação. A ponte precisa saber qual evento central corresponde ao fato enviado. Sem esse retorno estável, uma repetição pode criar um novo evento e tornar impossível distinguir falha de transporte de nova ocorrência.

## O contrato da ponte

`INTEGRATION_CONTRACT.md`, consultado localmente em `D:/DEV/Heraclitus-Forge`, descreve versões de envelope, fato e API. A igualdade esperada entre versões faz parte da validação. O documento também descreve exportação de uma fotografia privada do arquivo de borda e dos sidecars, verificação de integridade e emissão de JSONL em ordem de LSN. Esses passos não podem ser substituídos por copiar bytes de um arquivo ativo sem considerar coerência.

A ponte valida campos e atestado antes do envio. O contrato utiliza uma chave idempotente derivada de `source_id`, LSN de borda e `fact_id`. Essa identidade é diferente da chave tripartite interna que o livro discute em outros contextos. Cada fronteira precisa explicar sua própria identidade para que a pessoa leitora não suponha que qualquer hash serve para deduplicar todo o percurso.

O checkpoint central é avançado depois do ACK. Se o processo cair depois do ACK e antes do checkpoint, a repetição deve recuperar o evento original conforme o contrato. Esse intervalo é normal em uma entrega pelo menos uma vez. O objetivo é que repetir seja seguro, não fingir que a rede garante uma única tentativa.

## Identidade do produtor e identidade do titular

O contrato local distingue `attrs.producer` de `agent_id`. O produtor identifica o Forge; `agent_id` participa da unidade de proteção por titular e utiliza HMAC de uma identidade apropriada. `session_id` também recebe pseudonimização no percurso descrito. Misturar esses campos pode agrupar dados de pessoas distintas sob uma chave errada ou expor identificadores sensíveis em uma superfície que deveria minimizá-los.

HMAC não equivale a anonimização universal. Quem controla o segredo e possui candidatos de identidade pode produzir associações conforme o desenho. O objetivo técnico é evitar transportar determinados valores em claro e manter uma chave de agrupamento controlada. A política organizacional precisa definir acesso, rotação e retenção do segredo. Destruir ou perder esse segredo também pode afetar correlação e reprodução.

No P-2026-001, o nome do beneficiário não deve aparecer em logs de diagnóstico só para facilitar um teste. O caso sintético permite usar identidades fictícias e observar a correlação sem dados reais. Quando uma fonte real for integrada, amostras precisam ser minimizadas e protegidas. Não é necessário publicar conteúdo bruto para demonstrar o funcionamento do parser.

## Uma entrada controlada

O README local recomenda iniciar a ponte sem aplicação. Isso permite revisar o mapeamento antes de escrever no servidor. O comando seguinte ilustra uma inspeção sobre um arquivo de borda fictício; ele não foi executado neste trabalho editorial.

```powershell
python bridge.py --hdb 'D:\dados\amostra\edge.hdb'
```

O diretório e a configuração precisam existir no ambiente de teste. O comando deve ser executado no projeto Forge com as dependências apropriadas. Não incluímos segredos em argumentos nem uma chamada de aplicação que criaria fatos no servidor real. A passagem para escrita pertence ao procedimento de homologação da fonte, com critérios concretos de aceite.

Fora de loopback, o contrato descreve exigência de CA TLS e recomenda o perfil com mTLS. Uma credencial de escrita deve corresponder ao principal apropriado, não ao administrador. Proteção de transporte ajuda a autenticar o canal; ela não corrige um parser equivocado nem uma fonte que já emitiu informação falsa. Cada controle cobre uma parte do caminho.

## Exercício com solução comentada

A ponte enviou a retificação de P-2026-001, recebeu ACK e caiu antes de salvar o checkpoint. Depois de reiniciar, encontra o mesmo fato de borda. O operador propõe modificar `fact_id` para evitar erro de duplicata. Explique por que essa proposta está errada e qual informação precisa permanecer estável.

A repetição deve usar a mesma identidade lógica, para que o servidor reconheça a tentativa já aceita. Modificar `fact_id` altera a chave idempotente e pode transformar o reenvio em um novo evento. O checkpoint atrasado não muda a ocorrência original. Source, posição de borda e identidade do fato precisam continuar coerentes com o contrato.

A solução é recuperar o ACK ou reenviar com a mesma chave, verificar o resultado deduplicado e só então avançar o checkpoint. A projeção administrativa precisa observar um único efeito da retificação. Se a segunda tentativa produzir outro evento, é necessário investigar a implementação da identidade e seus limites, em vez de esconder o problema criando identificadores novos.

## Acompanhar as identidades de ponta a ponta

Uma investigação começa pela observação de origem. O arquivo físico, o datasource lógico e a identidade do sensor precisam ser associados sem se tornarem a mesma coisa. Durante uma rotação, o caminho pode continuar igual enquanto o arquivo muda. Durante a substituição de máquina, o sensor pode mudar enquanto o datasource representa a mesma aplicação. A política deve definir quando conservar ou criar identidades, para evitar colisões ou perda de continuidade.

O fato de borda acrescenta sua identidade e posição. O servidor central devolve outra identidade e posição depois da aceitação. A ponte conserva a associação. Para P-2026-001, essa ligação permite localizar a retificação desde a linha capturada até a projeção. Sem ela, uma consulta que não encontra o documento leva a hipóteses vagas sobre toda a plataforma.

### Repetição não é nova ocorrência

Uma fonte pode emitir duas linhas iguais porque a mesma ação foi repetida pelo usuário. A rede também pode reenviar a mesma linha capturada. Esses casos exigem identidades diferentes ou iguais conforme a ocorrência lógica. Deduplicar apenas pelo texto pode eliminar uma segunda tentativa legítima. Usar sempre um identificador aleatório pode transformar toda repetição de transporte em nova ocorrência.

O contrato da ponte usa identidade de origem, posição e fato para construir idempotência. A decisão não dispensa a verificação do que esses campos representam. Se o arquivo de borda for recriado e reutilizar posições sem conservar identidade de origem apropriada, colisões podem aparecer. A recuperação precisa preservar ou renovar identidades com um procedimento definido.

### A fotografia usada para exportação

Ler um arquivo que continua crescendo exige coerência entre dados e sidecars. O contrato prevê uma fotografia privada e validação. O exportador precisa trabalhar com um conjunto que faça sentido como unidade, em vez de combinar o conteúdo de um instante com a âncora de outro. Essa preocupação também aparece em backups e análises que abrem dados ativos fora do processo que os escreve.

Uma exportação incompleta não deve avançar o checkpoint central como se todos os fatos tivessem sido aceitos. A ponte precisa acompanhar a confirmação de cada etapa do lote conforme seu contrato. Quando um erro ocorre, o diagnóstico deve indicar o último fato confirmado e o próximo pendente. Essa informação é mais acionável do que uma mensagem genérica de falha de integração.

### Compatibilidade do envelope

Versões não são apenas etiquetas para exibição. Elas indicam como interpretar campos, identidades e evidências. Um consumidor que aceita uma versão desconhecida por conveniência pode atribuir significado errado ao envelope. A validação antes do primeiro append evita uma ingestão parcial de um lote cujo contrato não foi entendido.

Mudanças opcionais compatíveis e mudanças de identidade têm impactos diferentes. Acrescentar um atributo pode manter consumidores antigos funcionando. Alterar a fórmula de idempotência pode transformar repetição em nova ocorrência. O procedimento de evolução precisa avaliar essas consequências, incluindo testes com fatos já aceitos. Para o processo sintético, uma atualização não pode duplicar a retificação só por mudar a versão do envelope.

### Custódia e origem comprometida

Uma assinatura válida sobre o registro não demonstra que a máquina observada estava íntegra. Um atacante com controle da aplicação pode emitir uma linha falsa antes da coleta. O sistema pode preservar precisamente essa linha e ainda não ter evidência de que o evento ocorreu como descrito. A conclusão deve combinar registro, contexto e outras fontes quando a pergunta exigir veracidade do acontecimento.

Isso não diminui a utilidade da integridade. Ela permite detectar determinadas alterações depois da captura e vincular evidência ao percurso esperado. O limite é ensinar o que foi autenticado. No P-2026-001, o fato pode afirmar que a aplicação declarou uma retificação concluída; validar a autorização dessa retificação continua sendo uma tarefa do domínio e de seus controles.

### Uma homologação de fonte

O aceite de uma fonte deve incluir amostras que representam sucesso, falha, truncamento e formato desconhecido. Também precisa verificar repetição após perda de ACK e persistência de checkpoint. Uma amostra exclusivamente feliz demonstra apenas reconhecimento de um caso. O contrato administrativo do processo exige que tentativa, conclusão e recusa continuem distintos.

Depois da homologação, a observação de quarentena ajuda a detectar mudança da fonte. Crescimento inesperado de observações desconhecidas pode indicar atualização ou falha. A equipe deve revisar esse sinal e preservar amostras protegidas para investigação. A ingestão confiável é um processo contínuo de interpretação e confirmação, com evidência sobre cada fronteira, e não uma assinatura aplicada uma única vez no início.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/INTEGRATION_CONTRACT.md`, `README.md`, `rust/src/bin/ingest.rs`, `rust/src/hfb2.rs` e `bridge.py`. Não foi fixado um hash Git do Forge nesta revisão editorial. O [repositório HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/tree/e354a99c0651438981722600ddb5a0801a5c530d) foi usado como referência da fronteira central. A descrição não afirma que uma assinatura prova a veracidade do mundo observado nem que qualquer coletor concorrente carece de controles de integridade.
