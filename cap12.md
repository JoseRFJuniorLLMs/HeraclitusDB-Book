# Quarenta e um membros, uma única fonte de verdade

<h2 class="parte-divisoria">Parte V — A arquitetura v4: o rio ganha uma cidade</h2>

> “Ouvindo não a mim, mas ao Logos, é sábio concordar que todas as coisas são um.”
> — Heráclito, fragmento DK 50


A versão 4 não é simplesmente a versão 3 com mais módulos. Na referência desta edição — versão **4.1.0**, `main` no commit `1d03d62` (merge da linha `v4/linux-only`, head `983eba5` com a tag `v4.1.0`; PR #52 foi o veículo dos índices em disco e da auditoria) — o workspace declara 41 membros. O número importa menos que a divisão de responsabilidades: o log guarda a história; as views e índices organizam leituras; os serviços expõem contratos; as ferramentas qualificam e transportam dados.

> — Quarenta e um membros — disse EVA. — Isso é um banco ou uma assembleia?
> — É uma assembleia com uma única ata. E a ata manda.

![As peças e como se encaixam](imagens/arq-componentes.png)

“Arquiteturas de Agentes de IA” e “MCP vs A2A” — MCP, o protocolo que liga agente a ferramentas; A2A, o protocolo de conversa entre agentes — desenhavam peças conversando; aqui as peças ganharam nome, ficha e limite.


Antes do inventário, o mapa. Pense no HeraclitusDB como uma cidade pequena com repartições: a **portaria** (Carontes, API e SDK — biblioteca cliente para usar o serviço pelo contrato) recebe quem chega; o **cartório** (log HRKL) registra tudo em livro que não aceita borracha; a **biblioteca de fichas** (views e índices) organiza para achar rápido; o **fiscal de fora** (auditor) confere sem pedir licença; o **arquivo morto organizado** (tier/Parquet) guarda cópia para estudo; e as **filiais** (Raft) mantêm o mesmo livro em três prédios. Cada repartição tem um trabalho só — quando uma falha, sabe-se exatamente quem chamou quem.

— Quarenta e um componentes? — perguntou EVA.

— Quarenta e um membros declarados no workspace. Não significa que todos sejam bibliotecas, nem que todos estejam ligados no servidor.

A distinção é importante e tem três perguntas, não uma: o membro existe no workspace? Foi compilado neste build? Está ligado na configuração? O servidor declara `default = []`: a edição de núcleo grava, consulta, prova e responde cortes temporais sem módulos opcionais. Busca, grafo, SOC, agentes, analytics (análise sobre o histórico inteiro, com SQL somente leitura e orçamento de memória declarado), tier (segmentos selados no depósito barato, com recibo e caminho de volta), GPU, distill e replicação dependem de features ou módulos opcionais — e, mesmo com a feature compilada, a lista de módulos da configuração vem vazia por padrão e é ela que liga os módulos em runtime. Features são fronteira de verdade: cada capacidade citada neste livro vem com a feature que a liga e o modo efetivamente construído. O que existe no repositório não está automaticamente ativo em cada binário.

Na contagem conferida contra os manifestos da 4.1.0: catorze membros ativos no servidor default, incluindo o próprio servidor; um ativo transitivo; dezesseis atrás de feature opcional; oito ferramentas ou bibliotecas externas ao servidor; e dois sem consumidor. São cerca de 219 mil linhas em `src/` e 2.505 testes contados no código — contagem de teste existente, não prova de suíte verde, porque inventário não é execução. O catálogo completo, membro a membro, com função, dependências, testes, limites e exemplo do cotidiano, vive no capítulo 31, “Cada peça, pelo nome”; aqui interessa a cidade.

No centro está `heraclitus-core`: tipos, IDs, erros, configuração, HLC, contratos, capacidades, runtime e abstrações de plataforma. Ele define a linguagem comum — o `Episode` que entra no log, os intervalos de validade, os pais declarados — e é consumido por vinte e oito membros, o mais acoplado do workspace. Não é o escritor do log. Sua configuração também pratica a recusa explícita: combinações não suportadas, como replicação e cifra em repouso juntas, são recusadas na validação em vez de fingidas.

O escritor é `heraclitus-log`, o maior membro do núcleo, com o log segmentado append-only em dois formatos atrás de uma fachada: o legado e o HRKL v6, com manifesto, cabeçalhos, blocos RAW e PACKED, Merkle, coleta de gerações, migração e auditoria. Sua responsabilidade é preservar a sequência canônica de episódios. A arquitetura declara uma barreira de LSN: o LSN confirmado só avança depois de fsync bem-sucedido. O código também é honesto sobre o custo: o caminho de append não é zero-allocation (evitar cópia ou alocação numa fronteira nomeada; sem nomear, é slogan). Há cópia de episódio para payload (conteúdo útil, fora os cabeçalhos; pode ser hostil e continua sendo dado, não ordem) e alocação do ciphertext. É melhor conhecer o custo real do que vender uma propriedade que o código não tem.

— Então a verdade está no log, não nos índices?

— Exatamente. Índices podem ser reconstruídos. A história não pode depender deles para continuar existindo.

Ao redor do núcleo, a cidade se organiza por bairros de responsabilidade. Persistência e consultas: a Bε-tree (árvore que acumula mensagens de escrita e as aplica em lote) de páginas que serve às views, a memtable (estrutura em memória da escrita recente, para ler a própria escrita antes da materialização) da cauda recente, as views de replay e checkpoint, a geometria de produto (espaços com forma própria para medir distâncias; a forma é premissa, não descoberta automática) e a linguagem de consulta com seu planejador. Índices e recuperação: atributos, grafo causal (ligações de dependência declarada para explicar e prever impacto, com limites declarados), texto BM25 (pontuação de relevância textual por frequência, raridade do termo e tamanho do documento), vetor HNSW, ativação e fusão — vários atrás da feature `search`. Segurança, prova e conformidade: cifra em repouso, camada de evidência, conferidor independente, pacote forense e auditor de vigilância. Serviços e rede: contratos de fio, SDK Rust, servidor, Raft atrás de `replication`, agentes e gateway (porteiro de política entre agente e ferramentas; shadow observa, enforce bloqueia) atrás de `agent`, plano de segurança atrás de `soc`. Domínios, operação e plataforma: casos e conteúdo event-sourced (estado reconstruído dos eventos, não sobrescrito numa linha atual), saúde de sensores, tier frio e lakehouse (arquivos colunares com organização de tabela; destino de exportação, não fonte canônica), analytics SQL (linguagem de consulta; no livro, somente leitura sobre o histórico materializado), primitivas Linux, GPU e a ponte Carontes. Ferramentas e simulação: ETL (extrair, transformar e carregar dados entre sistemas) de dados abertos, harness de qualificação (bancada automática que executa os testes e coleta evidência), simulador determinístico de falhas. E o trio HUME (infraestrutura colunar do workspace; parte em uso, parte sem consumidor no snapshot), de consumo desigual, que o capítulo 17 examina sem maquiagem.

A plataforma merece uma frase própria, porque é contrato, não detalhe: a linha v4 é **Linux-only**. Instalador, pacotes, systemd, Docker e Helm são o terreno; não há caminho Windows ou macOS suportado para o servidor. Fsync, leitura posicional, cgroups v2, NUMA (memória com custo conforme a distância do processador; plataforma faz parte da medição), SIMD e primitivas de processo são contratos do Linux, e é neles que as garantias de durabilidade e recuperação se apoiam. Um caminho experimental de io_uring vive atrás de feature. Dizer “roda em qualquer sistema” seria esconder onde as medições foram feitas e onde as promessas valem.

— Quarenta e um membros é muita cidade para um rio só — disse EVA.

— É. Por isso cada bairro precisa dizer se está aceso, apagado atrás de feature, ou apenas desenhado no mapa. Presença no workspace não é participação no caminho de escrita.

> — E quem discorda da fonte de verdade? — perguntou EVA.
> — Reconstrói a partir dela e mostra o erro. Discordar sem replay é só opinião com dependências.

## O código, sem maquiagem

> — Quarenta e um membros e uma ata só — disse EVA.
> — Assembleia boa é a que sabe onde está a ata.

Trechos reais do HeraclitusDB v4.1.0 — confira no repositório pelo nome da função, da estrutura ou do crate citado em cada trecho.

### `default = []`: presença no workspace não é participação

 O manifesto do servidor diz em voz alta o que o capítulo argumenta: a edição de núcleo, o default, não leva módulos opcionais — grava, consulta, prova e responde a WHY e AS OF. Busca, grafo, SOC, agente e replicação entram pela edição `full` e só ligam pela configuração; o que arrasta muito peso pede-se à parte. Quarenta e um membros declarados não são quarenta e um componentes ligados no caminho de escrita.

```toml
[features]
# A edição de núcleo, o default, não leva módulos opcionais: grava,
# consulta,
# prova, responde a WHY e AS OF. `full` é a edição completa: leva o
# código dos
# módulos, que a lista `modules` da configuração (vazia por omissão)
# liga, e a
# replicação entre servidores, que `[replication]` liga. O que arrasta
# muito
# peso (analytics, tier, distill, gpu) pede-se à parte.
default = []
full = ["search", "graph", "soc", "agent", "replication"]
# RECALL, NEAREST, FUSE: texto, vetores e ativação.
search = [
    "dep:heraclitus-memtable",
    "dep:heraclitus-index-vector",
    "dep:heraclitus-index-text",
    "dep:heraclitus-activation",
    "dep:heraclitus-retrieval",
]
```

### O `Episode`: a linguagem comum do centro

 «A unidade de verdade» é uma struct, não uma metáfora: identificador, relógio lógico híbrido, agente, sessão, tipo, conteúdo, vetor opcional, atributos e pais causais. Os episódios são acrescentados ao log e nunca mutados; tudo o resto da cidade — índices, views, grafo, busca — é projeção derivada desta unidade. É por isso que a verdade está no log e não nos índices: os índices podem ser reconstruídos a partir daqui.

```rust
/// The unit of truth. Episodes are appended to the log and never
/// mutated.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Episode {
    pub id: EventId,
    pub ts_hlc: u64,
    pub agent_id: String,
    pub session_id: String,
    pub kind: EventKind,
    #[serde(with = "serde_bytes_vec")]
    pub content: Vec<u8>,
    pub embedding: Option<ProductPoint>,
    pub attrs: BTreeMap<String, String>,
    /// Causal parents (explicit provenance edges between episodes).
    pub parents: Vec<EventId>,
    /// Bi-temporalidade NATIVA (FORMAT v4, SQL:2011/XTDB): desde quando
    /// o
    /// facto é válido NO MUNDO (valid time), distinto do `ts_hlc`/LSN
    /// (transaction time — quando foi gravado). `None` = desde sempre.
    /// Intervalo meio-aberto `[valid_from, valid_to)`.
    pub valid_from: Option<u64>,
    /// Fim da validade no mundo. `None` = ainda válido.
    pub valid_to: Option<u64>,
}
```
