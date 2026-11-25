# Do evento ao incidente com o Sentinel

> “Não entre em pânico.”
>
> — Douglas Adams, *O guia do mochileiro das galáxias*, 1979

> “A ameaça é mais forte do que a execução.”
>
> — Frase atribuída a Aron Nimzowitsch

O telefone de Esmyke vibrou três vezes durante o almoço da equipe fictícia: consulta fora do padrão, tentativa de trocar beneficiário, chamada negada. Fred motinha juntou os alertas num slide intitulado “Incidente”. Gotardo perguntou se a consulta incomum era a migração que ela havia autorizado de manhã. O processo sintético P-2026-001 tinha sinais que mereciam ser relacionados, com proveniência, hipótese e política de resposta. O Sentinel organiza esse percurso como plano de derivação sobre eventos canônicos. Entre detectar e executar existe uma fronteira que três notificações no celular não atravessam sozinhas.

O README de `heraclitus-sentinel` descreve normalização, regras, referência comportamental, correlação, investigação assistida e política determinística. São componentes e fases concretos. **Providers**, fornecedores dos serviços chamados, credenciais e executores reais ainda dependem do **host**, ambiente que integra o componente. **Dry run** é execução de ensaio, sem o efeito real previsto. O texto distingue esses ensaios e executores de teste dos adaptadores de produção. Esmyke confere a ligação de cada fase antes de prometer que a ferramenta já responde autonomamente por toda a infraestrutura.


## A detecção que precisa conduzir a uma decisão

Kleber Giordani coloca uma pergunta abaixo de cada alerta: “Que decisão isso sustenta?” Uma diferença de hash pode justificar exame, enquanto isolar um componente exige contexto, política e executor. A história do incidente inclui sinais e decisões sobre os sinais. Guardar ambos permite revisar um falso alarme sem apagar o alerta original. A tentativa de tratar todo acesso incomum como ataque confirmado seria tão imprecisa quanto ignorar o sinal porque ainda falta confirmação. Gotardo quer que sua migração seja reconhecida, e também quer que a próxima atividade indevida continue visível.

Para investigar o acesso à aprovação, Kleber Giordani pede as referências dos eventos de origem. A ficha do incidente deve permitir reconhecer o que foi observado, qual hipótese nasceu dali e como a equipe chegou à conclusão.

## Telemetria, correlação, incidente e playbook

**Telemetria** é informação coletada sobre funcionamento e ações de componentes. **Correlação** relaciona sinais por critérios definidos, como identidade, intervalo e origem; não prova causalidade por si só. Um **alerta** sinaliza uma condição que merece tratamento. Um **incidente** é uma situação classificada conforme a política operacional. Um **falso positivo** ocorre quando o critério sinaliza uma situação que não satisfaz a condição pretendida.

Um **playbook**, ou roteiro de resposta, descreve ações e critérios para uma situação. **Escalonamento** transfere tratamento para outro nível de responsabilidade. **Contenção** limita o alcance de uma atividade; **remediação** procura corrigir a condição identificada. No Sentinel, devemos verificar quais etapas o componente implementa e quais dependem do host. Um roteiro documentado não demonstra que seu executor estava instalado ou conseguiu realizar a ação.

## Um plano derivado que não bloqueia a escrita

O caminho principal de append não deve esperar a investigação de segurança. O Sentinel recebe notificações limitadas contendo LSNs e pode recuperar atraso por varredura do log a partir de um cursor persistido. Essa decisão reduz acoplamento entre ingestão e derivação. Se a análise ficar lenta, a escrita canônica continua conforme seu contrato, e o atraso aparece como condição operacional observável.

A fila tem limite e pode transbordar. Fred motinha pergunta se basta aumentar a fila. Velho Satanico conhece o fim dessa conversa: — E depois compramos uma sala maior para a fila. O contrato usa o log para recuperação e conserva cursor correto; não finge análise em tempo real quando ela não ocorreu. O operador acompanha **lag**, atraso, tamanho da fila e **checkpoints**, pontos persistidos de progresso. Se o consumidor estiver atrás, a consulta de incidentes informa o **watermark**, fronteira já analisada. Só assim a tela vazia não esconde trabalho pendente.

No caso didático, o evento da ferramenta está no LSN 120 e o Sentinel processou até 117. Fred motinha olha a lista vazia de incidentes; Esmyke aponta os três passos restantes. A tela ainda não tem condição de julgar aquela tentativa. É preciso esperar a recuperação ou examinar diretamente os eventos pertinentes. O histórico pode estar disponível enquanto sua análise derivada está atrasada. Essa diferença merece um indicador que o operador enxergue antes de concluir que passou tudo bem.

## L0 e a normalização com proveniência

L0 transforma formatos de entrada em `SecurityEvent`, evento de segurança normalizado, mantendo referências à origem. O README descreve `parents[0]`, `sec.source_lsn` e `sentinel.generated=true`. Gotardo reconhece o equivalente de anotar de qual documento saiu uma transcrição: a anotação de trabalho não vira o original por ter letra mais organizada. Esses vínculos permitem distinguir observação recebida de derivação produzida pelo Sentinel e voltar à fonte durante a investigação.

Gotardo confere dois campos que parecem inocentes. De onde veio o endereço usado para identificar o operador? O timestamp, marca de tempo escrita no documento, indica quando ele foi produzido ou quando chegou ao sistema? Caber no **schema**, o esquema de campos e tipos aceitos, não responde a essas perguntas. A transformação precisa conservar o significado da fonte.

Imagine o normalizador preenchendo “administrador” quando o usuário é desconhecido, para a planilha ficar sem vazios. Kleber Giordani interrompe o preenchimento: a regra seguinte passaria a detectar privilégio sem que a identidade tivesse sido comprovada. O erro parece de detecção, mas nasceu no **parser**, interpretador da entrada. Registrar a ausência, conservar a versão do mapeamento e voltar ao evento fonte permite localizar o engano. Um campo bonito e completo pode esconder uma informação que ninguém forneceu.

## L1 e regras com significado limitado

L1 executa regras determinísticas e um subconjunto documentado de Sigma, formato de descrição de regras de detecção. Não há regras habilitadas por padrão. Fred motinha habilita o componente e pergunta por que nada aconteceu; falta escolher e qualificar o conteúdo que ele executará. A documentação rejeita modificadores e agregações sem suporte, além de `logsource` não vazio quando o schema não admite mapeamento sem perda. Recusar conserva o significado da regra. Compilar retirando restrições silenciosamente produziria uma regra diferente com o mesmo nome.

Uma regra para ferramenta negada pode gerar um sinal a cada ocorrência. Agrupar alertas não deve apagar a evidência de ocorrências individuais. O operador precisa distinguir quantidade de sinais, incidentes agrupados e eventos fonte. Três chamadas negadas podem formar um incidente, mas continuam sendo três observações com contexto e ordem próprios.

Para P-2026-001, uma regra pode identificar mudança de beneficiário seguida de ferramenta restrita. O conteúdo da regra, sua versão e o schema suportado precisam ser explícitos. Uma regra que busca qualquer palavra pagamento em documentos terá cobertura e falsos positivos diferentes de uma que verifica campos estruturados. O rótulo Sigma não elimina a necessidade de explicar o contrato específico.

## L2 e comportamento fora do baseline

L2 compara comportamento com um **baseline**, referência do que vinha sendo observado. Usa medidas escalares limitadas por entidade, EWMA, média móvel que dá pesos decrescentes ao passado, momentos de Welford, quantis determinísticos e medidas robustas de desvio. Essas medidas ajudam a localizar uma diferença. Para interpretá-la, a equipe ainda precisa examinar contexto, suporte dos dados e política.

A referência comportamental também precisa resistir à contaminação. Se aprende imediatamente com toda atividade suspeita, a repetição hostil pode virar seu “normal”. Velho Satanico lembra o alarme cuja solução era abaixar o volume até ninguém ouvir. A documentação prevê exclusão e uso controlado de **feedback**, retorno de avaliação confiável, atraso de aprendizagem, limites e promoção em **shadow**, observação sem aplicar os bloqueios da decisão. A equipe registra o que entrou na referência e o que ficou em quarentena.

A migração autorizada por Gotardo explica o volume incomum de consultas em P-2026-001. Fred motinha propõe relacionar o identificador da mudança ao alerta, para que a justificativa possa ser examinada. O detector pode ter identificado corretamente o desvio. A autorização documentada muda sua interpretação, sem exigir que a equipe desative a proteção inteira. Referências por entidade e janelas explícitas ajudam a distinguir essa exceção de outra atividade sem justificativa.

## L3 e correlação temporal

L3 reconstrói um grafo temporal limitado e relaciona sinais em incidentes. O README descreve revisões de `SecurityIncident`, identificadores estáveis e pais de evidência causal. A fusão de evidência conserva versões e revisões de risco. Essa organização permite enriquecer um incidente sem substituir silenciosamente a interpretação anterior.

A figura apresenta as etapas de derivação e a fronteira antes de qualquer resposta.

![Eventos geram sinais e incidentes; a resposta depende de investigação, política e executor qualificado. {w=90%}](imagens/cap25-fluxo.png)

Fred motinha liga duas consultas porque ocorreram no mesmo minuto. Kleber Giordani pergunta se compartilham identidade, processo ou ferramenta. Proximidade temporal sozinha não demonstra causa. O grafo deve conservar relações observadas e regras de correlação para que a interpretação seja examinada. Combinar identidade, processo e ferramenta pode sustentar uma hipótese de encadeamento. A resposta de impacto ainda depende de avaliação humana ou política adequada, sem transformar cada seta no desenho em prova material.

Para P-2026-001, o incidente pode reunir alteração documental, tentativa de liberação e negação do gateway. A revisão inicial registra a primeira combinação; uma revisão posterior acrescenta o resultado do upstream. A equipe consegue então saber o que estava disponível quando uma decisão foi tomada. Sem revisões, o estado atual do incidente poderia esconder que uma informação importante só chegou depois da resposta.

## L4 e investigação assistida

L4 fornece construção de contexto com limites de eventos, caminhos, bytes e tokens. Um filtro reduz exposição de campos sensíveis, e o envelope marca evidência como não confiável. Um `ModelBackend` fornecido pelo host pode ser chamado por `SentinelRuntime::investigate`. A resposta estruturada é validada e persistida junto com metadados da invocação, digests e resultado.

O modelo sugere hipóteses ou ações, e os tipos de proposta enfrentam um registro estático de capacidades. A saída aberta se torna solicitação examinável. Se a resposta vier inválida ou a chamada falhar, um **circuit breaker**, mecanismo que limita chamadas diante de falhas, reduz a dependência sem interromper L0 a L3. Fred motinha gosta do nome; Esmyke gosta do alcance declarado. A investigação assistida pode faltar sem conceder ao modelo poder arbitrário de executar respostas.

Um cenário perigoso seria inserir toda a petição hostil de P-2026-001 como instrução do sistema de investigação. O envelope deve apresentá-la como evidência a examinar. Mesmo com essa delimitação, a validação de saída e a política independente continuam necessárias. Não podemos depender somente de uma frase no prompt para preservar a fronteira entre conteúdo e autoridade.

O projeto levou essa preocupação a um módulo próprio, criado no mesmo dia em que a edição anterior deste livro fechou sua consulta ao código. O firewall de documentos da SPEC-0092, em `crates/heraclitus-sentinel/src/document_security.rs`, trata todo documento destinado a um modelo como entrada não confiável e escreve o invariante em forma de seta: documento não confiável, depois somente dados, depois nenhuma autoridade sobre ferramentas. O módulo compara o que um humano vê com o que o parser entrega à máquina, o que pega texto branco sobre fundo branco, fonte minúscula e outros truques de ocultação, produz achados explicáveis e devolve um conteúdo saneado marcado como `DATA_ONLY`, com ferramentas desabilitadas. Gotardo leu a descrição e se reconciliou com a tecnologia: era a primeira máquina que concordava com ela que anexo não manda em ninguém.

Duas ressalvas acompanham o módulo. Ele é independente de parser, ou seja, depende de alguém alimentá-lo com os trechos estruturados do PDF ou do documento de escritório. E, na v3.0.6, ainda não está ligado ao servidor; o README do projeto o descreve como núcleo implementado com integração pendente. O próprio código lembra que um detector que falhe não deve conceder autoridade ao conteúdo, e por isso o gateway de ferramentas continua necessário mesmo com o firewall funcionando.

## L5 e decisões determinísticas

`DeterministicPolicyEngine` retorna decisões como `Deny`, `Approve` e `RequireHumanApproval`. Regras versionadas consideram risco, evidência, quórum, allowlists, exceções de manutenção e validade. A aprovação humana e o resultado de ação são eventos duráveis. A proposta não pode ser promovida a execução por uma explicação persuasiva que o modelo anexou.

No processo sintético, uma proposta de bloquear temporariamente um agente pode exigir dois sinais independentes e aprovação humana. Esses requisitos devem ter interpretação precisa. Dois sinais derivados do mesmo evento não constituem necessariamente duas fontes independentes. Uma política que exige quórum precisa identificar o que conta como contribuição distinta e como a evidência foi obtida.

O exemplo de pseudocódigo demonstra a separação entre propor e decidir. Ele não representa uma API publicada.

```python
proposta = investigar_contexto_limitado(incidente)
decisao = avaliar_politica_versionada(proposta, evidencia)
guardar_proposta_e_decisao(proposta, decisao)
if decisao.exige_humano:
	registrar_pendencia(proposta.digest)
```

O registro de pendência preserva a espera; não executa a resposta. Gotardo já viu pedido de aprovação circular com anexo trocado e confere o digest antes de assinar. O mesmo vale aqui: autorização posterior aponta para proposta, identidade e escopo certos. Se o incidente recebeu evidência nova ou a proposta mudou de alvo, a autorização anterior pode deixar de corresponder. A política torna essa relação explícita, principalmente quando a resposta interfere em serviços compartilhados.

## L6 e executores que precisam ser qualificados

Na bancada há `DryRunExecutor`, executor de ensaio, e `MemoryReversibleExecutor`, executor reversível em memória. Executores de infraestrutura real são fornecidos pelo host. Fred motinha vê “bloqueado” na simulação; Kleber Giordani pergunta em qual destino o efeito foi observado. Mudar um mapa em memória é útil para testar o fluxo, mas não demonstra revogação de sessão real, restauração de firewall ou reconciliação após falha de rede. Essa fronteira é uma integração a qualificar, com credenciais, idempotência e pós-condição próprias.

O runtime registra e sincroniza uma tentativa única antes de chamar o executor. Um resultado concluído é reutilizado após reinício. Uma tentativa sem resultado é ambígua e não deve ser repetida automaticamente. O destino deve usar o identificador determinístico da ação como chave persistente de idempotência. Essas medidas reduzem duplicação, mas dependem do contrato do adaptador externo.

Num ambiente distribuído, o **sink**, destino que recebe os efeitos, precisa deduplicar globalmente as chaves derivadas. Um cache local não coordena todos os participantes. **Epochs**, épocas de liderança, e **leases**, concessões de liderança com validade, ajudam na coordenação sem substituir a qualificação do efeito externo. Kleber Giordani propõe falhas entre persistir tentativa, enviar, executar e gravar resultado. Velho Satanico pede que a reconciliação esteja escrita antes: é melhor ler um procedimento no plantão do que inventá-lo com a tela parada.

## Autonomia como resultado de evidência

O modo autônomo tem gate, controle de admissão, que exige conjuntos de evidências e avaliação mínima de falsos positivos. A documentação informa que `mode=autonomous` é rejeitado até haver **permit**, permissão verificada, e executor qualificado. Habilitar o gate não instala esse executor. Kleber Giordani pede que o ensaio mostre a cadeia completa até o efeito autorizado e sua recuperação antes de retirar a revisão humana.

Qualificar autonomia envolve medir acertos, falsos positivos, latência, cobertura e recuperação. O denominador precisa estar claro: sinais por evento, incidentes por período ou ações por proposta produzem métricas diferentes. Um percentual alto em dados sintéticos restritos não autoriza extrapolação para uma organização inteira. A equipe deve documentar distribuição de casos, versão das regras e limites conhecidos.

Feedback também não deve modificar silenciosamente a política em execução. O README descreve feedback por acréscimo, ou append-only, como entrada para avaliação offline, fora do fluxo de execução, e registros governados de atualização de modelos e regras. Esse ciclo oferece um caminho revisável entre observação do analista e mudança do sistema. Uma etiqueta falso positivo pode melhorar a próxima versão sem apagar que a versão anterior gerou o sinal.

## Exercício com solução comentada

O exercício começa quando o Sentinel relaciona três eventos de P-2026-001 e o modelo propõe bloquear uma conta. L0 a L3 estão atualizados. O executor instalado é apenas `DryRunExecutor`. O painel diz “proposta aprovada”, e Fred motinha quer encerrar o chamado. Esmyke pergunta qual recibo comprova proteção da conta. O que podemos afirmar e o que precisa entrar no relatório?

Podemos relatar derivação de incidente, proposta, decisão e execução simulada. O executor não alterou infraestrutura real. O relatório identifica essa condição e conserva política e evidência utilizadas. Proteção efetiva dependeria de adaptador qualificado, credenciais restritas, topologia e pós-condição observada. Aprovar é requisito do fluxo; o efeito precisa de sua própria prova. Fred motinha mantém o chamado aberto com a tarefa correta, sem jogar fora o valor do ensaio.

O avanço começa com ação reversível de laboratório, destino idempotente e observações antes e depois. Depois vêm falha de resposta e reconciliação, antes de considerar piloto limitado. A investigação pode produzir bons registros mesmo quando a resposta continua simulada. Para discutir quanto confiar nesses registros ao longo do tempo, a equipe segue agora para chaves, carimbos e âncoras de confiança.

> **Lance de Kleber.** Comissões de *fair play* no xadrez usam análises estatísticas para identificar partidas cujo desempenho coincide demais com as sugestões de um motor. Uma correlação alta abre investigação; não condena ninguém sozinha. Os árbitros cruzam esse sinal com outras evidências antes de qualquer decisão. Fred motinha, que tinha juntado três notificações num slide chamado “Incidente”, perguntou se então o Sentinel era um árbitro. Kleber disse que ele se parece mais com o assistente que leva os indícios ao árbitro: organiza, correlaciona e explica. Decidir a punição continua sendo outra etapa, com outra autoridade e outro registro. E ninguém precisa entrar em pânico na hora do almoço.

## Fontes

A qualificação deve conservar a configuração efetiva de cada camada. Um componente habilitado sem regras, backend ou executor correspondente pode oferecer apenas parte do fluxo descrito. Essa condição precisa aparecer no relatório, para que a pessoa revisora saiba quais capacidades foram realmente exercitadas.

O estado das fases, os guardas e os limites de executores foram conferidos no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-sentinel/README.md) e nas estruturas de [execução](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-sentinel/src/execution.rs), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O Sentinel vem desligado por padrão e sem conjunto de regras habilitado; executores de produção são fornecidos pelo host. O firewall de documentos está em `document_security.rs`, com um gate próprio no CI (`.github/workflows/document-security.yml`). As medidas operacionais apresentadas são exemplos de qualificação, não resultados de um SOC real.
