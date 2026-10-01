# Prove invariantes antes de confiar neles com Lean 4

O processo sintético `P-2026-001` já atravessou falhas de gravação, provas de inclusão, consultas históricas, consenso e políticas de autorização. Em cada etapa, testes ajudam a descobrir regressões e experimentos ajudam a medir comportamento. Ainda resta uma pergunta diferente: **podemos expressar algumas dessas garantias como proposições matemáticas e fazer uma máquina verificar a prova?**

Essa pergunta não substitui testes. Ela muda o tipo de evidência. Um teste executa casos escolhidos e observa resultados. Uma prova formal parte de definições e hipóteses explícitas e demonstra uma propriedade para todos os valores cobertos pelo modelo. O ganho é grande justamente quando o contrato é pequeno e crítico: um evento anexado não deve reescrever o prefixo anterior; uma consulta `AS OF LSN k` não deve enxergar eventos com `lsn >= k`; uma decisão `DENY` não deve produzir efeito no destino modelado.

Este capítulo usa **Lean 4** como ferramenta didática para transformar alguns invariantes do HeraclitusDB em proposições verificáveis. Lean é um provador interativo de teoremas e uma linguagem de programação baseada em teoria de tipos dependentes. Seu núcleo lógico verifica termos de prova produzidos manualmente ou com ajuda de automação. O objetivo aqui não é formalizar todo o HeraclitusDB. É aprender a separar quatro camadas que, em engenharia de sistemas críticos, não deveriam ser confundidas:

1. o requisito que desejamos;
2. o modelo matemático que representa esse requisito;
3. a prova do modelo;
4. a ligação entre o modelo e a implementação Rust que realmente executa.

A quarta camada é a mais traiçoeira. Uma prova impecável de um modelo inadequado continua sendo uma prova impecável da coisa errada.

## Leonardo de Moura e a ideia de tornar a prova executável

Leonardo de Moura iniciou o projeto Lean em 2013, quando trabalhava na Microsoft Research. O projeto foi concebido para combinar um pequeno núcleo lógico, no qual a confiança precisa se concentrar, com mecanismos de automação capazes de tornar a formalização praticável. Lean 4 preserva essa ideia e também funciona como linguagem de programação extensível.

Na prática, escrevemos definições, proposições e provas. O elaborador ajuda a transformar a expressão amigável ao usuário em termos do núcleo. O kernel verifica se o termo possui o tipo esperado. Para uma proposição `P`, produzir um termo do tipo `P` corresponde a apresentar uma prova de `P`.

Essa visão é útil para o HeraclitusDB porque muitas de suas frases de projeto já têm a forma de invariantes:

- o histórico cresce por acréscimo;
- o passado observado por um corte não contém o futuro;
- uma projeção determinística reproduz o mesmo resultado para a mesma entrada;
- uma autorização vinculada a determinados argumentos não deve autorizar argumentos diferentes;
- uma negação no ponto de enforcement não deve aumentar o contador de efeitos no sistema protegido.

Testes continuam necessários para verificar integração, serialização, concorrência, sistema operacional, rede e hardware. Lean entra onde podemos reduzir uma garantia a um contrato matemático preciso.

Referência histórica e técnica: [Lean Language Reference — Introduction](https://lean-lang.org/doc/reference/latest/Introduction/), acesso em 1 out. 2026.

## Proposição, tipo, prova e kernel

Considere uma afirmação simples: depois de anexar um evento a uma lista, a lista antiga continua sendo um prefixo da nova. Podemos modelar o evento sem qualquer detalhe criptográfico:

```lean
structure Evento where
  lsn : Nat
  payload : String

def anexar (historico : List Evento) (e : Evento) : List Evento :=
  historico ++ [e]
```

Agora escrevemos uma propriedade que não depende de exemplos específicos:

```lean
theorem anexar_preserva_passado
    (h : List Evento) (e : Evento) :
    ∃ sufixo, anexar h e = h ++ sufixo := by
  refine ⟨[e], ?_⟩
  rfl
```

O teorema não sabe nada sobre HRKL, BLAKE3 ou disco. Ele demonstra uma propriedade da função `anexar` definida no modelo. Isso já é útil, porque obriga o texto do requisito a assumir uma forma sem ambiguidade. Também revela seu limite: ainda não provamos que o caminho real de escrita do HeraclitusDB é refinamento dessa função.

A documentação oficial de Lean descreve essa abordagem por meio de proposições como tipos e provas como termos. Lean é baseado em uma forma de teoria de tipos dependentes, suficientemente expressiva para especificações matemáticas e de software.

Referências: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/) e [Dependent Type Theory](https://lean-lang.org/theorem_proving_in_lean4/Dependent-Type-Theory/), acesso em 1 out. 2026.

## Transforme append-only em uma propriedade pequena

A expressão **append-only** é fácil de repetir e difícil de usar como requisito se não dissermos exatamente qual camada ela descreve. Um sistema pode preservar eventos logicamente e ainda reorganizar arquivos físicos. Pode compactar representações sem alterar a sequência canônica. Pode criar índices mutáveis derivados de um log imutável.

No modelo Lean acima, a propriedade é estreita: `anexar h e` conserva `h` como parte inicial do resultado. Isso não prova persistência, sincronização nem impossibilidade de adulteração no armazenamento físico. Prova apenas que a transição abstrata não remove nem modifica os eventos anteriores.

Podemos acrescentar uma identidade lógica simplificada:

```lean
def proximoLSN (h : List Evento) : Nat :=
  h.length

def novoEvento (h : List Evento) (texto : String) : Evento :=
  { lsn := proximoLSN h, payload := texto }

theorem lsn_do_novo_evento (h : List Evento) (s : String) :
    (novoEvento h s).lsn = h.length := by
  rfl
```

O exemplo ensina uma disciplina importante. O modelo não deve copiar detalhes acidentais da implementação só para parecer realista. Ele deve preservar o que é necessário à propriedade estudada. Depois, uma relação de refinamento precisa mostrar que os estados concretos correspondem aos abstratos.

No HeraclitusDB real, o LSN não deve ser reduzido a comprimento de lista. O exemplo apenas cria um universo mínimo em que podemos raciocinar sobre ordem de anexação.

## Prove que o futuro não aparece em uma consulta ao passado

O manuscrito adota para a implementação consultada a convenção de corte `AS OF LSN k` como exclusiva: a consulta observa eventos com `lsn < k`. Essa fronteira é excelente para formalização porque um erro de `<` versus `<=` muda o resultado e pode passar despercebido em uma revisão superficial.

Representamos a regra:

```lean
def visivelAntesDe (corte : Nat) (e : Evento) : Prop :=
  e.lsn < corte

theorem futuro_fica_fora
    (corte : Nat) (e : Evento)
    (h : corte ≤ e.lsn) :
    ¬ visivelAntesDe corte e := by
  exact Nat.not_lt.mpr h
```

A afirmação pode ser lida em português: se o LSN do evento é maior ou igual ao corte, ele não é visível nessa consulta. O teorema é pequeno, mas toca uma das propriedades mais importantes de reconstrução temporal do livro.

O passo seguinte seria modelar uma função que filtra o histórico inteiro e demonstrar que todos os elementos do resultado satisfazem `lsn < corte`. Depois poderíamos provar propriedades sobre composição de projeções e watermarks.

O ganho não é substituir os testes de `backend.rs`. É criar uma especificação suficientemente precisa para que os testes possam ser derivados dela e para que revisões futuras saibam qual desigualdade é parte do contrato.

## Replay determinístico precisa de hipóteses explícitas

Dizer que replay é determinístico só é verdadeiro se a função de transição também for determinística e se seus resultados não dependerem de relógio, aleatoriedade, rede ou estado externo não representado.

Um modelo mínimo pode tratar a projeção como uma função pura:

```lean
def reduzir (estado : Nat) (e : Evento) : Nat :=
  estado + e.payload.length

def replay (inicial : Nat) (eventos : List Evento) : Nat :=
  eventos.foldl reduzir inicial

theorem mesmo_replay_mesma_entrada
    (s : Nat) (eventos : List Evento) :
    replay s eventos = replay s eventos := by
  rfl
```

Esse primeiro teorema é deliberadamente trivial. Sua função pedagógica é mostrar que a dificuldade não está na sintaxe da prova, mas em definir corretamente o que entra no estado e na função de transição.

Uma formalização séria avançaria para propriedades como equivalência entre replay integral e replay a partir de um checkpoint válido, ou independência de efeitos externos. Se a projeção consulta a hora atual durante a reconstrução, o modelo precisa incluir essa entrada ou o determinismo declarado não corresponde ao programa real.

Formalização boa frequentemente começa eliminando adjetivos. Em vez de “replay sempre determinístico”, escrevemos “para mesma sequência, mesmo estado inicial, mesma versão do reducer e mesmas entradas explícitas, o estado final é igual”.

## Prova de Merkle e prova formal respondem a perguntas diferentes

Uma prova de inclusão de Merkle e uma prova em Lean usam a palavra prova, mas demonstram coisas diferentes.

A prova Merkle relaciona uma folha a uma raiz sob um algoritmo e uma referência de confiança. Ela ajuda a responder se determinado compromisso participa de uma estrutura comprometida. Lean pode ser usado para demonstrar propriedades do **algoritmo abstrato de verificação**, por exemplo: se o verificador aceita uma prova bem formada sob determinadas hipóteses, então a relação de inclusão definida pelo modelo é satisfeita.

Isso não elimina premissas criptográficas. Um teorema sobre a estrutura de árvore não demonstra, sozinho, resistência real a colisões de BLAKE3. Também não prova autenticidade da raiz, autoria humana, legitimidade administrativa ou verdade do documento.

O livro ganha clareza quando essas camadas ficam lado a lado:

```text
conteudo
   ↓ hash
folha
   ↓ caminho Merkle
raiz
   ↓ assinatura / ancora
referencia de confianca

modelo do algoritmo
   ↓ definicoes
proposicao
   ↓ termo de prova
kernel Lean
```

A primeira cadeia trata evidência sobre dados. A segunda trata evidência sobre propriedades do modelo.

## Modele DENY como ausência de efeito

A POC independente do repositório `STF` usa um critério operacional particularmente bom para formalização: quando uma ação é negada, o contador de efeitos no destino deve permanecer inalterado. Na POC, essa observação aparece como `upstream_delta=0`.

Não precisamos modelar a infraestrutura do STF, e não devemos fazê-lo. O próprio repositório declara que usa dados e infraestrutura sintéticos e que não representa produto oficial, homologado ou endossado pelo Supremo Tribunal Federal. O que podemos modelar é o contrato abstrato do ponto de enforcement.

```lean
inductive Decisao
  | allow
  | deny

structure Destino where
  chamadas : Nat

def aplicar (d : Decisao) (s : Destino) : Destino :=
  match d with
  | .allow => { chamadas := s.chamadas + 1 }
  | .deny => s
```

O invariante torna-se direto:

```lean
theorem deny_nao_atinge_upstream (s : Destino) :
    (aplicar .deny s).chamadas = s.chamadas := by
  rfl
```

No modelo, a prova é absoluta. Na POC real, precisamos testar se todos os caminhos para o destino passam pelo enforcement. Um bypass fora da função `aplicar` viola a relação entre modelo e sistema, mesmo que o teorema permaneça correto.

Essa diferença é precisamente o motivo para usar os dois instrumentos. Lean demonstra o que deve acontecer no modelo. A POC tenta falsificar a hipótese de que a arquitetura real respeita esse modelo.

Repositório de referência: [JoseRFJuniorLLMs/STF](https://github.com/JoseRFJuniorLLMs/STF), consultado em 1 out. 2026. O projeto se apresenta como prova de conceito independente e integralmente sintética.

## Vincule aprovação a identidade, operação e parâmetros

Outro contrato da POC STF afirma que uma aprovação deve valer apenas para identidade, ação e parâmetros específicos. Uma aprovação para o Agente A exportar o Documento X não deve autorizar o Agente B nem o Documento Y.

Podemos representar a autorização como uma estrutura:

```lean
structure Intencao where
  principal : String
  operacao : String
  digestArgs : String

def mesmaIntencao (a b : Intencao) : Bool :=
  a.principal == b.principal &&
  a.operacao == b.operacao &&
  a.digestArgs == b.digestArgs
```

O próximo passo é modelar um token consumível e provar que a transição de execução exige correspondência da intenção e estado ainda não consumido. Depois da execução, uma segunda tentativa com o mesmo token deve resultar em negação.

Essa formalização captura duas famílias de ataque presentes na POC: **replay** e **parameter swap**. Mas novamente, a prova vale para o protocolo formal. A POC precisa verificar serialização, autenticação, armazenamento do consumo e ausência de caminhos laterais.

## LABRA-AGU e a proveniência que precisa sobreviver ao raciocínio

O repositório `LABRA-AGU` apresenta um agente investigativo que separa ingestão, investigação e diretrizes. O pipeline adiciona observações ao HeraclitusDB; o agente deriva entidades, relações e hipóteses; diretrizes também entram no log. Os insights apontam para documentos e eventos de origem por proveniência.

Esse desenho fornece outro bom problema de verificação formal: **uma derivação não deve perder a referência às premissas de que depende**.

Em um modelo reduzido, um insight pode carregar uma lista de identificadores de pais:

```lean
structure Insight where
  id : String
  parents : List String

def derivadoDe (fonte : String) (i : Insight) : Prop :=
  fonte ∈ i.parents
```

Uma regra de composição formal poderia exigir que, ao combinar dois insights, o conjunto de pais do resultado contenha as referências necessárias de ambos. Teoremas podem demonstrar que determinadas operações preservam essa propriedade.

Isso não prova que o parser extraiu corretamente um CPF, que um padrão de fraude é juridicamente adequado ou que o agente inferiu a causa correta. Prova apenas o contrato escolhido para a proveniência estrutural.

O repositório também descreve reconstrução de deduplicação a partir do log e testes de integração com `AS OF`. Esses mecanismos são candidatos naturais a modelos de idempotência e replay. O valor de Lean aqui é obrigar cada garantia a dizer quais informações são canônicas e quais são derivadas.

Repositório de referência: [JoseRFJuniorLLMs/LABRA-AGU](https://github.com/JoseRFJuniorLLMs/LABRA-AGU), consultado em 1 out. 2026. A presença do repositório e de sua implementação não deve ser confundida, neste livro, com homologação institucional ou implantação oficial da AGU.

## Faça a lacuna de refinamento aparecer no diagrama

A figura resume o papel de Lean sem esconder a principal obrigação ainda aberta.

![A prova formal cobre o modelo; testes, auditoria e refinamento precisam ligar o modelo ao binário e aos efeitos reais. {w=90%}](imagens/cap32-fluxo.png)

A cadeia possui duas direções. De cima para baixo, requisitos viram invariantes e teoremas. De baixo para cima, observações do código, testes, POCs e evidências precisam justificar que a implementação corresponde às abstrações usadas na prova.

Se houver um caminho Rust que grava evento sem passar pelo componente modelado, o teorema de append-only não cobre esse caminho. Se o gateway possui um bypass, o teorema de `DENY` não impede o efeito. Se uma projeção usa relógio de parede oculto, o teorema de replay de uma função pura não descreve a projeção real.

A verificação formal é poderosa porque reduz espaço para ambiguidades. Ela não concede automaticamente equivalência entre especificação e programa.

## Organize um projeto Lean ao lado do código

Lean usa o **Lake** como ferramenta de build e gerenciamento de projetos. Um workspace normalmente possui `lean-toolchain`, um arquivo `lakefile.lean` ou `lakefile.toml` e os módulos `.lean`. Fixar a toolchain é importante para reproduzir a verificação.

A própria edição v1.2.0 inclui um diretório `formal/` com os exemplos mínimos do capítulo compiláveis pelo CI. Uma organização possível para experimentos formais do HeraclitusDB é:

```text
formal/
├── lean-toolchain
├── lakefile.toml
└── Heraclitus/
    ├── Log.lean
    ├── Temporal.lean
    ├── Replay.lean
    ├── Merkle.lean
    ├── Authorization.lean
    └── Provenance.lean
```

O comando `lake build` passaria a integrar o gate de engenharia. Uma alteração no modelo ou nas provas que quebrasse um teorema falharia no CI. Isso fornece um sinal diferente de um teste: a propriedade deixou de ser derivável sob as definições atuais.

A versão do Lean deve ficar fixada no `lean-toolchain`, em vez de o livro depender de uma versão corrente escrita em prosa. Assim, a prova publicada continua reproduzível mesmo quando o projeto Lean evoluir.

Referência: [Lake — Lean Language Reference](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/), acesso em 1 out. 2026.

## Use automação sem ampliar a base de confiança

Lean oferece táticas e mecanismos de automação para construir provas. A automação pode ser sofisticada, mas o resultado ainda precisa ser aceito pelo núcleo lógico. Essa arquitetura permite usar ferramentas mais complexas sem colocar cada heurística no mesmo nível de confiança do kernel.

Para um projeto de engenharia, isso sugere uma regra simples:

```text
SPEC
  ↓
modelo Lean
  ↓
teoremas
  ↓
automacao de prova
  ↓
kernel
  ↓
artefato verificado
```

O relatório de release pode registrar toolchain, commit das provas e resultado de `lake build`. Se uma prova depende de axiomas adicionais, essa dependência também precisa aparecer. A própria linguagem oferece mecanismos para inspecionar pressupostos de declarações; esconder axiomas atrás de um grande selo “formalmente verificado” seria apenas trocar marketing de benchmark por marketing de lógica.

## Caso de falha com um modelo correto e um sistema errado

A equipe formaliza o gateway. O modelo possui apenas uma função `aplicar`, e o teorema demonstra que `DENY` conserva o contador de chamadas. Todos comemoram.

Depois, um teste adversarial descobre uma rota administrativa que chama o serviço protegido diretamente. Essa rota não usa `aplicar`. O teorema continua correto. O sistema continua vulnerável.

A falha não está em Lean. Está na relação incompleta entre o modelo e a arquitetura.

A correção começa por representar a topologia de autorização ou demonstrar, por construção e auditoria, que todas as chamadas sensíveis passam pelo mediador. Outra estratégia é remover capacidades de rede e credenciais dos componentes que não deveriam falar com o destino. A propriedade formal e o controle arquitetural precisam se encontrar.

O mesmo problema aparece no LABRA-AGU. Podemos provar que uma função de composição preserva `parents`; ainda precisamos verificar que todos os caminhos que produzem insights usam essa função e que os identificadores correspondem a eventos reais do log.

## Exercício com solução comentada

Uma equipe apresenta três evidências:

1. um teorema Lean demonstra que `visivelAntesDe k e = false` quando `e.lsn >= k`;
2. testes do backend mostram consultas `AS OF` em alguns cortes;
3. o código de produção possui duas implementações diferentes de consulta histórica, e apenas uma foi relacionada ao modelo.

A equipe afirma: “O HeraclitusDB foi formalmente provado incapaz de vazar eventos futuros em qualquer consulta histórica.” A afirmação é adequada?

**Resposta comentada.** Não. O teorema demonstra a propriedade do predicado formalizado. Os testes oferecem evidência sobre casos da implementação exercitada. Falta demonstrar que todas as implementações de consulta histórica refinam o modelo e que nenhum outro caminho produz resposta fora desse contrato. A conclusão correta seria mais estreita: a regra abstrata de corte exclusivo foi formalizada e provada; uma implementação específica possui testes compatíveis; a cobertura do sistema inteiro permanece uma obrigação de refinamento e auditoria.

Agora aplique o mesmo raciocínio ao cenário STF. Um teorema prova que `DENY` não incrementa `chamadas` no modelo. A POC observa `upstream_delta=0` em seus cenários. Ainda precisamos demonstrar que não existe bypass fora do caminho instrumentado.

No LABRA-AGU, uma prova demonstra que a composição de insights preserva referências de proveniência. Ainda precisamos verificar que parser, agente, daemon e relatório usam o mesmo contrato e que os ULIDs citados existem na história consultada.

## Fontes e limites

Lean é descrito pela documentação oficial como provador interativo de teoremas baseado em teoria de tipos dependentes, destinado tanto à matemática quanto à verificação de software. O kernel verifica termos de prova e concentra uma parte pequena da base de confiança. Consulte [The Lean Language Reference](https://lean-lang.org/doc/reference/latest/), [Theorem Proving in Lean 4](https://lean-lang.org/theorem_proving_in_lean4/) e a documentação do [Lake](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/), acessados em 1 out. 2026.

Os exemplos Lean deste capítulo são modelos didáticos reduzidos. Eles não constituem, por si, formalização completa do HRKL v6, do backend temporal, do gateway, do Sentinel, da POC STF ou do LABRA-AGU. Não foi demonstrada aqui equivalência entre os tipos Lean e os tipos Rust reais, nem extração de código verificado, prova de refinamento do binário, modelo formal da criptografia BLAKE3 ou correção do compilador.

A POC [STF](https://github.com/JoseRFJuniorLLMs/STF) declara explicitamente que é independente, sintética e sem conexão com infraestrutura real do Supremo Tribunal Federal. O repositório [LABRA-AGU](https://github.com/JoseRFJuniorLLMs/LABRA-AGU) é tratado como projeto técnico relacionado ao HeraclitusDB; sua existência e seus testes não são apresentados neste livro como homologação, certificação ou implantação institucional da Advocacia-Geral da União.

A utilidade de Lean neste contexto é mais modesta e mais forte: transformar uma promessa informal em uma proposição, obrigar as hipóteses a aparecer e permitir que um kernel verifique a derivação. Quando esse resultado é combinado com testes adversariais, evidência de execução e uma relação explícita entre modelo e código, a frase “o sistema deve fazer isso” começa, finalmente, a ganhar conteúdo verificável.
