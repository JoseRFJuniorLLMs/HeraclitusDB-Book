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


---

# Dossiê técnico da linha v4.1.0 — referência `v4/linux-only`

**Snapshot de referência:** `v4/linux-only`, commit `983eba5b1c39d26116f35ee6bb8cdcc3afe34b9e`, tag `v4.1.0`. A raiz declara Rust 2021, versão de workspace 4.1.0 e licença GPL-2.0-only. Este dossiê substitui a leitura antiga da `main` v3.0.6 como base para a arquitetura v4.

## Contagem correta do workspace

O manifesto desta referência declara **41 membros**, não 38. A contagem inclui bibliotecas, executáveis, ferramentas e simulador; não significa 41 crates de biblioteca nem 41 componentes carregados no servidor. O SDK `sdk/python-embedded` e `fuzz` estão explicitamente excluídos do workspace.

| Grupo | Membros |
|---|---|
| Núcleo, persistência e consultas | `heraclitus-core`, `heraclitus-log`, `heraclitus-btree`, `heraclitus-memtable`, `heraclitus-views`, `heraclitus-manifold`, `heraclitus-query` |
| Índices e recuperação | `heraclitus-index-attr`, `heraclitus-index-graph`, `heraclitus-index-text`, `heraclitus-index-vector`, `heraclitus-activation`, `heraclitus-retrieval`, `heraclitus-distill` |
| Segurança e evidência | `heraclitus-crypto`, `heraclitus-compliance`, `heraclitus-proof`, `heraclitus-forensic`, `heraclitus-auditor` |
| Serviços, rede e agentes | `heraclitus-server`, `heraclitus-proto`, `heraclitus-client`, `heraclitus-agent`, `heraclitus-agent-gateway`, `heraclitus-sentinel`, `heraclitus-raft` |
| Domínios e operação | `heraclitus-case`, `heraclitus-content`, `heraclitus-telemetry-health`, `heraclitus-tier`, `heraclitus-analytics`, `heraclitus-platform`, `heraclitus-gpu`, `heraclitus-carontes`, `heraclitus-cli` |
| HUME | `hume-kernel`, `hume-ir`, `hume-sketches` |
| Ferramentas e simulação | `heraclitus-sim`, `heraclitus-ingestor`, `heraclitus-qualifier` |

O número de 41 resulta da lista literal de `workspace.members` em `Cargo.toml`. A lista é a autoridade para a contagem, não a quantidade de diretórios encontrada na árvore Git.

## 1. Núcleo, persistência e consultas

### `heraclitus-core` — contratos comuns

O manifesto descreve tipos, IDs, erros e configuração partilhados. A API está organizada em módulos como `event`, `id`, `hlc`, `config`, `canonical`, `consistency`, `contracts`, `capability`, `runtime`, `vm`, `sandbox`, `streaming`, `telemetry`, `numa` e `ebr`. Exporta tipos de configuração, credenciais, papéis, escopos, políticas de cursor/fsync e formatos de armazenamento. Depende de `heraclitus-platform`, Serde, TOML, ULID e thiserror. A sua responsabilidade é definir vocabulário e contratos partilhados; não é o escritor do log nem o servidor de rede.

### `heraclitus-log` — autoridade canónica

É descrito no próprio crate como o único escritor da verdade: log segmentado, append-only e imutável de `Episode`. A estrutura de módulos inclui `format`, `store`, `v6`, `mmap`, `io_backend`, `io_uring_backend`, `zone_map`, `skip_scan`, `subscribe`, `trava`, `cpm` e `vm_bridge`. O manifesto liga-o a core, B-tree, crypto, compressão Zstd/LZ4, BLAKE3, SHA-2, mmap, canais crossbeam e arc-swap. A feature `linux-io-uring` é opcional; o backend portátil é o default documentado. O código explicita que o hot path não é zero-allocation: há cópia do episódio para o payload e alocação do ciphertext. Também declara barreira de LSN: o committed LSN só avança depois de fsync confirmado. Benchmarks nomeados no manifesto incluem append, mmap vs read, escala de append, cargas de 1M/20M, boot e comparações de I/O. Os nomes dos benchmarks não substituem os resultados nem a metodologia.

### `heraclitus-btree` — persistência de páginas

O manifesto define uma Bε-tree/Fractal Tree orientada a escrita para persistência de views materializadas. A superfície pública contém `PageStore`, `FilePageStore`, `BEpsilonTree`, `BloomFilter`, `TreeMetrics`, `IntegrityReport`, estruturas de página, slots, mensagens e superbloco. Usa BLAKE3, CRC32 e proptest. O papel declarado é persistir e organizar páginas; não se deve concluir, só pelo nome, que substitui os índices de atributos, texto, vetor ou grafo. As propriedades de CoW, cache, free-list e recuperação precisam ser vinculadas aos testes de página e às rotinas efetivamente chamadas pelos consumidores.

### `heraclitus-memtable` — cauda em memória

Mantém os eventos acima do watermark das views para garantir read-your-own-writes. Usa DashMap, RwLock, VecDeque e referências Arc a episódios publicados pelo tail subscription do log. Mantém adjacência e fornece hits pontuados; a busca textual percorre uma cauda limitada de 4.096 eventos. A consulta deve combinar resultados da memtable e das views com deduplicação por LSN. Não é armazenamento durável: a autoridade continua no log.

### `heraclitus-views` — replay e checkpoints derivados

Define o contrato `View` e um `ViewRegistry`. Uma view é derivada, assíncrona e reconstruível por replay determinístico. O checkpoint usa snapshot bincode e escrita atómica (temporário, fsync e rename); sem checkpoint, a view pode reconstruir-se desde LSN 0; com checkpoint, retoma da cauda depois do watermark. A correção não depende da existência do checkpoint. A view não deve consultar relógio de parede nem RNG não semeado durante aplicação determinística.

### `heraclitus-manifold` — métrica geométrica de produto

Modela um espaço produto `H^a × S^b × E^c`, com assinatura aprendida e distância agregada ponderada. Expõe projeções para bola e esfera, distâncias hiperbólica, esférica e euclidiana, pontos preparados e estimadores. A matemática hiperbólica promove cálculos para f64 e limita normas perto da fronteira de Poincaré. O crate é uma biblioteca matemática; não é, por si só, um índice nem uma prova de qualidade semântica dos embeddings.

### `heraclitus-query` — parser e planeador

Usa Pest para um subconjunto Cypher/GQL e separa AST, parser, backend, alcance, fusão e plano. Expõe `parse`, `explain`, `execute` e `required_access`. A classificação de acesso distingue leitura e escrita antes da execução para integração com RBAC. `CREATE` e `DECIDE` são operações mutáveis; simulações com `THEN` herdam a classe do plano interno. A consulta temporal aceita snapshots `AS OF LSN` e `AS OF TIMESTAMP` conforme a gramática e o backend. O crate usa o log e o índice de grafo, além da geometria; não se deve descrever a linguagem como implementação integral de Cypher ou GQL.

## 2. Índices e recuperação

### `heraclitus-index-attr`

É uma view secundária automática de atributos, com mapeamento campo/valor para LSNs. O módulo `segmento` e o codec canónico suportam segmentação/lookup; o manifesto liga-o a views, core, log e HUME kernel. A consulta por igualdade pode resolver postings sem scan integral do log. O índice é estado derivado: checkpoint acelera boot, replay reconstitui. A afirmação “qualquer atributo” precisa ser lida com as exclusões e regras de indexabilidade presentes no código.

### `heraclitus-index-graph`

Mantém adjacência causal a partir de `Episode.parents`, com mapa denso de EventId para u32, resolução temporal de entidades, proveniência, decisões, regras adaptativas e grafo temporal. Depende de views e usa DashMap/BLAKE3; inclui Leiden para agrupamento. O cabeçalho do código documenta uma remoção anterior de índice duplicado de propriedades: a busca por atributo pertence a `heraclitus-index-attr`. O histórico técnico explica que manter estruturas redundantes por registo elevou a memória e contribuiu para OOM numa carga de milhões de registos. O índice de grafo não deve voltar a ser descrito como responsável pelo filtro genérico de atributos.

### `heraclitus-index-text`

Implementa índice invertido BM25 derivado, com tokenização partilhada pela memtable. Postings são organizados em blocos de 128 e codificados por deltas/varints; estatísticas conservadoras de bloco permitem saltos WAND sem descodificar todas as entradas. Parâmetros visíveis no código: k1=1,2 e b=0,75. O capítulo final deve ligar construção, aplicação de eventos, persistência, consulta e testes de ranking.

### `heraclitus-index-vector`

Implementa HNSW dentro do próprio crate, com métrica de produto de `heraclitus-manifold` e push-down de filtros via RoaringBitmap. Os valores default visíveis são M=16 e efConstruction=200. O estado é derivado e pode ser reconstruído; persistência usa snapshot. A feature GPU encaminha para `heraclitus-gpu`. O código contém validações dos parâmetros HNSW carregados de ficheiro. Recall, latência e consumo de memória continuam a exigir benchmarks reproduzíveis.

### `heraclitus-activation`

Implementa activation base-level inspirada em ACT-R. A soma exata dos K acessos recentes combina-se com cauda aproximada; o comentário de implementação descreve atualização e pontuação O(1), sem job de decaimento em background. Usa ArrayVec e integra-se como view. O limite de erro da aproximação e os cenários de watermark/ordenação devem ser apresentados com a especificação e os testes do crate, não inferidos apenas da fórmula.

### `heraclitus-retrieval`

Combina recall vetorial, BM25 e ativação, fundindo listas com Reciprocal Rank Fusion (RRF; K=60 no código). O recall default é 200 candidatos. A segunda etapa usa trait `Reranker`, com `LinearReranker` como implementação; feedback é persistido como eventos normais no log. A feature `rerank-onnx` aparece declarada sem dependências ONNX no manifesto consultado, pelo que não deve ser descrita como runtime ONNX ativo sem prova adicional.

### `heraclitus-distill`

Consolida embeddings episódicos em clusters no espaço manifold e emite `FactDerived` como novo evento no log, com proveniência dos episódios de origem. A execução é limitada por política, não concorrente consigo própria e limitada por `max_facts_per_run`. Não altera episódios anteriores nem cria uma segunda fonte canónica.

## 3. Segurança, prova e conformidade

### `heraclitus-crypto`

Cifra conteúdo em repouso com ChaCha20-Poly1305 e chaves de 32 bytes por agente, guardadas fora do log. O envelope v1 (`HRKLENC1`) é legado; v2 (`HRKLENC2`) associa AAD ao agente, evento e finalidade do blob. O crate oferece abertura do formato legado para migração e `KeyStore`; crypto-shredding torna o ciphertext ilegível destruindo a chave, sem apagar o log. Usa zeroize e mapas concorrentes. A destruição de chave não equivale a eliminação física de bytes.

### `heraclitus-compliance`

Organiza commitments, recibos, RFC 3161, TSA, CMS/X.509, CRLs, trust store, perfis, assinatura, privacidade e worker. Expõe operações de ancoragem e verificação de recibos contra o log ou manifesto. A documentação do próprio crate separa integridade matemática local de confiança externa: validade de token depende de cadeia CMS/X.509, âncoras e política escolhidas pelo operador. A dependência de bibliotecas criptográficas e a presença de módulos ICP não provam, isoladamente, homologação, integração operacional com uma ACT ou conformidade jurídica institucional.

### `heraclitus-proof`

É um verificador independente: não abre o banco, não usa rede e não partilha código com o servidor. Lê pacote JSON e chave pública e recalcula as provas. Módulos públicos: árvore, nota, prova e registo; binário `heraclitus-verify`. Depende de SHA-2, BLAKE3 e Ed25519. A independência reduz dependência do runtime principal, mas o pacote e a chave pública ainda precisam de cadeia de confiança externa bem definida.

### `heraclitus-forensic`

Organiza manifesto, pacote, sistema de ficheiros seguro e verificador. O manifesto inclui identificação do pacote/caso/tenant/base, build e intervalos LSN/HLC. Usa P-256, BLAKE3, SHA-2 e integração com crypto/compliance. Os testes de regressão de auditoria verificam construção e validação de pacotes. A validade probatória depende também de origem, custódia, chaves, política e procedimentos fora do crate.

### `heraclitus-auditor`

É uma ferramenta executável de vigilância contínua. Mantém o último estado em que confiou e, em cada ciclo, exige prova de continuidade do histórico; usa `heraclitus-client` e `heraclitus-proof`, com configuração CLI. O desenho recomenda execução noutra máquina. O auditor não impede um administrador de alterar a origem; detecta divergência em relação ao estado confiado e à prova que recebe.

## 4. Serviços, agentes e replicação

### `heraclitus-proto`

Gera tipos Protobuf/Tonic via tonic-prost-build e protox, sem depender de protoc externo. Expõe módulos `v1` e `raft_v1`, além de conversões JSON. É o contrato de wire entre cliente/servidor e, sob feature, transporte de Raft.

### `heraclitus-client`

SDK Rust assíncrono sobre gRPC. Expõe `Client`, `AppendResult`, `Expect` e `AppendOptions`. Usa Tonic e Protobuf e configura TLS; o código estabelece timeout de conexão para evitar bloqueio indefinido em servidor indisponível/blackhole. O manifesto contém dependências de servidor/log/crypto para testes e funcionalidades de prova; isso não significa que o binário cliente tenha de hospedar o servidor.

### `heraclitus-server`

Compõe o motor, gRPC Tonic e REST Axum. Módulos incluem boot, engine, embedded, auth, alcance/RBAC, REST, gRPC, trusted admin, painel, recusas, limites e telemetria; integra cluster e Arrow Flight sob features. O manifesto declara `default = []`; `full` ativa search, graph, SOC, agent e replication, enquanto analytics, tier, GPU, distill e replication são condicionais. Portanto, “existe no workspace” não significa “está ativo no build padrão”. O servidor compõe; o log não conhece HTTP nem LLM.

### `heraclitus-raft`

Tem dois modos que não podem ser confundidos. O modo default v0 é log shipping de líder único com anti-entropy catch-up; followers puxam batches e replayam preservando LSN/HLC, sem alegação de failover. A feature `replication` ativa OpenRaft 0.9, eleição, quorum acknowledgements e failover, com transportes TCP/gRPC. A documentação precisa indicar a feature usada em cada build e os testes de cluster executados.

### `heraclitus-agent`

É o plano lógico de evidência de agentes, sem abrir sockets. Módulos incluem identidade, canonicalização, deduplicação, evidência, bundles, verificador, política, privacidade, MCP, OTLP, store, projeção, métricas e ações. Implementa captura/canonização/redação e política determinística. A fronteira de rede pertence a `heraclitus-agent-gateway`.

### `heraclitus-agent-gateway`

Abre as superfícies de rede do Agent Black Box: API/console, ingestão OTLP HTTP/gRPC e proxy MCP. Módulos incluem api, auth, console, gateway, grpc, ingest, platform, runtime e upstream. Usa Axum, Tonic e Hyper/TLS. A existência do proxy não significa que consegue impedir bypass se o agente tiver credenciais ou rotas diretas externas.

### `heraclitus-sentinel`

Plano derivado de segurança com normalização, detecção, comportamento, correlação, política, governança, execução e estado. O runtime enfileira LSNs e executa workers fora do caminho de append; o log continua sendo fonte de verdade. As fases posteriores e adaptadores de runtime são opcionais e dependem de sinks fornecidos pelo host. Não se deve dizer que todos os módulos de IA/ação estão ativos no servidor por defeito.

## 5. Domínios, plataforma e ferramentas

### `heraclitus-case`

Gestão de casos event-sourced. `CaseEvent` é gravado no log; `CaseState` é reconstruído a partir dos eventos para um LSN. Inclui tipos de evidência, status, prioridade, SLA, tarefas, notas, bookmarks e funções de reconstrução auditada. Não há tabela mutável de casos como fonte de verdade.

### `heraclitus-content`

Content Hub event-sourced. Modela status, rollout por tenant, referências de conteúdo, eventos e estado reconstruído. Não lê nem executa o formato `.hcx`, que pertence a outro projeto; o crate gere ciclo de vida e referências, evitando criar um segundo formato executável.

### `heraclitus-telemetry-health`

Define eventos de sensores e uma view determinística de saúde/confiança. Modela cobertura, frescura, completude, integridade, confiança e atividade. Um sensor só se torna Silent quando o event-time registado ultrapassa a cadência; consultar o relógio atual não altera respostas históricas.

### `heraclitus-tier`

Faz demotion para object storage com recibos criptográficos. O modo v1 envia segmentos selados e cria evento de recibo; recall pode descarregar segmento frio. O módulo lakehouse inclui Parquet/Arrow. Features `gcp` e `aws` ativam providers correspondentes. A documentação do crate distingue o tier v1 do desenho v6/SPEC-0050, que usa gerações, range GET e raízes lógica/física; não se deve afirmar que todos os contratos v6 estão implementados no v1.

### `heraclitus-analytics`

SQL OLAP read-only com DataFusion sobre o log imutável. Materializa episódios em Arrow RecordBatch e oferece tabela `events`, com snapshots AS OF LSN. Inclui planner, execução vetorizada e Arrow Flight. A camada é derivada e não altera o core nem o log.

### `heraclitus-platform`

Abstração de capacidades do sistema operacional e runtime Linux: cgroups v2, memória, NUMA, O_DIRECT, processo, SIMD e configuração Linux. É a fronteira para primitivas de SO; camadas acima não devem espalhar chamadas unsafe específicas de plataforma.

### `heraclitus-gpu`

Fornece cálculo em batch de distâncias e Top-M. CPU é sempre caminho disponível; GPU usa wgpu sob feature `gpu`. A GPU produz candidatos aproximados e a CPU arbitra; o código quantiza distâncias para estabilidade ordinal. O manifesto tem `default = []`, logo não há GPU ativa automaticamente. Benchmarks e testes de equivalência/limiar são necessários para afirmar aceleração.

### `heraclitus-carontes`

Carontes é uma ponte de ingestão, não um módulo do servidor. O manifesto cria os binários `heraclitus-carontes` e `heraclitus-intake` (compatibilidade), e depende de `heraclitus-client`/`heraclitus-proto`, Axum/Tokio e `tokio-postgres` com Rustls. O modo HTTP recebe eventos em `POST /v1/events`, com health/status; grava primeiro em fila JSONL persistente, com cursor de arquivo/byte e fsync, antes de confirmar aceitação. O modo PostgreSQL instala `heraclitus.outbox` e trigger `heraclitus.capture()`; regista INSERT/UPDATE/DELETE na mesma transação da origem, agrupa por transação, entrega ao HeraclitusDB e só remove após confirmação. Falhas permanentes são marcadas para intervenção. O desenho é transactional outbox por trigger — **não é leitura direta do WAL nem replicação lógica nativa**. A chave de idempotência é essencial para repetir entregas sem duplicar. Não se deve prometer migração de schema ou conversão universal de tipos.

### `heraclitus-cli`

Executável `heraclitus` de administração/inspeção. Inclui comandos para inspecionar log/segmento, verificar diretórios, reconstruir views e executar ferramentas de benchmark. Features agent, lakehouse e bench são opcionais; default é vazio. A semântica e o efeito de cada subcomando precisam de ser distinguidos entre leitura, reparação e mutação.

### `heraclitus-ingestor`

Ferramenta ETL para dados abertos do governo federal via gRPC. Reconhece diretórios de despesas, servidores SIAPE, compras, transferências, licitações, aposentados/pensionistas SIAPE e servidores BACEN. Tem binários ingestor, edge-builder e carga de 10k, além de probe gRPC. É ferramenta de ingestão, não parte do caminho de append do servidor.

### `heraclitus-qualifier`

Harness de qualificação reproduzível, com módulos de compromisso, corrupção, crash, dashboard, doctor, egress, ambiente, evidência, histórico, carga, manifesto, política, relatório, runner, SBOM, servidor, soak e verificação. Perfis declarados incluem development, release candidate e gov production. A existência dos perfis não significa que todos os gates tenham sido executados ou aprovados; cada relatório deve preservar ambiente, plano e evidências.

### `heraclitus-sim`

Simulador determinístico de falhas de disco, relógio e rede, com semente reproduzível. Executa código de produção dentro do mundo simulado e injeta falhas como corte durante escrita, disco cheio, fsync falho, corrupção e atrasos. O módulo de cluster depende da feature `simulacao`. Simulação é evidência forte para cenários modelados, mas não substitui teste físico em hardware e filesystem reais.

## 6. HUME: infraestrutura declarada, consumo a provar

### `hume-kernel`

Kernel primitivo de execução. É dependência de `heraclitus-core`, `heraclitus-index-attr` e `heraclitus-analytics` no snapshot consultado. A documentação deve mapear as chamadas reais e não o apresentar como motor JIT universal.

### `hume-ir`

Representação intermédia SSA. O comentário no manifesto diz explicitamente que não tinha consumidor naquele momento; foi mantido como infraestrutura para SPEC-0043. Não é caminho ativo comprovado apenas por estar no workspace.

### `hume-sketches`

Estruturas de sketches ligadas à infraestrutura HUME, também sem consumidor declarado no comentário do workspace. O livro deve separar presença no workspace, implementação de estruturas e integração efetivamente chamada.

## 7. Estado da verificação de código, testes e dependências

Nesta passada foram lidos o manifesto de workspace, os manifestos individuais e as superfícies `src/lib.rs`/`src/main.rs` dos membros, além de módulos relevantes de Carontes. Isso confirma nomes, dependências declaradas, features, módulos públicos e vários contratos documentados no próprio código. A árvore Git também confirma a presença de arquivos de testes e benchmarks em vários membros.

**Ainda não equivale a uma auditoria de testes executados.** A inspeção de cada arquivo `tests/*.rs`, a execução de `cargo test --workspace`, `cargo clippy`, builds por feature e a qualificação em PostgreSQL/armazenamento físico ainda precisam de registo separado. Não declarar “38 crates testados” nem “41 crates aprovados”. A formulação correta nesta edição é: 41 membros inventariados; código-fonte e manifestos examinados; testes identificados, mas a execução integral da matriz v4.1.0 não está demonstrada por esta revisão.
