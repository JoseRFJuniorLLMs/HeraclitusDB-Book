# A engenharia não termina no manifesto

> “A invencibilidade depende de nós; a vulnerabilidade do inimigo, dele.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 4 (“Disposições táticas”)



O workspace também contém `heraclitus-sentinel`, um plano derivado de segurança atrás da feature `soc`; `heraclitus-agent` e `heraclitus-agent-gateway`, que separam lógica de evidência e superfícies de rede atrás da feature `agent`; `heraclitus-telemetry-health`, que reconstrói saúde de sensores a partir de eventos; e `heraclitus-qualifier`, um harness para qualificação reproduzível. Há ainda ferramentas de ETL de dados abertos, simulador determinístico de falhas e infraestrutura HUME. Mas presença no workspace não é prova de integração.

> — Vinte milhões — disse EVA.
> — Vinte milhões medidos, com RAM anotada e o tombo no meio do caminho registrado. Número sem método é torcida.

![Tier](imagens/arq-tier.png)

## Termos deste capítulo, sem sair do livro

“Apache Arrow para substituir serde_json::Value no pipeline analítico” começou como comparação de formatos e terminou como fronteira de desenho: Arrow é contrato, Parquet é arquivo, JSON é conveniência com custo.

> **SSA (atribuição única estática)** — Cada valor definido uma vez; dependências ficam verificáveis.

> **sketch probabilístico** — Resumo compacto com erro controlado, sem guardar o fluxo inteiro.


**O tier** é o arquivo de estudo: exporta cada segmento selado uma única vez como Parquet — formato aberto, colunar, feito para análise — com metadados Iceberg/Delta por cima. O analista estuda no lago; para provar, volta ao log. Verificado com 20 milhões de linhas.

![Raft](imagens/arq-raft.png)

**Raft** é o acordo entre três cartórios: a escrita só vale quando a maioria — dois de três — confirma ter registrado. Um prédio pode pegar fogo (ou tomar kill -9, que é a versão digital) sem a história se perder. Cada nó guarda a história inteira: é replicação, não fragmentação.

![Recuperação](imagens/arq-recuperacao.png)

**Recuperação** é levantar do tombo sem perder o fio: no boot, o servidor lê só os metadados dos segmentos — não reconstrói o mundo na RAM —, faz replay das views e o Carontes retoma a fila de onde parou. Medido com 20 milhões: 2min46s, nada perdido, nada duplicado.

Compilar para acelerar é uma frase fácil de dizer e difícil de sustentar. Antes de compilar qualquer coisa, é preciso saber onde o tempo está sendo gasto: leitura, materialização das colunas, planejamento e execução são trabalhos diferentes. Se carregar os dados do disco domina o custo, compilar o filtro não faz os dados chegarem mais depressa.

— Então o HUME acelera as consultas do servidor? — perguntou EVA.

— Essa é exatamente a pergunta que o livro não pode responder com um sim genérico.

O trio HUME tem três papéis distintos. `hume-kernel` é infraestrutura de execução colunar — buffers alinhados, vetores, vetores de seleção — e é dependência real de componentes do workspace, como o analytics e o índice de atributos: ativo transitivo, ainda que não apareça no manifesto do servidor. `hume-ir` representa expressões escalares numa forma intermediária linear em SSA, atribuição única estática: cada valor é definido uma vez, o que torna dependências e uso antes da definição fáceis de verificar. Os tipos são deliberadamente poucos — inteiro, ponto flutuante, booleano — e as operações são constantes, leitura de coluna, aritmética, comparação e lógica. Não há strings, nulos, ramificações nem agregações nessa enumeração, e o livro não vai inventá-las. `hume-sketches` guarda estruturas probabilísticas de resumo.

Antes da velocidade vem a verificação. O verificador confere numeração, uso após definição e compatibilidade de tipos. O interpretador de referência avalia a mesma representação sem otimização e serve de régua: se um passe de otimização muda o resultado, o passe está errado, por mais rápido que seja. O JIT, atrás da sua feature, usa Cranelift para gerar um filtro nativo que percorre as linhas e escreve uma máscara de sobrevivência — quais linhas ficam, quais saem — separando a decisão de seleção da cópia do conteúdo.

— E quem chama isso em produção? — perguntou EVA.

— Aí está a honestidade que o manifesto do workspace já pratica: o comentário na raiz declara que `hume-ir` e `hume-sketches` não tinham consumidor naquele snapshot, embora fossem mantidos como infraestrutura para uma especificação futura de vetorização JIT e de resumos probabilísticos. Foram, aliás, apagados numa limpeza e restaurados no mesmo dia — fato documentado no próprio código, e boa anedota porque é verdade verificável, não enfeite. Mas “sem dependentes” e “morto” não são a mesma coisa — e “implementado” e “em uso pelo servidor” também não. Consultas SQL não passam pelo JIT: o analytics usa DataFusion e Arrow e depende de `hume-kernel`; o caminho representação–JIT não está ligado ao servidor. E a exportação Parquet verificada em vinte milhões de linhas pertence ao tier, não ao HUME — não atribuir o número ao componente errado é justamente a lição deste capítulo.

Compilar tem custo inicial. Para poucas linhas, interpretar pode ser mais barato; para uma expressão reutilizada sobre muitas linhas, o custo se amortiza. Um limiar de promoção só deve ser recomendado depois de medição com os dois caminhos partindo do mesmo ponto: mesmas colunas prontas, mesmo corte, mesma expressão, custo de compilação dentro do cronômetro e equivalência das máscaras conferida, inclusive nas fronteiras — o valor igual ao limite não é maior que o limite. Kernels e máscaras, por fim, consomem memória que hoje não tem teto global coordenado entre componentes: o orçamento global de memória da issue #53 conversa também com este capítulo.

A revisão técnica desta edição examinou os manifestos, dependências declaradas e superfícies públicas dos membros do workspace na referência v4.1.0, `main` em `1d03d62`. Identificou módulos de teste e benchmarks em diversos crates: 2.505 testes contados, com extremos nomeáveis — o log com 406, o ingestor de ETL com zero, o distill com cinco, o simulador com dois. Isso é inventário e inspeção de código, não declaração de que a matriz completa foi executada. Para afirmar que todos os testes passaram, seria necessário guardar a execução efetiva da suíte do workspace, clippy e builds por feature, com ambiente e logs. Combinações de features podem ter quebras que só a compilação revela; benchmarks inventariados por nome não são medição.

— Você não quer escrever que está tudo pronto?

— Quero escrever o que consigo sustentar.

O que se sustenta, ao fim desta primeira metade, é uma lista curta e forte. Uma carga de 20.000.000 de registros concluída depois da correção dos índices em disco, com RAM do servidor entre 0,87 e 1,20 GB, sobrevivendo a encerramento forçado e a reinícios da máquina sem perda nem duplicação. Exportação Parquet/Iceberg/Delta verificada nas mesmas 20.000.000 de linhas. Grafo, auditor, forense e Raft de três nós exercitados na fila de testes — Raft atrás da sua feature, com o modo padrão continuando a ser log shipping de líder único, sem promessa de failover. Uma auditoria recursiva de cerca de 348 iterações de leitura sobre os 41 membros, em que cada achado foi testado para reproduzir antes de corrigir: cerca de 48 defeitos reproduzidos e corrigidos, quatro não reproduzidos e portanto não corrigidos, registrados como não provados.

E o que não se sustenta ainda, com o mesmo destaque: quatro grandes defeitos provados e pendentes, reunidos na issue #53 por decisão de corrigir depois da 4.1.0 — **orçamento global de memória**, **compactação de segmentos**, **autenticação de nós Raft** e **manifesto de backup assinado**, este último significando que a cópia pode provar integridade interna, mas ainda não carrega a assinatura que provaria origem a um verificador futuro. Some-se o limite registrado na mesma fila de testes: busca, grafo, SOC e agente juntos sobre os vinte milhões esgotaram a RAM no replay das views. É o tipo de frase que dá credibilidade a todas as outras. Reabrir, aliás, tem critérios por camada, como o Capítulo 8 ensinou: log verificado para qual recorte, projeção aplicada até onde, escrita disponível sob qual política, busca ainda a reconstruir. Medir abertura do processo não mede reconstrução de índice, e qualificação não termina quando os arquivos terminam de copiar — termina quando a consulta volta a responder certo.

O salto da v3 para a arquitetura v4 não está em uma lista maior de nomes. Está na separação mais explícita entre fonte canônica, projeções, índices, serviços, ferramentas e integrações — e na franqueza com que cada fronteira declara feature, modo e limite. A v4.1.0 tem mais caminhos, mais fronteiras e mais responsabilidades. Isso aumenta a capacidade do sistema — e também a obrigação de provar cada uma delas.

— A cidade está de pé — disse EVA.

— Está de pé e com as pendências escritas na porta. O rio continua passando por ela. Na segunda metade, a gente atravessa: quem é EVA quando sai da conversa, que projetos irmãos pensam em outras direções, e como se trava a guerra contra o autoengano sem transformar o livro em marcha triunfal.

O rio não esquece. Mas lembrar, como este livro inteiro tenta demonstrar, é um trabalho — com watermark, corte, feature, fsync e prova do tamanho exato da promessa.
<!-- Livro HeraclitusDB — segunda metade (fusão). Da Parte VI ao fim, numeração corrigida:
Parte VI EVA cap. 17–18 · Parte VII NeuralIA cap. 19 · Parte VIII Irmãos cap. 20–23 ·
Parte IX Guerra contra o autoengano cap. 24–26 · Epílogo · Apêndices A–D.
Base canônica: LIVRO-REESCRITO-2027.md (segunda metade renumerada e expandida).
Técnica enxertada na Parte IX: tecnica-cap16-31.md. Apêndice D: apendice-41-membros.md integral. -->

## O benchmark de vinte milhões, com método

Os números da carga merecem o ambiente junto, porque número sem método é propaganda. A carga de 20.000.000 de registros rodou numa máquina virtual pequena: Ubuntu 24.04, 4 CPUs visíveis com cota garantida menor, 7,8 GB de RAM total compartilhada entre PostgreSQL, Carontes e o servidor. Os registros entraram pelo caminho real de integração — PostgreSQL, outbox, Carontes, HeraclitusDB — gerados por script, em lotes, sem acumular tudo em memória. Antes da correção dos índices, a mesma carga estourou a memória por volta de 5,3 milhões de registros e encontrou um platô de boot em 7.341.000, com os índices residentes custando cerca de 880 bytes por registro. Depois da correção — segmentos selados em disco, grafo enxuto — a carga fechou os 20.000.000 com RAM do servidor entre 0,87 e 1,20 GB, sobrevivendo a encerramento forçado e a reinícios da máquina sem perda nem duplicação, e a exportação Parquet/Iceberg/Delta foi verificada nas mesmas 20.000.000 de linhas. São resultados medidos nesse ambiente e relatados com ele; não são reprodução por terceiros, e um leitor que queira repeti-los precisa do mesmo caminho: código na referência v4.1.0, gerador em lotes, contagem conferida nas duas pontas e verificação de perda e duplicação ao final. Igualdade de contagem, sozinha, não prova equivalência semântica da exportação — prova contagem.

Gate de execução desta edição, com data e limite: em 1º de janeiro de 2027, sobre a `main` em `1d03d62`, `cargo check` do núcleo e do Carontes passou; os testes unitários do núcleo executados passaram; já os testes de integração do Carontes que exigem PostgreSQL falharam por timeout num ambiente sem PostgreSQL instalado — registrado como não executado com sucesso, não como defeito provado nem como integração demonstrada. A matriz completa do workspace, benchmarks e HSM continuam sem execução nesta edição. Contagem de testes continua sendo inventário; execução é outra coisa, e agora o leitor sabe exatamente qual parte foi qual.

> — O manifesto prometeu — disse EVA.
> — Manifesto promete; engenharia entrega a ata do que conseguiu.

## O código, sem maquiagem

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### O platô dos 7,34 milhões, registrado no cabeçalho do módulo




 O número que o benchmark disse — e o «não» que ele disse primeiro — ficou escrito no cabeçalho do módulo que o corrigiu: antes, o índice mantinha todos os postings e o dicionário em RAM, cerca de 623 bytes por registro medidos numa carga de 20 milhões, com platô por falta de memória em 7,34 milhões numa máquina de 7,8 GB. Depois, o snapshot residente é só o segmento ativo, com teto em bytes; ao passar do teto, sela em ficheiro imutável ordenado e a RAM é libertada. Engenharia que não termina no manifesto é isto: a medição vira comentário permanente junto do código que ela condenou.

```rust
//! Segmentos selados do índice de atributos em disco (issue #49).
//!
//! Antes desta correção, o `AttrIndex` mantinha TODOS os postings e o
//! dicionário inteiro em RAM (~623 B/registro medidos numa carga de 20M;
//! platô por OOM em 7,34M numa VM de 7,8 GB, e o boot morria a reconstruir
//! os índices). Agora o snapshot residente é só o segmento ATIVO, com teto
//! em bytes: ao passar do teto, ele é selado num ficheiro imutável ordenado
//! e a RAM é libertada. Consultas fazem fan-out ativo + segmentos.
```


### Antes da velocidade, o verificador da IR




 O verificador confere as três invariantes que habilitam qualquer tier de compilação a assumir a IR válida sem revalidar: numeração densa com definição única, dominância causal (cada operando definido antes do uso) e boa-tipagem. O interpretador de referência avalia a mesma representação sem otimização e serve de régua: se um passe de otimização divergir dele, quem está errado é o passe. Compilar para acelerar só depois de saber o que se está acelerando — e de poder conferir.

```rust
///
/// 1. **Definição única + numeração densa:** `insts[i].result == i`.
/// 2. **Dominância causal:** cada operando é um valor com id `< i` (definido
///    antes na linha linear).
/// 3. **Boa-tipagem:** aritmética entre numéricos do mesmo tipo; comparações
///    numéricas → `Bool`; lógicas sobre `Bool`.
pub fn verify(f: &Function) -> Result<Vec<Ty>, IrError> {
    let mut types: Vec<Ty> = Vec::with_capacity(f.insts.len());
    for (i, inst) in f.insts.iter().enumerate() {
        let i = i as ValueId;
        if inst.result != i {
            return Err(IrError::BadNumbering {
                index: i as usize,
                result: inst.result,
            });
        }
        // Operando tem de estar definido antes (id < i).
        let operand_ty = |v: ValueId| -> Result<Ty, IrError> {
            if v >= i {
                Err(IrError::UseBeforeDef { at: i, used: v })
```
