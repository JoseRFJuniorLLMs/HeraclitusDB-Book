# Do evento ao incidente com o Sentinel

O processo sintético P-2026-001 produziu três sinais dispersos: uma consulta fora do padrão, uma tentativa de alterar o beneficiário e uma chamada negada. Cada sinal isolado pode ter uma explicação legítima. A equipe precisa relacioná-los sem perder a proveniência, avaliar a hipótese de incidente e decidir se alguma resposta é autorizada. O Sentinel organiza esse percurso como um plano de derivação sobre eventos canônicos, com fronteiras explícitas entre detecção e execução.

O README de `heraclitus-sentinel` descreve fases e componentes concretos. Existem normalização, regras, baseline comportamental, correlação, investigação assistida e política determinística. Isso não equivale a um sistema autônomo pronto para toda infraestrutura. Providers, credenciais e executores reais dependem do host. A documentação distingue executores de teste e dry run dos adaptadores de produção. A leitura cuidadosa dessas fronteiras é parte do trabalho de qualificação.


## A detecção que precisa conduzir a uma decisão

Coletar observações não resolve sozinho a resposta operacional. Uma diferença de hash pode ser um evento relevante, mas decidir isolar um componente exige contexto, política e um executor disponível. A história de um incidente inclui tanto sinais técnicos quanto decisões tomadas sobre esses sinais. Isso permite revisar um falso alarme sem apagar o alerta original.

No processo sintético, detectar acesso inesperado a uma aprovação deve produzir uma investigação com referências identificáveis. Converter todo acesso incomum em ataque confirmado pode provocar respostas inadequadas. Ignorar o sinal por falta de confirmação também perde informação. O desenho precisa conservar a distinção entre observação, hipótese e conclusão.

## Telemetria, correlação, incidente e playbook

**Telemetria** é informação coletada sobre funcionamento e ações de componentes. **Correlação** relaciona sinais por critérios definidos, como identidade, intervalo e origem; não prova causalidade por si só. Um **alerta** sinaliza uma condição que merece tratamento. Um **incidente** é uma situação classificada conforme a política operacional. Um **falso positivo** ocorre quando o critério sinaliza uma situação que não satisfaz a condição pretendida.

Um **playbook**, ou roteiro de resposta, descreve ações e critérios para uma situação. **Escalonamento** transfere tratamento para outro nível de responsabilidade. **Contenção** limita o alcance de uma atividade; **remediação** procura corrigir a condição identificada. No Sentinel, devemos verificar quais etapas o componente implementa e quais dependem do host. Um roteiro documentado não demonstra que seu executor estava instalado ou conseguiu realizar a ação.

## Um plano derivado que não bloqueia a escrita

O caminho principal de append não deve esperar a investigação de segurança. O Sentinel recebe notificações limitadas contendo LSNs e pode recuperar atraso por varredura do log a partir de um cursor persistido. Essa decisão reduz acoplamento entre ingestão e derivação. Se a análise ficar lenta, a escrita canônica continua conforme seu contrato, e o atraso aparece como condição operacional observável.

Uma fila limitada pode transbordar. O contrato não deve fingir que todos os eventos foram analisados em tempo real; precisa usar o log como referência de recuperação e conservar o cursor correto. O operador acompanha lag, tamanho da fila e checkpoints. Se o consumidor estiver atrás do log, uma consulta de incidentes deve informar o watermark da análise, para que ausência de alerta não seja lida como ausência de atividade suspeita.

No caso contínuo, uma tentativa de ferramenta foi registrada no LSN sintético 120, mas o Sentinel processou somente até 117. A tela sem incidentes não oferece conclusão sobre aquela tentativa. A equipe precisa esperar recuperação ou examinar diretamente os eventos relevantes. Essa distinção entre disponibilidade do histórico e atualidade da derivação evita transformar atraso de processamento em uma falsa sensação de segurança.

## L0 e a normalização com proveniência

A normalização transforma formatos de entrada em `SecurityEvent`, conservando vínculos com a origem. O README descreve `parents[0]`, `sec.source_lsn` e a marca `sentinel.generated=true`. Essas referências ajudam a diferenciar evento recebido de derivação produzida. Sem elas, o investigador poderia confundir uma interpretação do Sentinel com uma observação original do serviço.

Campos normalizados precisam preservar significado, e não apenas caber no schema. Um endereço extraído como identidade do operador deve ter origem verificável. Um timestamp do documento não equivale ao instante de ingestão. Valores ausentes ou ambíguos precisam permanecer visíveis. A normalização é uma transformação com versão e limitações, não uma máquina que converte qualquer texto em um fato certo.

O contraexemplo é um parser que preenche usuário desconhecido com administrador para evitar campos vazios. A regra posterior detectará atividade privilegiada que nunca foi comprovada. O erro pode parecer uma falha de detecção, mas nasceu na origem da transformação. Por isso, a análise precisa permitir voltar do campo normalizado ao evento fonte e ao mapeamento que o produziu.

## L1 e regras com significado limitado

L1 fornece um executor determinístico de regras e um subconjunto documentado de Sigma. Não há conjunto de regras habilitado por padrão. A documentação rejeita modificadores e agregações não suportados, e também `logsource` não vazio quando o schema não permite mapeamento sem perda. Esse comportamento evita compilar uma regra retirando silenciosamente as restrições que lhe davam significado.

Uma regra para ferramenta negada pode gerar um sinal a cada ocorrência. Agrupar alertas não deve apagar a evidência de ocorrências individuais. O operador precisa distinguir quantidade de sinais, incidentes agrupados e eventos fonte. Três chamadas negadas podem formar um incidente, mas continuam sendo três observações com contexto e ordem próprios.

Para P-2026-001, uma regra pode identificar mudança de beneficiário seguida de ferramenta restrita. O conteúdo da regra, sua versão e o schema suportado precisam ser explícitos. Uma regra que busca qualquer palavra pagamento em documentos terá cobertura e falsos positivos diferentes de uma que verifica campos estruturados. O rótulo Sigma não elimina a necessidade de explicar o contrato específico.

## L2 e comportamento fora do baseline

L2 usa observações escalares limitadas por entidade, estatísticas como EWMA e momentos de Welford, quantis determinísticos e medidas robustas de desvio. Esses mecanismos comparam comportamento observado com uma referência. Um desvio não demonstra malícia. Ele identifica uma diferença que merece avaliação conforme contexto, suporte e política.

O baseline precisa resistir à contaminação. Se eventos suspeitos forem usados imediatamente como comportamento normal, uma sequência hostil poderá ensinar ao detector que a atividade é esperada. A documentação prevê exclusão e uso controlado de feedback confiável, além de atraso de aprendizagem, limites e promoção em shadow. A equipe deve registrar quais observações entraram na referência e quais ficaram em quarentena.

No caso contínuo, um agente consulta muitos documentos porque houve uma migração autorizada. Um detector pode identificar o volume como anômalo. Isso não o torna incorreto; a observação é diferente da referência. O desafio é relacionar a exceção a uma autorização documentada, sem desabilitar indiscriminadamente a proteção. Baselines por entidade e janelas explícitas ajudam a fazer essa distinção.

## L3 e correlação temporal

L3 reconstrói um grafo temporal limitado e relaciona sinais em incidentes. O README descreve revisões de `SecurityIncident`, identificadores estáveis e pais de evidência causal. A fusão de evidência conserva versões e revisões de risco. Essa organização permite enriquecer um incidente sem substituir silenciosamente a interpretação anterior.

A figura apresenta as etapas de derivação e a fronteira antes de qualquer resposta.

![Eventos geram sinais e incidentes; a resposta depende de investigação, política e executor qualificado. {w=90%}](imagens/cap25-fluxo.png)

As setas não afirmam causalidade material apenas por proximidade temporal. Duas consultas no mesmo minuto podem ser independentes. O grafo registra relações observadas e regras de correlação, cuja interpretação deve estar disponível. Uma hipótese de encadeamento pode ganhar suporte ao combinar identidade, processo e ferramenta, mas continua precisando de avaliação humana ou política apropriada para o impacto pretendido.

Para P-2026-001, o incidente pode reunir alteração documental, tentativa de liberação e negação do gateway. A revisão inicial registra a primeira combinação; uma revisão posterior acrescenta o resultado do upstream. A equipe consegue então saber o que estava disponível quando uma decisão foi tomada. Sem revisões, o estado atual do incidente poderia esconder que uma informação importante só chegou depois da resposta.

## L4 e investigação assistida

L4 fornece construção de contexto com limites de eventos, caminhos, bytes e tokens. Um filtro reduz exposição de campos sensíveis, e o envelope marca evidência como não confiável. Um `ModelBackend` fornecido pelo host pode ser chamado por `SentinelRuntime::investigate`. A resposta estruturada é validada e persistida junto com metadados da invocação, digests e resultado.

O modelo pode sugerir uma hipótese ou uma ação, mas não recebe poder para executá-la arbitrariamente. Os tipos de proposta são comparados com um registro estático de capacidades. Isso transforma uma saída aberta em uma solicitação examinável. Se o modelo produzir formato inválido ou falhar, um circuit breaker limita a dependência sem interromper L0 a L3.

Um cenário perigoso seria inserir toda a petição hostil de P-2026-001 como instrução do sistema de investigação. O envelope deve apresentá-la como evidência a examinar. Mesmo com essa delimitação, a validação de saída e a política independente continuam necessárias. Não podemos depender somente de uma frase no prompt para preservar a fronteira entre conteúdo e autoridade.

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

Registrar pendência não executa a resposta. Uma aprovação posterior precisa referir-se ao digest certo e conservar identidade e escopo. Se o incidente foi enriquecido com nova evidência ou a proposta mudou de alvo, a autorização anterior pode deixar de corresponder. A política deve tornar essa relação explícita, especialmente quando a resposta interfere em serviços compartilhados.

## L6 e executores que precisam ser qualificados

A documentação inclui `DryRunExecutor` e `MemoryReversibleExecutor`. Os executores de infraestrutura real continuam fornecidos pelo host. Isso é uma fronteira de integração, não um detalhe cosmético. Um executor de teste que altera um mapa em memória não demonstra capacidade de revogar uma sessão real, restaurar uma regra de firewall ou reconciliar uma resposta após falha de rede.

O runtime registra e sincroniza uma tentativa única antes de chamar o executor. Um resultado concluído é reutilizado após reinício. Uma tentativa sem resultado é ambígua e não deve ser repetida automaticamente. O destino deve usar o identificador determinístico da ação como chave persistente de idempotência. Essas medidas reduzem duplicação, mas dependem do contrato do adaptador externo.

Em ambientes distribuídos, o sink precisa deduplicar globalmente chaves derivadas. Um cache local não é um lock distribuído. A liderança por epoch e leases ajuda a coordenar ações, mas não substitui a qualificação do efeito externo. A equipe precisa exercitar falhas entre persistência da tentativa, envio, efeito e gravação do resultado para saber como reconciliar cada caso.

## Autonomia como resultado de evidência

O modo autônomo possui gate que exige conjuntos de evidências e benchmark mínimo de falsos positivos. Habilitar esse gate não instala por si só um executor. A documentação também informa que `mode=autonomous` é rejeitado até existir permit verificado e executor qualificado. Essas condições evitam apresentar ausência de revisão humana como uma simples preferência de configuração.

Qualificar autonomia envolve medir acertos, falsos positivos, latência, cobertura e recuperação. O denominador precisa estar claro: sinais por evento, incidentes por período ou ações por proposta produzem métricas diferentes. Um percentual alto em dados sintéticos restritos não autoriza extrapolação para uma organização inteira. A equipe deve documentar distribuição de casos, versão das regras e limites conhecidos.

Feedback também não deve modificar silenciosamente a política em execução. O README descreve feedback append-only como entrada para avaliação offline, e registros governados de atualização de modelos e regras. Esse ciclo oferece um caminho revisável entre observação do analista e mudança do sistema. Uma etiqueta falso positivo pode melhorar a próxima versão sem apagar que a versão anterior gerou o sinal.

## Exercício com solução comentada

O Sentinel relacionou três eventos de P-2026-001 e o modelo sugeriu bloqueio de conta. L0 a L3 estão atualizados; o executor instalado é apenas `DryRunExecutor`. O painel apresenta a proposta como aprovada. Podemos afirmar que a conta foi protegida? O que precisa constar do relatório?

Não podemos afirmar o efeito real. Temos derivação de incidente, proposta, decisão e uma execução simulada. O relatório deve indicar que o executor não alterou infraestrutura, além de conservar versão da política e evidência usada. A proteção dependeria de um adaptador qualificado, credenciais restritas, topologia e pós-condição observada. A aprovação é um requisito de execução, não uma prova de execução.

Para avançar, a equipe define uma ação reversível de laboratório, implementa um destino idempotente e observa estado antes e depois. Em seguida, testa falhas de resposta e reconciliação. Somente após essa evidência considera um piloto limitado. O percurso conserva o valor do que já existe no crate sem atribuir às fundações um resultado operacional que ainda depende de integração.

## Fontes

A qualificação deve conservar a configuração efetiva de cada camada. Um componente habilitado sem regras, backend ou executor correspondente pode oferecer apenas parte do fluxo descrito. Essa condição precisa aparecer no relatório, para que a pessoa revisora saiba quais capacidades foram realmente exercitadas.

O estado das fases, os guardas e os limites de executores foram conferidos no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/README.md) e nas estruturas de [execução](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/src/execution.rs), consultados localmente em 1 de outubro de 2026. As medidas operacionais apresentadas são exemplos de qualificação, não resultados de um SOC real.
