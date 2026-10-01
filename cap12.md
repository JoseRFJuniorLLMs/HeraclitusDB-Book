# Consultar o passado com cortes temporais explícitos

Vamos examinar uma variação do processo sintético `P-2026-001`. Neste cenário, a retificação do beneficiário chegou depois da aprovação, mas afirma validade anterior. A equipe deseja responder duas perguntas diferentes. O que estava registrado quando a aprovação foi tomada? E qual beneficiário deve ser considerado válido para aquela data depois que recebemos a retificação? Usar uma única coluna chamada data produz respostas ambíguas. Precisamos separar a ordem de conhecimento do sistema da validade declarada pelo domínio.

O caso é sintético e não representa um processo real. Vamos usar posições ilustrativas para tornar o raciocínio verificável. O protocolo aparece na posição 100, a aprovação na 102 e a retificação na 104. A decisão do agente deve informar o corte que consultou. Sem esse corte, uma reprodução posterior pode usar dados que o agente ainda não conhecia e apresentar uma justificativa diferente.


## Bancos temporais e as duas perguntas sobre o passado

Richard T. Snodgrass é um pesquisador de ciência da computação conhecido por seu trabalho com bancos de dados temporais. Seu livro de 1999 sobre aplicações orientadas ao tempo sistematiza problemas em que dados possuem significado temporal além do instante em que foram gravados. Essa linha de pesquisa ajuda a formular duas perguntas distintas: quando uma informação valia no domínio e quando o sistema passou a conhecê-la? [Livro de Snodgrass — Developing Time-Oriented Database Applications in SQL](https://www.cs.arizona.edu/~rts/tdbbook.pdf), acesso em 1 out. 2026.

A retificação recebida depois de uma aprovação, mas declarada válida desde antes, torna a diferença concreta. Uma consulta sobre o conhecimento disponível na aprovação e outra sobre a validade retrospectiva podem retornar respostas diferentes sem contradição. Ambas precisam dizer qual eixo temporal utilizam.

## Tempo válido, tempo de registro e intervalo

**Tempo válido** é o período em que a informação é considerada aplicável no domínio. **Tempo de registro** descreve sua presença na história mantida pelo sistema. **Bitemporalidade** combina dois eixos temporais; sua implementação depende das convenções adotadas. Um **corte** limita as entradas consideradas. O corte por posição no log não é automaticamente um corte por data jurídica ou horário do evento externo.

Um **intervalo semiaberto** inclui uma ponta e exclui a outra. Em `[0,k)`, a posição zero está incluída e `k` está excluída. Isso torna visível uma fronteira que a linguagem cotidiana costuma esconder. Ao pedir o passado até a aprovação, precisamos decidir se a própria aprovação participa da consulta. O contrato deve resolver essa ambiguidade antes de qualquer cálculo.

## O limite que deixa um evento de fora

O backend de consulta adota um limite exclusivo. `AS OF LSN n` observa eventos com `lsn < n`. Portanto, um corte em 104 exclui o evento que ocupa a posição 104. Um corte em 105 pode incluí-lo, desde que o evento exista e o caminho de consulta já consiga atendê-lo. Esse detalhe costuma parecer pequeno até aparecer exatamente no registro que decide um resultado.

O LSN organiza o registro no log. Ele não prova a hora em que um fato aconteceu no mundo, nem elimina a possibilidade de observações atrasadas. Se uma integração ficou desconectada, uma ocorrência antiga pode ocupar um LSN novo. Essa propriedade ajuda a preservar a história do que recebemos, mas exige outro eixo para expressar validade de domínio.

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

Suponha que o protocolo declare a pessoa A como beneficiária a partir do primeiro dia do mês. A retificação afirma que a pessoa B era a beneficiária desde o mesmo dia. O sistema só recebeu essa correção posteriormente. A consulta do conhecimento anterior não deve reescrever retrospectivamente a informação disponível ao responsável pela aprovação. A consulta da validade revisada, por sua vez, pode considerar a correção depois de seu registro.

Esse desenho é chamado bitemporal porque combina tempo de transação, relacionado ao registro, e tempo de validade, relacionado ao domínio. Não existe vantagem em usar essa palavra sem apresentar a pergunta concreta que cada eixo responde. Para auditar uma decisão, o corte de conhecimento é essencial. Para calcular um direito referente a um período, a validade pode ser essencial. Algumas perguntas precisam de ambos.

A figura mostra que uma observação tardia aumenta o conhecimento sem voltar fisicamente no log. A seta da retificação aponta para a validade que ela declara, não para uma alteração dos bytes antigos.

![O registro da retificação ocorre depois da aprovação, embora sua validade declarada alcance um período anterior. {w=90%}](imagens/cap12-fluxo.png)

Leia a figura em duas direções. Na direção do log, acompanhamos o que entrou e em qual ordem. Na direção da validade, avaliamos a qual período cada afirmação se aplica. Confundir as duas direções produz a impressão de que uma correção sempre existiu. Preservá-las permite discutir a decisão original e sua revisão sem apagar nenhuma das duas.

## Como uma consulta histórica encontra dados

O corte precisa chegar a cada caminho usado pela consulta. Uma busca por atributo, uma travessia do grafo e uma recuperação textual não podem ignorar o limite e usar o estado mais recente. Caso isso aconteça, o resultado mistura períodos. Ter um log imutável torna a reconstrução possível em princípio, mas a implementação dos índices e dos adaptadores determina como ela ocorre.

O arquivo `backend.rs` contém contratos de busca com `as_of`, resolução do limite e adaptadores para operações temporais. Comentários e correções no próprio código tratam explicitamente do erro de incluir o LSN da fronteira. Isso é uma evidência importante do contrato exclusivo. Não podemos generalizar essa evidência para concluir que qualquer índice responde imediatamente a qualquer passado com custo constante.

Há várias estratégias para consultar história. Uma projeção pode preservar intervalos de validade, armazenar versões, manter checkpoints ou reconstruir um trecho do log. Cada estratégia troca armazenamento, tempo de leitura e trabalho de atualização. Se a projeção não preservou as versões necessárias, o sistema pode precisar de replay ou de outra superfície de consulta. O livro deve ensinar essa investigação, em vez de prometer uma operação sem custo.

## O que precisa acompanhar uma resposta

Uma resposta de auditoria deve informar pelo menos o corte de conhecimento, a seleção temporal de validade quando houver e a identidade da projeção ou regra que consolidou o estado. Esses elementos permitem reproduzir a interpretação. Quando um dado foi decifrado ou um anexo externo foi consultado, a disponibilidade desses recursos também afeta a reprodução. O LSN sozinho não guarda uma versão de todo recurso externo utilizado.

No P-2026-001, o agente registra que avaliou documentos disponíveis até o limite 104. A retificação aparece posteriormente e exige nova decisão. A nova decisão pode discordar da antiga sem afirmar que a antiga usou a informação corrigida. Preservar os dois resultados evita que a auditoria atribua ao agente conhecimento que ele não tinha.

Também é necessário distinguir registro ausente de resultado vazio. Um corte em zero, conforme o contrato exclusivo, representa um estado sem eventos anteriores. Uma consulta em uma projeção incompleta pode retornar poucos itens por atraso. Uma consulta com filtro errado pode retornar nenhum item apesar de existirem fatos relevantes. A aplicação deve inspecionar essas condições antes de tratar ausência de resultado como ausência histórica.

## Uma comparação que não depende de slogans

Outros bancos podem manter versões, tabelas de auditoria, eventos ou recursos temporais. Não é correto afirmar que todo estado anterior desaparece em sistemas relacionais, documentais ou de grafos. A pergunta técnica é qual história foi conservada, sob qual modelo e com qual possibilidade de consulta. Backups para recuperação operacional e dados temporais para consultas são mecanismos relacionados, mas cumprem objetivos diferentes.

O diferencial arquitetural discutido aqui é organizar a história de registros como elemento central e oferecer operadores que carreguem o corte. Essa organização não elimina planejamento de retenção, migrações de esquema ou controle de acesso. Uma consulta histórica pode revelar dados que a tela atual já não mostra. A autorização precisa considerar o histórico acessível, não apenas a representação recente.

## Exercício com solução comentada

No exemplo, a aprovação está no LSN 102 e a retificação no 104. Uma pessoa quer reproduzir a informação disponível imediatamente antes da retificação. Outra quer consultar o conhecimento que já inclui a retificação. Qual limite cada uma deve usar? E por que a data declarada pela retificação não basta para reproduzir a aprovação?

O primeiro corte pode ser 104, pois inclui as posições menores e exclui a retificação. O segundo precisa avançar além de 104, como 105, respeitando a existência dos eventos e a prontidão do backend. A data declarada não basta porque descreve validade, não o momento em que o sistema recebeu a observação. Uma observação tardia pode afirmar validade antiga.

Para completar a solução, registre a versão da regra de consolidação. Mesmo com o mesmo conjunto de eventos, uma nova regra pode interpretar conflitos de outro modo. A reprodução responsável fixa tanto os dados acessíveis quanto o procedimento usado. O exercício mostra que consulta temporal é uma ferramenta de explicação, não uma autorização para substituir silenciosamente decisões passadas.

## Uma linha do tempo para revisar decisões

Vamos acrescentar uma decisão do agente ao caso sintético. Ela ocorre depois da aprovação e antes de a retificação chegar ao log central. O agente consulta o corte disponível e recomenda manter a aprovação. Mais tarde, a retificação exige revisão. O resultado posterior não demonstra que a primeira execução ignorou um documento disponível; demonstra que o conjunto de conhecimento mudou. A auditoria precisa avaliar o contexto de cada execução.

Para tornar essa avaliação possível, podemos registrar a pergunta, o corte, os identificadores dos documentos recuperados e a versão da regra. Quando houver geração de linguagem natural, também é útil conservar o resultado produzido e as referências realmente utilizadas, conforme a política de retenção. Reexecutar um modelo depois pode produzir outro texto mesmo com entradas parecidas. Consulta temporal e reprodução de geração são problemas relacionados, mas diferentes.

### Fronteiras adjacentes

Dois cortes adjacentes podem mostrar a diferença causada por um único registro. O corte 104 exclui a retificação localizada em 104; o corte 105 pode incluí-la. Comparar os dois resultados ajuda a identificar qual mudança foi atribuída ao evento. Se muitos campos mudarem sem relação com ele, talvez a projeção use uma fonte externa mutável ou uma regra diferente. A comparação funciona como instrumento de investigação, não como prova automática de causalidade.

O mesmo raciocínio vale para grafos. Uma aresta criada depois do corte não deve aparecer como vínculo conhecido antes dele. Uma aresta encerrada exige interpretação de sua validade e de quando o encerramento foi registrado. Consultar apenas a topologia atual e remover visualmente um nó não reproduz necessariamente o passado. A consulta precisa usar um caminho temporal efetivo.

### Validade declarada e autoridade

Uma observação pode declarar validade retroativa sem possuir autoridade suficiente para alterar a interpretação do domínio. O campo temporal registra a afirmação; a regra determina como ela participa da consolidação. No P-2026-001, uma retificação solicitada por alguém sem permissão pode ser registrada como tentativa, sem substituir o beneficiário aprovado. O sistema não deve confundir um intervalo preenchido com a validação administrativa necessária.

Conflitos de validade precisam de política. Duas afirmações podem cobrir o mesmo intervalo e indicar beneficiários diferentes. Escolher simplesmente a de maior timestamp da fonte pode ser inadequado, sobretudo com relógios desajustados. Uma política pode usar autoridade, relação explícita de substituição e revisão humana. Qualquer escolha deve preservar a existência das afirmações e a justificativa da consolidação.

### Disponibilidade do histórico

Uma pergunta temporal só pode ser respondida com o material conservado. Se a política eliminou parte do conteúdo ou destruiu chaves, o log pode preservar metadados e ainda não oferecer todos os campos legíveis. A resposta precisa distinguir histórico conhecido, conteúdo indisponível e ausência original. Preencher uma lacuna com o valor atual produziria uma reconstrução fictícia.

Também é necessário considerar mudanças de esquema. Um atributo antigo pode ter outro nome ou outra unidade. Uma projeção temporal pode precisar de adaptadores de versões para interpretar eventos históricos. Se uma migração converte centavos em unidade monetária, o código deve identificar a versão que produziu o valor. Sem isso, a mesma sequência de bytes pode adquirir significados diferentes conforme o software atual.

### Relógios e consultas por timestamp

A opção de timestamp exige compreender o relógio usado pelo backend. Um horário informado pela fonte pode diferir do marcador lógico ou do tempo de recebimento. Não devemos converter um horário humano em LSN por uma regra improvisada. O sistema precisa definir essa resolução e seus limites, principalmente quando várias observações compartilham um marcador ou chegam fora de ordem.

Para auditorias sensíveis à ordem de conhecimento, um corte de LSN explicitamente registrado costuma ser mais direto que tentar adivinhar a posição a partir de uma data textual. A data continua útil para navegação e explicação humana. O procedimento pode conservar ambos, desde que a pessoa leitora saiba qual deles governa a visibilidade da consulta e qual apenas contextualiza a ocorrência.

### Uma resposta que informa seu alcance

Uma resposta responsável pode dizer que consultou os registros anteriores ao limite 104 e que não incluiu a retificação registrada em 104. Essa formulação é mais precisa que afirmar estado às quatorze horas sem esclarecer o relógio e o corte. Quando também usa validade, deve informar o instante selecionado e a regra de consolidação. A apresentação não precisa expor todos os detalhes internos, mas deve conservar o contexto para investigação.

No encerramento da revisão do processo, guardamos a decisão original e a decisão posterior com suas referências. A nova conclusão pode indicar que a informação tardia mudou o resultado. Dessa forma, o histórico explica o aprendizado e a correção sem atribuir conhecimento impossível à execução antiga. O tempo passa a ser parte do argumento técnico e do domínio, em vez de uma coluna decorativa no relatório.

## Fontes e limites da implementação

A [gramática de consultas](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-query/src/gql.pest) e `crates/heraclitus-query/src/backend.rs` sustentam a sintaxe e a fronteira exclusiva discutidas. A revisão consultada é `e354a99c0651438981722600ddb5a0801a5c530d`. Não foi executado um ensaio temporal neste trabalho editorial. Campos de negócio e posições do processo são ilustrativos e precisam ser adaptados à modelagem da aplicação.
