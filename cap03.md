# Corrija informações sem apagar o que foi registrado

> “Errar e não corrigir: isso, sim, é errar.”
>
> — Confúcio, *Analectos*, XV.30

> “O vencedor da partida é o jogador que comete o penúltimo erro.”
>
> — Savielly Tartakower

Gotardo chegou ao laboratório com uma borracha enorme, dessas que parecem compradas para corrigir o ano inteiro. Colocou-a ao lado da pasta de `P-2026-001` e avisou que era um recurso dramático; as correções seriam no modelo, não no papel. O protocolo tinha Pessoa A onde deveria informar Pessoa B. A tentação era trocar o nome e seguir. Só havia um incômodo: uma aprovação já havia usado a versão anterior.

— Se eu apagar, quem explica aquela aprovação? — perguntou ela.

Velho Satanico afastou a borracha do teclado. Havia ferramentas que era melhor manter fora do alcance do administrador.

A tela atual precisa mostrar Pessoa B quando a retificação for aceita. Preservar o protocolo de Pessoa A não significa mantê-la como beneficiária atual: significa conservar a informação que existia antes e explicar a correção. A aprovação continua ligada à versão analisada. Kleber Giordani poderá distinguir um erro inicial corrigido de uma alteração posterior sem autorização. A operação anda; o passado continua examinável.

O desafio exige mais do que trocar uma atualização por uma inserção. Precisamos modelar o significado da correção, identificar o registro afetado, preservar a origem e definir qual regra produz o estado atual. Também precisamos distinguir validade no mundo e momento de conhecimento pelo sistema. Uma correção recebida hoje pode informar que o beneficiário válido desde ontem era Pessoa B. Os dois tempos respondem a perguntas diferentes.


## A correção como parte da memória administrativa

Gotardo conhece o valor de uma ressalva escrita na hora certa. Num livro de registros usado por outras decisões, trocar um nome pode melhorar a leitura de hoje e esconder a leitura de ontem. Acrescentar um ato de correção preserva informação anterior, motivo e nova interpretação. Essa cena empresta uma analogia documental ao problema técnico. Não estabelece qual procedimento jurídico deveria ser adotado num processo real.

A história técnica deste problema nasce da separação entre registrar uma alteração e calcular seu efeito. Sistemas que preservam acontecimentos precisam representar correções como acontecimentos próprios, sem transformar o evento anterior em uma versão silenciosamente reescrita. A sequência possibilita perguntar tanto pelo estado atual quanto pela trajetória que levou a ele.

## Retificação, supersessão e proveniência

**Retificação** é uma correção explicitamente registrada. **Supersessão** significa que um registro posterior passa a substituir o efeito de outro segundo uma regra; não implica que o registro anterior desapareça. **Proveniência** é a descrição da origem e do percurso da informação: quem a forneceu, quais entradas foram usadas e que transformação produziu o resultado. **Validade** delimita quando uma informação deve produzir efeitos no domínio, enquanto **registro** identifica quando ela foi admitida pelo sistema.

Pessoa B é informada hoje como beneficiária válida desde ontem. Kleber Giordani separa as duas frases antes que elas se misturem: uma diz quando a informação deveria produzir efeito; outra diz quando a recebemos. Ainda falta saber se a fonte podia retificar. A **proveniência** conta origem e percurso da declaração; a política de autorização avalia seu poder de mudar a projeção. Guardar as duas coisas permite distinguir pedido recebido de correção admitida.

## Modele a retificação como um acontecimento próprio

“Corrigir o processo” parece claro até Gotardo abrir a terceira retificação. Corrigir qual ato? O número `P-2026-001` delimita o processo, mas não necessariamente a versão. Precisamos de um identificador do evento ou de uma versão explícita, além dos campos modificados e da justificativa. A retificação deve encontrar seu alvo sem depender da memória de quem estava na sala. A sala pode estar vazia quando a dúvida chegar.

O valor anterior pode ser registrado no evento para facilitar compreensão. Entretanto, ele deve ser coerente com o evento referenciado. Se a retificação afirma substituir Pessoa A, mas referencia uma versão que contém Pessoa C, existe uma inconsistência que a aplicação deve tratar. A história preservada ajuda a detectar o conflito; não decide automaticamente qual fonte merece confiança. Uma política pode rejeitar, pedir revisão ou registrar a divergência como pendência.

O contrato didático seguinte mostra o mínimo necessário para compreender nossa correção. Ele não é um tipo nativo do HeraclitusDB e não estabelece campos obrigatórios do motor.

```json
{
  "tipo": "BeneficiarioRetificado",
  "processo": "P-2026-001",
  "corrige": "evento-protocolo-01",
  "anterior": "Pessoa A",
  "novo": "Pessoa B",
  "justificativa": "documento complementar"
}
```

Esse formato ainda omite autor, identidade da fonte, documento e instante de validade. A omissão é intencional para isolar a relação de correção. Em uma implementação, os campos necessários dependeriam do contrato de domínio. A aplicação também precisaria definir a serialização e a validação. Um exemplo curto deve ensinar uma decisão de modelagem sem se apresentar como solução pronta.

Fred motinha sugere resolver tudo com um tipo chamado `Atualizado`. Gotardo experimenta a palavra: cancelado, substituído e complementado cabem ali. Cabem tão bem que desaparecem as diferenças. Um cancelamento pode tornar uma aprovação sem efeito sem corrigir seus dados; uma substituição traz nova decisão; uma complementação acrescenta informação sem anular o restante. Eventos específicos tornam essas escolhas legíveis. O nome curto economizaria caracteres e cobraria juros na próxima investigação.

## Diferencie ocorrência, observação e admissão

O documento pode ser produzido às nove horas, recebido pelo conector às dez e admitido no log às onze. Se a aplicação registra apenas um horário, perde essa diferença. A hora de ocorrência descreve uma afirmação da fonte sobre o mundo. A hora de observação descreve quando um componente recebeu a informação. A posição no log descreve a ordem de admissão naquele histórico. Os três valores podem divergir legitimamente.

No tipo `Episode` real, os campos `valid_from` e `valid_to` representam validade no mundo, distinta do horário híbrido e da posição de armazenamento. O intervalo é documentado como meio aberto. Essa estrutura oferece um ponto de apoio para raciocínio bitemporal. Ela não impõe a qualquer conteúdo a interpretação correta do domínio. A aplicação precisa decidir como retificações, revogações e versões usam os intervalos. A linguagem de consulta já oferece a pergunta pronta: `VALID AT t` filtra os episódios cujo intervalo contém `t`, enquanto `AS OF` recorta pelo momento da gravação. O capítulo sobre cortes temporais mostra as duas cláusulas trabalhando juntas, e Gotardo garante que nenhuma delas apaga coisa alguma.

Esmyke desenha três dias no quadro. Em 3 de outubro chega uma retificação que declara Pessoa B válida desde 1 de outubro. Se Kleber Giordani pergunta o que o sistema sabia no dia 2, a resposta ainda usa Pessoa A: a informação nova não havia chegado. Se pergunta quem era válida no dia 1 com tudo que sabemos hoje, a regra do exemplo pode usar Pessoa B. As respostas divergem porque as perguntas percorrem eixos diferentes. A isso chamamos raciocínio **bitemporal**: tempo de validade e tempo de conhecimento, cada qual com sua função.

Isso é especialmente importante para avaliar o agente. Ele pode ter recomendado uma ação com as informações disponíveis naquele momento. Uma retificação posterior pode tornar a recomendação inadequada à luz do conhecimento atual sem provar que o agente ignorou um dado já disponível. Preservar tempo de conhecimento e referências de entrada evita julgar decisões antigas a partir de informações futuras.

## Preserve a semântica junto aos bytes

Uma representação canônica define como informações viram bytes com identidade estável. O HRKL v6 possui um **codec canônico**, a regra de codificação e interpretação desses registros, e funções de hash. Essa disciplina permite comparar identidades entre representações físicas diferentes. Bytes estáveis, porém, não explicam o significado de cada campo. Precisamos preservar versão de esquema, unidades e convenções que permitam entender o conteúdo.

Velho Satanico escreve `100` num papel e pede que Fred motinha aprove o valor. “Reais?” “Centavos?” “Por cento?” A experiência dura pouco e dispensa um incidente. Bytes preservados precisam de unidades e significado. O mesmo campo `data` pode designar ocorrência, recebimento ou vencimento; o nome da beneficiária pode ser rótulo de tela, não identificador. Se essas convenções só existem no código atual, a exportação pode ser íntegra e continuar incompreensível. O contrato de domínio precisa acompanhá-la.

A figura relaciona registro original, correção e interpretação atual. Ela separa a preservação dos dois atos da regra que escolhe o valor exibido.

![A retificação referencia o protocolo preservado e altera a projeção atual sem substituir o registro original. {w=90%}](imagens/cap03-fluxo.png)

Na figura, a projeção não apaga Pessoa A do protocolo. Ela aplica uma regra que reconhece a retificação como ato posterior aceito. Se outra retificação chegar, a regra precisa decidir como lidar com concorrência e validade. A escolha pode exigir revisão humana. Um log ordenado fornece registros; não transforma automaticamente qualquer sequência em uma decisão de domínio válida.

O primeiro protótipo de Esmyke escolhe a última retificação admitida. É simples e pode ser inadequado: uma mensagem antiga, atrasada na rede, pode chegar depois da nova. Outra regra exige que o comando cite a versão corrente e reconhece conflito quando a base já mudou. Nenhuma escolha ganha validade só por ser fácil de programar. Gotardo precisa entender suas consequências para dizer qual serve ao processo.

## Evite promessas de irrefutabilidade e autoria automática

Uma árvore de Merkle permite verificar inclusão em uma raiz. Um hash permite comparar conteúdo com uma identidade esperada. Uma assinatura pode associar uma declaração a uma chave sob condições de confiança. Esses mecanismos não demonstram que o beneficiário informado era correto, que a autoridade agiu legitimamente ou que a chave não estava comprometida. Integridade é uma propriedade da representação em relação à referência escolhida.

Por isso, não usaremos o termo irrefutável para qualquer registro. Uma aprovação preservada pode ser contestada por erro de conteúdo, falta de competência, credencial comprometida ou documento falso. A evidência técnica contribui para investigar, mas não encerra todas essas questões. A preservação do original e da correção é valiosa justamente porque permite examinar interpretações concorrentes.

Também não atribuiremos fé pública ou admissibilidade automática a arquivos por usarem determinado algoritmo. Essas conclusões dependem de regras institucionais e procedimentos que este capítulo não verifica. O README do projeto explicita sua independência e distingue mecanismos de conformidade de certificação. O texto técnico deve manter o mesmo limite, sem transformar um recurso de engenharia em conclusão jurídica.

Kleber Giordani propõe uma frase cuidadosa para o registro: a conta autenticada da autoridade aprovou a versão com Pessoa A. Isso descreve o que as evidências do sistema podem sustentar. Afirmar que uma pessoa específica agiu certamente com intenção legítima exige contexto adicional. Não é excesso de zelo linguístico: é impedir que uma conclusão humana seja introduzida discretamente no lugar de um dado técnico.

## Trate documentos externos como parte da reconstrução

Uma retificação pode referenciar um documento armazenado fora do log. Guardar somente uma URL não garante que o documento continue disponível nem que seu conteúdo permaneça o mesmo. A aplicação precisa identificar a versão, preservar uma identidade de conteúdo e definir retenção. A estratégia pode incluir cópia controlada ou repositório com objetos versionados. A escolha deve ser explicitada.

Se o documento contém dados sensíveis, copiar todo o conteúdo para vários eventos pode aumentar o risco de exposição. Uma referência bem definida evita duplicação desnecessária, mas exige controlar o objeto externo. A proteção de acesso também precisa considerar quem pode consultar o histórico antigo. Uma retificação que remove um dado da tela atual não necessariamente remove esse dado dos registros preservados.

O planejamento deve relacionar necessidades de investigação e minimização de dados. Podemos preservar um identificador de documento e um resumo técnico em um evento, enquanto o conteúdo fica sujeito a controles próprios. Podemos separar metadados de acesso e conteúdo cifrado. Esses são desenhos possíveis, não garantias automáticas do tipo `Episode`. A arquitetura precisa comprovar que a reconstrução continua possível sob sua política.

Ao preparar o material para Kleber Giordani, Fred motinha manda a retificação e deixa o protocolo para “reduzir o pacote”. Kleber Giordani devolve uma pergunta: como conferir o valor anterior sem o ato corrigido? Mandar só o protocolo também não resolve, pois falta a regra de interpretação atual. Uma exportação útil reúne registros pertinentes, identidades, contratos e explicação do recorte. Sua seleção precisa ser documentada. Enxugar um arquivo não pode tornar invisível o pedaço que muda a conclusão.

## Caso de falha na retificação concorrente

Para testar o raciocínio, Gotardo e Fred motinha recebem cópias da versão com Pessoa A. Sem conversar, uma pessoa pede Pessoa B; a outra pede Pessoa C. As requisições são admitidas em sequência. A tela mostra Pessoa C porque a regra escolhe a última. Fred motinha aponta a ordem e diz que a segunda substituiu a primeira. Esmyke devolve as cópias: ninguém tinha visto a outra retificação. Houve concorrência, não uma continuação consciente entre os pedidos.

Uma política de concorrência otimista pode exigir que cada comando informe a versão esperada. Depois que Pessoa B é admitido, a solicitação baseada em Pessoa A encontra conflito. O sistema pode recusá-la, pedir confirmação ou registrar uma proposta pendente. A ordem de chegada continua preservada, mas o resultado de domínio depende da política. A solução não consiste em apagar a primeira correção para simplificar a sequência.

Se o conflito já entrou no histórico, Kleber Giordani pede um novo evento de resolução, com as alternativas e o critério aplicado. A projeção pode terminar com Pessoa B enquanto a história conserva as duas propostas. Editar Pessoa C em silêncio deixaria o resultado mais arrumado e a explicação pior. Gotardo guarda a borracha: sua grande atuação no capítulo foi continuar sem uso.

Um segundo modo de falha ocorre quando a retificação cita um evento inexistente. A aplicação pode aguardar uma importação atrasada ou rejeitar a referência. Se aceitar provisoriamente, precisa distinguir referência pendente de referência verificada. Uma seta no grafo não deve parecer evidência completa enquanto o alvo está ausente. Essa preocupação reaparecerá no estudo de causalidade explícita.

## Exercício de duas perguntas temporais

Kleber Giordani faz duas perguntas para o exercício. O protocolo com Pessoa A entra no dia 1; a aprovação, no dia 2; a retificação para Pessoa B chega no dia 3 e declara validade desde o dia 1; o agente lê a retificação e recomenda continuidade no dia 4. Quem aparece numa consulta ao conhecimento do sistema no dia 2? E numa consulta à validade do dia 1 com conhecimento do dia 4? Escreva os dois rótulos antes de escolher as respostas.

**Resposta comentada.** Na primeira consulta, Pessoa A era a informação conhecida antes da retificação. Na segunda, a regra do exemplo reconhece Pessoa B como válido desde o dia 1. A diferença não é contradição. São recortes em dois eixos. A aprovação do dia 2 continua ligada ao protocolo que analisou. A recomendação do dia 4 pode citar a retificação. Para evitar ambiguidades, a interface precisa indicar o eixo temporal solicitado e o limite de conhecimento usado.

O exercício revela que uma única consulta chamada histórico pode esconder semânticas diferentes. A equipe deve nomear as perguntas e documentar as respostas. Também precisa estabelecer como intervalos sobrepostos serão tratados. Se duas fontes informam validade conflitante, o banco pode preservar ambas, mas a projeção requer uma política. Não devemos usar a ordem física de admissão para apagar automaticamente a existência do conflito.

> **Lance de Kleber.** Em partida oficial não existe Ctrl+Z. A regra da peça tocada obriga a jogar a peça que se tocou de propósito, e o lance feito fica na planilha, por mais arrependimento que o jogador demonstre. A correção, quando existe, vem no lance seguinte, com o erro anterior à vista de todos. Gotardo gostou tanto da comparação que aposentou a borracha gigante e a deixou na mesa de Fred motinha com um bilhete: “Para uso exclusivo em rascunhos. Em atos, use o próximo evento.” Fred guardou a borracha. Ainda não sabe se foi um presente ou um diagnóstico.

## Referências e limites

A revisão relê a release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, em 25 de novembro de 2026. Os campos temporais e de pais estão em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs). A identidade canônica e sua separação da codificação física são tratadas em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs).

Os contratos de retificação apresentados são propostas didáticas para o processo sintético. Não afirmam existir como tipos de produção. Não executamos consultas bitemporais nem verificamos procedimentos jurídicos. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/md/SPEC-new/STATUS.md) reforça que especificações precisam ser confrontadas com o código atual. O próximo capítulo examina como os registros lógicos ganham uma representação física verificável.
