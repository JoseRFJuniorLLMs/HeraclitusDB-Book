# As views: lembrar sem tomar o lugar da história

> “Só o que não cessa de causar dor permanece na memória.”
> — Friedrich Nietzsche, *Genealogia da Moral* (1887), segunda dissertação, § 3



O log sozinho não responde com eficiência a todas as perguntas. Por isso a v4 organiza projeções derivadas. `heraclitus-views` define o contrato de view, replay determinístico, watermark e checkpoint. Um checkpoint acelera o arranque; não se torna a fonte de verdade. Se ele faltar, a view pode ser reconstruída por replay.

> — O checkpoint lembra de tudo — disse EVA.
> — Lembra do resultado. Se perguntarem como chegou lá, ele aponta para o log e sai de fininho.

![Busca híbrida](imagens/arq-busca-hibrida.png)

![Views](imagens/arq-views.png)

“Fusion Optimizer”, “Reciprocal Rank Fusion (RRF)” e “Re-ranking com Cross-Encoders” foram os ensaios onde eu briguei com a ideia de um sinal só mandando na busca. As views deste capítulo são essa briga depois que ela virou arquitetura.

## Termos deste capítulo, sem sair do livro

> **reducer** — Estado mais entrada produz próximo estado, evento a evento.

> **determinismo** — Mesmas entradas e condições declaradas, mesmo resultado.

> **materialização** — Resultado derivado guardado para consulta, com vínculo à entrada e à regra.

> **snapshot** — Estado fotografado num corte; íntegro pode estar velho.

> **fan-out** — Consulta espalhada pelas partes, juntando as respostas.

> **adjacência (grafo)** — Quem está ligado a quem num grafo; no livro, as ligações causais derivadas dos pais declarados.

> **índice textual / postings** — Da palavra para os documentos: listas de ocorrências pontuadas por BM25.

> **bitmap** — Mapa de bits para filtrar candidatos rapidamente antes do cálculo caro.

> **ACT-R (ativação)** — Ordenação da memória pelo uso recente/frequente, inspirada na teoria cognitiva ACT-R; acessibilidade não é correção.

> **fusão por posição recíproca (RRF)** — Fundir listas pela colocação (1/(60+posição)), não somando pontuações incompatíveis.

> **cross-encoder / re-ranking** — Reordenar candidatos com leitura conjunta de pergunta e documento; critério novo, versão nova.

> **causalidade / pais** — Dependências declaradas entre episódios; proximidade no tempo não é causa.


**O que é uma view?** Uma fotografia revelada a partir do negativo. O log é o negativo: guarda tudo, mas não é prático de consultar. A view é a foto: o estado atual organizado para responder rápido — quem é quem (atributos), busca por texto, ligações de grafo. **A regra de ouro**: foto rasgada se revela de novo; negativo, nunca se joga fora. Se uma view corromper, apaga-se e reconstrói-se relendo o log (o replay). É por isso que views podem ser rápidas e até errar temporariamente, mas o log não pode.

Guardar acontecimentos não elimina a regra que calcula o efeito deles. Uma projeção é uma interpretação aplicada a uma sequência: começa vazia, lê o protocolo, aplica a retificação, registra a aprovação com a sua referência, acrescenta a decisão e as suas entradas. Mudar a interpretação muda a resposta sem mudar os eventos — por isso o resultado importante carrega o recorte dos dados e a versão da regra. **Replay** é reaplicar eventos para reconstruir; **reducer** é a função estado mais entrada produzindo o próximo estado; **determinismo** é mesmas entradas e condições declaradas produzirem o mesmo resultado. Consultar um serviço externo mutável durante a redução introduz uma dependência que precisa ser registrada ou eliminada: a internet não acorda com a mesma resposta seis meses depois. E reexecutar um modelo de linguagem sobre entradas antigas não garante repetir a saída; preservar a saída registrada é o que explica o que aconteceu. Não se transfere a garantia de uma camada para outra.

A ficha sobre a pasta responde depressa — e pode responder errado quando a retificação chega e ela ainda diz o anterior. Materializar é conservar um resultado derivado como estrutura consultável; a engenharia está em manter a ligação entre resultado, sequência de entrada e regra que o produziu. Sem esse vínculo, reconstruir gera um valor correto agora e não explica o que foi mostrado ontem. **Watermark** é o marcador de progresso segundo o contrato do componente; **cache** guarda para reutilizar sob chaves, versões e invalidação. Defasagem mede-se em posições ou tempo, mas o impacto depende do conteúdo: omitir uma retificação não é omitir uma observação sem efeito.

No código, o contrato de view define o ciclo de vida — aplicar eventos, informar o maior LSN aplicado, recuperar estado — e um registro coordena as views. O detalhe que ensina mais do que qualquer promessa genérica é o do marcador órfão: um arquivo de watermarks pode anunciar progresso alto ao lado de uma projeção vazia, e confiar nessa promessa sem estado faria a recuperação pular justamente os eventos necessários. A regra implementada é a inversa: sem snapshot válido, o replay parte do início aplicável; com snapshot, o marcador dele prevalece sobre o arquivo divergente. O velocímetro não convence ninguém de que o carro chegou. Os checkpoints, na 4.1.0, ganharam formato com magic, versão e CRC verificado em streaming antes de descodificar — antes, leitura crua inteira para RAM, com pico duplicado no arranque. Reconstruir vinte milhões de registros é operação com orçamento, não gesto trivial; checkpoints e segmentos selados existem porque replay total não escala como rotina.

Reconstruir exige procedimento: identificar projeção e versão, conferir entradas e integridade, escolher corte, reconstruir em separado, verificar invariantes e amostras antes de promover, publicar com a posição verdadeira e aplicar a cauda coordenando a troca com as consultas. Contagem de linhas não verifica conteúdo — duas projeções do mesmo tamanho podem diferir em tudo que importa; amostras úteis incluem retificação antes e depois da aprovação, que exercitam regras distintas. Evento examinado sem alterar a representação também avança o progresso: contar linhas e medir watermark são medidas diferentes, e uma view que ignora certos eventos não está atrasada para sempre. Replay não executa efeitos: notificação, pagamento e comando são operações com identidade e controle próprios; reaplicar a história para construir uma tela nova não pode reenviar avisos antigos. Eventos antigos evoluem sem reescrever a origem: campo que passou a ser obrigatório não nasce preenchido no passado, e a adaptação na leitura preserva o significado possível e explicita o que falta.

A memtable guarda a cauda acima do watermark para garantir ler a própria escrita. Quando um agente grava e consulta em seguida, a consulta precisa combinar a cauda em memória com os resultados já materializados, deduplicando por LSN. Essa é uma propriedade de consistência, não um detalhe cosmético de cache. Ler a própria escrita é contrato, não telepatia: aguardar a projeção, consultar superfície que já observa a confirmação, exigir posição mínima ou informar que o painel está em atualização. Quando duas projeções compõem uma resposta, o corte compartilhado é o que ambas sustentam; usar o maior marcador produz falsa impressão de atualização completa.

Os índices têm papéis diferentes, e aqui a v4.1.0 mudou de forma decisiva: **índices em disco**. O índice de atributos resolve campo e valor para LSNs e sela segmentos imutáveis em disco, com bloom, índice esparso e CRC do ficheiro; em RAM ficam cabeçalho, esparsos e bloom, e a consulta faz fan-out pelos segmentos. O índice de grafo mantém adjacência causal a partir dos pais declarados, proveniência e estruturas temporais — e perdeu o índice de propriedades duplicado que repetia o de atributos. O índice textual usa BM25, postings comprimidos e saltos; o vetorial implementa HNSW dentro do próprio crate, com a métrica de produto e filtros por bitmap; a ativação inspirada em ACT-R acrescenta outra forma de ordenar memória. Busca textual, vetorial, ativação e fusão vivem atrás da feature `search`: a edição de núcleo não os inclui, e falar de memória adaptativa como se estivesse sempre ligada esconde uma distinção operacional.

— Por que tantos índices? — perguntou EVA.

— Porque as perguntas são diferentes. Mas nenhum deles ganha o direito de se chamar verdade.

A própria história do índice de grafo mostra o custo de duplicar responsabilidades. Antes da correção, os índices viviam em RAM, a cerca de 880 bytes por registro, e uma carga rumo a vinte milhões estourou a memória por volta de 7,34 milhões de registros. Removida a duplicação — o grafo caiu para cerca de 35 bytes por registro sem pais — e selados os segmentos de atributos em disco, a carga completou os 20.000.000 de registros com RAM do servidor entre 0,87 e 1,20 GB, sobrevivendo a encerramento forçado e a reinícios sem perda nem duplicação. A lição não foi “adicionar mais RAM”; foi remover a duplicação, selar em disco e atribuir uma única responsabilidade a cada estrutura. Registre-se a divergência honesta: o README da própria 4.1.0 ainda dizia não manter índices em disco — frase vencida pelo código da mesma release. O livro segue o código; o README deve ser corrigido.

Uma memória que aprende muda as respostas. Isso é o objetivo — e é também o problema de quem precisa explicar a recomendação de segunda-feira com a busca de sexta. Um vetor é uma representação produzida por um método ou modelo, numa versão, com uma normalização. Dois documentos próximos no espaço vetorial são candidatos a leitura, não parentes administrativos. Similaridade ajuda a procurar; dependência declarada identifica a entrada usada numa decisão. Transformar vizinhança matemática em parentesco seria deixar a geometria assinar o despacho.

— E quando a memória “esquece”? — perguntou EVA.

— Perguntamos o que saiu: a ficha de localização ou a única cópia do documento? Remover uma representação do índice ativo e perder o acontecimento canônico são operações diferentes. Nome bonito — esquecimento, sono, consolidação — não é contrato. Entradas, saídas, efeitos persistidos e reversibilidade é que são.

Texto, vetores e relações enxergam coisas diferentes. O índice textual pontua termos por frequência, raridade no corpus e tamanho do documento — e uma palavra muito rara pode ser só um erro de digitação: raridade distingue textos, não garante que distinguimos o texto certo. A busca vetorial aproxima representações de um modelo, numa versão; HNSW navega essa aproximação trocando custo e cobertura, sem garantia de encontrar todos os relevantes. O grafo segue vínculos modelados, que podem levar à retificação sem repetir as palavras da pergunta — ou ao processo errado, se o vínculo foi modelado mal. Nenhum canal, nem a soma deles, certifica que o documento é verdadeiro ou basta para autorizar a aprovação. Localizar e conferir são dois trabalhos.

Somar pontuação textual com distância vetorial é somar quilômetros com notas de restaurante. A fusão por posição recíproca combina listas pela classificação: no código, a constante vale 60 e a primeira posição contribui 1/61; segundo no texto e terceiro no vetor soma 1/62 mais 1/63, superando neste exemplo quem só aparece em primeiro num canal. Acordo entre canais é sinal, não teorema. Duplicata dentro do canal conta uma vez — imprimir a mesma ata dez vezes não cria dez decisões — e o desempate determinístico torna a ordem reproduzível. O reranqueamento aplica outro critério, com sinais que também são regras e se versionam quando influenciam decisão reproduzível. Feedback de recuperação volta ao log como evento, para retreino offline — registrar o que foi lido, outra vez. Relevância é uma pontuação calculada, não uma garantia de verdade.

As dependências declaradas merecem o mesmo cuidado. Uma seta sem legenda não explica nada. Os pais de um episódio são referências explícitas aos antecedentes declarados, e o índice de grafo deriva adjacências nas duas direções: dos pais para os filhos, para saber o que uma correção pode afetar; dos filhos para os pais, para explicar o que sustentou uma decisão. Proximidade temporal, similaridade de conteúdo e dependência declarada são três relações que não se implicam. Pais vazios também não são resposta única: acontecimento inicial, fonte externa ou integração que não capturou relações. A travessia tem fronteira declarada — profundidade — e resposta curta pode resultar do limite, não da inexistência. Referência não resolvida continua visível, com seu estado; apagá-la para deixar o grafo limpo eliminaria informação sobre o limite da reconstrução. A pergunta “o que levou a esta decisão?” é superfície de produto na v4, com proveniência e cadeia causal mínima — sem prometer que isso prova causa física. Completude é requisito próprio, distinto de integridade: todos os arquivos entregues podem estar corretos e ainda faltar a folha relevante.

E os cortes temporais atravessam tudo isso. Depende de qual ontem: a retificação chega depois da aprovação e declara validade anterior. Uma pergunta procura o que estava registrado quando aprovaram; outra, qual beneficiária deve valer para aquela data depois da correção. `AS OF LSN n` observa LSN menor que `n`; `VALID AT` filtra validade; há ainda histórico de versões de documento. O corte precisa chegar a cada caminho usado — atributo, grafo e texto não podem ignorar o limite e usar o estado mais recente, ou o resultado mistura períodos. Recuperar no corte correto é onde a multimodalidade encontra a história: usar candidatos de hoje e retirar a retificação da resposta final não reproduz o ranking antigo, porque o documento futuro já deslocou outros candidatos. Uma resposta de auditoria informa o corte de conhecimento, a seleção de validade e a identidade da regra que consolidou o estado. Registro ausente, projeção incompleta e filtro errado produzem vazios parecidos com causas diferentes.

— Então lembrar é um trabalho, não um dom — disse EVA.

— É um trabalho derivado, com watermark, corte e custo. A história é o que fica quando o trabalho é refeito.

> — Lembrar sem tomar o lugar — disse EVA.
> — É a definição de view e, desconfio, de boa companhia.

## O código, sem maquiagem

> “O que não me mata torna-me mais forte.” — *Crepúsculo dos ídolos*
> — Friedrich Nietzsche

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### O contrato `View`: determinismo, watermark, checkpoint, restore




 O trait inteiro é a tese do capítulo em assinatura: aplicar um evento tem de ser determinístico em (LSN, evento); cada view declara o seu watermark, o maior LSN aplicado; checkpoint é opcional e restore devolve se o estado derivado foi mesmo restaurado. Sem esse par, confiar no watermark persistido esvaziaria a view no restart — o registry força replay desde 0 quando o restore não acontece. Lembrar, aqui, é um trabalho com corte declarado.

```rust
pub trait View: Send + Sync {
    fn name(&self) -> &str;
    /// Apply one event. MUST be deterministic in (lsn, event).
    fn apply(&mut self, lsn: Lsn, event: &Episode);
    /// Highest LSN applied.
    fn watermark(&self) -> Lsn;
    /// Persist derived state (optional; views may be RAM-only).
    fn checkpoint(&self, _dir: &Path) -> Result<(), HeraclitusError> {
        Ok(())
    }
    /// Restaura o estado derivado persistido por [`checkpoint`](View::checkpoint).
    /// Devolve `true` se restaurou (o watermark persistido passa a ser válido) ou
    /// `false` (default) se a view nasce vazia — nesse caso o registry FORÇA o
    /// replay desde 0 para não perder `(0, watermark]`. Sem este par
    /// checkpoint+restore, confiar no watermark persistido esvazia a view no restart.
    fn restore(&mut self, _dir: &Path) -> Result<bool, HeraclitusError> {
        Ok(false)
    }
```


### Watermark ilegível custa um rebuild, não o arranque




 As watermarks são estado derivado — dizem só até onde as views já foram materializadas — e perdê-las custa um rebuild, lento mas correto. O defeito que o comentário registra era a assimetria: ficheiro ausente arrancava, checkpoint corrompido degradava, mas um JSON malformado propagava o erro e o servidor não abria, exigindo apagar à mão um ficheiro reconstruível. A correção trata os três casos como o mesmo caso: derivado ilegível reconstrói.

```rust
        // Um `watermarks.json` ilegível NÃO pode matar o arranque. As
        // watermarks são estado derivado — dizem só até onde as views já foram
        // materializadas — e perdê-las custa um rebuild, que é lento mas
        // correcto. A assimetria era o defeito: o ficheiro ausente dava mapa
        // vazio e arrancava, um checkpoint corrompido degradava para rebuild,
        // mas um JSON malformado propagava o erro e o servidor não abria de
        // todo, exigindo intervenção manual para apagar um ficheiro
        // reconstruível.
        let watermarks = match std::fs::read_to_string(&wm_path) {
            Ok(raw) => match serde_json::from_str(&raw) {
                Ok(mapa) => mapa,
                Err(error) => {
                    tracing::warn!(
                        error = %error,
                        path = %wm_path.display(),
                        "watermarks.json ilegível; as views vão ser reconstruídas do LSN 0"
                    );
                    HashMap::new()
```
