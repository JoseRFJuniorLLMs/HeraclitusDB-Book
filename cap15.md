# Análises sobre o histórico com orçamento de recursos

A auditoria quer saber quantos processos tiveram retificação depois da aprovação. O painel de atendimento mostra um processo por vez e não responde essa pergunta. Percorrer todo o histórico durante o horário de pico pode disputar memória e CPU com o serviço que recebe novos registros. Precisamos de uma superfície analítica e de um orçamento explícito para seu trabalho.

O P-2026-001 continua como caso sintético. Ele ajuda a definir a pergunta, mas uma análise agregada exige vários processos e regras claras para identificar protocolo, aprovação e retificação. Contar eventos não é necessariamente contar processos. Se uma integração repetiu um envio e a repetição foi registrada como observação distinta, a contagem de linhas pode crescer sem que exista um novo procedimento administrativo.


## Da linha operacional à análise por colunas

Uma tela operacional costuma pedir poucos registros completos. Uma análise pode pedir a mesma propriedade de milhares de registros: contar aprovações por período, por exemplo. Esses padrões diferentes motivam organizações diferentes de dados. Na comparação didática, uma pasta por processo ajuda a ler cada processo inteiro, enquanto uma lista de todas as datas ajuda a analisar datas sem carregar cada pasta.

Apache Arrow oferece um formato colunar em memória e contratos de intercâmbio, incluindo IPC. Sua importância nesta discussão está na representação compartilhada entre componentes, não numa promessa universal de eliminação de cópias. [Especificação do formato Arrow](https://arrow.apache.org/docs/format/Columnar.html), acesso em 1 out. 2026.

## OLTP, OLAP, batch e IPC

**OLTP**, _Online Transaction Processing_, refere-se ao processamento transacional de operações do negócio. **OLAP**, _Online Analytical Processing_, refere-se a consultas analíticas sobre conjuntos de dados. Um **layout colunar** agrupa valores de uma mesma coluna, favorecendo certos percursos analíticos. Um _batch_, ou lote, reúne várias entradas para processamento. A vantagem depende das operações e do custo de formar o lote.

**IPC** significa comunicação entre processos; no contexto Arrow, também nomeia formatos de intercâmbio que seguem sua especificação. **Parquet** é um formato colunar voltado a arquivos. Arrow em memória e Parquet em arquivos não são sinônimos. **Zero-copy**, ou ausência de uma cópia específica, precisa identificar qual fronteira foi evitada. Serializar, comprimir, converter tipos ou atravessar a rede pode exigir trabalho adicional mesmo quando uma etapa reutiliza buffers.

## O caminho implementado para o SQL

O crate `heraclitus-analytics` utiliza DataFusion e Apache Arrow. Em `LogAnalytics`, episódios do log são materializados em um `RecordBatch` e registrados como tabela `events` em uma `SessionContext`. Essa descrição importa porque delimita o comportamento real. Não é adequado afirmar que todo SQL faz uma varredura direta de segmentos selados sem materialização ou que não utiliza memória proporcional ao conjunto acumulado.

O formato colunar agrupa valores de uma mesma coluna. Isso favorece operações que percorrem muitos valores semelhantes, como filtros e agregações, e reduz parte do trabalho de interpretar objetos linha a linha. A vantagem depende do plano, dos dados e das operações. Ela não elimina custo de conversão, alocação, leitura de conteúdo variável nem transferência de resultados.

O esquema conferido contém `lsn`, `id`, `agent_id`, `session_id`, `ts_hlc`, `kind`, `content`, `attrs_json`, `valid_from` e `valid_to`. Uma consulta que usa `tenant_id`, `event_type` ou uma expressão JSON de outra linguagem precisa conferir se esses campos e funções existem naquela superfície. Nomes plausíveis não são uma API. No livro, é melhor começar com o esquema efetivo e explicar sua relação com a modelagem.

Uma agregação simples pode contar registros por tipo. O trecho usa colunas reais da tabela conferida, sem afirmar que os nomes de tipos representam diretamente as etapas do nosso processo.

```sql
SELECT kind, COUNT(*) AS total
FROM events
GROUP BY kind
ORDER BY total DESC
```

Antes de interpretar o total, precisamos saber quais eventos foram carregados e qual corte foi usado. Uma contagem sobre um snapshot anterior à retificação não pode incluir aquela retificação. Uma contagem por `kind` pode agrupar fatos de diferentes processos. Para a pergunta administrativa completa, precisamos extrair a identidade do processo e definir as relações entre etapas.

## O orçamento não pode ficar implícito

`from_log_capped` recebe limites de linhas e bytes aproximados. A implementação percorre o log em janelas, mas acumula colunas para a sessão. O código explica que janelar a leitura não era suficiente para limitar o pico de memória, pois a acumulação continuava. Os limites atuais procuram interromper o trabalho quando o orçamento é excedido. Essa diferença ensina uma lição geral de engenharia: tamanho de lote e tamanho total residente são medidas diferentes.

Os padrões encontrados são cinco milhões de linhas e 512 MiB aproximados. Eles são valores de implementação, não uma recomendação universal de capacidade. Conteúdos de tamanho variável, estruturas auxiliares e concorrência podem alterar o consumo real. Uma aplicação precisa ajustar admissão e concorrência ao ambiente, observar uso e tratar a recusa por orçamento como condição operacional previsível.

Selecionar um corte com `as_of` limita a materialização a `lsn < n`. Um filtro SQL escrito depois da criação da sessão não necessariamente evita o custo de carregar as linhas que já entraram na materialização. Para reduzir esse custo, o limite precisa atuar no estágio apropriado. O planejamento deve separar escolha do snapshot, carregamento, elaboração do plano e execução.

A figura apresenta esses estágios para evitar que o SQL pareça uma operação sem preparação.

![A sessão analítica materializa um corte do log com limites antes de planejar e executar o SQL. {w=90%}](imagens/cap15-fluxo.png)

Observe o orçamento antes da execução. Uma recusa nessa etapa protege o processo contra um trabalho excessivo, mas também exige uma resposta da interface: reduzir o escopo, usar outro caminho ou agendar uma análise apropriada. Repetir a mesma solicitação sem alterar o orçamento pode apenas repetir a recusa.

## Separar lógica analítica e cadeia de custódia

Exportar dados não rompe obrigatoriamente a cadeia de custódia. O problema é perder a referência ao original, alterar conteúdo sem registrar a transformação ou abandonar as evidências de integridade. Uma exportação pode preservar identificadores, cortes, hashes e versão do esquema. Também pode ser uma representação deliberadamente minimizada, desde que isso esteja documentado e a interpretação não confunda a cópia com o original completo.

Um *lakehouse* combina práticas de arquivos analíticos e gestão de tabelas. Formatos como Parquet e protocolos de tabelas como Iceberg ou Delta têm papéis diferentes. A presença de uma proposta que os menciona não significa que toda integração esteja pronta. Precisamos conferir código, dependências e caminhos realmente utilizados. Documentos em `SPEC-new` podem representar intenção, e o próprio `STATUS.md` adverte sobre essa diferença.

Para o caso sintético, uma exportação de auditoria deveria informar que o corte inclui o protocolo e a aprovação, mas antecede a retificação, quando esse for seu propósito. Outra exportação pode incluir a retificação e responder uma pergunta posterior. Registrar o corte evita que dois relatórios legítimos, produzidos em momentos distintos, pareçam contraditórios por falta de contexto.

## O alcance do Arrow Flight

O arquivo `flight.rs` implementa um plano de dados com streams Arrow IPC. `IpcFlightService` aceita tickets como `events` e `events?as_of=N`, com lotes de episódios. O próprio cabeçalho distingue esse plano de dados da implementação completa do protocolo gRPC `arrow.flight.protocol.FlightService`, indicada como passo posterior. Assim, o livro pode apresentar a serialização e os contratos encontrados sem prometer um servidor Flight completo de produção.

Essa fronteira importa para quem deseja conectar um cliente. Um cliente que espera o serviço gRPC padrão não pode presumir compatibilidade apenas porque os bytes transportados são Arrow IPC. Transporte, descoberta, autenticação, tickets e semântica de erros precisam corresponder. A documentação deve indicar o caminho realmente exposto e os requisitos de acesso.

IPC também não significa ausência total de serialização ou cópia em qualquer percurso. Ele oferece um formato colunar padronizado com possibilidades de leitura eficiente. O comportamento concreto depende do cliente, do transporte e das conversões realizadas. Devemos explicar a vantagem sem transformar um mecanismo em promessa absoluta.

## Exercício com solução comentada

Uma consulta solicita o total de eventos de aprovação, mas a criação da sessão excede o limite de memória. A equipe propõe acrescentar `LIMIT 10` ao SQL. Explique por que essa mudança pode não resolver e descreva uma alternativa coerente com o caminho implementado.

O limite de resultados atua no plano de consulta e não desfaz a materialização já necessária para criar a tabela. Se o orçamento é excedido antes dessa etapa, reduzir a saída não resolve a causa. Podemos escolher um corte menor, usar limites ajustados com responsabilidade ou uma superfície analítica apropriada para o volume pretendido. A decisão depende da pergunta, pois um corte menor também reduz o conhecimento disponível.

Depois, precisamos indicar no relatório qual período ou posição foi analisado. O resultado parcial não deve ser anunciado como total de todo o histórico. No P-2026-001, retirar a retificação do corte pode mudar a classificação do processo. A solução protege recursos e preserva a honestidade da resposta, em vez de esconder uma restrição técnica em uma estatística aparentemente completa.

## Do número agregado à pergunta administrativa

Para contar processos retificados depois da aprovação, precisamos definir uma unidade de análise. A linha de evento é uma unidade física do conjunto materializado; o processo é uma unidade do domínio. A identificação do processo deve ser extraída conforme a modelagem, e as etapas precisam ser associadas. Duas aprovações podem representar revisão da mesma decisão, enquanto dois protocolos podem identificar processos distintos. A regra de contagem deve explicar esses casos.

O P-2026-001 fornece uma sequência conhecida para validar a regra. Antes de aplicar a análise a um conjunto grande, podemos conferir que esse processo recebe a classificação esperada e que um processo sem retificação não recebe. Também é útil incluir uma retificação anterior à aprovação. Uma condição que procura apenas coexistência de eventos não distingue ordem e pode responder outra pergunta.

### Materialização e filtros

O caminho atual cria a tabela `events` antes de executar o SQL. Isso significa que filtros no SQL precisam ser avaliados com cuidado quando o objetivo é limitar custo de carregamento. Eles podem reduzir o trabalho posterior, mas não necessariamente a quantidade de dados materializados. O limite `as_of` atua na escolha do corte, e os budgets controlam o material residente aproximado.

Essa restrição pode motivar uma evolução de arquitetura, como uma superfície que faça pushdown de filtros para a leitura. Contudo, uma proposta não deve ser descrita como comportamento existente. O capítulo ensina a identificar a fronteira atual e formular uma necessidade concreta. Assim, quem desenvolve consegue avaliar a mudança com critérios, em vez de procurar uma otimização que já foi prometida pelo texto e não aparece no código.

### Concorrência de análises

Um limite por sessão não é um limite global de recursos. Várias sessões dentro do orçamento individual podem competir por memória e CPU. O serviço precisa decidir quantas análises aceita simultaneamente e como trata uma fila ou recusa. A política pode variar entre diagnóstico interno e uma interface pública. O mesmo componente técnico exige controles diferentes conforme a exposição.

Uma consulta longa também pode manter dados residentes por mais tempo. Cancelamento e timeout merecem investigação no percurso efetivo. Não devemos presumir que encerrar a conexão remove imediatamente todo trabalho. A operação precisa observar se os recursos foram liberados e se outros pedidos continuam atendidos. Esses aspectos participam do uso responsável da superfície analítica.

### Exportação reproduzível

Um arquivo de análise pode informar corte, esquema, versão da regra e data de produção. Se for uma derivação minimizada, deve declarar quais campos foram omitidos ou transformados. Quando o relatório apresenta uma soma ou uma contagem, conservar a consulta e o conjunto de entrada delimitado ajuda a repetir o cálculo. Para informações sensíveis, isso deve ocorrer em área protegida conforme a política de acesso.

O relatório de P-2026-001 pode identificar a sequência que levou à classificação de retificação posterior. Essa evidência torna a estatística verificável em uma amostra. Não é necessário incluir nomes reais no arquivo de apresentação. Identificadores sintéticos ou pseudonimizados podem permitir conferência técnica, desde que a aplicação preserve a possibilidade autorizada de correlação quando necessária.

### Leitura eficiente não é conteúdo disponível

Arrow organiza colunas, mas não garante que todo campo possa ser decifrado ou interpretado. Um conteúdo protegido pode exigir um principal autorizado e chaves disponíveis. Uma sessão analítica construída sem esse contexto pode ter outra superfície de leitura. A documentação deve indicar o que entra nas colunas, evitando anunciar um relatório como completo quando parte do conteúdo não está disponível.

Campos JSON serializados em `attrs_json` também exigem atenção ao processamento. A expressão de extração deve ser compatível com o motor e com o tipo presente. Copiar um operador de PostgreSQL para DataFusion sem conferir suporte pode produzir erro ou interpretação diferente. Começar por colunas simples ajuda a confirmar o percurso antes de aumentar a complexidade do relatório.

### Uma implantação que conhece seu alcance

O uso de notebooks e ferramentas externas precisa de autenticação e transporte apropriados à superfície exposta. Bytes Arrow IPC e um serviço gRPC Flight completo são contratos diferentes. O operador deve testar a interoperabilidade do cliente escolhido, incluindo comportamento de tickets inválidos, cortes e erros. A documentação de conexão precisa apontar para a interface realmente implantada.

A análise agregada termina com uma declaração de alcance. Ela informa quais eventos, até qual corte, com quais regras e limites participaram do resultado. Se houve recusa por orçamento ou dados indisponíveis, isso deve aparecer na interpretação. O objetivo não é transformar restrições em rodapé escondido, mas oferecer um número que a equipe consiga explicar e reproduzir dentro de condições conhecidas.

## Fontes e limites da implementação

O [materializador analítico](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-analytics/src/lib.rs) e `crates/heraclitus-analytics/src/flight.rs` foram lidos na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. Os números de desempenho presentes em versões anteriores não foram reproduzidos e não são usados aqui. A descrição trata mecanismos e limites observáveis no código, sem afirmar isolamento absoluto de recursos entre análise e gravação.
