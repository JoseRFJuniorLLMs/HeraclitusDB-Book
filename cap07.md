# Registre dependências sem confundir declaração e causa

> “Se você precisa de mais de três níveis de indentação, já está ferrado de qualquer jeito e deveria consertar seu programa.”
>
> — Linus Torvalds, guia de estilo de código do kernel Linux

> “Leve seu adversário para uma floresta escura e profunda, onde dois mais dois são cinco e o caminho de saída só tem largura para um.”
>
> — Frase atribuída a Mikhail Tal

Fred motinha desenhou tantas setas no quadro que `P-2026-001` parecia ligado até ao pedido de manutenção do projetor. Kleber Giordani escolheu uma delas:

— Esta seta quer dizer o quê?

— Que tem relação.

— Qual relação?

O agente havia recomendado continuidade. Protocolo, retificação e aprovação estavam no histórico, mas quais deles haviam alimentado a recomendação? “Tem relação” não respondia. Dois acontecimentos podiam estar próximos no tempo; um documento antigo podia ter sido decisivo; uma entrada podia ter sido lida sem aparecer na resposta final. Esmyke apagou uma seta e começou pela legenda.

A recomendação pode referenciar os episódios declarados como entradas. No HeraclitusDB, `Episode` oferece o vetor `parents`, literalmente “pais”, e o índice de grafo deriva adjacências dessas referências. Isso permite percorrer uma história de proveniência. Gotardo não deixa o parentesco enganar a leitura: são vínculos técnicos declarados por uma integração. Precisamos de controles adicionais para avaliar se estão corretos e completos.

Este capítulo evita a frase causalidade provada pelo grafo. O grafo registra relações cuja semântica precisa ser definida. Elas podem representar entrada usada, resposta a mensagem, correção ou autorização. Um mesmo campo de pais pode carregar dependências diferentes conforme o contrato. Para interpretar corretamente uma cadeia, precisamos conhecer esse contrato e as condições em que as referências foram capturadas.


## Hume e o cuidado ao falar em causa

David Hume, que viveu de 1711 a 1776, foi um filósofo e historiador escocês associado ao empirismo, tradição que enfatiza a experiência no conhecimento. Sua importância para este tema está na investigação da inferência causal e do problema da indução: observar regularidades não fornece, por si só, uma demonstração de que elas continuarão ou de que uma conexão necessária foi estabelecida. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Hume não precisa receber um login para nos ajudar a desconfiar de uma conclusão apressada. Ver aprovação antes de recomendação não demonstra que uma foi entrada da outra. O vínculo explícito registra a dependência declarada pelo executor; depois precisamos confrontá-la com o caminho efetivamente executado. A pergunta filosófica evita o salto. Rastros e contratos fornecem a evidência técnica.

## Arestas, DAG e dependência declarada

Esmyke reduz o desenho a **nós**, os acontecimentos ou entidades, e **arestas**, suas relações com significado definido. Se as relações têm direção e não formam um caminho que volta ao ponto inicial seguindo essa direção, temos um **DAG**, _Directed Acyclic Graph_, ou grafo dirigido acíclico. Um pai é uma referência antecedente conforme o modelo, não um atestado de causa material. O desenho fica menos parecido com uma teia e mais parecido com uma pergunta que alguém pode responder.

Uma aresta entre recomendação e aprovação pode significar recebeu como entrada, citou no texto ou foi registrado depois. São três relações diferentes. Escolher uma legenda clara e preservar a identidade das entradas permite examinar a primeira. O desenho de uma seta, sozinho, não decide qual relação existiu.

## Diferencie proximidade, similaridade e dependência

Proximidade temporal diz que dois acontecimentos têm horários próximos ou posições próximas. Similaridade diz que seus conteúdos parecem relacionados sob uma métrica. Dependência declarada diz que um produtor registrou uma referência entre eles. Essas três relações podem coincidir, mas uma não implica automaticamente a outra. Um documento semelhante pode ajudar uma busca sem ter sido usado na decisão concreta.

Gotardo coloca o protocolo com Pessoa A de um lado e a retificação para Pessoa B de outro. Os dois compartilham o processo; a aprovação pode ter usado só o protocolo original; a recomendação posterior pode ter usado ambas as entradas. O log localiza a sequência de admissão. As referências explicam a estrutura declarada da decisão. Já um documento parecido, encontrado em outro processo, pode ajudar na busca sem virar ancestral administrativo do nosso. Ser vizinho no índice não dá direito a entrar na família do grafo.

Essa separação também protege investigações de conclusões indevidas. Um acesso administrativo seguido de um vazamento não prova que o acesso causou o vazamento. Uma referência explícita melhora a evidência sobre o caminho informado pelo sistema, mas pode estar incompleta ou incorreta. O investigador precisa comparar identidades, registros de execução, políticas e fontes. O armazenamento preserva o material; a análise determina o alcance das conclusões.

Podemos ilustrar a diferença com três descrições curtas. O exemplo é notação didática, sem afirmar uma sintaxe de consulta do HeraclitusDB.

```text
proximo_no_tempo(Aprovacao, Retificacao)
semelhante_a(DocumentoAtual, DocumentoDeOutroProcesso)
entrada_de(Retificacao, DecisaoDoAgente)
```

A terceira descrição diz que a retificação foi entrada da decisão. É a relação que queremos investigar, mas sua força depende de como foi capturada. Kleber Giordani pergunta se o agente podia buscar documentos por uma ferramenta fora do caminho instrumentado. Se podia, o grafo talvez não registre tudo. Precisamos controlar esses canais ou declarar o limite da coleta. Setas explícitas são úteis; setas completas exigem um trabalho adicional.

## Defina a direção das relações

O vetor de pais do filho contém identificadores dos eventos que ele referencia como antecedentes. Assim, a recomendação aponta para a retificação e para a aprovação. O índice pode manter mapas em ambas as direções para facilitar consulta. Em `GraphIndex`, uma estrutura representa pai para filhos e outra filho para pais. As direções precisam ser mantidas claras em texto, figura e código.

Kleber Giordani parte da decisão para os pais: quer explicar quais entradas a sustentaram. Gotardo parte da retificação para os filhos: quer saber quais atos podem ser afetados pela correção. A primeira consulta percorre **ancestrais**; a segunda, **descendentes**. Fred motinha havia invertido as setas para “ficar mais bonito”. Esmyke as devolve à direção correta antes que o relatório apresente uma consequência como se fosse sua própria entrada.

O exemplo seguinte apresenta pais de uma decisão em um contrato didático. Os rótulos simplificados substituem IDs reais apenas para facilitar a leitura.

```json
{
  "evento": "decisao-agente-01",
  "parents": ["retificacao-01", "aprovacao-01"]
}
```

Esse campo informa referências, mas não mostra a função de cada entrada. A retificação pode ser um dado de conteúdo, enquanto a aprovação pode ser uma condição de autorização. Se essa distinção for relevante, o contrato de domínio precisa descrevê-la. Uma aplicação pode manter atributos específicos ou um acontecimento complementar. Não devemos supor que a lista genérica de pais contenha toda a semântica.

O agente entrega `parents` vazio. Fred motinha interpreta como decisão independente. Kleber Giordani oferece outras hipóteses: a integração não capturou relações; a fonte era externa; o acontecimento é inicial e não tem antecedentes conhecidos. O mesmo vazio pode esconder casos diferentes. Quando a completude importa, o contrato precisa distingui-los. Ausência de referências registradas não comprova ausência de entradas.

## Percorra o grafo com limites conhecidos

O método `ancestors` do índice consultado recebe um identificador e uma profundidade. Ele percorre referências, mantém controle de visitados e retorna ancestrais encontrados dentro do limite. Essa profundidade é uma fronteira da consulta. Uma resposta curta pode resultar do limite, não da inexistência de outras dependências. O relatório precisa informar qual recorte foi produzido.

A figura usa o processo sintético para mostrar como uma decisão pode depender de mais de uma entrada. As setas indicam a relação declarada de uso no exemplo, e não uma prova independente de causa física.

![A decisão do agente referencia a retificação e a aprovação, que mantêm suas próprias relações com o protocolo. {w=90%}](imagens/cap07-fluxo.png)

A bifurcação interessa a Gotardo: o processo nunca foi uma fila de uma folha só. Uma decisão pode combinar documento, política e autorização. O log mantém uma ordem de admissão, e o grafo preserva múltiplos antecedentes declarados. Essa combinação torna a história mais expressiva. Também deixa visível o trabalho de conferir se os antecedentes existem, estão disponíveis e foram capturados corretamente. O desenho não faz essa conferência em nosso lugar.

Uma cadeia mínima pode ser útil para apresentação, mas pode omitir entradas secundárias importantes. Um relatório completo pode ser extenso. A aplicação deve escolher o recorte conforme a pergunta e indicar os critérios. Se busca apenas o caminho de uma retificação até a recomendação, não deve apresentar o resultado como o universo de informações consumidas pelo agente.

## Valide referências sem inventar mecanismos

Para tratar um grafo como acíclico, precisamos de regras que evitem ciclos ou de validação apropriada. Referências a eventos anteriores já admitidos podem ajudar nesse objetivo dentro de um histórico, mas o contrato real precisa ser examinado. Importações, referências pendentes e múltiplas bases acrescentam condições. A presença de `parents` em um tipo não prova que qualquer entrada do servidor tenha validação global completa de um DAG.

A presença do campo de pais não demonstra um mecanismo global de rejeição de ciclos ou de todo paradoxo possível. Requisitos de admissão são úteis, mas devem aparecer como propostas quando seu caminho real não foi localizado. A propriedade desejada do modelo precisa ser distinguida da verificação que o servidor efetivamente aplica. Um nome convincente de erro também não substitui esse exame.

A releitura da v3.0.6 confirma o desenho e acrescenta um detalhe útil. O append não verifica se cada pai existe no log; essa conferência fica para quem consulta, com `WHY` ou `NEIGHBORS`. Em compensação, a idempotência amarra os pais: o hash que identifica uma escrita repetida inclui a lista `parents`. Repetir a mesma chave com os mesmos pais devolve o LSN original; repetir com pais diferentes devolve `IdempotencyConflict`. Fred motinha tentou reenviar a recomendação do agente com um pai a menos, “só para simplificar”, e recebeu o conflito na hora. Esmyke considerou a recusa a melhor revisão de código que Fred recebeu no mês.

Uma política útil examina se o alvo existe, se pertence ao contexto autorizado e se a referência é coerente com o domínio. Outra permite alvo externo com identidade e origem explícitas. Outra admite uma referência pendente e impede certas decisões até sua resolução. As escolhas dependem do sistema. O importante é não apresentar uma referência não resolvida com a mesma certeza de uma referência conferida.

Fred motinha acha suspeita uma referência de meses atrás. Gotardo reconhece o documento: processos longos usam atos antigos o tempo todo. Um limite temporal pode orientar triagem, mas não prova ataque. Precisamos considerar tipo de relação, motivo e contexto. Rejeitar toda dependência distante apagaria da operação justamente a memória de que ela precisa.

## Registre a fronteira real de leitura do agente

O agente pode receber uma lista de documentos selecionada por recuperação. Registrar apenas a pergunta e a resposta deixa a investigação incompleta. Registrar os IDs dos documentos ajuda, mas ainda precisamos das versões exatas. Registrar uma fronteira de projeção ajuda a saber o que estava disponível. Registrar a seleção ajuda a saber o que foi consumido. São informações complementares.

Esmyke descobre que o agente recebeu um resumo do documento, não o texto integral. Referenciar só o original faria o relatório parecer mais completo do que a leitura real. O resumo pode ter omitido o trecho decisivo. Quando isso importa para explicar a decisão, preservamos a versão da transformação ou o conteúdo apresentado ao modelo. Kleber Giordani quer saber o que chegou ao agente, não o que poderia ter chegado num mundo com mais contexto disponível.

O mesmo vale para uma política. A aprovação pode ter sido permitida pela versão dois de uma regra. Depois, a organização publica a versão três. A decisão histórica deve continuar ligada à regra efetivamente aplicada. Reexecutar a versão atual e obter resultado diferente não prova adulteração do passado. Demonstra que a política mudou, o que pode ser esperado e precisa ser registrado.

Em um fluxo sensível, uma fronteira de execução pode impedir que o agente utilize canais sem instrumentação. Essa é uma opção arquitetural. Não afirmamos que ela exista universalmente em cada integração do projeto. Para avaliar sua implementação, seria necessário examinar interfaces de ferramenta, credenciais, política e registros de execução. O grafo sozinho não demonstra a ausência de canais laterais.

## Analise completude como um requisito próprio

Fred motinha organiza três registros íntegros e anuncia uma história completa. Kleber Giordani tira da pasta uma folha que não entrou na seleção. Todos os arquivos entregues podem estar corretos e ainda faltar uma parte relevante. **Integridade** confere a representação em relação à referência; **completude** pergunta se o universo esperado foi coberto. Uma prova de inclusão da retificação não demonstra que todas as entradas da decisão foram capturadas. São perguntas diferentes, mesmo quando aparecem no mesmo relatório.

Fred motinha sugere comparar posições da origem para detectar lacunas e acompanhar contagens, recibos e referências não resolvidas. São mecanismos úteis de cobertura, desde que saibamos o universo esperado: qual fonte e qual intervalo estão sob análise? Não podemos dizer “nada falta” sem definir o conjunto do qual algo poderia estar faltando. Essa definição dá trabalho e torna o relatório verificável.

Para `P-2026-001`, o universo pode ser todos os atos administrativos registrados pelo sistema de origem entre protocolo e decisão. Outra investigação pode incluir acessos e documentos externos. Os dois escopos têm custos diferentes. O relatório deve indicar qual foi capturado. Um diagrama com aparência completa não deve ocultar que certos canais ficaram fora da coleta.

Essa disciplina permite expressar resultados honestamente. Podemos afirmar que a decisão referencia dois episódios presentes e verificados. Podemos afirmar que a integração declarou não haver entradas externas. Podemos afirmar que não houve evidência suficiente para conferir essa declaração. Essas frases têm força diferente. Escolher a mais precisa torna o histórico mais útil do que usar uma garantia vaga de causalidade inviolável.

## Caso de falha com um pai ausente

Na falha do pai ausente, o evento aponta para a retificação e para um documento complementar de outra base. A identidade do documento foi copiada sem contexto. O índice local não encontra o alvo, mas a interface desenha uma seta firme, com um nome convincente. Fred motinha apresenta o quadro; Kleber Giordani pede para abrir o documento. A demonstração para ali. A seta representou uma referência declarada como se fosse uma dependência integralmente verificada.

O erro está na apresentação e no contrato da referência. A seta deveria distinguir alvo resolvido e alvo pendente ou externo. O relatório deveria informar que a identidade não foi encontrada no recorte local. A investigação pode buscar a origem externa e conferir sua representação. Até lá, não deve afirmar que a dependência foi completamente comprovada.

Gotardo pede que a referência continue visível, com seu estado correto: externa, pendente ou não resolvida conforme o caso. Apagá-la para deixar o grafo limpo eliminaria uma informação importante sobre o limite da reconstrução. Mais tarde podemos registrar a resolução, corrigir o identificador ou declarar indisponibilidade. A história deve explicar o problema e seu tratamento, não apenas oferecer um desenho mais agradável.

Um segundo caso ocorre quando um pai existe, mas pertence a outro processo. A existência do ID não garante pertinência. A validação precisa considerar o domínio e as permissões. Um agente pode ter selecionado documento semelhante, porém inadequado. O grafo ajuda a localizar a escolha, mas a avaliação de pertinência exige regra e conteúdo.

## Exercício de conclusões proporcionais

No exercício, Kleber Giordani pede ancestrais da decisão com profundidade um. A consulta encontra aprovação e retificação. O protocolo é pai da retificação e fica fora desse recorte. Há hashes preservados para os três registros. Fred motinha prepara a frase “o protocolo não participou”. Antes que ele a envie, explique o que a consulta demonstra e quais informações devem acompanhar o relatório.

**Resposta comentada.** A consulta mostra os pais diretos declarados da decisão dentro do limite escolhido. A ausência do protocolo não significa ausência de relação; ele está além da profundidade consultada. Os hashes ajudam a conferir identidades sob referências confiáveis, mas não provam que as relações sejam completas ou que a decisão esteja correta. O relatório deve indicar profundidade, escopo, referências não resolvidas e semântica das relações.

Se o objetivo é verificar a entrada do protocolo, a consulta precisa ampliar o recorte ou seguir a retificação explicitamente. Se o objetivo é avaliar o agente, também precisamos do conteúdo apresentado e da política aplicada. O exercício mostra como a pergunta orienta a travessia. Não basta imprimir um grafo e chamar toda análise subsequente de automática.

> **Lance de Kleber.** Os tabuleiros de análise das plataformas de xadrez permitem desenhar setas coloridas sobre as casas. Fred motinha descobriu o recurso numa tarde e, em vinte minutos, a posição de Kleber parecia um mapa de metrô. Nenhuma das setas tinha sido jogada. Seta em tabuleiro de análise é hipótese, ameaça imaginada ou plano; lance na planilha é acontecimento. Os pontos de exclamação e de interrogação dos comentaristas também não são lances: são opiniões, às vezes erradas, de quem anotou depois. — Uma seta não é um lance, e uma referência não é uma causa — resumiu Kleber, apagando o metrô com um clique.

## Referências e limites da leitura

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O motor de proveniência (`why` e `minimal_causal_chain`) está em `crates/heraclitus-index-graph/src/provenance.rs`; a regra de idempotência que inclui os pais no hash do payload está em `crates/heraclitus-server/src/engine.rs`. `parents` pertence a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs). A derivação das adjacências, mapas de direção e travessia limitada estão em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-index-graph/src/lib.rs).

As políticas de completude e admissão apresentadas são requisitos didáticos, sem atribuição automática ao produto. Não executamos travessias nem auditamos todos os caminhos do servidor. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/md/SPEC-new/STATUS.md) sustenta a necessidade de verificar propostas contra implementação. O próximo capítulo examina como preservar e diagnosticar o histórico durante interrupções e corrupção.
