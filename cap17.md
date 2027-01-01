# Da observação na borda ao fato recebido pelo servidor

Gotardo vê a confirmação na aplicação local e pergunta por que o escritório central ainda não sabe da retificação. Fred motinha sacode o cabo de rede com o cuidado que reserva a equipamentos que não entende. Esmyke abre o arquivo: a linha existe, mas não viajou. No cenário fictício de P-2026-001, a conexão pode cair, o arquivo pode ser rotacionado e o formato pode mudar. Antes de procurar o documento no índice, precisamos acompanhar como a observação vira um registro enviado, reconhecido e auditável.

O Heraclitus-Forge trabalha nessa entrada: formatos de borda, conectores, *runner* — o executor das regras —, quarentena e ponte para o HeraclitusDB. Velho Satanico chama a atenção para os dois recibos: um fato pode estar registrado localmente sem confirmação central. O LSN da borda e o LSN do servidor pertencem a histórias relacionadas, com identidades e persistência próprias. Usar o mesmo nome de marcador não torna os números intercambiáveis.


## A fronteira entre observar e registrar

Gotardo anota um atendimento no caderno enquanto o sistema está fora. A anotação existe, mas sua entrada no protocolo central ainda não ocorreu. A ingestão enfrenta a mesma separação: a origem declara, o transporte leva a declaração e o receptor verifica o contrato de admissão. Um sensor ou agente distante pode observar com conexão intermitente e outro relógio. A história precisa conservar essas etapas, em vez de comprimi-las numa palavra como enviado.

Essa dificuldade motiva separar tempo da observação, tempo do recebimento e identidade da mensagem. Se o mesmo aviso chega duas vezes porque a conexão caiu, a história não deve concluir automaticamente que o acontecimento ocorreu duas vezes. A confirmação recebida pela origem também precisa dizer qual etapa foi concluída.

## Edge, envelope, UUID e idempotência

_Edge_, ou borda, designa componentes próximos da fonte de dados ou do ambiente de execução, conforme a arquitetura. Um **envelope** reúne conteúdo e metadados necessários ao transporte e à interpretação. **UUID**, _Universally Unique Identifier_, designa uma família de identificadores cujo objetivo é permitir identificação sem um contador central para todos os participantes; suas propriedades dependem da versão e da geração adotadas.

**Idempotência** permite repetir uma operação com a mesma identidade e condições definidas sem acrescentar outro efeito de negócio. Gotardo sabe que duas vias do mesmo pedido não são dois pedidos; também sabe que duas solicitações iguais podem ser atos distintos. Comparar apenas o texto não distingue essas situações. Precisamos examinar identidade da ocorrência e identidade da tentativa de entrega. A rede pode repetir a viagem sem que o domínio deva repetir o acontecimento.

## Uma linha não chega pronta ao domínio

Esmyke encontra nome de usuário, operação e horário na linha. Isso não basta, por si, para identificar o titular nem comprovar autorização. O *parser*, o analisador do formato, reconhece a estrutura; a regra do conector atribui significado aos campos. Kleber Giordani pede também casos negativos e desconhecidos. Se a aplicação mudou a mensagem, reconhecer metade do padrão pode produzir uma interpretação convincente e errada. A linha precisa passar por mais do que uma semelhança de palavras.

No processo sintético, uma linha informa alteração do beneficiário. Ela pode representar uma tentativa, uma solicitação aceita ou uma alteração efetivamente concluída. O conector deve preservar essa diferença quando a fonte a oferece. Transformar qualquer ocorrência da palavra alteração em retificação concluída cria um fato mais forte do que a observação permite. Um formato canônico não corrige automaticamente uma interpretação exagerada.

No caminho descrito, o Forge exige `tenant`, `datasource` e `sensor`. Esmyke traduz: contexto isolado, fonte lógica e coletor. O arquivo pode mudar de nome na rotação sem que a fonte lógica tenha mudado. Gotardo compara com trocar a caixa do protocolo sem trocar o setor responsável. Inventar um desses identificadores para preencher a configuração pode misturar contextos ou romper a explicação da origem. Precisamos de nomes estáveis com significado definido.

## A história de borda

Kleber Giordani examina HDB2 e HFB2, formatos locais do Forge que conservam fatos e metadados de integridade. CRC-32C é uma soma de verificação útil para detectar determinadas corrupções físicas. Hashes e assinaturas têm outros propósitos criptográficos. Fred motinha quer chamar tudo de selo. Kleber Giordani pede que o relatório diga qual pergunta cada mecanismo responde: detectar dano nos bytes e verificar uma assinatura com chave confiável são evidências diferentes.

Também precisamos delimitar o que a evidência cobre. Se alguém altera o arquivo de origem antes de o coletor observá-lo, a proteção do registro de borda não recupera por si só o texto anterior. Ela protege a representação que foi capturada e autenticada conforme o contrato. A integridade da fonte exige controles adicionais, como permissões, monitoração e coleta suficientemente próxima da emissão.

A figura mostra a observação, a persistência local e a confirmação central como etapas distintas. Uma seta representa transmissão, e não equivalência entre os formatos.

![O fato passa por interpretação e persistência de borda antes de receber confirmação do servidor central. {w=90%}](imagens/cap17-fluxo.png)

Na figura, Gotardo acompanha a seta de volta: qual evento central corresponde àquele fato enviado? A ponte precisa conservar uma resposta estável. Sem essa associação, reenviar pode parecer nova ocorrência, e um painel vazio vira suspeita genérica sobre a plataforma. A confirmação liga as etapas do percurso; não é só uma luz verde. Ela permite perguntar se o problema está no transporte, na admissão ou numa projeção que ainda não avançou.

## O contrato da ponte

`INTEGRATION_CONTRACT.md`, consultado localmente em `D:/DEV/Heraclitus-Forge`, descreve versões de envelope, fato e API. A igualdade esperada entre versões faz parte da validação. O documento também descreve exportação de uma fotografia privada do arquivo de borda e dos sidecars, verificação de integridade e emissão de JSONL em ordem de LSN. Esses passos não podem ser substituídos por copiar bytes de um arquivo ativo sem considerar coerência.

Antes do envio, a ponte valida campos e atestado. Sua chave idempotente deriva de `source_id`, LSN da borda e `fact_id`. Esmyke sublinha os três porque essa identidade difere da chave tripartite interna discutida em outros contextos. Velho Satanico recomenda não dar a qualquer hash o cargo de deduplicador universal. Cada fronteira precisa declarar o que identifica uma ocorrência, quais repetições reconhece e quais campos devem permanecer estáveis.

O *checkpoint* central, marco de retomada da ponte, avança depois do **ACK**, a confirmação de recebimento prevista no contrato. Se a ponte cair depois do ACK e antes de salvar o marco, voltará a encontrar o mesmo fato. A repetição deve recuperar o evento original. Isso faz parte de entrega pelo menos uma vez. — A rede não prometeu uma única tentativa; nós precisamos tornar a repetição segura — explica Esmyke.

## Identidade do produtor e identidade do titular

Kleber Giordani pede que Fred motinha não preencha `agent_id` com o nome do produto só porque fica fácil de reconhecer. O contrato distingue `attrs.producer`, que identifica o Forge, de `agent_id`, ligado à proteção por titular e calculado com HMAC de uma identidade apropriada. HMAC é um código de autenticação baseado em hash e segredo compartilhado. `session_id` também recebe pseudonimização no caminho descrito. Misturar esses papéis pode juntar dados de pessoas diferentes sob proteção errada ou expor identificadores em claro onde deveriam estar minimizados.

HMAC não equivale a anonimização universal. Quem controla o segredo e possui candidatos de identidade pode produzir associações conforme o desenho. O objetivo técnico é evitar transportar determinados valores em claro e manter uma chave de agrupamento controlada. A política organizacional precisa definir acesso, rotação e retenção do segredo. Destruir ou perder esse segredo também pode afetar correlação e reprodução.

Para investigar a correlação de P-2026-001, Gotardo utiliza identidades fictícias do exemplo. Não precisamos despejar o nome de uma pessoa em cada log de diagnóstico. Kleber Giordani pede amostras minimizadas e protegidas antes de integrar fontes reais. Um teste de parser pode demonstrar reconhecimento, falha e vínculo de identidade sem publicar conteúdo bruto. A explicação da origem precisa ser rastreável e compatível com o acesso autorizado.

## Uma entrada controlada

O README local recomenda iniciar a ponte sem aplicação. Isso permite revisar o mapeamento antes de escrever no servidor. O comando seguinte ilustra uma inspeção sobre um arquivo de borda fictício; ele não foi executado neste trabalho editorial.

```powershell
python bridge.py --hdb 'D:\dados\amostra\edge.hdb'
```

O diretório e a configuração precisam existir no ambiente de teste. O comando deve ser executado no projeto Forge com as dependências apropriadas. Não incluímos segredos em argumentos nem uma chamada de aplicação que criaria fatos no servidor real. A passagem para escrita pertence ao procedimento de homologação da fonte, com critérios concretos de aceite.

Fora de loopback, o contrato descreve exigência de CA TLS e recomenda o perfil com mTLS. Uma credencial de escrita deve corresponder ao principal apropriado, não ao administrador. Proteção de transporte ajuda a autenticar o canal; ela não corrige um parser equivocado nem uma fonte que já emitiu informação falsa. Cada controle cobre uma parte do caminho.

## Exercício com solução comentada

A ponte envia a retificação, recebe ACK e cai antes do checkpoint. Ao voltar, encontra o mesmo fato. Fred motinha sugere trocar `fact_id` para o reenvio passar sem reclamação. Velho Satanico pergunta se ele também mudaria o número do recibo para tornar o pagamento inédito. Explique o risco e quais componentes da identidade precisam permanecer coerentes.

O fato continua sendo o mesmo: o checkpoint atrasado não criou outra ocorrência. A repetição deve conservar a identidade lógica para que o servidor reconheça a tentativa aceita. Trocar `fact_id` muda a chave idempotente e pode criar um evento novo. Origem, posição da borda e identidade do fato precisam respeitar o contrato. Recuperamos o ACK ou reenviamos com a mesma chave, conferimos o resultado e só então avançamos o marco.

A solução é recuperar o ACK ou reenviar com a mesma chave, verificar o resultado deduplicado e só então avançar o checkpoint. A projeção administrativa precisa observar um único efeito da retificação. Se a segunda tentativa produzir outro evento, é necessário investigar a implementação da identidade e seus limites, em vez de esconder o problema criando identificadores novos.

## Acompanhar as identidades de ponta a ponta

Uma investigação começa pela observação de origem. O arquivo físico, o datasource lógico e a identidade do sensor precisam ser associados sem se tornarem a mesma coisa. Durante uma rotação, o caminho pode continuar igual enquanto o arquivo muda. Durante a substituição de máquina, o sensor pode mudar enquanto o datasource representa a mesma aplicação. A política deve definir quando conservar ou criar identidades, para evitar colisões ou perda de continuidade.

O fato de borda acrescenta sua identidade e posição. O servidor central devolve outra identidade e posição depois da aceitação. A ponte conserva a associação. Para P-2026-001, essa ligação permite localizar a retificação desde a linha capturada até a projeção. Sem ela, uma consulta que não encontra o documento leva a hipóteses vagas sobre toda a plataforma.

### Repetição não é nova ocorrência

Gotardo solicita uma ação duas vezes; a fonte emite duas linhas iguais. Em outro ensaio, a rede entrega duas vezes a mesma linha capturada. Texto igual não torna esses casos equivalentes. Deduplicar só pelo conteúdo pode apagar uma segunda ocorrência legítima; usar sempre um identificador aleatório pode multiplicar uma retransmissão. A identidade precisa representar a ocorrência lógica antes de tentar resolver as repetições do transporte.

O contrato da ponte usa identidade de origem, posição e fato para construir idempotência. A decisão não dispensa a verificação do que esses campos representam. Se o arquivo de borda for recriado e reutilizar posições sem conservar identidade de origem apropriada, colisões podem aparecer. A recuperação precisa preservar ou renovar identidades com um procedimento definido.

### A fotografia usada para exportação

Fred motinha copia o arquivo ativo e depois busca os *sidecars*, arquivos auxiliares que guardam metadados. Esmyke verifica se o conjunto corresponde ao mesmo estado. O contrato prevê uma fotografia privada e validação porque conteúdo de um instante e âncora de outro podem não formar uma unidade coerente. A exportação deve operar sobre um conjunto consistente. O mesmo raciocínio aparece em backups e leituras externas de dados que continuam sendo escritos.

Uma exportação incompleta não deve avançar o checkpoint central como se todos os fatos tivessem sido aceitos. A ponte precisa acompanhar a confirmação de cada etapa do lote conforme seu contrato. Quando um erro ocorre, o diagnóstico deve indicar o último fato confirmado e o próximo pendente. Essa informação é mais acionável do que uma mensagem genérica de falha de integração.

### Compatibilidade do envelope

Versões não são apenas etiquetas para exibição. Elas indicam como interpretar campos, identidades e evidências. Um consumidor que aceita uma versão desconhecida por conveniência pode atribuir significado errado ao envelope. A validação antes do primeiro append evita uma ingestão parcial de um lote cujo contrato não foi entendido.

Mudanças opcionais compatíveis e mudanças de identidade têm impactos diferentes. Acrescentar um atributo pode manter consumidores antigos funcionando. Alterar a fórmula de idempotência pode transformar repetição em nova ocorrência. O procedimento de evolução precisa avaliar essas consequências, incluindo testes com fatos já aceitos. Para o processo sintético, uma atualização não pode duplicar a retificação só por mudar a versão do envelope.

### Custódia e origem comprometida

Uma assinatura válida sobre o registro não demonstra que a máquina observada estava íntegra. Um atacante com controle da aplicação pode emitir uma linha falsa antes da coleta. O sistema pode preservar precisamente essa linha e ainda não ter evidência de que o evento ocorreu como descrito. A conclusão deve combinar registro, contexto e outras fontes quando a pergunta exigir veracidade do acontecimento.

Isso não diminui a utilidade da integridade. Ela permite detectar determinadas alterações depois da captura e vincular evidência ao percurso esperado. O limite é ensinar o que foi autenticado. No P-2026-001, o fato pode afirmar que a aplicação declarou uma retificação concluída; validar a autorização dessa retificação continua sendo uma tarefa do domínio e de seus controles.

### Uma homologação de fonte

O aceite de uma fonte deve incluir amostras que representam sucesso, falha, truncamento e formato desconhecido. Também precisa verificar repetição após perda de ACK e persistência de checkpoint. Uma amostra exclusivamente feliz demonstra apenas reconhecimento de um caso. O contrato administrativo do processo exige que tentativa, conclusão e recusa continuem distintos.

Gotardo volta a acompanhar a fonte depois da homologação. Um aumento de observações desconhecidas pode indicar mudança de formato ou falha; a quarentena ajuda a percebê-lo e a guardar amostras protegidas para investigação. A ingestão confiável exige continuar verificando interpretação e confirmação em cada fronteira. Fred motinha finalmente guarda o cabo de rede: sacudi-lo não explicava qual linha foi capturada, qual fato foi persistido nem qual evento o servidor aceitou.

## Duas pontes, duas fronteiras: Forge e Carontes

A arquitetura v4 acrescenta uma distinção importante à história da ingestão. O Heraclitus-Forge e Carontes não são dois nomes para o mesmo coletor. O Forge descrito neste capítulo observa fontes de borda — arquivos, sensores e aplicações próximas da origem —, interpreta seus formatos e conserva uma história local antes de encaminhá-la. Carontes é um membro separado do workspace HeraclitusDB: uma ponte de entrada que recebe eventos por HTTP ou captura alterações de PostgreSQL por uma transactional outbox.

A diferença aparece no contrato. No caminho Forge, a pergunta começa na observação: qual arquivo, sensor, envelope e fato foram reconhecidos? No caminho Carontes, a pergunta começa na entrada: qual evento foi aceito pela fila, qual origem o produziu e quando o servidor confirmou sua gravação? Os dois caminhos podem convergir no cliente e no protocolo do HeraclitusDB, mas não compartilham automaticamente o mesmo checkpoint, a mesma identidade de origem ou a mesma semântica de captura.

— Uma ponte não herda a prova da outra — observa EVA. — Precisamos saber qual componente viu o acontecimento e qual componente apenas recebeu uma declaração.

Carontes também não transforma PostgreSQL em fonte canônica do HeraclitusDB. O trigger registra alterações numa tabela outbox dentro da transação de origem; um processo separado lê a outbox, envia os eventos e só remove as linhas depois da confirmação. Isso oferece uma fronteira explícita de integração, mas não é leitura direta do WAL nem replicação lógica nativa. A captura por trigger depende de instalação correta, permissões, chaves de linha e política de retenção da outbox.

A arquitetura v4, portanto, não elimina a necessidade de homologar a fonte. Ela oferece mais de um adaptador e torna mais importante identificar qual percurso está em uso. Uma retificação capturada por trigger não deve ser descrita como observação de borda; uma linha coletada pelo Forge não deve ser tratada como transação PostgreSQL sem evidência correspondente.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/INTEGRATION_CONTRACT.md`, `README.md`, `rust/src/bin/ingest.rs`, `rust/src/hfb2.rs` e `bridge.py`. Não foi fixado um hash Git do Forge nesta revisão editorial. O [repositório HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/tree/e354a99c0651438981722600ddb5a0801a5c530d) foi usado como referência da fronteira central. A descrição não afirma que uma assinatura prova a veracidade do mundo observado nem que qualquer coletor concorrente carece de controles de integridade.
