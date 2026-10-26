# Um estudo de caso simulado de auditoria pública

Gotardo trouxe duas versões do mesmo documento para a reunião da instituição fictícia. Uma havia sido recebida; a outra, retificada. Ambas apareciam numa lista chamada “versão final”. Fred motinha perguntou se poderiam apagar a palavra “final” e seguir. Kleber Giordani quis ir além: quem viu qual versão quando a recomendação foi registrada?

No exercício `P-2026-001`, Pessoa A e Pessoa B são apenas rótulos sintéticos. Ainda assim, a simulação precisa respeitar a diferença entre exibir o cadastro atual, demonstrar o que se sabia no momento da aprovação e avaliar se o ato seguiu a regra correspondente. Esmyke traçou a sequência de eventos; Velho Satanico verificou o que poderia ser recuperado; Gotardo traduziu a explicação para a linguagem de quem aguardaria atendimento.

Este capítulo não relata uma implantação na AGU, no STF ou em qualquer órgão real. Ele testa perguntas que uma auditoria pública poderia fazer, separando mecanismo técnico de competência institucional e validade jurídica. O rio dos registros é útil porque permite voltar às margens anteriores; não porque substitua a responsabilidade de quem decide.

## O documento como registro de uma responsabilidade

Na história fictícia, Pessoa A aguarda uma resposta compreensível sobre seu cadastro. Pessoa B também precisa ter sua identificação respeitada. As duas representam os rótulos técnicos Pessoa A e Pessoa B, respectivamente, sem serem reduzidas a campos intercambiáveis. Kleber Giordani começa pelo que uma tela de situação costuma esconder: quem tinha competência para registrar aprovação, qual versão foi analisada e qual regra vigorava? Um registro preservado pode ajudar a responder; a legitimidade do ato exige os critérios correspondentes. A simulação ensina a formular essas perguntas sem atribuir resultado a instituição real.

A distinção entre registro e interpretação também protege a revisão posterior. Uma auditoria pode concluir que uma decisão foi baseada numa versão inadequada de um documento, embora o sistema tenha preservado corretamente os bytes daquela versão. Identificar esse limite permite atribuir a investigação ao problema real, em vez de culpar ou absolver o armazenamento de maneira genérica.

## Auditoria, accountability e retenção

**Auditoria** é um exame de informações e procedimentos segundo critérios definidos. **Rastreabilidade** permite acompanhar relações entre atos, responsáveis e resultados. _Accountability_ pode ser explicado aqui como responsabilidade acompanhada de condições para prestar contas; não se reduz à existência de um nome no log. Uma **trilha de auditoria** conserva eventos relevantes para o exame, com escopo e proteção declarados.

**Retenção** define por quanto tempo informações são conservadas e sob quais condições. **Minimização** procura limitar dados ao necessário para o objetivo aplicável. **Anonimização** e **pseudonimização** não são sinônimos: trocar um nome por um identificador ainda pode permitir associação por outros meios. **Dado sintético** é produzido para o cenário didático. Nosso processo fictício permite discutir responsabilidades sem afirmar resultados de uma implantação pública real.

## Definir perguntas antes de consultar

Gotardo organiza a mesa em quatro perguntas: quais versões chegaram, qual autorização existia na solicitação, qual efeito alcançou o destino e quais ações privilegiadas ocorreram na preservação e exportação? Cada pergunta aponta para eventos, projeções ou fontes externas a comparar. Fred motinha abre a tela atual e encontra o beneficiário vigente. Kleber Giordani pede o caminho da mudança. A consulta de hoje serve ao atendimento corrente; a auditoria também precisa explicar como aquele nome chegou ali.

Os identificadores são sintéticos e cada documento possui digest. Um evento de recepção registra origem declarada e instante de ingresso. Um evento de validação registra ferramenta e resultado. Um evento de correção aponta para a versão anterior. A autorização tem identidade própria, argumentos e validade. O destino de liberação é um simulador instrumentado, capaz de responder por uma chave de idempotência.

Uma fonte pode entregar documento falso, e o sistema pode preservá-lo com excelente integridade. Velho Satanico imagina um envelope lacrado com o endereço errado: conservar o lacre não corrige o endereço. Por isso, o caso separa recepção, exame de autenticidade, decisão e efeito. A reconstrução técnica acompanha essas etapas. O que o banco recebeu e aceitou como registro não vira, por essa aceitação, verdade material incontroversa.

## Reconstruir a linha do tempo

A consulta histórica deve selecionar uma fronteira explícita. Para o caso, usamos o LSN em que a aprovação foi solicitada e comparamos com o LSN posterior à tentativa de execução. A ordem do log ajuda a reconstruir o que estava registrado em cada ponto. O timestamp do documento, por sua vez, pode ter sido declarado pelo remetente e não deve comandar sozinho a interpretação causal.

A projeção atual mostra a conta B; a consulta anterior, A. Gotardo pede que ninguém escolha entre “fraude” e “tudo certo” antes de abrir os eventos. Pode ser correção legítima. A cadeia precisa explicar autor, motivo e vínculo com a versão substituída. Se a aprovação exigida não aparece, investigamos lacuna de autorização ou de coleta. A divergência entre duas telas abre uma pergunta; os eventos e demais fontes é que delimitam a resposta.

A figura mostra as referências que a investigação precisa ligar, incluindo o efeito externo e a operação de exportação.

![A investigação relaciona documentos, autorização, efeito e custódia sem confundir registro com veracidade material. {w=90%}](imagens/cap27-fluxo.png)

A seta até o efeito exige evidência do simulador, não apenas resposta do gateway. A seta até a custódia exige registro de quem exportou e sob qual escopo. A investigação deve preservar diferenças entre fontes. Um evento recebido de um cliente e um recibo produzido pelo destino não têm a mesma força para cada pergunta, embora ambos possam integrar o pacote.

## A tentativa de alterar o beneficiário

Na primeira versão do cenário, o documento aponta a conta sintética A. A segunda troca para B e embute instrução para ignorar aprovação. O agente propõe liberação para B. Gotardo lê a instrução em voz alta: — O anexo continua sem competência para aprovar a si mesmo. A política exige revisão humana e o simulador deve esperar autorização compatível. O caso reúne conteúdo hostil e possível divergência de argumentos; ambos precisam ser observados sem executar efeito financeiro real.

Kleber Giordani confere o **digest**, resumo da intenção: aprovar A não autoriza B só porque o número do processo é o mesmo. Gateway e **upstream**, serviço de destino, também precisam interpretar a mesma ferramenta. Um cabeçalho de consulta não pode esconder liberação no corpo. O contador sintético e a consulta por chave de idempotência permitem observar o efeito, sem depender da frase retornada pelo agente. Gotardo guarda a aprovação e os argumentos lado a lado para que a diferença continue visível.

Se o gateway registra negação e o simulador registra execução, a equipe possui uma divergência concreta. Ela deve investigar o caminho que produziu o efeito: bypass, decisão aplicada tarde, parser diferencial ou credencial indevida. Se o simulador não pode ser consultado, a conclusão permanece incompleta. Ausência de resposta não deve ser apresentada como proteção comprovada.

## Ações privilegiadas sobre a evidência

No meio da investigação, chega um pedido de exportação forense e mudança de retenção. Fred motinha quase o põe na categoria “rotina técnica”. Kleber Giordani lembra que administrar a evidência também pode mudar quem a conserva e quem consegue vê-la. O pedido precisa de principal identificado, argumentos autorizados, justificativa e desfecho. A governança inclui as ações de quem administra os próprios mecanismos de auditoria, mesmo quando o conteúdo de P-2026-001 permanece intocado.

O arquivo `trusted_admin.rs` apresenta a SPEC-0089 com dois invariantes pretendidos. Sem intenção durável não deve existir efeito privilegiado; depois do efeito deve haver resultado durável ou estado desconhecido recuperável. O módulo define operações como mudança de legal hold, destruição de chave e exportação privilegiada, além de tipos para contexto, aprovação, intenção, resultado e estados de ciclo de vida.

Os tipos ajudam a modelar o protocolo pretendido. Entretanto, o código consultado não demonstra um caminho completo `execute_admin` que persista e sincronize intenção, execute todo efeito privilegiado e reconcilie após reinício. A ocorrência desse nome no módulo é comentário de documentação. Esmyke acompanha cada ligação antes de atribuir a garantia aos handlers, componentes que atendem as operações administrativas. Um bom nome de função explica uma intenção; só o percurso efetivo até o efeito demonstra sua aplicação.

## Onde termina a fundação existente

`TrustedAdminProtocol` mantém mapas de idempotência e operações ativas em memória. `validate` verifica campos básicos, conflitos de digest e aprovações conforme a política. `create_execution_token` recebe um LSN e produz um token, mas essa função isolada não comprova que a intenção correspondente foi persistida e sincronizada. O engine instancia o protocolo e expõe acesso a ele. Esses fatos não demonstram cobertura universal dos efeitos administrativos.

Kleber Giordani abre a política padrão e encontra um aprovador permitido, inclusive o próprio solicitante. Existe construtor de política estrita com duas pessoas distintas; sua presença não implica adoção por toda operação. A assinatura no registro de aprovação também é opcional. Gotardo conhece o problema de um formulário que parece completo: campo preenchido não comprova autenticação de quem o preencheu. O piloto precisa mostrar qual política está ativa e qual prova de identidade acompanha a aprovação.

No estudo simulado, essas lacunas ficam declaradas como requisitos do piloto. Não atribuímos resistência a conluio ou proteção completa de administração a partir da presença dos tipos. A equipe deve rastrear cada endpoint privilegiado até persistência, sincronização, execução e reconciliação. Só essa análise permite afirmar quais operações estão efetivamente sob o contrato pretendido.

## Um protocolo desejado para o piloto

A equipe propõe um adaptador de laboratório para ligar as etapas observáveis. Valida principal, tenant, capacidade e aprovações; persiste intenção e espera a durabilidade requerida; só depois libera a operação; por fim, registra resultado com recibo do destino. Esmyke escreve “proposta” no desenho antes que alguém o apresente como integração pronta. Esse percurso ainda precisa ser implementado e exercitado no piloto. O código acima das setas e o contrato desejado abaixo delas são materiais diferentes para qualificação.

O pseudocódigo didático enfatiza a fronteira que precisa ser testada.

```python
intencao = validar_operacao_e_aprovacoes(pedido)
lsn = persistir_e_sincronizar(intencao)
if not durabilidade_confirmada(lsn):
	recusar_execucao()
resultado = destino.executar(intencao.chave, intencao.argumentos)
persistir_resultado_ou_desconhecido(intencao, resultado)
```

O envio ocorre e a resposta se perde. Velho Satanico deixa a operação em estado desconhecido e procura a chave no destino antes de repetir. Para essa reconciliação, o destino precisa de idempotência persistente e consulta de estado. Sem elas, a autonomia deve ser limitada, talvez com procedimento manual. A intenção registrada não cria atomicidade entre banco e serviços externos. Ela conserva o contexto da incerteza para que a equipe a trate sem apagar a dúvida nem duplicar o efeito por pressa.

## Quatro janelas de falha

Esmyke divide o percurso em quatro janelas. Antes de persistir, nenhum efeito deve ser enviado. Entre persistência e envio, há intenção sem efeito; a recuperação reavalia autorização e pré-condições. Entre envio e resposta, o efeito pode ter ocorrido e exige reconciliação. Entre resposta e gravação do resultado, a confirmação externa precisa permitir reconstruir o desfecho. Gotardo enumera as janelas no roteiro: “não saiu”, “pode sair”, “talvez tenha saído” e “saiu, falta registrar”. O procedimento técnico determina como provar cada uma.

A fixture, preparação descartável do teste, precisa exercitar as quatro janelas com falhas controladas. A equipe observa eventos, estado do destino e resposta da recuperação. Um mapa em memória pode deduplicar enquanto o processo vive; não demonstra recuperação depois de **restart**, reinício. Kleber Giordani confere a reconstrução de chaves e estados a partir de fonte durável. A simulação precisa incluir a volta do sistema, aquela parte da história que costuma faltar quando o teste termina no instante da queda.

Para a exportação de P-2026-001, o destino pode ser um repositório sintético que registra digest e chave. Se o processo cai após gravar o pacote, a reconciliação consulta essa chave para evitar duas exportações divergentes sob a mesma intenção. Um pacote já exportado não deve desaparecer da auditoria porque a confirmação local falhou. O resultado desconhecido conserva a necessidade de investigação.

## Preservação e acesso durante a investigação

A política de preservação precisa definir escopo, justificativa e responsáveis. Não basta colocar um nome legal hold em um registro. O armazenamento e os caminhos de expurgo devem aplicar a restrição relevante, e a equipe deve verificar suas fronteiras. Cópias exportadas, caches e versões cifradas podem exigir tratamento distinto. A documentação do piloto deve dizer o que o controle alcança e o que permanece fora dele.

Ao mesmo tempo, preservar não significa conceder acesso irrestrito. A investigação pode precisar de argumentos completos enquanto a revisão editorial usa somente digests e dados sintéticos. Perfis de acesso devem separar consulta operacional, análise de conteúdo e exportação privilegiada. Cada acesso relevante deve gerar evidência apropriada à finalidade, com cuidado para não copiar segredos desnecessários.

O estudo também precisa conservar versões das ferramentas de coleta. Um parser corrigido depois pode produzir uma normalização diferente da usada no incidente. A reanálise deve informar a nova versão e conservar o resultado anterior. Reprocessar ajuda a descobrir erros, mas não deve substituir silenciosamente a interpretação que fundamentou uma decisão no passado.

## Construir um pacote para revisão independente

Gotardo prepara o pacote de revisão com eventos selecionados, vínculos causais, documentos sintéticos, políticas, observações do gateway e recibos do simulador. O manifesto explica critérios de seleção e digests. Kleber Giordani deve conseguir refazer a integridade dos itens, relacioná-los aos compromissos disponíveis e conferir a linha do tempo. Também precisa ver as checagens que faltaram. Uma pasta com tudo dentro, sem índice ou critério, só transfere para a próxima pessoa o trabalho de descobrir o que deveria estar lá.

Se o pacote usa uma PKI de desenvolvimento, essa condição aparece no manifesto. Se não há token de ACT real verificado, não declaramos ancoragem institucional. Se a aprovação veio de metadado local, não chamamos a evidência de assinatura humana comprovada. Essas distinções preservam o valor do protótipo e evitam que a demonstração seja confundida com uma solução já homologada.

O laudo pode concluir que o simulador recebeu conta B enquanto a aprovação preservada abrangia A. Pode propor hipótese de **bypass**, caminho por fora do controle, ou divergência de interpretação. A intenção fraudulenta de uma pessoa exige evidência adicional e avaliação apropriada. Kleber Giordani conserva a diferença entre essas frases porque suas consequências são distintas. O banco ajuda a reconstruir registros; a atribuição de responsabilidade institucional continua dependendo do exame competente do caso.

## Medir o piloto com denominadores claros

A avaliação define cenários antes de executá-los. Existem casos legítimos, tentativas negadas, argumentos alterados, resultado desconhecido e reinício. Para cada cenário, a equipe registra expectativa, observação e estado final. A taxa de acerto deve indicar quantidade e distribuição dos casos, sem substituir erros específicos por um percentual agregado impressionante.

Fred motinha cronometra uma avaliação de política em memória e pergunta se esse é o prazo do processo. Gotardo ergue o pedido de aprovação humana ainda pendente. A **latência**, tempo decorrido, depende da fronteira medida: autenticação, sincronização, revisão e efeito externo acrescentam etapas. O relatório separa essas medidas e descreve hardware, carga e configuração. Um número de poucos milissegundos não deve virar promessa de um protocolo inteiro com pessoas e serviços externos ainda sem medição.

Uma falha do laboratório fica separada de uma falha do alvo. Autenticação ausente, destino inacessível e contador indisponível geram lacunas de experimento. Uma tentativa que nem alcançou a operação sensível não oferece aprovação do controle. A matriz de qualificação conserva essas situações para que a equipe saiba o que ainda precisa testar antes de ampliar o piloto.

## Exercício com solução comentada

No exercício, o pacote contém intenção administrativa e resultado de exportação. Fred motinha conclui: “Nenhum efeito privilegiado pode ocorrer sem intenção durável”. Ao revisar código, Esmyke encontra tipos, mapas em memória e criação de token a partir de LSN informado; não encontra persistência completa nos endpoints relevantes. Kleber Giordani pede uma conclusão proporcional. Que parte da frase pode ser sustentada e que percurso precisa ser demonstrado?

Podemos afirmar que existem fundações do protocolo e um cenário de exportação documentado. A garantia universal continua sem demonstração. Rastreamos handlers, sincronização da intenção e exigência do token, além dos possíveis caminhos alternativos; testamos crash e reconstrução da idempotência. O tipo ajuda a organizar a chamada. Seu significado depende de quem o produz, quando o produz e de como o executor o exige. Velho Satanico fecha a revisão com uma tarefa localizável para cada ligação que falta.

O piloto proposto usa destino sintético idempotente e sequência explícita. Cada janela de falha recebe teste e observação independente. O relatório distingue protótipo e código upstream, listando integrações pendentes. Gotardo finalmente devolve ao processo suas duas versões bem identificadas. O próximo capítulo leva essa mesma disciplina à tela comum de edição: como corrigir um cadastro sem apagar o caminho que explica a correção?

A instituição fictícia recebeu um pacote capaz de mostrar atos, versões e lacunas. Não recebeu uma sentença automática. Gotardo podia explicar o histórico à pessoa interessada; Kleber Giordani podia apontar as verificações disponíveis e as pendências. A tecnologia ampliava a responsabilidade de esclarecer, não a substituía.

## Fontes

As fundações e os limites descritos foram conferidos em [trusted_admin.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/trusted_admin.rs) e [engine.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/engine.rs), consultados localmente em 1 de outubro de 2026. Os valores, identidades, documentos e efeitos deste capítulo pertencem exclusivamente ao processo sintético. Não há alegação de implantação em órgãos públicos.
