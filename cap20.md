# NietzscheDB, o irmão que pensa em outra direção

<h2 class="parte-divisoria">Parte VIII — Os irmãos e os projetos que ainda vêm</h2>

> “É preciso ainda ter caos dentro de si para dar à luz uma estrela dançante.”
> — Friedrich Nietzsche, *Assim Falou Zaratustra* (1883–1885), Prólogo, § 5

![Memória cognitiva com proveniência](imagens/cap29-fluxo.png)


*Carimbo de versão: descrição de NietzscheDB conforme o estado conhecido em 1º de janeiro de 2027; projetos de ecossistema mudam mais rápido que este livro.*


— Você está criticando o NietzscheDB porque ele compete com o seu banco? — perguntou EVA.
— Estou criticando porque é meu irmão. Concorrente a gente ignora; irmão a gente lê até o fim.

NietzscheDB é um projeto existente, com repositório e releases. Seu README o apresenta como banco de grafos multi-manifold para AGI, escrito em Rust, com perspectivas geométricas Poincaré, Klein, Minkowski e Riemann, busca vetorial, mecanismos cognitivos, evolução de parâmetros, visualização e ciclos de memória. É o irmão mais velho em ambição e o mais distante em temperamento. Onde o HeraclitusDB pergunta pelo registro, o NietzscheDB pergunta pela relação.

“Minkowski Spacetime em Bancos de Dados”, “Galáxias Semânticas Hiperbólicas”, “HeraclitusDB e as Distâncias Unitárias de Erdős”, “NietzscheDB — O Banco de Dados que Dobrou o Espaço para Pensar Melhor” e “Generalização Multi-Manifold” foram o laboratório onde geometria deixou de ser metáfora para mim, antes de virar código.

NietzscheDB pergunta: como representar, relacionar e explorar conhecimento? Como permitir que uma memória semântica encontre padrões, organize abstrações e proponha novas relações? São perguntas legítimas e difíceis. Um sistema que só preserva eventos, sem nunca propor o que eles significam juntos, entrega ao usuário uma história íntegra e muda. Um sistema que só propõe significados, sem preservar de onde eles vieram, entrega uma interpretação fluente e órfã. A família de projetos existe porque nenhuma das duas metades, sozinha, basta — e porque misturá-las sem fronteira produz o pior dos dois mundos: hipótese com aparência de fato.

HeraclitusDB pergunta outra coisa: o que foi registrado, em qual sequência, com qual integridade, e como reconstruir o estado sem confundir projeção com fonte canônica?

— O irmão quer que a memória pense — disse EVA.

— E eu quero que a memória possa testemunhar.

NietzscheDB é um irmão intelectual, mas também um rival de ideias. A crítica precisa ser real. Um livro que só elogia os projetos do próprio autor é um folheto com capítulos. A crítica a seguir é a que o HeraclitusDB, como desenho, faz ao NietzscheDB, como desenho — e ela volta, no fim, contra o próprio HeraclitusDB, porque régua que só mede o vizinho não é régua, é arma.

## A crítica de HeraclitusDB ao NietzscheDB

> “A interpretação dos sonhos é a via régia para o conhecimento do inconsciente.” — *A interpretação dos sonhos*
> — Sigmund Freud

**1. Geometria não é prova de causalidade.** Uma representação Minkowski pode modelar relações temporais segundo premissas definidas; não prova, sozinha, causalidade (dependências declaradas entre episódios; proximidade no tempo não é causa) no mundo. Uma distância hiperbólica pode representar hierarquia; não demonstra que a hierarquia corresponde à verdade do domínio. A geometria é ferramenta, não certificado epistemológico. Cada manifold carrega premissas sobre a forma do espaço de relações; quando a premissa não corresponde ao domínio, o sistema não erra de forma aleatória — erra de forma estruturada, com números precisos e conclusões tortas. Precisão do cálculo não é correção do modelo.

**2. Score não é conhecimento.** Métricas de coerência, cobertura, novidade ou energia podem ser úteis, mas um sistema pode otimizar o indicador e piorar uma propriedade que não foi medida. Toda evolução autônoma precisa declarar objetivo, limites, dados, política, critérios de aceitação e reversão. Um ciclo de memória que reconsolida o que aumenta a coerência interna pode estar, silenciosamente, apagando justamente a contradição que era o sinal mais importante dos dados. O mundo não é obrigado a ser coerente com a nossa função de energia.

**3. Autoevolução precisa de trilha.** Mutação de grafo, reconsolidação, ciclo de sono, daemon e evolução de parâmetros precisam deixar evidência reproduzível: qual hipótese foi proposta, por quem, com qual contexto, qual métrica mudou e por que a mudança foi aceita. Sem trilha, um sistema que evolui é um sistema que muda de opinião sem poder explicar a decisão antiga — e explicar a decisão antiga é, muitas vezes, a única coisa que uma auditoria pede. A memória pode mudar; o registro de que ela mudou, quando e por quê, não pode mudar junto.

**4. Amplitude não é maturidade.** Muitos crates, geometrias, APIs e módulos não demonstram, por si só, qualificação de produção. O estado precisa ser separado em implementado, testado, medido, qualificado e planejado. Esta crítica, note-se, é a que o capítulo das fichas aplica ao próprio HeraclitusDB, membro por membro, incluindo os dois membros sem consumidor declarados no manifesto. Amplitude é uma aposta sobre o futuro; maturidade é uma afirmação sobre o passado recente, sustentada por evidência. Confundir as duas é vender a aposta como se fosse o histórico.

**5. Memória semântica não substitui memória probatória.** Uma busca vetorial pode encontrar conteúdo parecido; isso não é o mesmo que recuperar o registro original. Um grafo pode sugerir uma relação; isso não prova que a relação foi registrada. Uma resposta plausível não é uma cadeia de custódia. O exemplo mínimo: uma memória cognitiva encontra um processo parecido e devolve uma pontuação de 0,92. Há semelhança de nome e nenhum documento demonstrando que se trata da mesma pessoa. Aproveitar essa capacidade sem transformar aproximação em acontecimento confirmado é o problema inteiro da fronteira entre os dois irmãos — e ele começa declarando o estatuto do desenho: a ponte entre o HeraclitusDB e o NietzscheDB é arquitetura proposta, não integração pronta e homologada. As perguntas de engenharia vêm primeiro; o tráfego real ainda precisaria ser construído e testado.

O contrato dessa ponte futura pode, porém, ser enunciado desde já, porque é ele que impede a hipótese de virar fato no caminho. O que deve ser canônico é o acontecimento aceito pelo sistema, com identidade e contexto: recepção de documento, chamada de ferramenta, autorização, resultado observado. Também pode ser canônico que um modelo produziu determinada inferência — mas aí o acontecimento preservado é a produção da inferência, não a confirmação do conteúdo dela. A sugestão de que dois processos pertencem à mesma operação entra como hipótese com fontes, versão, contexto e pontuação declarada. Se a investigação confirmar, refutar ou mantiver a incerteza, isso será um novo evento. O histórico não finge que a conclusão posterior já era conhecida desde o começo, e a memória pode mudar de opinião na semana seguinte sem que precisemos pedir a ela que volte a acreditar no que acreditava para explicar a decisão antiga.

Também é preciso separar três classes de derivação que costumam dividir a mesma palavra. Projeção determinística aplica função definida aos eventos de uma fronteira e pode exigir o mesmo resultado com as mesmas entradas e versão — é o contrato das views do HeraclitusDB, sem relógio de parede nem aleatoriedade não controlada. Índice aproximado organiza a busca e pode depender de parâmetros e ordem de construção. Inferência probabilística depende ainda de modelo, amostragem, serviços e contexto. Refazer uma conta, reconstruir um catálogo e gerar outra sugestão pedem critérios diferentes; usar a mesma palavra para os três poupa uma linha no desenho e cria uma semana de discussão na recuperação. Guardar os prompts não garante a mesma resposta depois — o provedor pode trocar o modelo ou deixar de existir —, por isso a saída histórica observada é conservada, e uma nova execução serve para comparar interpretações, não para substituir o que o sistema efetivamente produziu.

O contrato de consumo declara até onde a memória leu, conserva identificadores de origem e versão do pipeline, e é idempotente: ouvir a mesma retificação duas vezes não cria outro documento nem reforça artificialmente a relação — repetição não é testemunha independente, também para o algoritmo. O retorno não aponta direto para execução; passa por evidência e política, porque capacidade pertence ao principal (identidade verificada a quem a política se aplica) e à política, não à posição de um nó no espaço vetorial. Cada sugestão carrega proveniência suficiente para ser conferida afirmação por afirmação: referências anexadas ao fim de um resumo não garantem apoio a cada frase dele. E a pontuação precisa dizer o que mede — distância, similaridade, probabilidade calibrada ou medida interna — porque número alto não faz aparecer o documento ausente. A avaliação separa recuperação de uso: encontrar o documento entre os dez primeiros não demonstra que a resposta final o interpretou corretamente, e a bancada precisa dos casos difíceis — versões do mesmo documento, nomes próximos, textos que mencionam aprovação sem concedê-la — ou a busca tira nota excelente justamente por nunca enfrentar a dificuldade que motivou sua adoção. Isolamento é testado no caminho, não na tela: filtrar a lista final pode ser tarde demais se vizinhança, métricas ou contexto já expuseram dados de outro tenant (inquilino isolado no sistema compartilhado; isolamento se testa no caminho inteiro). Se o componente cognitivo parar, a operação degrada de forma explícita — busca estruturada, investigação manual, autonomia reduzida — sem que a falta da peça transforme regra de aprovação em autorização automática. Nada disso está implementado como ponte entre os dois sistemas; é o contrato que uma ponte futura teria de satisfazer, enunciado aqui para que ninguém a construa ao contrário.

**6. A filosofia não valida o código.** Nietzsche inspira nomes e metáforas. Não prova que uma função de energia melhora a memória. Heráclito inspira o log. Não prova que o log é íntegro. A literatura pode fazer perguntas melhores; os testes precisam responder às perguntas técnicas.

— Você está criticando o NietzscheDB porque é meu concorrente? — perguntou EVA.

— Estou criticando porque é meu. Se eu não puder apontar seus riscos, vou transformar o projeto em religião.

E a crítica precisa ser simétrica: HeraclitusDB também pode confundir integridade com verdade, log com imutabilidade absoluta e especificação com capacidade pronta. Um histórico append-only pode preservar com perfeição uma história incompleta: o que nunca foi registrado não aparece, e a ausência não vem marcada como ausência. A régua deve ser a mesma para os dois irmãos, ou não é régua.

— Semelhança de 0,92 — disse EVA.
— Semelhança não é identidade, nem com duas casas decimais de confiança.

## O código, sem maquiagem

> “O ego não é senhor em sua própria casa.”
> — Sigmund Freud

Trechos do HeraclitusDB v4.1.0, recortados do repositório, com os cortes marcados onde acontecem — o restante mora no código, inteiro, para conferência.

### A geometria, do lado Heraclitus, é uma assinatura declarada

 Do lado do HeraclitusDB, a geometria também existe — e é uma struct pequena e declarada: dimensões hiperbólica, esférica e euclidiana, curvaturas com sinal convencionado e três pesos. Nada aqui «descobre» a estrutura do conhecimento; é uma assinatura aprendida ou configurada, com parâmetros que podem ser inspecionados, versionados e contestados. A crítica ao irmão não é à geometria: é a tratar distância como prova de causalidade, score como conhecimento.

```rust
/// The learned signature of the product manifold.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Signature {
    pub a: usize,
    pub b: usize,
    pub c: usize,
    /// Hyperbolic curvature, k1 < 0 (we store |k1| as `c1 > 0`).
    pub k1: f64,
    /// Spherical curvature, k2 > 0.
    pub k2: f64,
    pub weights: [f64; 3],
}
```

### Proveniência e bitemporalidade no registro, não na busca

 O que a memória probatória guarda no próprio registro é o que uma busca vetorial não pode reconstruir depois: os pais causais, arestas explícitas de proveniência entre episódios, e o intervalo de validade no mundo, distinto do relógio de quando foi gravado. Uma busca pode encontrar conteúdo parecido; isso não é recuperar o registro original, com a sua origem e o seu tempo de validade declarados. É a diferença entre a memória que pensa e a memória que pode testemunhar.

```rust
    // … (início da struct omitido)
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
