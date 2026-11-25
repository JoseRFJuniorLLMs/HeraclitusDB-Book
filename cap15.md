# Análises sobre o histórico com orçamento de recursos

> “Quando uma medida se torna uma meta, ela deixa de ser uma boa medida.”
>
> — Lei de Goodhart, na formulação de Marilyn Strathern, 1997

> “O xadrez é a arte da análise.”
>
> — Mikhail Botvinnik

Kleber Giordani quer saber quantos processos tiveram retificação depois da aprovação. Fred motinha abre o painel, que mostra um processo por vez, e começa a contar com os dedos. Gotardo lhe oferece uma calculadora; Velho Satanico pergunta de quem eles pretendem tomar a memória do servidor. No laboratório fictício, percorrer todo o histórico no horário de pico pode disputar CPU e memória com novas gravações. A pergunta exige uma superfície analítica e um orçamento de trabalho, além de disposição para contar.

P-2026-001 é o caso sintético que nos ajuda a conferir a regra. Para chegar a um agregado, precisamos de vários processos e critérios para associar protocolo, aprovação e retificação. Esmyke interrompe a contagem de Fred motinha: uma linha de evento não corresponde necessariamente a um processo. Uma integração pode repetir envios ou registrar observações distintas do mesmo ato. Antes de anunciar um total, precisamos declarar o que, exatamente, entra na conta.


## Da linha operacional à análise por colunas

Gotardo consulta um processo inteiro. Kleber Giordani quer apenas as datas de aprovação de milhares deles. Esmyke compara pastas completas com uma lista de todas as datas: os dois arranjos respondem a percursos diferentes. Esse é o motivo da organização por colunas em muitas análises. Ela pode evitar carregar a pasta toda quando só uma propriedade interessa, mas formar a lista e mantê-la disponível também custa trabalho e memória.

Apache Arrow oferece um formato colunar em memória e contratos de intercâmbio, incluindo IPC. Sua importância nesta discussão está na representação compartilhada entre componentes, não numa promessa universal de eliminação de cópias. [Especificação do formato Arrow](https://arrow.apache.org/docs/format/Columnar.html), acesso em 1 out. 2026.

## OLTP, OLAP, batch e IPC

**OLTP**, _Online Transaction Processing_, refere-se ao processamento transacional de operações do negócio. **OLAP**, _Online Analytical Processing_, refere-se a consultas analíticas sobre conjuntos de dados. Um **layout colunar** agrupa valores de uma mesma coluna, favorecendo certos percursos analíticos. Um _batch_, ou lote, reúne várias entradas para processamento. A vantagem depende das operações e do custo de formar o lote.

**IPC** significa comunicação entre processos; no contexto Arrow, também nomeia formatos de intercâmbio que seguem sua especificação. **Parquet** é um formato colunar voltado a arquivos. Arrow em memória e Parquet em arquivos não são sinônimos. **Zero-copy**, ou ausência de uma cópia específica, precisa identificar qual fronteira foi evitada. Serializar, comprimir, converter tipos ou atravessar a rede pode exigir trabalho adicional mesmo quando uma etapa reutiliza buffers.

## O caminho implementado para o SQL

Esmyke abre o pacote Rust `heraclitus-analytics`, que utiliza DataFusion e Apache Arrow. Em `LogAnalytics`, os episódios do log são materializados num `RecordBatch`, um lote de registros colunares, e registrados como tabela `events` numa `SessionContext`, o contexto da sessão. Velho Satanico aponta a etapa de preparação: o caminho observado acumula dados em memória. A presença de SQL não demonstra varredura direta de todos os segmentos selados sem materialização. A auditoria de 22 de outubro de 2026 confirmou a observação e lhe deu um código, SQL-01: as colunas são materializadas por inteiro antes da execução, dentro de cotas que impedem o crescimento sem limite, e a recomendação é passar a empurrar filtros para a leitura e processar em fluxo. No mesmo pacote existe um executor vetorizado próprio, bem documentado e testado, que abre com um aviso em maiúsculas: referência de pesquisa, não ligado ao caminho vivo. Nenhum handler do servidor o chama. Fred motinha encontrou o arquivo primeiro e já tinha preparado o slide “motor analítico próprio”. Esmyke leu a primeira linha em voz alta, e o slide voltou para a gaveta.

O formato colunar agrupa valores de uma mesma coluna. Isso favorece operações que percorrem muitos valores semelhantes, como filtros e agregações, e reduz parte do trabalho de interpretar objetos linha a linha. A vantagem depende do plano, dos dados e das operações. Ela não elimina custo de conversão, alocação, leitura de conteúdo variável nem transferência de resultados.

Fred motinha escreve uma consulta com `event_type` porque o nome lhe parece adequado. Esmyke o leva ao esquema real: `lsn`, `id`, `agent_id`, `session_id`, `ts_hlc`, `kind`, `content`, `attrs_json`, `valid_from` e `valid_to`. `tenant_id` e expressões JSON de outras linguagens também precisam ser conferidos antes do uso. Nomes plausíveis não criam colunas nem funções. Começaremos pelo que a tabela oferece e explicaremos a ligação com a modelagem do processo.

Uma agregação simples pode contar registros por tipo. O trecho usa colunas reais da tabela conferida, sem afirmar que os nomes de tipos representam diretamente as etapas do nosso processo.

```sql
SELECT kind, COUNT(*) AS total
FROM events
GROUP BY kind
ORDER BY total DESC
```

A consulta devolve um total por `kind`. Kleber Giordani quer saber quais eventos entraram e até qual corte. Um snapshot anterior à retificação não a inclui, e um tipo pode agrupar registros de processos diferentes. Para responder à pergunta administrativa, precisamos extrair a identidade de cada processo e associar as etapas conforme a regra. O resultado SQL pode estar correto e ainda responder uma pergunta diferente daquela feita no início da reunião.

## O orçamento não pode ficar implícito

Esmyke localiza `from_log_capped`, que recebe limites de linhas e bytes aproximados. A leitura ocorre em janelas, mas as colunas se acumulam para a sessão. — Carregar o caminhão em caixas pequenas não faz o caminhão ficar menor — comenta Velho Satanico. O próprio código registra essa diferença: janelar a leitura não bastava para limitar o pico de memória. Os limites procuram interromper o trabalho quando o orçamento é excedido.

Os padrões encontrados são cinco milhões de linhas e 512 MiB aproximados. Eles são valores de implementação, não uma recomendação universal de capacidade. Conteúdos de tamanho variável, estruturas auxiliares e concorrência podem alterar o consumo real. Uma aplicação precisa ajustar admissão e concorrência ao ambiente, observar uso e tratar a recusa por orçamento como condição operacional previsível.

Fred motinha acrescenta um filtro ao SQL esperando aliviar a carga anterior. Esmyke separa os estágios: selecionar o corte, carregar, planejar e executar. `as_of` limita a materialização a `lsn < n`; um filtro executado depois da criação da sessão pode reduzir trabalho posterior sem evitar as linhas já carregadas. Para reduzir a materialização, o limite precisa atuar antes ou durante essa etapa. O lugar da economia importa tanto quanto seu tamanho.

A figura apresenta esses estágios para evitar que o SQL pareça uma operação sem preparação.

![A sessão analítica materializa um corte do log com limites antes de planejar e executar o SQL. {w=90%}](imagens/cap15-fluxo.png)

A figura coloca o orçamento antes da execução porque a recusa pode acontecer ali. Gotardo precisa entender a resposta: reduzir escopo, escolher outro caminho ou preparar uma análise apropriada. Repetir a mesma solicitação sem mudar as condições pode apenas reproduzir a recusa. Fred motinha tenta de novo com mais convicção. A memória disponível não acompanha o entusiasmo; precisamos ajustar o trabalho e informar como isso afeta a pergunta respondida.

## Separar lógica analítica e cadeia de custódia

Exportar dados não rompe obrigatoriamente a cadeia de custódia. O problema é perder a referência ao original, alterar conteúdo sem registrar a transformação ou abandonar as evidências de integridade. Uma exportação pode preservar identificadores, cortes, hashes e versão do esquema. Também pode ser uma representação deliberadamente minimizada, desde que isso esteja documentado e a interpretação não confunda a cópia com o original completo.

Fred motinha sugere resolver o problema com um *lakehouse*. Kleber Giordani pede a tradução antes do orçamento: é uma combinação de práticas de arquivos analíticos e gestão de tabelas. Parquet é formato de arquivo; Iceberg e Delta são protocolos de tabelas com outros papéis. Precisamos verificar dependências e caminhos usados. A menção em `SPEC-new` pode indicar intenção; `STATUS.md` adverte sobre essa diferença. Uma proposta promissora ainda precisa chegar ao código e à operação.

Para o caso sintético, uma exportação de auditoria deveria informar que o corte inclui o protocolo e a aprovação, mas antecede a retificação, quando esse for seu propósito. Outra exportação pode incluir a retificação e responder uma pergunta posterior. Registrar o corte evita que dois relatórios legítimos, produzidos em momentos distintos, pareçam contraditórios por falta de contexto.

## O alcance do Arrow Flight

O nome Flight faz Fred motinha perguntar se já pode conectar qualquer cliente padrão e decolar. Esmyke abre `flight.rs`: `IpcFlightService` oferece um plano de dados com fluxos Arrow IPC e tickets como `events` e `events?as_of=N`, com lotes de episódios. O cabeçalho distingue esse caminho do serviço gRPC completo `arrow.flight.protocol.FlightService`, apresentado como passo posterior. Bytes no formato esperado são uma parte da interoperabilidade; o serviço completo envolve contratos adicionais.

Essa fronteira importa para quem deseja conectar um cliente. Um cliente que espera o serviço gRPC padrão não pode presumir compatibilidade apenas porque os bytes transportados são Arrow IPC. Transporte, descoberta, autenticação, tickets e semântica de erros precisam corresponder. A documentação deve indicar o caminho realmente exposto e os requisitos de acesso.

IPC também não significa ausência total de serialização ou cópia em qualquer percurso. Ele oferece um formato colunar padronizado com possibilidades de leitura eficiente. O comportamento concreto depende do cliente, do transporte e das conversões realizadas. Devemos explicar a vantagem sem transformar um mecanismo em promessa absoluta.

## Exercício com solução comentada

A sessão de análise excede o limite de memória antes de produzir o total de eventos de aprovação. Fred motinha propõe `LIMIT 10`, satisfeito com a redução de ambição. Velho Satanico aponta para o estágio em que ocorreu a falha. Explique por que limitar a saída pode não resolver a materialização e descreva uma alternativa coerente com o caminho implementado.

A mesa já está cheia de pastas quando Fred motinha promete entregar só dez números. `LIMIT` atua no plano da consulta e não desfaz o carregamento necessário para criar a tabela. Se a recusa aconteceu antes, podemos escolher corte menor, ajustar limites com responsabilidade ou usar outra superfície apropriada ao volume. Kleber Giordani exige registrar a consequência: diminuir o corte também diminui o conhecimento analisado. A alternativa precisa respeitar recursos e continuar respondendo uma pergunta declarada.

Depois, precisamos indicar no relatório qual período ou posição foi analisado. O resultado parcial não deve ser anunciado como total de todo o histórico. No P-2026-001, retirar a retificação do corte pode mudar a classificação do processo. A solução protege recursos e preserva a honestidade da resposta, em vez de esconder uma restrição técnica em uma estatística aparentemente completa.

## Do número agregado à pergunta administrativa

Kleber Giordani troca o título provisório total de eventos por processos com retificação posterior à aprovação. Agora precisamos de uma unidade de análise e da regra que relaciona as etapas. Duas aprovações podem revisar a mesma decisão; dois protocolos podem identificar processos distintos. A identidade deve ser extraída segundo a modelagem. A contagem física de linhas continua útil, mas não decide sozinha qual unidade administrativa estamos contando.

O P-2026-001 fornece uma sequência conhecida para validar a regra. Antes de aplicar a análise a um conjunto grande, podemos conferir que esse processo recebe a classificação esperada e que um processo sem retificação não recebe. Também é útil incluir uma retificação anterior à aprovação. Uma condição que procura apenas coexistência de eventos não distingue ordem e pode responder outra pergunta.

### Materialização e filtros

O caminho atual cria a tabela `events` antes de executar o SQL. Isso significa que filtros no SQL precisam ser avaliados com cuidado quando o objetivo é limitar custo de carregamento. Eles podem reduzir o trabalho posterior, mas não necessariamente a quantidade de dados materializados. O limite `as_of` atua na escolha do corte, e os budgets controlam o material residente aproximado.

Essa restrição pode motivar uma evolução de arquitetura, como uma superfície que faça pushdown de filtros para a leitura. Contudo, uma proposta não deve ser descrita como comportamento existente. O capítulo ensina a identificar a fronteira atual e formular uma necessidade concreta. Assim, quem desenvolve consegue avaliar a mudança com critérios, em vez de procurar uma otimização que já foi prometida pelo texto e não aparece no código.

### Concorrência de análises

Esmyke autoriza uma sessão dentro do orçamento e Fred motinha abre várias, todas igualmente obedientes. Velho Satanico observa que a memória é compartilhada, mesmo quando cada solicitante tem boas intenções. Um limite individual não cria limite global. O serviço precisa controlar quantas análises aceita ao mesmo tempo e como fila ou recusa funcionam. Uma consulta interna de diagnóstico e uma interface pública podem exigir políticas diferentes para o mesmo componente.

Uma consulta longa também pode manter dados residentes por mais tempo. Cancelamento e timeout merecem investigação no percurso efetivo. Não devemos presumir que encerrar a conexão remove imediatamente todo trabalho. A operação precisa observar se os recursos foram liberados e se outros pedidos continuam atendidos. Esses aspectos participam do uso responsável da superfície analítica.

### Exportação reproduzível

Gotardo recebe dois arquivos com totais diferentes e pergunta qual está errado. Antes dessa conclusão, Kleber Giordani compara cortes, esquema, regra e data de produção. Uma exportação deve conservar esse contexto e declarar campos omitidos ou transformados. Preservar a consulta e o conjunto de entrada delimitado permite repetir o cálculo; material sensível precisa permanecer em área protegida. A proveniência do número evita que duas respostas legítimas pareçam contraditórias por falta de legenda.

O relatório de P-2026-001 pode identificar a sequência que levou à classificação de retificação posterior. Essa evidência torna a estatística verificável em uma amostra. Não é necessário incluir nomes reais no arquivo de apresentação. Identificadores sintéticos ou pseudonimizados podem permitir conferência técnica, desde que a aplicação preserve a possibilidade autorizada de correlação quando necessária.

### Leitura eficiente não é conteúdo disponível

Arrow organiza colunas, mas não garante que todo campo possa ser decifrado ou interpretado. Um conteúdo protegido pode exigir um principal autorizado e chaves disponíveis. Uma sessão analítica construída sem esse contexto pode ter outra superfície de leitura. A documentação deve indicar o que entra nas colunas, evitando anunciar um relatório como completo quando parte do conteúdo não está disponível.

Campos JSON serializados em `attrs_json` também exigem atenção ao processamento. A expressão de extração deve ser compatível com o motor e com o tipo presente. Copiar um operador de PostgreSQL para DataFusion sem conferir suporte pode produzir erro ou interpretação diferente. Começar por colunas simples ajuda a confirmar o percurso antes de aumentar a complexidade do relatório.

### Uma implantação que conhece seu alcance

O uso de notebooks e ferramentas externas precisa de autenticação e transporte apropriados à superfície exposta. Bytes Arrow IPC e um serviço gRPC Flight completo são contratos diferentes. O operador deve testar a interoperabilidade do cliente escolhido, incluindo comportamento de tickets inválidos, cortes e erros. A documentação de conexão precisa apontar para a interface realmente implantada.

No relatório, Kleber Giordani registra quais eventos entraram, até qual corte, com quais regras e limites. Se faltou conteúdo ou houve recusa por orçamento, isso participa da interpretação. Fred motinha enfim apresenta o total com sua unidade e seu alcance, e Gotardo consegue conferir a classificação de P-2026-001. O número ganhou utilidade porque conseguimos explicar de onde veio, o que mede e em quais condições pode ser reproduzido.

> **Lance de Kleber.** O Lichess, servidor de xadrez livre, publica periodicamente sua base de partidas para download. Quem quer saber quantas partidas terminaram empatadas depois do lance 40 baixa o arquivo e faz a conta em outra máquina, em vez de varrer o banco do servidor no meio de milhares de partidas ao vivo. Kleber Giordani usa o exemplo sempre que alguém propõe uma consulta analítica no horário de pico. Fred motinha calculou, numa planilha, que seus empates aumentaram depois que começou a estudar. Kleber explicou que, antes, ele não empatava porque perdia. O número melhorou; a pergunta ainda precisava de denominador.

## Fontes e limites da implementação

O [materializador analítico](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-analytics/src/lib.rs) e `crates/heraclitus-analytics/src/flight.rs` foram relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O aviso sobre o executor vetorizado está no topo de `crates/heraclitus-analytics/src/vectorized.rs`, e os achados SQL-01 e FLT-01 em `docs/GPT-AUDITORIA-2026-10-22.md`. O `DoGet` do Flight passou a exigir autenticação e a ser auditado em 2 de outubro de 2026. Não foram executados benchmarks nesta revisão. A descrição trata mecanismos e limites observáveis no código, sem afirmar isolamento absoluto de recursos entre análise e gravação.