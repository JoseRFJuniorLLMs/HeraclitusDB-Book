# Registre dependências sem confundir declaração e causa

A recomendação do agente para `P-2026-001` diz que a continuidade pode ser aprovada. O histórico contém protocolo, retificação de beneficiário e aprovação humana. O auditor quer saber quais desses registros alimentaram a recomendação. Ordenar acontecimentos por horário não responde. Dois atos próximos podem ser independentes. Um documento antigo pode ser decisivo. Uma entrada pode ter sido consultada sem aparecer no texto final.

Uma relação explícita entre eventos ajuda a tornar essa dependência investigável. O evento da recomendação pode referenciar os episódios que o sistema declarou usar como entradas. No HeraclitusDB, `Episode` possui um vetor `parents`, e o índice de grafo deriva adjacências dessas referências. Essa estrutura permite percorrer o histórico de proveniência. Entretanto, uma referência preservada continua sendo uma declaração produzida por uma integração. Sua completude e correção exigem controles adicionais.

Este capítulo evita a frase causalidade provada pelo grafo. O grafo registra relações cuja semântica precisa ser definida. Elas podem representar entrada usada, resposta a mensagem, correção ou autorização. Um mesmo campo de pais pode carregar dependências diferentes conforme o contrato. Para interpretar corretamente uma cadeia, precisamos conhecer esse contrato e as condições em que as referências foram capturadas.


## Hume e o cuidado ao falar em causa

David Hume, que viveu de 1711 a 1776, foi um filósofo e historiador escocês associado ao empirismo, tradição que enfatiza a experiência no conhecimento. Sua importância para este tema está na investigação da inferência causal e do problema da indução: observar regularidades não fornece, por si só, uma demonstração de que elas continuarão ou de que uma conexão necessária foi estabelecida. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Essa discussão ajuda a evitar uma confusão no software. Ver uma aprovação antes de uma recomendação não demonstra que a aprovação foi sua entrada. Um vínculo explícito pode registrar a dependência declarada pelo executor. Ainda precisamos verificar se a declaração corresponde ao caminho realmente executado. A reflexão filosófica orienta a pergunta, enquanto rastros e contratos oferecem a evidência técnica.

## Arestas, DAG e dependência declarada

Um **nó** representa uma entidade ou acontecimento em um grafo. Uma **aresta** representa uma relação; ela deve possuir significado definido. **DAG** abrevia _Directed Acyclic Graph_, ou grafo dirigido acíclico: as relações têm direção e não formam um percurso que retorna ao ponto inicial seguindo essa direção. A expressão **pai** de um evento indica uma referência anterior conforme o modelo adotado, sem atribuir automaticamente causalidade material.

Uma aresta entre recomendação e aprovação pode significar recebeu como entrada, citou no texto ou foi registrado depois. São três relações diferentes. Escolher uma legenda clara e preservar a identidade das entradas permite examinar a primeira. O desenho de uma seta, sozinho, não decide qual relação existiu.

## Diferencie proximidade, similaridade e dependência

Proximidade temporal diz que dois acontecimentos têm horários próximos ou posições próximas. Similaridade diz que seus conteúdos parecem relacionados sob uma métrica. Dependência declarada diz que um produtor registrou uma referência entre eles. Essas três relações podem coincidir, mas uma não implica automaticamente a outra. Um documento semelhante pode ajudar uma busca sem ter sido usado na decisão concreta.

No processo sintético, o protocolo e a retificação compartilham o identificador do processo. A aprovação pode ter sido produzida a partir do protocolo original. A recomendação posterior pode usar tanto a aprovação quanto a retificação. A sequência no log permite localizar os atos. As referências de entrada explicam a estrutura declarada da decisão. Uma busca semântica pode encontrar outros processos, que não são seus ancestrais administrativos.

Essa separação também protege investigações de conclusões indevidas. Um acesso administrativo seguido de um vazamento não prova que o acesso causou o vazamento. Uma referência explícita melhora a evidência sobre o caminho informado pelo sistema, mas pode estar incompleta ou incorreta. O investigador precisa comparar identidades, registros de execução, políticas e fontes. O armazenamento preserva o material; a análise determina o alcance das conclusões.

Podemos ilustrar a diferença com três descrições curtas. O exemplo é notação didática, sem afirmar uma sintaxe de consulta do HeraclitusDB.

```text
proximo_no_tempo(Aprovacao, Retificacao)
semelhante_a(DocumentoAtual, DocumentoDeOutroProcesso)
entrada_de(Retificacao, DecisaoDoAgente)
```

Somente a terceira descrição pretende representar uso como entrada. Mesmo ela depende do produtor que capturou a relação. Se o agente consultou informação fora do caminho instrumentado, o grafo pode omitir uma entrada relevante. Um sistema com pais explícitos precisa controlar canais de acesso ou registrar suas limitações para não parecer uma explicação completa quando cobre apenas parte da execução.

## Defina a direção das relações

O vetor de pais do filho contém identificadores dos eventos que ele referencia como antecedentes. Assim, a recomendação aponta para a retificação e para a aprovação. O índice pode manter mapas em ambas as direções para facilitar consulta. Em `GraphIndex`, uma estrutura representa pai para filhos e outra filho para pais. As direções precisam ser mantidas claras em texto, figura e código.

Uma consulta de ancestrais parte da decisão e percorre pais. Uma consulta de descendentes parte da retificação e encontra atos que a referenciaram. A primeira ajuda a explicar uma decisão. A segunda ajuda a avaliar impacto de uma correção. Confundir essas direções pode produzir um relatório que apresenta resultados como se fossem entradas ou entradas como se fossem efeitos.

O exemplo seguinte apresenta pais de uma decisão em um contrato didático. Os rótulos simplificados substituem IDs reais apenas para facilitar a leitura.

```json
{
  "evento": "decisao-agente-01",
  "parents": ["retificacao-01", "aprovacao-01"]
}
```

Esse campo informa referências, mas não mostra a função de cada entrada. A retificação pode ser um dado de conteúdo, enquanto a aprovação pode ser uma condição de autorização. Se essa distinção for relevante, o contrato de domínio precisa descrevê-la. Uma aplicação pode manter atributos específicos ou um acontecimento complementar. Não devemos supor que a lista genérica de pais contenha toda a semântica.

Um vetor vazio também exige interpretação. Pode significar acontecimento inicial sem antecedentes conhecidos. Pode significar integração que não capturou relações. Pode indicar fonte externa cujo histórico não foi importado. O modelo deve distinguir esses casos quando a análise depender da completude. Vazio não deve ser automaticamente tratado como prova de autonomia causal.

## Percorra o grafo com limites conhecidos

O método `ancestors` do índice consultado recebe um identificador e uma profundidade. Ele percorre referências, mantém controle de visitados e retorna ancestrais encontrados dentro do limite. Essa profundidade é uma fronteira da consulta. Uma resposta curta pode resultar do limite, não da inexistência de outras dependências. O relatório precisa informar qual recorte foi produzido.

A figura usa o processo sintético para mostrar como uma decisão pode depender de mais de uma entrada. As setas indicam a relação declarada de uso no exemplo, e não uma prova independente de causa física.

![A decisão do agente referencia a retificação e a aprovação, que mantêm suas próprias relações com o protocolo. {w=90%}](imagens/cap07-fluxo.png)

A bifurcação da figura evita reduzir a história a uma fila. O log tem uma ordem de admissão, mas o grafo pode conter múltiplos antecedentes. Uma decisão pode combinar documento, política e autorização. A linearidade física de armazenamento não elimina essas relações. Ao mesmo tempo, acrescentar setas não garante que todos os antecedentes estejam disponíveis ou verificados.

Uma cadeia mínima pode ser útil para apresentação, mas pode omitir entradas secundárias importantes. Um relatório completo pode ser extenso. A aplicação deve escolher o recorte conforme a pergunta e indicar os critérios. Se busca apenas o caminho de uma retificação até a recomendação, não deve apresentar o resultado como o universo de informações consumidas pelo agente.

## Valide referências sem inventar mecanismos

Para tratar um grafo como acíclico, precisamos de regras que evitem ciclos ou de validação apropriada. Referências a eventos anteriores já admitidos podem ajudar nesse objetivo dentro de um histórico, mas o contrato real precisa ser examinado. Importações, referências pendentes e múltiplas bases acrescentam condições. A presença de `parents` em um tipo não prova que qualquer entrada do servidor tenha validação global completa de um DAG.

O manuscrito original citava erros e mecanismos de rejeição de paradoxos sem demonstrar a implementação. Nesta edição, não atribuiremos esses nomes ao motor. Podemos descrever requisitos desejáveis de admissão, mas precisamos marcá-los como proposta quando não encontramos seu caminho real. Isso evita confundir uma propriedade do modelo com uma verificação efetivamente aplicada em toda execução.

Uma política útil examina se o alvo existe, se pertence ao contexto autorizado e se a referência é coerente com o domínio. Outra permite alvo externo com identidade e origem explícitas. Outra admite uma referência pendente e impede certas decisões até sua resolução. As escolhas dependem do sistema. O importante é não apresentar uma referência não resolvida com a mesma certeza de uma referência conferida.

Pais antigos também não são automaticamente suspeitos. A recomendação pode depender legitimamente de um protocolo produzido meses antes. Um limiar de distância temporal pode servir para triagem, mas não prova ataque. A classificação deve considerar tipo de relação, motivo e contexto. Uma regra que rejeita toda dependência distante poderia impedir justamente a preservação de processos longos que o sistema pretende apoiar.

## Registre a fronteira real de leitura do agente

O agente pode receber uma lista de documentos selecionada por recuperação. Registrar apenas a pergunta e a resposta deixa a investigação incompleta. Registrar os IDs dos documentos ajuda, mas ainda precisamos das versões exatas. Registrar uma fronteira de projeção ajuda a saber o que estava disponível. Registrar a seleção ajuda a saber o que foi consumido. São informações complementares.

Também precisamos identificar transformações. Um documento pode ser resumido antes de chegar ao modelo. O resumo pode omitir um trecho relevante. Se a decisão referencia somente o documento original, o relatório pode sugerir que o agente leu integralmente algo que recebeu apenas em resumo. O contrato deve preservar a versão da transformação ou o conteúdo apresentado quando isso for necessário para explicar a decisão.

O mesmo vale para uma política. A aprovação pode ter sido permitida pela versão dois de uma regra. Depois, a organização publica a versão três. A decisão histórica deve continuar ligada à regra efetivamente aplicada. Reexecutar a versão atual e obter resultado diferente não prova adulteração do passado. Demonstra que a política mudou, o que pode ser esperado e precisa ser registrado.

Em um fluxo sensível, uma fronteira de execução pode impedir que o agente utilize canais sem instrumentação. Essa é uma opção arquitetural. Não afirmamos que ela exista universalmente em cada integração do projeto. Para avaliar sua implementação, seria necessário examinar interfaces de ferramenta, credenciais, política e registros de execução. O grafo sozinho não demonstra a ausência de canais laterais.

## Analise completude como um requisito próprio

Integridade de um conjunto não significa completude. Um arquivo pode ser íntegro e conter apenas parte dos acontecimentos. Uma prova pode mostrar que a retificação pertence a um segmento sem mostrar que todas as entradas da decisão foram capturadas. Uma exportação pode selecionar registros corretos e omitir outros relevantes. Por isso, completude precisa de mecanismos e critérios próprios.

Uma integração pode usar posições de origem para detectar lacunas. Pode registrar contagens e recibos. Pode comparar operações do sistema operacional com eventos publicados. Pode acompanhar referências não resolvidas. Esses mecanismos ajudam a avaliar cobertura, mas não substituem uma definição do universo esperado. Não podemos provar que nada falta sem dizer de qual fonte e de qual intervalo estamos falando.

Para `P-2026-001`, o universo pode ser todos os atos administrativos registrados pelo sistema de origem entre protocolo e decisão. Outra investigação pode incluir acessos e documentos externos. Os dois escopos têm custos diferentes. O relatório deve indicar qual foi capturado. Um diagrama com aparência completa não deve ocultar que certos canais ficaram fora da coleta.

Essa disciplina permite expressar resultados honestamente. Podemos afirmar que a decisão referencia dois episódios presentes e verificados. Podemos afirmar que a integração declarou não haver entradas externas. Podemos afirmar que não houve evidência suficiente para conferir essa declaração. Essas frases têm força diferente. Escolher a mais precisa torna o histórico mais útil do que usar uma garantia vaga de causalidade inviolável.

## Caso de falha com um pai ausente

O evento da recomendação referencia a retificação e um documento complementar. A retificação está no log. O documento complementar foi registrado em outra base, mas sua identidade foi copiada sem contexto. O índice local não encontra o alvo. Uma interface desenha a seta e exibe o nome informado pelo agente. Um auditor interpreta a figura como cadeia integralmente verificada.

O erro está na apresentação e no contrato da referência. A seta deveria distinguir alvo resolvido e alvo pendente ou externo. O relatório deveria informar que a identidade não foi encontrada no recorte local. A investigação pode buscar a origem externa e conferir sua representação. Até lá, não deve afirmar que a dependência foi completamente comprovada.

Apagar a referência para deixar o grafo limpo seria outro erro. A ausência faz parte da informação relevante. O sistema pode registrar uma resolução posterior, uma correção de identificador ou uma declaração de indisponibilidade. Preservar o problema permite explicar por que a reconstrução era limitada em determinado momento e como a equipe o tratou.

Um segundo caso ocorre quando um pai existe, mas pertence a outro processo. A existência do ID não garante pertinência. A validação precisa considerar o domínio e as permissões. Um agente pode ter selecionado documento semelhante, porém inadequado. O grafo ajuda a localizar a escolha, mas a avaliação de pertinência exige regra e conteúdo.

## Exercício de conclusões proporcionais

A decisão do agente referencia a aprovação e a retificação. Uma consulta de ancestrais com profundidade um encontra ambos. A retificação referencia o protocolo, que não aparece no resultado. O sistema preserva hashes dos três registros. Quais conclusões podem ser tomadas e qual informação deve acompanhar o relatório?

**Resposta comentada.** A consulta mostra os pais diretos declarados da decisão dentro do limite escolhido. A ausência do protocolo não significa ausência de relação; ele está além da profundidade consultada. Os hashes ajudam a conferir identidades sob referências confiáveis, mas não provam que as relações sejam completas ou que a decisão esteja correta. O relatório deve indicar profundidade, escopo, referências não resolvidas e semântica das relações.

Se o objetivo é verificar a entrada do protocolo, a consulta precisa ampliar o recorte ou seguir a retificação explicitamente. Se o objetivo é avaliar o agente, também precisamos do conteúdo apresentado e da política aplicada. O exercício mostra como a pergunta orienta a travessia. Não basta imprimir um grafo e chamar toda análise subsequente de automática.

## Referências e limites da leitura

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. `parents` pertence a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A derivação das adjacências, mapas de direção e travessia limitada estão em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-graph/src/lib.rs).

As políticas de completude e admissão apresentadas são requisitos didáticos, sem atribuição automática ao produto. Não executamos travessias nem auditamos todos os caminhos do servidor. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) sustenta a necessidade de verificar propostas contra implementação. O próximo capítulo examina como preservar e diagnosticar o histórico durante interrupções e corrupção.
