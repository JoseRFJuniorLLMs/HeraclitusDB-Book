# Consultar o passado com cortes temporais explícitos

> “O passado nunca está morto. Ele nem sequer é passado.”
>
> — William Faulkner, *Réquiem para uma freira*, 1951

> “Antes do final, os deuses colocaram o meio-jogo.”
>
> — Frase atribuída a Siegbert Tarrasch

Gotardo pôs dois documentos sobre a mesa e Esmyke trouxe dois calendários. Fred motinha perguntou se a auditoria duraria o dobro. — Depende de qual ontem você quer — respondeu Kleber Giordani. Na variação sintética de P-2026-001 deste capítulo, a retificação chega depois da aprovação, mas declara validade anterior. Uma pergunta procura o que estava registrado quando aprovaram. A outra procura qual beneficiário deve valer para aquela data depois da correção. Uma coluna chamada data não dá conta das duas.

As posições são ilustrativas: protocolo em 100, aprovação em 102, retificação em 104. O caso continua fictício. Esmyke pede que a decisão do agente informe o corte consultado; Kleber Giordani quer impedir que a reprodução use um documento recebido depois e atribua à execução antiga um conhecimento impossível. Velho Satanico chama isso de viajar no tempo sem pagar passagem. O banco não precisa viajar: precisa delimitar o que cada consulta podia enxergar.


## Bancos temporais e as duas perguntas sobre o passado

Richard T. Snodgrass é um pesquisador de ciência da computação conhecido por seu trabalho com bancos de dados temporais. Seu livro de 1999 sobre aplicações orientadas ao tempo sistematiza problemas em que dados possuem significado temporal além do instante em que foram gravados. Essa linha de pesquisa ajuda a formular duas perguntas distintas: quando uma informação valia no domínio e quando o sistema passou a conhecê-la? [Livro de Snodgrass — Developing Time-Oriented Database Applications in SQL](https://www.cs.arizona.edu/~rts/tdbbook.pdf), acesso em 1 out. 2026.

A retificação recebida depois de uma aprovação, mas declarada válida desde antes, torna a diferença concreta. Uma consulta sobre o conhecimento disponível na aprovação e outra sobre a validade retrospectiva podem retornar respostas diferentes sem contradição. Ambas precisam dizer qual eixo temporal utilizam.

## Tempo válido, tempo de registro e intervalo

Gotardo explica a diferença com o recibo na mão: a retificação pode dizer que vale desde o primeiro dia do mês, embora o escritório só a tenha recebido depois. **Tempo válido** descreve a aplicação da informação no domínio; **tempo de registro**, sua presença na história do sistema. **Bitemporalidade** combina esses dois eixos segundo convenções explícitas. Um **corte** limita as entradas consideradas. Posição no log, data de validade e horário externo cumprem papéis diferentes.

Esmyke desenha uma porta na posição `k`: o intervalo **semiaberto** `[0,k)` inclui zero e deixa `k` do lado de fora. — A própria aprovação entra na consulta? — pergunta Kleber Giordani. Precisamos decidir isso no contrato. A expressão até aquele momento parece clara na conversa e permite duas interpretações no cálculo. Incluir uma ponta e excluir a outra torna a fronteira visível antes de ela escolher, sozinha, o resultado do processo.

## O limite que deixa um evento de fora

No *backend*, o componente que atende a consulta, o limite é exclusivo: `AS OF LSN n` observa `lsn < n`. A retificação está em 104; portanto, o corte 104 ainda a deixa de fora. O corte 105 pode incluí-la se o evento existe e o caminho de consulta já consegue atendê-lo. Fred motinha estranha pagar uma posição a mais. — O 104 é a cerca, não o terreno inteiro — explica Esmyke.

LSN é o número de sequência que localiza o registro no log. Ele organiza o recebimento e não certifica a hora em que o fato ocorreu no mundo. Uma integração desconectada pode entregar hoje uma ocorrência de ontem e receber uma posição nova. Gotardo conhece o equivalente em papel: protocolo tardio não faz a data do documento mudar. Precisamos preservar ambos os significados, sem usar a ordem de chegada como calendário universal.

A gramática atual admite `AS OF LSN` e `AS OF TIMESTAMP`, além de `VALID AT` no comando `MATCH`. Também define uma ordem das cláusulas. O padrão de nó em `MATCH` não aceita o mapa de propriedades usado em alguns exemplos de Cypher completo. No subconjunto do projeto, o filtro deve aparecer em `WHERE`. Conhecer o nome de uma linguagem não autoriza importar toda a sintaxe de outra implementação.

Para selecionar o processo por um atributo, usaremos um padrão de nó simples e um filtro. O nome do atributo é parte da modelagem ilustrativa, enquanto a organização das cláusulas segue a gramática conferida.

```text
MATCH (p:Processo)
WHERE p.processo_id = "P-2026-001"
AS OF LSN 104
RETURN p
```

Essa consulta expressa um corte anterior à retificação situada em 104. Ela não significa automaticamente que o retorno é uma entidade consolidada com todos os campos do negócio. A representação de eventos e a projeção responsável por consolidá-los precisam ser conhecidas. É possível ter uma consulta sintaticamente válida com uma interpretação de domínio equivocada.

## Conhecimento e validade seguem eixos diferentes

Neste exemplo, Pessoa A e Pessoa B são rótulos técnicos de personagens fictícias. O protocolo declara Pessoa A beneficiária desde o primeiro dia do mês. A retificação, recebida depois, afirma que Pessoa B era a beneficiária desde aquele mesmo dia. O conhecimento disponível na aprovação precisa continuar reproduzível. A validade revisada pode considerar a correção depois que ela entrou, conforme a regra de domínio, sem fingir que o escritório já a conhecia.

Esse desenho é chamado bitemporal porque combina tempo de transação, relacionado ao registro, e tempo de validade, relacionado ao domínio. Não existe vantagem em usar essa palavra sem apresentar a pergunta concreta que cada eixo responde. Para auditar uma decisão, o corte de conhecimento é essencial. Para calcular um direito referente a um período, a validade pode ser essencial. Algumas perguntas precisam de ambos.

A figura mostra que uma observação tardia aumenta o conhecimento sem voltar fisicamente no log. A seta da retificação aponta para a validade que ela declara, não para uma alteração dos bytes antigos.

![O registro da retificação ocorre depois da aprovação, embora sua validade declarada alcance um período anterior. {w=90%}](imagens/cap12-fluxo.png)

Siga primeiro a seta do log: protocolo, aprovação e chegada da retificação. Depois acompanhe o período que a retificação declara alcançar. Kleber Giordani passa uma régua sobre o desenho: — Esta seta fala do que recebemos; aquela, do período que o documento afirma cobrir. Os bytes antigos continuam onde estavam. Manter as direções separadas permite examinar a decisão original e sua revisão sem transformar conhecimento posterior em lembrança fabricada.

## Como uma consulta histórica encontra dados

O corte precisa chegar a cada caminho usado pela consulta. Uma busca por atributo, uma travessia do grafo e uma recuperação textual não podem ignorar o limite e usar o estado mais recente. Caso isso aconteça, o resultado mistura períodos. Ter um log imutável torna a reconstrução possível em princípio, mas a implementação dos índices e dos adaptadores determina como ela ocorre.

O arquivo `backend.rs` contém contratos de busca com `as_of`, resolução do limite e adaptadores para operações temporais. Comentários e correções no próprio código tratam explicitamente do erro de incluir o LSN da fronteira. Isso é uma evidência importante do contrato exclusivo. Não podemos generalizar essa evidência para concluir que qualquer índice responde imediatamente a qualquer passado com custo constante.

Velho Satanico abre a gaveta das alternativas: versões preservadas, intervalos, *checkpoints* — marcos de estado — ou *replay*, a reaplicação de um trecho do log. Cada estratégia troca espaço, custo de leitura e trabalho de atualização. Se a projeção não guardou as versões necessárias, pode ser preciso reaplicar eventos ou consultar outra superfície. Ter história imutável oferece matéria-prima; o caminho de consulta determina quanto trabalho custa responder à pergunta.

## O que precisa acompanhar uma resposta

Uma resposta de auditoria deve informar pelo menos o corte de conhecimento, a seleção temporal de validade quando houver e a identidade da projeção ou regra que consolidou o estado. Esses elementos permitem reproduzir a interpretação. Quando um dado foi decifrado ou um anexo externo foi consultado, a disponibilidade desses recursos também afeta a reprodução. O LSN sozinho não guarda uma versão de todo recurso externo utilizado.

O agente registra que avaliou o material disponível antes do limite 104. A retificação chega depois e exige nova avaliação. Fred motinha quer substituir o parecer antigo para deixar só a versão certa; Kleber Giordani pede os dois, com contexto. A nova decisão pode discordar da anterior sem afirmar que a primeira usou o documento corrigido. Preservar referências e cortes permite avaliar o que mudou nos dados e o que mudou na regra.

Também é necessário distinguir registro ausente de resultado vazio. Um corte em zero, conforme o contrato exclusivo, representa um estado sem eventos anteriores. Uma consulta em uma projeção incompleta pode retornar poucos itens por atraso. Uma consulta com filtro errado pode retornar nenhum item apesar de existirem fatos relevantes. A aplicação deve inspecionar essas condições antes de tratar ausência de resultado como ausência histórica.

## Uma comparação que não depende de slogans

Outros bancos podem manter versões, tabelas de auditoria, eventos ou recursos temporais. Não é correto afirmar que todo estado anterior desaparece em sistemas relacionais, documentais ou de grafos. A pergunta técnica é qual história foi conservada, sob qual modelo e com qual possibilidade de consulta. Backups para recuperação operacional e dados temporais para consultas são mecanismos relacionados, mas cumprem objetivos diferentes.

O diferencial arquitetural discutido aqui é organizar a história de registros como elemento central e oferecer operadores que carreguem o corte. Essa organização não elimina planejamento de retenção, migrações de esquema ou controle de acesso. Uma consulta histórica pode revelar dados que a tela atual já não mostra. A autorização precisa considerar o histórico acessível, não apenas a representação recente.

## Exercício com solução comentada

Kleber Giordani entrega a Esmyke duas fichas: uma pede o conhecimento imediatamente anterior à retificação; a outra, o conhecimento que já a inclui. A aprovação está em 102 e a retificação em 104. Quais limites usar? Fred motinha oferece a data impressa na retificação como atalho. Explique por que ela não basta para reproduzir a aprovação.

Esmyke anota 104 na primeira ficha: entram posições menores, a retificação fica fora. Na segunda, escolhe um limite maior que 104, como 105, condicionado à existência dos eventos e à prontidão do backend. A data impressa responde sobre validade declarada; não informa quando o sistema recebeu a observação. — O documento pode chegar atrasado sem ser obrigado a declarar que nasceu hoje — diz Gotardo. É precisamente essa diferença que o modelo temporal conserva.

Para completar a solução, registre a versão da regra de consolidação. Mesmo com o mesmo conjunto de eventos, uma nova regra pode interpretar conflitos de outro modo. A reprodução responsável fixa tanto os dados acessíveis quanto o procedimento usado. O exercício mostra que consulta temporal é uma ferramenta de explicação, não uma autorização para substituir silenciosamente decisões passadas.

## Uma linha do tempo para revisar decisões

Vamos acrescentar uma decisão do agente ao caso sintético. Ela ocorre depois da aprovação e antes de a retificação chegar ao log central. O agente consulta o corte disponível e recomenda manter a aprovação. Mais tarde, a retificação exige revisão. O resultado posterior não demonstra que a primeira execução ignorou um documento disponível; demonstra que o conjunto de conhecimento mudou. A auditoria precisa avaliar o contexto de cada execução.

Para tornar essa avaliação possível, podemos registrar a pergunta, o corte, os identificadores dos documentos recuperados e a versão da regra. Quando houver geração de linguagem natural, também é útil conservar o resultado produzido e as referências realmente utilizadas, conforme a política de retenção. Reexecutar um modelo depois pode produzir outro texto mesmo com entradas parecidas. Consulta temporal e reprodução de geração são problemas relacionados, mas diferentes.

### Fronteiras adjacentes

Esmyke coloca lado a lado os cortes 104 e 105. O primeiro exclui a retificação; o segundo pode incluí-la. Essa comparação ajuda a localizar a mudança associada ao registro. Se muitos campos sem relação também mudaram, Kleber Giordani investiga regra diferente ou fonte externa mutável. A comparação é uma ferramenta de investigação, não prova automática de causalidade. Velho Satanico evita anunciar descoberta antes de verificar quem mais entrou na sala.

O mesmo raciocínio vale para grafos. Uma aresta criada depois do corte não deve aparecer como vínculo conhecido antes dele. Uma aresta encerrada exige interpretação de sua validade e de quando o encerramento foi registrado. Consultar apenas a topologia atual e remover visualmente um nó não reproduz necessariamente o passado. A consulta precisa usar um caminho temporal efetivo.

### Validade declarada e autoridade

Gotardo recebe uma retificação que declara validade retroativa, mas foi solicitada por alguém sem a permissão necessária. Preencher um intervalo não concede autoridade a quem escreveu. O sistema pode registrar a tentativa sem substituir o beneficiário aprovado. A regra determina como aquela afirmação participa da consolidação, e a auditoria precisa conservar a justificativa. A data responde quando se pretende valer; não responde quem podia determinar a mudança.

Conflitos de validade precisam de política. Duas afirmações podem cobrir o mesmo intervalo e indicar beneficiários diferentes. Escolher simplesmente a de maior timestamp da fonte pode ser inadequado, sobretudo com relógios desajustados. Uma política pode usar autoridade, relação explícita de substituição e revisão humana. Qualquer escolha deve preservar a existência das afirmações e a justificativa da consolidação.

### Disponibilidade do histórico

Ao buscar um anexo antigo, Esmyke encontra metadados, mas não encontra conteúdo legível: talvez a retenção o tenha eliminado ou as chaves tenham sido destruídas. Kleber Giordani separa histórico conhecido, conteúdo indisponível e ausência original. Preencher a lacuna com o valor atual tornaria a resposta mais completa na aparência e fictícia na substância. A consulta temporal só consegue usar o material que a política e a operação conservaram.

Também é necessário considerar mudanças de esquema. Um atributo antigo pode ter outro nome ou outra unidade. Uma projeção temporal pode precisar de adaptadores de versões para interpretar eventos históricos. Se uma migração converte centavos em unidade monetária, o código deve identificar a versão que produziu o valor. Sem isso, a mesma sequência de bytes pode adquirir significados diferentes conforme o software atual.

### Relógios e consultas por timestamp

*Timestamp* significa uma marca de tempo. Antes de usá-la como corte, Gotardo pergunta: horário de quem? O da fonte, o do recebimento e um marcador lógico podem diferir. Esmyke precisa conhecer a resolução definida pelo backend, inclusive observações fora de ordem ou marcas compartilhadas. Converter uma data em LSN por palpite esconde exatamente a ambiguidade que queríamos resolver. O calendário ajuda a navegar; o contrato determina a visibilidade.

Para auditorias sensíveis à ordem de conhecimento, um corte de LSN explicitamente registrado costuma ser mais direto que tentar adivinhar a posição a partir de uma data textual. A data continua útil para navegação e explicação humana. O procedimento pode conservar ambos, desde que a pessoa leitora saiba qual deles governa a visibilidade da consulta e qual apenas contextualiza a ocorrência.

### Uma resposta que informa seu alcance

Uma resposta responsável pode dizer que consultou os registros anteriores ao limite 104 e que não incluiu a retificação registrada em 104. Essa formulação é mais precisa que afirmar estado às quatorze horas sem esclarecer o relógio e o corte. Quando também usa validade, deve informar o instante selecionado e a regra de consolidação. A apresentação não precisa expor todos os detalhes internos, mas deve conservar o contexto para investigação.

Kleber Giordani arquiva a decisão original e a posterior, com suas referências. Gotardo consegue explicar a Pessoa A e Pessoa B, dentro do exemplo fictício, em que momento a equipe soube da correção e como a revisão a considerou. Os dois calendários finalmente fazem sentido. Nenhum deles absolve uma regra errada ou decide sozinho o domínio; juntos, permitem examinar conhecimento, validade e procedimento sem apagar a história.

> **Lance de Kleber.** O rating de um enxadrista também tem dois calendários. Um torneio jogado em setembro pode entrar na lista de rating só meses depois, se o organizador demorar a enviar o relatório. Kleber Giordani adora a pergunta capciosa: qual era o rating de Fred motinha em 1º de outubro? O que a lista publicada naquele dia dizia, ou o que ela diria se o torneio atrasado já tivesse sido computado? As duas respostas são legítimas e diferentes. Fred, que perdera todas as partidas do torneio atrasado, declarou preferir a primeira. Kleber registrou a preferência e o motivo, nos dois eixos.

## Fontes e limites da implementação

A [gramática de consultas](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-query/src/gql.pest) e `crates/heraclitus-query/src/backend.rs` sustentam a sintaxe e a fronteira exclusiva discutidas. A releitura de 25 de novembro de 2026 usou a release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`; a busca binária de `AS OF TIMESTAMP` está em `lsn_for_timestamp`, em `crates/heraclitus-server/src/engine.rs`, e o filtro de `VALID AT` sobre os campos nativos `valid_from` e `valid_to`, em `valid_at_matches`, em `crates/heraclitus-query/src/plan.rs`. Não foi executado um ensaio temporal neste trabalho editorial. Campos de negócio e posições do processo são ilustrativos e precisam ser adaptados à modelagem da aplicação.
