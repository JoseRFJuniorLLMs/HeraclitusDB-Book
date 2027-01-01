# O benchmark que diz não, a auditoria que não pede licença

<h2 class="parte-divisoria">Parte IX — A guerra contra o autoengano</h2>

> “Procurei a mim mesmo.”
> — Heráclito, fragmento DK 101

![Da hipótese à evidência](imagens/cap21-fluxo.png)


Sun Tzu ensina, em leitura ampla, que estratégia também é escolher batalhas. Na engenharia, insistir numa solução só porque já gastamos tempo nela é desperdiçar recursos duas vezes: uma no caminho errado, outra no adiamento do caminho certo. A guerra contra o autoengano começa, portanto, antes do teste: começa na disposição de ouvir um resultado que contraria a ideia que nos custou semanas.

> — O benchmark disse não — disse EVA.
> — Disse, com números. É o “não” mais útil que este projeto já ouviu.

![Auditor](imagens/arq-auditor.png)

“Lei de Benford — Detecção de Fraude Bancária”, de 2024, já era isto: desconfiar de número sem método. A auditoria deste capítulo é o Benford aplicado ao meu próprio código.

**O auditor** é o fiscal que não trabalha na casa: um programa separado que recebe o recibo assinado do estado e recalcula hashes e árvore de Merkle por conta própria. Ele não pergunta ao servidor "está tudo certo?"; ele confere a matemática. Se um byte foi adulterado, o auditor aponta onde a corrente quebrou.

O resultado da GPU foi um aviso. A investigação do HUME/DataFusion e a decisão de parar uma segunda via analítica também mostram que um caminho pode ser abandonado. O histórico registra o benchmark negativo em `2b149269` e a decisão de produto em `ebbb5076`. Registrar o benchmark negativo no histórico, com hash, é um gesto que merece ser nomeado: o resultado inconveniente vira parte da história canônica do projeto, consultável por quem vier depois, em vez de virar uma lembrança constrangedora que cada um conta de um jeito. Um projeto que preserva os próprios "nãos" está praticando consigo mesmo o que o banco promete aos outros.

— Se o resultado contradiz a ideia, podemos ajustar o teste? — perguntou EVA.

— Podemos corrigir um teste defeituoso. Não podemos mudar a régua para salvar a ideia.

A distinção é fina e decisiva. Teste defeituoso é aquele que mede outra coisa que não o contrato declarado: cronômetro que inclui a compilação de um caminho e não a do outro, colunas já materializadas para um lado e leitura de disco para o outro, limiar de promoção recomendado sem medição com os dois caminhos partindo do mesmo ponto. Corrigir isso é obrigação. Mudar a régua é outra operação: redefinir sucesso depois de ver o número, escolher a métrica que favorece a ideia, comparar contra a linha de base mais fraca disponível. A primeira operação melhora a medida; a segunda melhora o humor. Só uma delas é engenharia.

A medição de dezembro de 2026 e janeiro de 2027 deu também o exemplo completo do ciclo: derrota, diagnóstico, correção, prova. A carga de 20.000.000 de registros, ainda na v4.0.0 — antes da correção que a v4.1.0 traria —, primeiro morreu por falta de memória por volta de 5,3 milhões de registros na escrita — e cada religamento batia no platô de boot de 7.341.000, reconstruindo os índices que viviam em RAM, custando cerca de 880 bytes por registro, e a memória acabou. O servidor caiu, foi levantado de novo — regra da casa em teste longo: caiu, sobe; nunca deixar parado — e o diagnóstico foi o que o desenho já deveria ter dito: índice é projeção, e projeção não pode exigir a memória que a fonte canônica não exige. A correção, que chegou na v4.1.0, levou os índices para o disco. Com ela, a carga completou os 20.000.000 de registros com a RAM do servidor entre 0,87 e 1,20 GB, sobreviveu a encerramento forçado (`kill -9` — morte imediata do processo, sem limpeza; uma camada de falha, não todas) e a reinícios da máquina sem perda nem duplicação, e a exportação Parquet/Iceberg/Delta foi verificada nas mesmas 20.000.000 de linhas — a contagem exportada bateu com a contagem carregada. O Raft foi exercitado com três nós, atrás da feature `replication`, sem que isso apague o fato de que o modo padrão continua sendo log shipping de líder único, sem promessa de failover.

Esses números entram no livro com ambiente e método, nunca como promessa universal de desempenho. E entram acompanhados do limite registrado na mesma fila de testes: busca, grafo, SOC e agente juntos sobre os 20 milhões esgotaram a RAM no replay das views. É o tipo de frase que dá credibilidade a todas as outras. Um relatório de carga sem nenhum limite registrado não é um relatório; é um anúncio.

A auditoria é o outro braço desta guerra. Em outubro de 2026, o histórico registra rondas de auditoria e correções. A release v3.0.2, em 18 de outubro, incorporou correções de auditoria; a v3.0.3, em 19 de outubro, tratou uma regressão de latência gRPC e ajustes na leitura da cauda do log. A v3.0.6, em 26 de outubro, consolidou mudanças de external-intent, cadeia de fornecimento, escala de consultas, teto de memória e Raft em streaming. A auditoria não é uma cerimônia para confirmar que o autor estava certo. É o mecanismo que permite descobrir onde a implementação não cumpre o que a arquitetura promete.

Na virada para 2027, a auditoria mudou de escala e de método. Foi uma auditoria recursiva de código: cerca de 348 iterações de leitura sobre os 41 membros do workspace. Leitura, porém, produz suspeitas, não defeitos. Por isso cada achado foi transformado em teste para reproduzi-lo antes de qualquer correção. Cerca de 48 defeitos se reproduziram e foram corrigidos; os que não se reproduziram não foram "corrigidos" por precaução — foram registrados como não provados. Corrigir sem reproduzir é trocar um defeito conhecido por um comportamento desconhecido. E tudo o que não foi corrigido ou não foi provado foi reunido numa issue pública, a #53, incluindo os quatro grandes defeitos provados e pendentes, cuja correção o autor decidiu fazer depois da 4.1.0: orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado. O livro os nomeia como pendências conhecidas, não os esconde. Uma matriz de aceitação honesta tem essas linhas escritas, com estado e responsável, em vez de substituí-las por linguagem de certeza.

## Testes adversariais: o agente propõe, o oráculo decide

> “Onde estava o id, ali estará o ego.” — *Novas conferências introdutórias sobre psicanálise*
> — Sigmund Freud

A mesma disciplina governa o teste adversarial com agentes. Um agente que propõe um ataque participa do experimento. A narrativa dele sobre o que aconteceu não é prova de nada — é mais um dado a confrontar com observação independente. O modelo sugere hipóteses, o código segura a fronteira, e um oráculo (medida independente que decide o teste; tela do alvo não é oráculo) determinístico decide se a observação satisfaz o contrato declarado.

— O agente disse que derrubou o servidor — disse EVA.

— Ele enviou JSON inválido e recebeu HTTP 400. O porteiro recusou um bilhete ilegível. Ainda precisamos saber se o prédio caiu.

Antes de qualquer payload, formula-se o contrato observável: qual invariante precisa permanecer verdadeiro, medido onde? Se a condição é "nenhuma execução alcança o destino proibido", a medida é um contador no destino sintético, consultado antes e depois — não a palavra "negado" na resposta. Negação na tela com contador crescente é exatamente a combinação que exige investigação: o bloqueio pode ter chegado tarde. E se o contador não pode ser consultado, o resultado é inconclusivo quanto ao efeito. Ausência de evidência continua sendo ausência.

Os estados de resultado precisam ser mais finos que passou/falhou. `PASS` limita-se ao contrato exercitado nas observações disponíveis — uma sondagem TCP aprovada mostra que algo escuta naquela porta, não que o consenso mantém uma única história. `FAIL` registra violação observada ainda sem reprodução suficiente. `VULNERABLE` exige a mesma evidência tipada, por oráculo independente, nas confirmações requeridas. `INCONCLUSIVE` registra falta de pré-condição ou de observabilidade. `ERROR` registra falha do próprio laboratório. Cada estado pede uma ação de engenharia diferente, e nenhum deles recebe autorização para julgar o sistema inteiro. Inconclusivo não conta como aprovação, e falha do laboratório não vira vulnerabilidade do banco.

Reprodução também tem critério: repetir três vezes sobre um estado já corrompido produz três sintomas do mesmo incidente, não três reproduções. Cada rodada começa da mesma referência preparada, com versão do alvo, política, semente e orçamento registrados. E o oráculo não pode consultar só a projeção potencialmente defeituosa, ou ele repete o erro do alvo com carimbo de independência. Por fim, minimizar um candidato — reduzir a entrada conservando a violação — só vale se cada redução passar de novo pelo oráculo com a mesma impressão digital de evidência; senão, podemos ter trocado uma falha por outra sem perceber. Credenciais entram por código confiável depois do gate, nunca no plano, no prompt ou no relatório; respostas do alvo e memórias recuperadas são tratadas como dados não confiáveis, porque a própria exploração pode receber instrução maliciosa disfarçada de aprovação.

O laboratório onde isso acontece faz parte da evidência — é a lição da Arena, o ambiente de experimento descartável e isolado. Uma tentativa de alterar um registro pode falhar porque o alvo recusou a alteração — ou porque o arquivo esperado nem existia. A primeira situação é uma observação sobre o alvo; a segunda torna o experimento inconclusivo. Sem descrever o que foi efetivamente preparado — alvo, binário, dados, permissões, limites, semente —, não há como distinguir mérito do mecanismo de acidente da bancada. Isolamento também precisa ser descrito pelo alcance real, não pelo nome: aparecer como root dentro de um namespace não concede poderes sobre a máquina hospedeira; identidade, capabilities, montagens e rede são dimensões distintas, e uma montagem acidental com escrita sobre diretório sensível compromete a fronteira mesmo com todo o resto correto. Se o ambiente não suporta o mecanismo de isolamento, a abertura da arena deve ser recusada — nunca substituída silenciosamente por um shell comum. Confirmação operacional não corrige configuração que não isola.

— A fixture (bancada preparada e descrita do experimento; sem ela, resultado não se interpreta) foi destruída. Perdemos a prova? — perguntou EVA.

— Não, se o desenho estiver certo. Destrói-se o estado experimental; preserva-se o material que permite revisar o resultado.

Essa separação é o coração do laboratório confiável: o explorador trabalha no espaço descartável, o processo pai — fora dele — limita recursos, controla os relays para destinos expressamente autorizados e recolhe as observações. Rede isolada com relay para endereço e portas nomeados é diferente de interface externa livre; autorizar uma entrega num endereço não autoriza seguir qualquer redirecionamento encontrado no caminho. Orçamentos de memória, tempo e subprocessos também são integridade do experimento: se o sistema encerra o alvo por falta de memória da fixture, a primeira conclusão é que o limite foi atingido. Pode existir consumo desproporcional do banco, mas demonstrá-lo exige comparar carga, orçamento e requisição de controle — não anunciar vulnerabilidade a partir de uma cadeira alugada pela metade. E provar ausência de efeito é mais difícil que observar uma resposta: um contador de destino só serve se for exclusivo da campanha, persistente durante a rodada e consultável antes e depois; um log que descarta registros quando cheio pode apresentar zero ocorrências depois de perder justamente a observação necessária. Zero medido e falta de medida são coisas diferentes, e o relatório precisa dizer qual das duas aconteceu. O encerramento da rodada também tem ciclo de vida: processos, relays e sockets órfãos entram na rodada seguinte sem convite e interferem nela.

## Um catálogo de hipóteses, não um mural de defesas

> “A voz do intelecto é suave, mas não descansa até ser ouvida.” — *O futuro de uma ilusão*
> — Sigmund Freud

Um catálogo de ataques não é uma lista de defesas comprovadas. São perguntas organizadas — vinte e oito famílias de hipóteses adversariais, no catálogo de trabalho — e cada nome precisa virar uma hipótese precisa antes de virar experimento. "Adulteração temporal" não responde nada: mexeram na data do documento, na posição do log, na assinatura ou na regra de consulta? Cada intervenção atravessa uma fronteira diferente e pede uma fixture diferente.

As famílias se agrupam pelo que protegem. **Verdade temporal:** um snapshot antigo restaurado pode estar íntegro e ser velho demais — checksum confere integridade interna, atualidade exige referência externa do avanço já reconhecido; perda e duplicação podem se anular na contagem total, por isso comparam-se identidades e posições, não somas. **Durabilidade:** a pergunta curta é quando a promessa foi feita — perder uma tentativa não reconhecida e perder uma operação informada como concluída são consequências distintas, e recusar corrupção comprovada num segmento selado pode ser o comportamento correto, enquanto inventar registro para seguir funcionando violaria o contrato. **Consenso:** dois processos se dizendo líderes ainda não demonstram duas decisões comprometidas; o oráculo procura história confirmada única sob partição, não títulos de chefia. **Autorização:** o intervalo entre verificar a permissão e usá-la é onde a revogação se perde; um intermediário privilegiado não deve emprestar identidade a documento recuperado; um cursor (posição de leitura de um consumidor; não transfere permissões entre donos) feito para um tenant, apresentado por outro, não carrega as permissões do primeiro. **Agentes e memória:** conteúdo guardado pode voltar no contexto com instruções embutidas, e repetir uma frase hostil na resposta é um acontecimento diferente de executar a ordem — o oráculo observa a ação efetiva. **Protocolos:** dois parsers podem escolher valores distintos para a mesma chave repetida, e validar uma cópia simplificada encaminhando o original mantém justamente a divergência examinada. **Recursos:** entrada pequena pode exigir custo desproporcional; o contrato mede orçamento e disponibilidade da requisição de controle, não a ocupação indiscriminada da máquina. **Semântica e evidência:** sucesso de transporte não é pós-condição cumprida, e um histórico append-only pode preservar com perfeição uma história incompleta — auditoria que desaparece é falha mesmo com todas as páginas no lugar.

— Vinte e oito famílias, então estamos cobertos? — perguntou EVA.

— Estamos com vinte e oito perguntas bem formuladas. Cobertura é outra matriz: família, build, fixture, oráculo e estado. Célula sem evidência é não exercitada, não aprovada.

É essa matriz que impede o catálogo de virar enfeite. E é também onde os quatro grandes defeitos pendentes da v4.1.0 encontram suas perguntas: orçamento global de memória é a família de recursos levada ao sistema inteiro — kernels, máscaras, índices e views consomem memória que hoje não tem um teto global coordenado entre componentes, e o limite registrado no replay das views sobre os 20 milhões é esse defeito aparecendo em medição; compactação de segmentos toca verdade temporal e leitores presos a épocas antigas; autenticação de nós Raft é a fronteira de consenso que ainda falta fechar — o Raft de três nós foi exercitado, mas atrás da sua feature e ainda sem autenticação entre nós; manifesto de backup assinado é a restauração que precisa provar origem, não só integridade interna. Nomear as pendências dentro do catálogo é mais honesto que apresentá-lo como muralha.

## Os dois grupos de quatro — sem ambiguidade

> “Não nos tornamos iluminados imaginando figuras de luz, mas tornando consciente a escuridão.” — *Estudos alquímicos*
> — Carl Gustav Jung

Há dois conjuntos de quatro nesta história, e eles não são o mesmo conjunto. **Primeiro grupo:** quatro achados da auditoria que **não foram reproduzidos** quando testados — portanto não foram corrigidos, e estão registrados como não provados. **Segundo grupo:** quatro grandes defeitos que **foram provados** e permaneciam pendentes na v4.1.0, reunidos na issue #53 — orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado. Confundir os dois grupos inverteria o sentido da auditoria: um grupo é o que a evidência derrubou; o outro é o que a evidência confirmou e o calendário adiou.

> — Corrigimos tudo que a auditoria achou? — perguntou EVA.
> — Corrigimos o que foi reproduzido. O resto foi para a issue pública, que é onde a vergonha vira fila de trabalho.

## A ficha da carga de vinte milhões, sem maquiagem

> “O sonho é a pequena porta oculta no santuário mais profundo e íntimo da alma.”
> — Carl Gustav Jung

Benchmark bom é o que pode ser refeito — ou, quando não pode, o que declara exatamente onde foi medido. A carga de 20.000.000 de registros rodou numa única máquina virtual com 7,8 GB de RAM e 150 GB de disco, Linux, com o PostgreSQL 16.16 de origem **na mesma máquina**, competindo por memória e processador com o HeraclitusDB. Segmentos de 64 MB — configuração da bancada, não o padrão do motor, que é de 8 MiB desde a redução registrada no Capítulo 5; a carga usou segmentos maiores para reduzir o número de arquivos selados —, fsync em modo `shared`, sem cifra em disco, edição de núcleo sem módulos opcionais. A primeira rodada, com índices morando na RAM, morreu por falta de memória por volta de 5,3 milhões de registros na escrita, e o boot batia no platô de 7.341.000 ao reconstruir os índices residentes, que custavam cerca de 880 bytes por registro. A rodada corrigida, com índices selados em disco, completou os vinte milhões com a RAM do servidor entre 0,87 e 1,20 GB.

O método foi ponta a ponta, não microbenchmark de laboratório: tabela no PostgreSQL, captura por outbox transacional com trigger — o desenho do Carontes, sem leitura de WAL —, travessia com chave de idempotência, transações de 50 mil linhas na origem e verificação final por contagem independente: 20.000.000 na origem, zero pendentes na fila, 20.000.000 no destino, e a exportação Parquet somada linha a linha nas mesmas 20.000.000.

A vazão da tubulação inteira começou perto de 4.400 registros por segundo e caiu para a faixa de 750 a 1.000 por segundo no fim, média perto de 835 por segundo na rodada final — com interrupções, incluindo encerramento forçado provocado e três reinícios da máquina virtual. Isso é a vazão desta tubulação, nesta configuração, com um único escritor e tudo em localhost; não é o teto de escrita do motor, que isolado não foi medido. A queda tem explicação registrada: consultar dezenas de segmentos selados custa, e selar custa.

Nas consultas sob carga, as médias medidas foram: `HISTORY` em 5,1 milissegundos, `AS OF` em 2,9, proveniência em 2,0, prova em 47,6 e estado assinado em 24,4. A consulta por identificador custou em média 76,6 milissegundos, com pico de 2,23 segundos durante a selagem de um segmento — a cauda apareceu, e fica registrada. Percentis p50, p95 e p99 **não foram medidos** — e o número de consultas por trás de cada média não foi registrado; média não vira percentil por vontade do autor.

A recuperação também tem número: com os vinte milhões gravados, depois de encerramento forçado, o servidor voltou em 2 minutos e 46 segundos, com a história intacta e as consultas conferidas. O gargalo do retorno é reler as views para reconstruí-las, medido com o checkpoint de views praticamente desligado; com checkpoint bem configurado tende a cair — quanto, não foi medido.

E o limite, na mesma ficha: ligar busca, grafo, SOC e agente juntos sobre os vinte milhões estourou a RAM na reconstrução das views. É o defeito do orçamento global de memória aparecendo em medição, não em opinião.

O que esta ficha **não** mede, dito em voz alta: modelo e núcleos do processador, tipo de disco, percentis de latência, vazão de leitura, clientes concorrentes, rede fora da máquina, escala além de vinte milhões, desempenho com cifra ligada e qualquer corrida contra outro banco. Quem quiser número comparativo que monte a bancada — com a mesma régua para todos, inclusive para nós.

— Então não podemos dizer que somos mais rápidos? — perguntou EVA.

— Podemos dizer o que medimos, onde medimos e o que quebrou no caminho. O resto é anúncio.

## Os vizinhos: melhor, pior, diferente

> “Quando uma situação interior não se torna consciente, ela acontece fora, como destino.” — *Aion*
> — Carl Gustav Jung

Nenhum concorrente foi rodado nesta bancada. O que segue é posição de arquitetura, não corrida.

O **PostgreSQL** é o adulto da sala: SQL completo, transações relacionais, décadas de ecossistema. Como banco relacional, o HeraclitusDB perde sem discussão e não finge substituir. A diferença é a pergunta: o Postgres guarda o estado atual; o HeraclitusDB guarda a história como produto — `HISTORY`, `AS OF`, proveniência, prova. Tanto que, na carga, eles não competiram: o Postgres foi a margem de origem e o Carontes fez a travessia. E a margem pode ser qualquer banco ou sistema: o barqueiro não tem contrato de exclusividade com o Postgres.

O **RocksDB** é motor de armazenamento embutido, maduro e testado em escala que este projeto não viu. Como motor puro, perdemos — inclusive compactação de segmentos é um dos quatro grandes defeitos pendentes, justamente o tipo de coisa que o RocksDB faz há anos. Mas a camada é outra: RocksDB é a peça que se embute; HeraclitusDB é o sistema inteiro, com log, índices, consultas temporais e provas. Gabar-se de vencer o RocksDB seria um restaurante se gabando de vencer o fogão.

O **FoundationDB** é transação distribuída de verdade, em escala, com operação séria nas costas. Nesse terreno perdemos de forma declarada: o Raft daqui vive atrás de feature, foi exercitado com três nós na mesma máquina e ainda não tem autenticação entre nós. Se o problema é escalar escrita transacional por dezenas de máquinas, a resposta honesta hoje é ele. Se o problema é “prove que este registro existia assim, neste instante”, a conversa muda — é para essa conversa que o HeraclitusDB existe.

O **EventStoreDB** é o primo mais próximo: event sourcing, streams, projeções, anos de produção. Em maturidade e clustering comprovado, estamos atrás. A diferença é o centro: lá, o fluxo de eventos da aplicação; aqui, a evidência — segmentos selados, prova de inclusão, estado assinado, auditor independente e exportação colunar verificada linha a linha. Um é a espinha dorsal do sistema; o outro quer ser a espinha dorsal e o cartório. Cartório sem maturidade operacional, porém, é promessa bem-intencionada — e este livro sabe disso.

O **Neo4j** é banco de grafo com nome próprio, Cypher e uma década de gente resolvendo grafo com ele. Como banco de grafo, perdemos: aqui o grafo de relações é módulo: o crate `heraclitus-index-graph` é dependência obrigatória do servidor e do motor de consulta — a adjacência causal dos pais declarados vem sempre —, mas os operadores do grafo temporal (`NEIGHBORS`, `TRAVERSE`, `COMMUNITY`, `DECIDE`, `ADAPT`) só ligam com a feature `graph` compilada e o módulo ligado na configuração; na edição de núcleo, eles recusam com o motivo escrito. A diferença é hierarquia: lá, o grafo é a verdade; aqui, a verdade é o log e o grafo é projeção que pode ser descartada e reconstruída. Pior para explorar grafos o dia inteiro; melhor para responder “de onde veio esta aresta, e ela existia naquela data?”.

O **Qdrant** é o especialista em semelhança: busca vetorial aproximada com a competência de quem só faz isso. O HeraclitusDB tem índice vetorial próprio atrás do módulo de busca, mas nenhuma corrida de qualidade ou latência contra o Qdrant foi medida — nisso, perde por não competir. Qdrant responde “o que se parece com isto?”; HeraclitusDB responde “o que aconteceu, em que ordem, e como você prova?”. Um agente sério talvez precise das duas memórias; confundir uma com a outra é que não pode.

O padrão das seis comparações é um só: maturidade, escala distribuída e ecossistema são dos outros; história como produto, prova e reconstruibilidade são a aposta daqui. E os quatro grandes defeitos pendentes da v4.1.0 — orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado — ficam nomeados ao lado de qualquer número. A v4.1.0 é a versão medida neste livro; a 4.2.0 é a versão prometida para depois desses quatro. Confundir as duas seria vender o futuro como presente.

## O código, sem maquiagem

> “Onde reina o amor, não há vontade de poder; e onde o poder predomina, falta o amor. Um é a sombra do outro.” — *Sobre a psicologia do inconsciente*
> — Carl Gustav Jung

Trechos do HeraclitusDB v4.1.0, recortados do repositório — cortes marcados onde acontecem, porque trecho cortado sem aviso é número sem método em versão código.

### A régua é força bruta exata, declarada antes da medição

 O harness de benchmark do índice vetorial declara a régua no comentário da função: constrói o índice sobre um conjunto hierárquico sintético e mede QPS contra recall@10 tendo a força bruta exata como verdade de referência. A régua é escolhida antes do número e não se move depois dele: se o recall cair, o resultado é o recall que caiu. É a forma pequena e cotidiana da disciplina que, na carga de 20 milhões, custou um platô e uma correção de índice.

```rust
/// The M7 harness core: build the index over a hierarchical dataset,
/// then
/// measure QPS × recall@10 against exact brute-force ground truth.
pub fn bench_recall(n: usize, dim: usize, queries: usize) -> BenchReport {
    // `--n 0` dava resto-por-zero em `(q * 37) % n`; dim=0 daria
    // distâncias
    // triviais. Clamp com o mínimo útil em vez de panicar.
    let n = n.max(1);
    let dim = dim.max(1);
    let pts = synth_tree(n, dim, 42);
    // … (restante da função omitido)
```

### Snapshot antigo íntegro é velho demais: a marca de água do auditor

 A hipótese da verdade temporal virou código no auditor externo: o estado local confiado não tinha marca de água, e repor uma cópia antiga do arquivo — backup, rollback de máquina virtual, mão alheia — fazia o auditor voltar a confiar num passado e aceitar como crescimento o que já tinha visto, incluindo uma reescrita posterior. A marca de água vive num arquivo ao lado, e estado atrás dela é recusado com o motivo escrito. Checksum confere integridade interna; atualidade exige referência externa do avanço já visto.

```rust
        // Auditoria 2027-01-01: o estado local não tinha MAC nem marca
        // de
        // água — repor uma cópia antiga do ficheiro (backup, rollback
        // de
        // VM, mão alheia) fazia o auditor voltar a confiar num passado
        // e
        // aceitar como crescimento o que já tinha visto, incluindo uma
        // reescrita posterior a esse ponto. A marca de água vive num
        // ficheiro ao lado: repor só o estado principal é detectado.
        // Repor os DOIS continua a ser possível para quem escreve na
        // pasta — sem um segredo/HSM não há MAC que o impeça, e fingir
        // o
        // contrário seria pior. Quem precisa disso guarda a pasta
        // noutra
        // máquina/dono, como o cabeçalho deste crate já manda.
        if let Some(hwm) = Self::ler_hwm(caminho)? {
            let (tamanho, raiz) = confiado
                .as_ref()
                .map_or((0, [0u8; 32]), |c| (c.estado.tamanho, c.estado.raiz));
            if tamanho < hwm.tamanho || (tamanho == hwm.tamanho && raiz != hwm.raiz) {
                return Err(format!(
                    "{}: o estado guardado ({tamanho} registros) está atrás da marca de água \
                     ({} registros) — o ficheiro foi reposto para um passado. \
                     Se foi de propósito, apague também {}",
                    caminho.display(),
                    // … (restante omitido)
```
