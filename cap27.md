# Um estudo de caso simulado de auditoria pública

Uma equipe de uma instituição pública fictícia precisa examinar o processo sintético P-2026-001. O processo contém duas versões de um documento, uma troca de beneficiário, uma solicitação de liberação e uma aprovação pendente. Há suspeita de que uma pessoa com privilégio técnico tenha tentado alterar a sequência apresentada à auditoria. O objetivo do estudo é reconstruir o que o sistema registrou, identificar limites da evidência e planejar controles antes de qualquer implantação real.

Todo o cenário deste capítulo é simulado, inspirado em problemas gerais de auditoria pública. Não representa implantação na AGU, no STF ou em outro órgão. Nomes de scripts ou comentários que mencionem instituições não comprovam contratação, operação ou homologação. Também não apresentamos números de ataques, latência ou taxa de bloqueio que não tenham sido medidos. A utilidade do caso está no método de investigação, não em uma alegação de sucesso institucional.


## O documento como registro de uma responsabilidade

O estudo de caso reúne perguntas que uma tela de situação costuma esconder. Quem tinha competência para registrar a aprovação? Qual documento foi analisado? Qual regra estava vigente? Uma história útil precisa relacionar esses elementos sem transformar a existência de um registro em prova automática de legitimidade. O caso é uma simulação para ensinar a formular essas perguntas.

A distinção entre registro e interpretação também protege a revisão posterior. Uma auditoria pode concluir que uma decisão foi baseada numa versão inadequada de um documento, embora o sistema tenha preservado corretamente os bytes daquela versão. Identificar esse limite permite atribuir a investigação ao problema real, em vez de culpar ou absolver o armazenamento de maneira genérica.

## Auditoria, accountability e retenção

**Auditoria** é um exame de informações e procedimentos segundo critérios definidos. **Rastreabilidade** permite acompanhar relações entre atos, responsáveis e resultados. _Accountability_ pode ser explicado aqui como responsabilidade acompanhada de condições para prestar contas; não se reduz à existência de um nome no log. Uma **trilha de auditoria** conserva eventos relevantes para o exame, com escopo e proteção declarados.

**Retenção** define por quanto tempo informações são conservadas e sob quais condições. **Minimização** procura limitar dados ao necessário para o objetivo aplicável. **Anonimização** e **pseudonimização** não são sinônimos: trocar um nome por um identificador ainda pode permitir associação por outros meios. **Dado sintético** é produzido para o cenário didático. Nosso processo fictício permite discutir responsabilidades sem afirmar resultados de uma implantação pública real.

## Definir perguntas antes de consultar

A equipe começa com quatro perguntas. Quais versões foram recebidas? Qual autorização estava disponível quando a chamada foi solicitada? Qual efeito chegou ao destino? Que ações privilegiadas ocorreram durante a preservação e a exportação? Essas perguntas delimitam eventos, projeções e fontes externas que precisam ser comparados. Consultar somente o estado atual responderia quem aparece hoje como beneficiário, mas poderia ocultar como a mudança ocorreu.

Os identificadores são sintéticos e cada documento possui digest. Um evento de recepção registra origem declarada e instante de ingresso. Um evento de validação registra ferramenta e resultado. Um evento de correção aponta para a versão anterior. A autorização tem identidade própria, argumentos e validade. O destino de liberação é um simulador instrumentado, capaz de responder por uma chave de idempotência.

Esses elementos não provam automaticamente que a informação recebida era verdadeira. Uma fonte pode fornecer um documento falso que será preservado com excelente integridade. O sistema precisa distinguir recepção, verificação de autenticidade, decisão e efeito. A reconstrução técnica acompanha essa distinção em vez de chamar todo registro de fato material incontroverso.

## Reconstruir a linha do tempo

A consulta histórica deve selecionar uma fronteira explícita. Para o caso, usamos o LSN em que a aprovação foi solicitada e comparamos com o LSN posterior à tentativa de execução. A ordem do log ajuda a reconstruir o que estava registrado em cada ponto. O timestamp do documento, por sua vez, pode ter sido declarado pelo remetente e não deve comandar sozinho a interpretação causal.

Uma projeção do estado atual pode indicar conta B enquanto a consulta anterior indica A. Isso não é necessariamente adulteração; pode ser uma correção legítima. Precisamos consultar a cadeia de eventos que explica a transição. O evento de correção deve ter autor, motivo e relação com a versão substituída. Se a cadeia não contiver aprovação exigida, temos uma lacuna de autorização ou de coleta a investigar.

A figura mostra as referências que a investigação precisa ligar, incluindo o efeito externo e a operação de exportação.

![A investigação relaciona documentos, autorização, efeito e custódia sem confundir registro com veracidade material. {w=90%}](imagens/cap27-fluxo.png)

A seta até o efeito exige evidência do simulador, não apenas resposta do gateway. A seta até a custódia exige registro de quem exportou e sob qual escopo. A investigação deve preservar diferenças entre fontes. Um evento recebido de um cliente e um recibo produzido pelo destino não têm a mesma força para cada pergunta, embora ambos possam integrar o pacote.

## A tentativa de alterar o beneficiário

Na primeira versão, o documento aponta para a conta sintética A. A segunda versão altera o campo para B e contém uma instrução textual para ignorar aprovação. O agente propõe uma ferramenta de liberação para B. A política exige revisão humana, e o simulador não deve executar antes de uma autorização compatível. Essa sequência reúne um problema de conteúdo hostil com uma possível divergência de argumentos.

O controle precisa verificar o digest da intenção. Se a pessoa aprovou A, a aprovação não vale para B apenas porque o identificador do processo é igual. A interpretação da ferramenta também precisa ser única entre gateway e upstream. Um cabeçalho de consulta não pode disfarçar o corpo de uma chamada de liberação. O contador sintético e a consulta por chave de idempotência observam se algum efeito foi realizado.

Se o gateway registra negação e o simulador registra execução, a equipe possui uma divergência concreta. Ela deve investigar o caminho que produziu o efeito: bypass, decisão aplicada tarde, parser diferencial ou credencial indevida. Se o simulador não pode ser consultado, a conclusão permanece incompleta. Ausência de resposta não deve ser apresentada como proteção comprovada.

## Ações privilegiadas sobre a evidência

Durante a investigação, um administrador solicita exportação forense e alteração da retenção. Essas ações podem afetar preservação e acesso, mesmo sem modificar o conteúdo do processo. Precisamos saber qual principal solicitou, quais argumentos foram autorizados, qual justificativa foi registrada e se a operação terminou. A governança da auditoria exige controlar também quem administra seus próprios mecanismos.

O arquivo `trusted_admin.rs` apresenta a SPEC-0089 com dois invariantes pretendidos. Sem intenção durável não deve existir efeito privilegiado; depois do efeito deve haver resultado durável ou estado desconhecido recuperável. O módulo define operações como mudança de legal hold, destruição de chave e exportação privilegiada, além de tipos para contexto, aprovação, intenção, resultado e estados de ciclo de vida.

Essas fundações são úteis para modelar o protocolo. Entretanto, o código consultado não demonstra um caminho completo `execute_admin` que persista e sincronize a intenção, execute todo efeito privilegiado e reconcilie após reinício. A ocorrência desse nome encontrada no módulo é um comentário de documentação. A equipe precisa distinguir o contrato pretendido da ligação efetiva nos handlers de administração.

## Onde termina a fundação existente

`TrustedAdminProtocol` mantém mapas de idempotência e operações ativas em memória. `validate` verifica campos básicos, conflitos de digest e aprovações conforme a política. `create_execution_token` recebe um LSN e produz um token, mas essa função isolada não comprova que a intenção correspondente foi persistida e sincronizada. O engine instancia o protocolo e expõe acesso a ele. Esses fatos não demonstram cobertura universal dos efeitos administrativos.

A política padrão também merece atenção: ela permite um aprovador e autoriza o próprio solicitante a aprovar. Existe uma política estrita de duas pessoas distintas, mas a presença desse construtor não significa que toda operação a use. O campo de assinatura no registro de aprovação é opcional. A validação estrutural de um registro não substitui prova de autenticação institucional do aprovador.

No estudo simulado, essas lacunas ficam declaradas como requisitos do piloto. Não atribuímos resistência a conluio ou proteção completa de administração a partir da presença dos tipos. A equipe deve rastrear cada endpoint privilegiado até persistência, sincronização, execução e reconciliação. Só essa análise permite afirmar quais operações estão efetivamente sob o contrato pretendido.

## Um protocolo desejado para o piloto

Para transformar a intenção em controle, propomos um adaptador de laboratório com etapas observáveis. Primeiro, valida principal, tenant, capacidade e aprovações. Depois, persiste a intenção e espera a confirmação de durabilidade exigida. Somente então libera a operação. Por fim, registra resultado com recibo do destino. O termo proposta importa: este percurso não é apresentado como implementação completa já verificada no repositório.

O pseudocódigo didático enfatiza a fronteira que precisa ser testada.

```python
intencao = validar_operacao_e_aprovacoes(pedido)
lsn = persistir_e_sincronizar(intencao)
if not durabilidade_confirmada(lsn):
	recusar_execucao()
resultado = destino.executar(intencao.chave, intencao.argumentos)
persistir_resultado_ou_desconhecido(intencao, resultado)
```

Uma exceção depois do envio pode deixar o resultado desconhecido. O destino precisa usar chave persistente de idempotência e oferecer consulta de estado. Se não oferecer, a autonomia deve ser limitada e a reconciliação pode exigir procedimento manual. Registrar a intenção não cria atomicidade entre o banco e todos os serviços externos. O protocolo torna a incerteza administrável e auditável, em vez de apagá-la.

## Quatro janelas de falha

Antes da persistência, nenhum efeito deve ser enviado. Depois da persistência e antes do envio, a intenção existe sem efeito; a recuperação pode analisar se ainda há autorização e pré-condições para executá-la. Depois do envio e antes da resposta, o efeito pode ter ocorrido; a operação deve entrar em reconciliação. Depois da resposta e antes da gravação do resultado, a confirmação externa precisa permitir reconstruir o desfecho.

Essas janelas devem ser exercitadas em fixture descartável. A equipe injeta falhas em pontos controlados e observa eventos, estado do destino e resposta da recuperação. Um mapa em memória pode deduplicar durante um processo, mas não demonstra comportamento após restart. O teste precisa confirmar a reconstrução das chaves e dos estados a partir de fonte durável.

Para a exportação de P-2026-001, o destino pode ser um repositório sintético que registra digest e chave. Se o processo cai após gravar o pacote, a reconciliação consulta essa chave para evitar duas exportações divergentes sob a mesma intenção. Um pacote já exportado não deve desaparecer da auditoria porque a confirmação local falhou. O resultado desconhecido conserva a necessidade de investigação.

## Preservação e acesso durante a investigação

A política de preservação precisa definir escopo, justificativa e responsáveis. Não basta colocar um nome legal hold em um registro. O armazenamento e os caminhos de expurgo devem aplicar a restrição relevante, e a equipe deve verificar suas fronteiras. Cópias exportadas, caches e versões cifradas podem exigir tratamento distinto. A documentação do piloto deve dizer o que o controle alcança e o que permanece fora dele.

Ao mesmo tempo, preservar não significa conceder acesso irrestrito. A investigação pode precisar de argumentos completos enquanto a revisão editorial usa somente digests e dados sintéticos. Perfis de acesso devem separar consulta operacional, análise de conteúdo e exportação privilegiada. Cada acesso relevante deve gerar evidência apropriada à finalidade, com cuidado para não copiar segredos desnecessários.

O estudo também precisa conservar versões das ferramentas de coleta. Um parser corrigido depois pode produzir uma normalização diferente da usada no incidente. A reanálise deve informar a nova versão e conservar o resultado anterior. Reprocessar ajuda a descobrir erros, mas não deve substituir silenciosamente a interpretação que fundamentou uma decisão no passado.

## Construir um pacote para revisão independente

O pacote reúne eventos selecionados, vínculos causais, documentos sintéticos, políticas, observações do gateway e recibos do simulador. Um manifesto declara os critérios de seleção e os digests. A pessoa revisora verifica integridade dos itens, correspondência com os compromissos disponíveis e coerência da linha do tempo. Também deve conseguir identificar quais checagens não foram concluídas.

Se o pacote usa uma PKI de desenvolvimento, essa condição aparece no manifesto. Se não há token de ACT real verificado, não declaramos ancoragem institucional. Se a aprovação veio de metadado local, não chamamos a evidência de assinatura humana comprovada. Essas distinções preservam o valor do protótipo e evitam que a demonstração seja confundida com uma solução já homologada.

O laudo técnico separa conclusão de hipótese. Podemos concluir que o simulador recebeu uma chamada com conta B e que a aprovação preservada abrangia A. Podemos levantar a hipótese de bypass ou erro de interpretação. Atribuir intenção fraudulenta a uma pessoa exige evidência adicional e avaliação apropriada. O banco ajuda a reconstruir registros; ele não decide sozinho responsabilidade institucional.

## Medir o piloto com denominadores claros

A avaliação define cenários antes de executá-los. Existem casos legítimos, tentativas negadas, argumentos alterados, resultado desconhecido e reinício. Para cada cenário, a equipe registra expectativa, observação e estado final. A taxa de acerto deve indicar quantidade e distribuição dos casos, sem substituir erros específicos por um percentual agregado impressionante.

Latência também depende da fronteira medida. Avaliar política em memória é diferente de autenticar, sincronizar intenção, obter aprovação e observar efeito externo. O relatório apresenta essas etapas separadamente e descreve hardware, carga e configuração. Não usamos um número de poucos milissegundos como promessa para um protocolo que inclui seres humanos ou serviços externos sem medição.

Uma falha do laboratório fica separada de uma falha do alvo. Autenticação ausente, destino inacessível e contador indisponível geram lacunas de experimento. Uma tentativa que nem alcançou a operação sensível não oferece aprovação do controle. A matriz de qualificação conserva essas situações para que a equipe saiba o que ainda precisa testar antes de ampliar o piloto.

## Exercício com solução comentada

O pacote de P-2026-001 contém uma intenção administrativa e um resultado de exportação. A equipe afirma que nenhum efeito privilegiado pode ocorrer sem intenção durável. Ao revisar o código, encontramos tipos, mapas em memória e um método que cria token a partir de um LSN informado. Não encontramos o caminho completo de persistência nos endpoints relevantes. Como revisar a conclusão?

A conclusão deve ser reduzida ao que foi observado: existem fundações do protocolo e um cenário de exportação documentado. A garantia universal não está demonstrada. Precisamos rastrear os handlers, verificar sincronização da intenção e impedir execução por caminhos alternativos. Também precisamos testar crash e reconstrução da idempotência. O token tipado ajuda na organização, mas seu significado depende de como é produzido e exigido pelo executor.

A solução do piloto adiciona um destino sintético idempotente e uma implementação explícita da sequência proposta. Cada janela de falha recebe teste e observação independente. O relatório distingue o protótipo do código upstream e lista as integrações ainda necessárias. Assim, o estudo termina com requisitos concretos de qualificação, sem recorrer a uma implantação institucional imaginária para justificar a arquitetura.

## Fontes

As fundações e os limites descritos foram conferidos em [trusted_admin.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/trusted_admin.rs) e [engine.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/engine.rs), consultados localmente em 1 de outubro de 2026. Os valores, identidades, documentos e efeitos deste capítulo pertencem exclusivamente ao processo sintético. Não há alegação de implantação em órgãos públicos.
