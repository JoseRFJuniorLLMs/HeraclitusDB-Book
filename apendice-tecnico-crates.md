# Entre os crates e o banco inteiro

Em Eirunepé, a árvore do workspace parecia maior do que a pergunta que a tinha provocado. José abriu o `Cargo.toml` da raiz e encontrou uma lista de responsabilidades distribuídas por dezenas de crates. EVA não começou pela quantidade.

— Antes de explicar cada peça — disse ela — precisamos saber qual é a fonte da verdade. Se errarmos isso, o resto do desenho fica bonito e falso.

José apontou para `heraclitus-log`.

— O log.

— Então vamos seguir a dependência a partir dele. Não vamos chamar um índice de banco, nem uma especificação de implementação, nem um adaptador de garantia.

Esta conversa é uma reconstrução literária. Os nomes dos crates, as dependências e os contratos descritos abaixo foram conferidos no workspace Rust e nos arquivos-fonte consultados para esta edição. As falas atribuídas a EVA são dramatização editorial, não transcrições de uma sessão real.

## O workspace é uma arquitetura, não uma lista de pastas

O HeraclitusDB é organizado como um workspace Cargo. O manifesto da raiz declara os membros, compartilha versões de dependências e define configurações de compilação. A versão declarada no manifesto consultado é `3.0.6`, com Rust 2021. Isso não deve ser confundido com HRKL v6: o número seis identifica uma geração do formato do log, não a versão semântica do workspace.

O manifesto também deixa duas fronteiras explícitas. O binding PyO3 em `sdk/python-embedded` fica fora do workspace principal porque sua compilação depende de um interpretador Python. A pasta `fuzz` também é excluída. Portanto, `cargo build --workspace` não significa que todos os artefatos auxiliares do repositório sejam compilados nessa mesma operação.

A lista de membros é evidência de organização e compilação. Sozinha, não prova que todos os componentes estejam ativos no caminho de execução, que todos sejam usados pelo servidor ou que tenham maturidade de produção. Para isso, precisamos seguir os imports, as features, os pontos de composição e os testes.

## A regra de leitura da arquitetura

Vamos usar quatro categorias ao longo dos capítulos:

- **Núcleo canônico:** participa da representação ou preservação da história registrada.
- **Estado derivado:** pode ser reconstruído a partir do histórico, como índices e projeções.
- **Superfície de execução:** recebe consultas, expõe protocolos ou coordena serviços.
- **Capacidade opcional ou especializada:** só entra em determinados builds, configurações, ferramentas ou cenários.

A categoria não é uma classificação de qualidade. Um componente opcional pode ser essencial num cenário específico; um componente central pode ter limites importantes. O objetivo é impedir que o leitor confunda presença no repositório com participação obrigatória no caminho de uma escrita.

## O caminho conceitual de uma escrita

O caminho abaixo é uma visão de orientação. Não substitui a leitura do código de composição em `heraclitus-server` e `Engine`.

```text
Cliente / API
     |
     v
Servidor e autenticação
     |
     v
Engine e coordenação
     |
     +----> Memtable (cauda recente para leitura)
     |
     v
Log canônico (append / confirmação de durabilidade)
     |
     +----> notificações para consumidores
                 |
                 +----> Views e índices reconstruíveis
                 +----> Recuperação e ranking
                 +----> Sentinel / evidência de agentes
                 +----> analytics e exportações
```

A distinção importante é temporal: a confirmação de uma escrita no log e a atualização de cada visão derivada não são necessariamente o mesmo acontecimento. O crate `heraclitus-memtable` existe, entre outras razões, para cobrir a cauda acima do watermark das views e permitir a leitura do que acabou de ser escrito. Os índices e views não se tornam fonte canônica só porque respondem mais depressa.

## Catálogo individual dos crates

O catálogo registra a responsabilidade que pode ser sustentada pelo manifesto e pela superfície pública consultada. Nos capítulos seguintes, cada crate deve ganhar um estudo próprio com os módulos internos, tipos, chamadas, invariantes, testes e exemplos executáveis. Não atribuímos aqui algoritmos internos que ainda não foram examinados em detalhe.

### Contratos e representação

**`heraclitus-core` — vocabulário compartilhado.** Expõe tipos fundamentais como `Episode`, `Fact`, `EventKind`, identificadores, LSN, HLC, configuração, erros, contratos e estruturas de runtime. Sua documentação de módulo formula a tese de que o log descreve o que entra como episódio e que fatos são derivados. É a fronteira de tipos que evita que cada subsistema invente sua própria representação incompatível.

**`heraclitus-manifold` — métrica e representação geométrica.** É dependência dos componentes que preparam pontos e consultas vetoriais. O índice vetorial usa `ProductPoint`, `PreparedPoint`, `PreparedQuery`, `ProductMetric` e `Signature`. A geometria participa da distância usada na recuperação; não significa que todos os dados do banco sejam armazenados num manifold ou que a geometria substitua a história do log.

**`heraclitus-proto` — contratos de protocolo.** Integra a superfície gRPC do servidor por meio dos tipos e serviços gerados para a API. A explicação completa precisa distinguir mensagens protobuf, serviço gRPC e a implementação que atende cada chamada.

### Registro, escrita e recuperação

**`heraclitus-log` — log canônico.** É descrito no código como o único escritor da verdade. Implementa o log segmentado append-only, formatos de segmento, backends de I/O, mmap, leitura, subscrição, mapas de zona e a fachada que seleciona entre o formato legado e HRKL v6. O código documenta CRC por registro, raiz Merkle BLAKE3 em segmento selado e recuperação de cauda rasgada. Também registra limites honestos: o caminho de append não é zero-allocation. O detalhe do formato v6 deve ser estudado separadamente, incluindo manifesto, sidecars, blocos, publicação e migração.

**`heraclitus-memtable` — cauda recente em memória.** Mantém episódios acima do watermark das views, com limite por quantidade e bytes. A consulta pode combinar resultados da memtable com os resultados persistidos nas views e deduplicar por LSN. O código usa uma fila de episódios partilhados por `Arc`, um mapa concorrente de adjacência e estruturas de sincronização. A garantia de leitura após escrita depende da integração correta com o motor, não apenas da existência da estrutura.

**`heraclitus-views` — replay e persistência de estado derivado.** Define a infraestrutura para views reconstruíveis por replay determinístico. Checkpoints aceleram a abertura, mas a documentação do crate afirma que a correção não depende deles: sem checkpoint, a view pode reconstruir-se a partir do LSN zero. O formato atual de checkpoint descrito no código tem magic, versão, CRC e comprimento. Uma view precisa respeitar a ordem dos eventos e não introduzir leituras de relógio ou aleatoriedade não semeada no caminho determinístico.

**`heraclitus-tier` — armazenamento por camadas e exportação.** Reúne compactação, gerações, imutabilidade, fontes de leitura de objetos, recibos de demotion e exportação lakehouse. A documentação diferencia o caminho legado de tier frio e o caminho HRKL v6, que trabalha com gerações e leitura por blocos. A existência de um tier não prova que um bucket externo esteja provisionado como WORM nem que retenção institucional esteja configurada.

### Índices e recuperação

**`heraclitus-index-attr` — índice de atributos.** É uma view secundária que mapeia campo e valor para postings de eventos. A documentação apresenta indexação automática dos atributos e integração com o planeador de consultas para resolver filtros sem percorrer todo o log. Checkpoint e replay mantêm o índice como estado derivado.

**`heraclitus-index-graph` — adjacência, propriedades e proveniência.** Constrói relações a partir de `Episode.parents`, mantém direções de pais e filhos, um índice de atributos com bitmaps e um mapa denso de entidades. A superfície pública também organiza módulos de grafo temporal, resolução de entidades, decisões, regras adaptativas e proveniência. É necessário separar cada um desses módulos ao explicar o que está efetivamente conectado ao runtime.

**`heraclitus-index-text` — busca textual BM25.** Implementa um índice invertido derivado. O código consultado usa listas de postings codificadas em blocos, deltas e varints, com estatísticas de bloco para limites superiores de pontuação. Os parâmetros BM25 visíveis incluem (k_1 = 1{,}2) e (b = 0{,}75). O capítulo próprio deverá acompanhar tokenização, construção, checkpoint, consulta e otimizações de salto.

**`heraclitus-index-vector` — busca aproximada por vetores.** Contém implementação HNSW própria, em vez de depender de um crate HNSW externo. A documentação aponta duas razões: métrica de produto personalizada e push-down de filtros com RoaringBitmap. O índice é derivado e pode ser reconstruído; seus parâmetros, níveis, vizinhanças, busca e persistência precisam ser explicados sem prometer recall ou latência sem benchmark reproduzível.

**`heraclitus-btree` — estrutura B-tree.** É um membro independente do workspace destinado à estrutura de índice B-tree. O seu papel exato no caminho de consulta, os tipos de chave suportados, a política de split/merge e o estado de persistência precisam ser confirmados no código do crate antes de afirmar que substitui ou complementa algum dos índices acima.

**`heraclitus-activation` — ativação inspirada em ACT-R.** Mantém registros de acesso e calcula uma pontuação de ativação. O código descreve uma aproximação híbrida: soma exata dos últimos (K) acessos e uma cauda aproximada, com atualização e pontuação em tempo constante segundo o contrato documentado. A explicação matemática, o erro da aproximação e a integração com recuperação serão tratados com seus testes e limites.

**`heraclitus-retrieval` — fusão de canais e reranking.** Combina candidatos de busca vetorial, BM25 e ativação. A primeira fase usa Reciprocal Rank Fusion (RRF); a segunda aplica um `Reranker` substituível, com combinação linear calibrada como padrão documentado. O feedback pode ser persistido como eventos comuns no log. Isso não equivale a treinar automaticamente um modelo em produção.

### Consulta, servidor e cliente

**`heraclitus-query` — linguagem e planeamento.** Expõe parser baseado em Pest, AST, backend, fusão e plano. O código declara um subconjunto Cypher/GQL e suporte a consultas temporais `AS OF`. `CREATE` é reduzido a append no log; leituras podem carregar snapshot. O crate também classifica acesso de leitura ou escrita antes da execução e expõe `EXPLAIN`. O capítulo deverá mostrar gramática, AST, operadores, backend e limites da linguagem.

**`heraclitus-server` — composição e superfícies de rede.** Compõe o motor e expõe gRPC com Tonic e REST com Axum. A superfície pública inclui boot, autenticação, engine, REST, gRPC, administração confiável, telemetria e, mediante features, cluster, analytics e plano de agentes. O servidor valida configuração de segurança antes de iniciar, abre o motor e organiza a ordem de arranque dos serviços. Ele compõe; o armazenamento não deve depender de HTTP ou de LLMs.

**`heraclitus-client` — acesso a partir de aplicações.** É o crate cliente do workspace. O contrato de transporte, reconexão, timeouts, serialização e tratamento de erros será descrito a partir de sua API pública e testes, sem assumir que todo cliente usa o mesmo protocolo.

**`heraclitus-cli` — interface de linha de comando.** Reúne comandos operacionais para interagir com o produto. Cada comando deve ser documentado com sintaxe real, permissões, efeitos persistentes, pré-condições e saída de erro. Um comando que migra dados não pode ser apresentado como se fosse uma consulta somente de leitura.

### Segurança, conformidade e evidência

**`heraclitus-crypto` — cifragem em repouso.** Usa ChaCha20-Poly1305 como AEAD e chaves por agente. O código diferencia envelopes legados HRKLENC1 e HRKLENC2. A versão 2 liga o contexto autenticado ao agente, ao identificador do evento e à finalidade do blob, evitando que ciphertexts sejam trocados entre eventos ou entre conteúdo e atributos. O legado continua legível, mas tem uma limitação de associação que o próprio código documenta. Crypto-shredding destrói a chave externa ao log; não apaga os bytes históricos.

**`heraclitus-compliance` — camada de conformidade e carimbagem temporal.** Organiza commitment, RFC 3161, clientes TSA, verificação CMS/X.509, CRLs, trust store, assinatura, recibos e worker. A documentação do crate é explícita: a integridade matemática local e a validação de um token externo são coisas distintas. A confiança em uma ACT depende de âncoras e políticas instaladas pelo operador. Não se deve chamar uma assinatura de desenvolvimento de assinatura institucional qualificada.

**`heraclitus-forensic` — pacote e verificador forense.** Expõe manifesto, pacote e verificador. Os testes constroem pacotes e verificam objetos e material de integridade. A cadeia de custódia, as assinaturas, os carimbos e as provas precisam ser avaliados segundo a implementação concreta e a política de confiança configurada. Um pacote verificável não prova automaticamente a origem verdadeira de toda afirmação que contém.

**`heraclitus-sentinel` — plano de derivação de segurança.** Organiza normalização, detecção, comportamento, correlação, investigação, política, governança e execução. Sua documentação declara que o log continua sendo fonte de verdade e que workers processam eventos fora do caminho de append. Várias capacidades são opcionais e usam adaptadores; o capítulo deve separar primitivas disponíveis, integração habilitada e efeitos externos que não são executados pelo crate.

**`heraclitus-agent` — plano de evidência de agentes.** É o componente lógico do plano de agentes. O código do gateway esclarece a separação: o agente conhece evidência, canonização, redação, prova e verificação, mas não abre sockets. O estudo próprio precisa seguir os tipos de evidência e a integração com o motor.

**`heraclitus-agent-gateway` — superfícies de rede para agentes.** Abre listeners e reúne API, autenticação, console, gateway, gRPC, ingestão, runtime e upstream. A documentação lista Console/API, OTLP/HTTP, OTLP/gRPC e proxy MCP como superfícies configuráveis. Um listener que falha ao iniciar precisa produzir erro visível; não pode ser confundido com proteção ativa.

### Execução especializada, observabilidade e plataforma

**`heraclitus-distill` — destilação.** É um crate especializado de destilação. O significado operacional de destilação, os artefatos produzidos, o consumidor e os limites da execução precisam ser estabelecidos pelo código antes de relacioná-lo a treinamento de modelos ou compressão de memória.

**`heraclitus-gpu` — integração com GPU.** Isola capacidades relacionadas a GPU. O capítulo deve verificar quais kernels, backends, dispositivos e caminhos de fallback existem de fato. A presença do crate não prova aceleração de todas as consultas nem disponibilidade de CUDA em toda build.

**`heraclitus-raft` — replicação.** A documentação distingue dois modos. O caminho padrão descrito como v0 faz envio de log e recuperação por anti-entropy, sem alegar failover. A feature `replication` habilita consenso openraft, com eleição, confirmação por quórum, armazenamento durável do raft-log e transportes TCP e gRPC. O livro precisa manter essa distinção: replicação de eventos não é sinônimo de consenso, e os recursos condicionados a feature não são necessariamente ativos por padrão.

**`heraclitus-platform` — capacidades da plataforma.** Dá suporte à detecção de capacidades do ambiente e à seleção de comportamentos dependentes da plataforma. O servidor usa a informação para apresentar capacidades e allocator no arranque. Os detalhes de detecção e fallback serão explicados após a leitura dos módulos internos.

**`heraclitus-telemetry-health` — saúde e telemetria.** Agrupa a infraestrutura de saúde/telemetria do produto. A integração observável, os estados reportados e a diferença entre liveness, readiness e saúde de dependências devem ser documentados com os endpoints e testes reais.

**`heraclitus-analytics` — processamento analítico.** Isola capacidades analíticas do workspace e é consumido por superfícies do servidor condicionadas à feature analytics. O capítulo próprio deve mapear motores, formatos e integração com Flight, sem transformar suporte parcial em interoperabilidade total.

**`heraclitus-content` — conteúdo.** É um crate dedicado ao domínio de conteúdo. Sua API, formatos, validação, armazenamento e relação com o log serão confirmados no código antes de qualquer descrição de contrato de negócio.

**`heraclitus-case` — casos e ciclo de vida.** É um crate dedicado ao domínio de casos. O código e os testes devem determinar o modelo de caso, eventos de ciclo de vida, invariantes e integração forense. O nome, sozinho, não permite inferir um sistema completo de gestão de processos.

### Ferramentas, simulação e infraestrutura HUME

**`heraclitus-sim` — simulação.** É um membro em `sim/`, não em `crates/`. Sua posição separada indica um alvo de simulação do sistema. Os cenários, modelo de falhas e critérios de convergência precisam ser apresentados a partir dos executáveis e testes reais.

**`heraclitus-ingestor` — ingestão.** É uma ferramenta em `tools/` para entrada de dados. O livro deve documentar as fontes aceitas, normalização, deduplicação, backpressure e garantias de entrega conforme o código disponível.

**`heraclitus-carontes` — ponte de entrada PostgreSQL/HTTP para o HeraclitusDB.** Esta descrição refere-se à branch `v4/linux-only`, commit `983eba5b1c39d26116f35ee6bb8cdcc3afe34b9e`, que coincide com a tag `v4.1.0`. A crate está em `crates/heraclitus-carontes` e produz os binários `heraclitus-carontes` e `heraclitus-intake` (nome de compatibilidade). Sua dependência de `heraclitus-client` e `heraclitus-proto` mantém a comunicação com o banco no protocolo do próprio HeraclitusDB; o cliente PostgreSQL fica isolado neste processo, sem acoplar o servidor ao PostgreSQL.

A implementação tem dois modos principais. No modo HTTP, Axum expõe `POST /v1/events`, `GET /healthz` e `GET /status`. O endpoint de eventos recebe o JSON de eventos do protocolo, grava o grupo numa fila persistente em disco e responde após a aceitação na fila. Pode exigir Bearer token; o código calcula BLAKE3 do token apresentado e compara com o hash configurado. Eventos sem chave de idempotência recebem uma chave ULID com prefixo `intake:`; clientes que precisam repetir uma requisição sem duplicar devem fornecer uma chave estável própria.

A fila (`fila.rs`) usa arquivos numerados `.jsonl`, cursor por arquivo e byte, sincronização de escrita e limite configurável de espaço. O código declara um limite de 64 MiB por arquivo e lotes de leitura de até 1.000 grupos. O comentário de implementação estabelece que uma linha só é considerada aceita depois de `fsync`; na recuperação, uma última linha incompleta pode ser cortada, pois corresponde a uma escrita que não chegou a produzir resposta de aceitação. O leitor implementa o contrato `Origem`, permitindo que a fila use o mesmo mecanismo genérico de entrega da origem PostgreSQL.

O módulo `envio.rs` define `Origem`, `Grupo` e `Falha`. Uma origem fornece grupos ordenados, confirma marcas depois que o destino aceitou os eventos e registra grupos rejeitados permanentemente com o motivo. O laço de envio distingue falhas transitórias — que podem ser tentadas novamente — de falhas fatais de configuração ou autorização. O protocolo usa as chaves de idempotência dos eventos e os pedidos de append do cliente HeraclitusDB. Isso sustenta repetição segura no contrato de idempotência do servidor; não significa que qualquer origem arbitrária seja automaticamente livre de duplicações.

No modo PostgreSQL, Carontes lê uma tabela de saída (`heraclitus.outbox`). O comando `PostgresSql` gera o SQL para instalar a tabela e a função de trigger `heraclitus.capture()`. Os triggers registram INSERT, UPDATE e DELETE na mesma transação da tabela de origem, incluindo relação, operação, chave e imagens `new`/`old` em JSONB. O processo consulta a outbox, agrupa linhas por transação, entrega os eventos ao HeraclitusDB e só então remove as linhas confirmadas. Falhas permanentes são marcadas na outbox com o motivo, para intervenção e posterior reprocessamento. A ordenação considera a última linha de cada transação; o código usa uma janela de 10.000 linhas e trata transações grandes em partes para respeitar o limite de tamanho dos pedidos.

É importante nomear corretamente a tecnologia: esta implementação é uma captura por trigger com padrão transactional outbox. **Não é leitura direta do WAL, nem replicação lógica nativa do PostgreSQL.** A atomicidade entre alteração de origem e registro na outbox decorre do trigger executar na mesma transação PostgreSQL. A entrega ao HeraclitusDB ocorre depois, em outro processo e por rede; por isso o desenho combina persistência local na origem, tentativas de entrega e idempotência, em vez de alegar uma transação distribuída única entre os dois bancos.

Os testes de integração em `tests/entrada.rs` exercitam o processo completo, incluindo cenários com o destino indisponível, reinício e repetição; o arquivo também contém caminho condicional para PostgreSQL real quando disponível no ambiente de teste. A presença desses testes não substitui a execução da suíte em ambiente qualificado. Antes de declarar garantias operacionais, registrar os comandos executados, a versão PostgreSQL, o sistema de arquivos, as falhas simuladas e os resultados observados.

**Limites explícitos:** o código consultado não deve ser descrito como ferramenta de migração de schema, conversor universal de tipos ou leitor de WAL. A tabela de saída guarda representações JSONB e os eventos são enviados pelo protocolo do HeraclitusDB. A documentação de produção ainda precisa especificar privilégios dos triggers, retenção e crescimento da outbox, política de backup, TLS e proteção de credenciais, comportamento operacional perante eventos rejeitados, e procedimento de recuperação da fila e da origem.

**`heraclitus-qualifier` — qualificação.** É uma ferramenta em `tools/` voltada a qualificar o sistema. O capítulo deverá mostrar quais gates executa, que evidências produz e o que fica fora do seu alcance. Um qualificador não substitui auditoria independente.

**`hume-kernel` — kernel de execução HUME.** É um membro do workspace descrito no manifesto como infraestrutura primitiva de execução. Sua relação com a execução principal do banco deve ser demonstrada por consumidores e chamadas reais.

**`hume-ir` — representação intermédia HUME.** O manifesto o identifica como representação intermédia SSA. A própria anotação da raiz diz que `hume-ir` e `hume-sketches` não tinham consumidor no momento daquela nota. Isso é importante: estar no workspace não significa estar no caminho ativo de execução.

**`hume-sketches` — estruturas de sketch HUME.** É a infraestrutura de sketches associada ao kernel HUME. A anotação do workspace registra que não havia consumidor no momento descrito. O livro não a apresentará como otimização ativa até que o código de integração comprove esse uso.

## Como ler o restante do livro técnico

Cada capítulo aprofundado deve seguir o mesmo roteiro:

1. problema que motivou o crate;
2. posição no grafo de dependências;
3. arquivos e módulos reais;
4. tipos públicos e tipos internos relevantes;
5. fluxo de dados e chamadas entre módulos;
6. invariantes e condições de erro;
7. algoritmos e complexidade;
8. concorrência, persistência e recuperação, quando aplicáveis;
9. testes que sustentam cada afirmação;
10. limites conhecidos e funcionalidades condicionais;
11. evolução histórica demonstrada por commits;
12. diálogo literário entre José e EVA, separado de evidência técnica.

O capítulo não termina quando o código compila. Termina quando o leitor sabe o que o componente promete, o que não promete e como reproduzir uma verificação.

## A primeira discordância

— Você colocou trinta e tantos nomes numa página — disse EVA. — Isso não explica o banco.

— É o mapa.

— Um mapa não é a viagem. O índice vetorial, por exemplo, tem HNSW próprio, métrica de produto, filtros e checkpoint. Se você escrever só “busca por vetores”, esconde justamente as decisões que tornam o projeto diferente.

José voltou ao começo do documento.

— Então cada crate terá seu capítulo.

— E cada afirmação terá uma origem. Código, teste, benchmark, commit ou artigo. Se for uma hipótese, escreva hipótese. Se for futuro, escreva futuro.

A regra ficou estabelecida. O livro não trataria o workspace como uma coleção de nomes impressionantes. Trataria cada crate como uma unidade de engenharia com fronteiras, custos e provas.

## Fontes de implementação consultadas

- Manifesto do workspace: `Cargo.toml`, repositório HeraclitusDB, branch principal.
- Superfície pública de `heraclitus-core`, `heraclitus-log`, `heraclitus-memtable`, `heraclitus-views`, `heraclitus-query`, `heraclitus-server`, `heraclitus-index-vector`, `heraclitus-index-graph`, `heraclitus-index-text`, `heraclitus-index-attr`, `heraclitus-activation`, `heraclitus-retrieval`, `heraclitus-crypto`, `heraclitus-compliance`, `heraclitus-raft`, `heraclitus-tier`, `heraclitus-forensic`, `heraclitus-agent-gateway` e `heraclitus-sentinel`.
- `docs/md/SPEC-new/STATUS.md`, usado como fonte de limites e estado declarado, não como prova isolada de implementação.
- `README.md` do HeraclitusDB, usado para contexto de produto e ressalvas institucionais.

**Limite desta edição:** o catálogo cobre todos os membros declarados no manifesto, mas não substitui a inspeção interna completa de cada crate. Os crates identificados como “a confirmar” não recebem garantias inventadas. A revisão de módulos, testes, benchmarks e histórico Git será incorporada aos capítulos individuais.
