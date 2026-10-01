# Corrija informações sem apagar o que foi registrado

O protocolo de `P-2026-001` informa Pessoa A. A pessoa responsável percebe o erro e solicita a retificação para Pessoa B. O caminho aparentemente mais simples é trocar o nome e continuar. Porém, uma aprovação já foi emitida sobre a versão anterior. Se a alteração substituir a única memória existente, a equipe perde a possibilidade de explicar por que aquela aprovação foi concedida. Também perde a diferença entre um erro inicial corrigido e uma alteração posterior sem autorização.

Preservar o registro original não significa manter Pessoa A como beneficiário atual. Significa registrar a correção com contexto suficiente para que as duas afirmações permaneçam distinguíveis. A projeção atual passa a mostrar Pessoa B. A consulta histórica pode mostrar Pessoa A no momento anterior. A aprovação continua vinculada à versão que analisou. Esse desenho permite corrigir a operação sem reescrever a interpretação do passado.

O desafio exige mais do que trocar uma atualização por uma inserção. Precisamos modelar o significado da correção, identificar o registro afetado, preservar a origem e definir qual regra produz o estado atual. Também precisamos distinguir validade no mundo e momento de conhecimento pelo sistema. Uma correção recebida hoje pode informar que o beneficiário válido desde ontem era Pessoa B. Os dois tempos respondem a perguntas diferentes.


## A correção como parte da memória administrativa

Para compreender a retificação, pense em um livro de registros cujas entradas já foram usadas em decisões. Riscar o nome anterior e escrever outro melhora a leitura atual, mas pode esconder o que uma autoridade conhecia antes. Acrescentar um ato de correção mantém a possibilidade de distinguir informação anterior, motivo da mudança e nova interpretação. Essa comparação com práticas documentais é didática: não pretende determinar o procedimento jurídico aplicável ao processo fictício.

A história técnica deste problema nasce da separação entre registrar uma alteração e calcular seu efeito. Sistemas que preservam acontecimentos precisam representar correções como acontecimentos próprios, sem transformar o evento anterior em uma versão silenciosamente reescrita. A sequência possibilita perguntar tanto pelo estado atual quanto pela trajetória que levou a ele.

## Retificação, supersessão e proveniência

**Retificação** é uma correção explicitamente registrada. **Supersessão** significa que um registro posterior passa a substituir o efeito de outro segundo uma regra; não implica que o registro anterior desapareça. **Proveniência** é a descrição da origem e do percurso da informação: quem a forneceu, quais entradas foram usadas e que transformação produziu o resultado. **Validade** delimita quando uma informação deve produzir efeitos no domínio, enquanto **registro** identifica quando ela foi admitida pelo sistema.

Se Pessoa B foi informada hoje como beneficiária válida desde ontem, temos dois tempos e uma declaração de correção. Não podemos concluir, só por essa frase, que a fonte tinha autoridade para retificar. O vínculo de proveniência aponta para a declaração e seu responsável; a política de autorização avalia se ela pode modificar a projeção. Conservar ambos permite explicar a diferença entre uma correção recebida e uma correção admitida.

## Modele a retificação como um acontecimento próprio

Uma retificação deve indicar o que corrige. O identificador do processo delimita o contexto, mas não necessariamente a versão. Se o processo possui várias alterações de beneficiário, citar apenas `P-2026-001` deixa dúvida sobre o alvo. Um identificador de evento ou uma versão explícita elimina essa ambiguidade. A retificação também precisa dizer quais campos modifica e qual justificativa sustenta a mudança.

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

Um cancelamento tem significado diferente. Ele pode tornar sem efeito uma aprovação sem corrigir seus dados. Uma substituição pode apresentar uma nova decisão completa. Uma complementação pode acrescentar informação sem anular o que já existe. Usar um único evento genérico chamado atualizado esconde essas diferenças. Nomes específicos ajudam a projetar projeções e a formular consultas compreensíveis.

## Diferencie ocorrência, observação e admissão

O documento pode ser produzido às nove horas, recebido pelo conector às dez e admitido no log às onze. Se a aplicação registra apenas um horário, perde essa diferença. A hora de ocorrência descreve uma afirmação da fonte sobre o mundo. A hora de observação descreve quando um componente recebeu a informação. A posição no log descreve a ordem de admissão naquele histórico. Os três valores podem divergir legitimamente.

No tipo `Episode` real, os campos `valid_from` e `valid_to` representam validade no mundo, distinta do horário híbrido e da posição de armazenamento. O intervalo é documentado como meio aberto. Essa estrutura oferece um ponto de apoio para raciocínio bitemporal. Ela não impõe a qualquer conteúdo a interpretação correta do domínio. A aplicação precisa decidir como retificações, revogações e versões usam os intervalos.

Suponha que a retificação, recebida em 3 de outubro, informa que Pessoa B era o beneficiário correto desde 1 de outubro. Uma consulta sobre o que o sistema sabia em 2 de outubro não deve incluir a informação recebida no dia seguinte. Já uma consulta sobre o beneficiário válido em 1 de outubro, considerando tudo que sabemos hoje, pode incluir Pessoa B. As respostas divergem porque as perguntas usam eixos temporais diferentes.

Isso é especialmente importante para avaliar o agente. Ele pode ter recomendado uma ação com as informações disponíveis naquele momento. Uma retificação posterior pode tornar a recomendação inadequada à luz do conhecimento atual sem provar que o agente ignorou um dado já disponível. Preservar tempo de conhecimento e referências de entrada evita julgar decisões antigas a partir de informações futuras.

## Preserve a semântica junto aos bytes

Uma representação canônica define como informações se tornam bytes com identidade estável. O código do HRKL v6 possui um codec canônico e funções de hash do registro. Essa disciplina permite comparar identidades entre representações físicas diferentes. Porém, bytes estáveis não explicam sozinhos o significado de um campo. Precisamos preservar versão de esquema, unidades e convenções que permitam interpretar o conteúdo.

Um valor `100` pode significar reais, centavos ou porcentagem. Um campo `data` pode significar ocorrência, recebimento ou vencimento. Um nome de beneficiário pode ser um rótulo de apresentação em vez de um identificador. Se essas distinções ficam apenas no código da aplicação, uma exportação de eventos pode ser tecnicamente íntegra e incompreensível. O contrato de domínio precisa acompanhá-la.

A figura relaciona registro original, correção e interpretação atual. Ela separa a preservação dos dois atos da regra que escolhe o valor exibido.

![A retificação referencia o protocolo preservado e altera a projeção atual sem substituir o registro original. {w=90%}](imagens/cap03-fluxo.png)

Na figura, a projeção não apaga Pessoa A do protocolo. Ela aplica uma regra que reconhece a retificação como ato posterior aceito. Se outra retificação chegar, a regra precisa decidir como lidar com concorrência e validade. A escolha pode exigir revisão humana. Um log ordenado fornece registros; não transforma automaticamente qualquer sequência em uma decisão de domínio válida.

Uma regra simples escolhe a última retificação admitida. Ela é fácil de implementar, mas pode ser errada se uma mensagem antiga chega atrasada. Outra regra exige referência à versão corrente. Nesse caso, uma retificação baseada numa versão antiga gera conflito. Ambas são escolhas possíveis. O requisito do processo determina a regra, e o livro deve explicar suas consequências em vez de apresentar uma delas como verdade universal.

## Evite promessas de irrefutabilidade e autoria automática

Uma árvore de Merkle permite verificar inclusão em uma raiz. Um hash permite comparar conteúdo com uma identidade esperada. Uma assinatura pode associar uma declaração a uma chave sob condições de confiança. Esses mecanismos não demonstram que o beneficiário informado era correto, que a autoridade agiu legitimamente ou que a chave não estava comprometida. Integridade é uma propriedade da representação em relação à referência escolhida.

Por isso, não usaremos o termo irrefutável para qualquer registro. Uma aprovação preservada pode ser contestada por erro de conteúdo, falta de competência, credencial comprometida ou documento falso. A evidência técnica contribui para investigar, mas não encerra todas essas questões. A preservação do original e da correção é valiosa justamente porque permite examinar interpretações concorrentes.

Também não atribuiremos fé pública ou admissibilidade automática a arquivos por usarem determinado algoritmo. Essas conclusões dependem de regras institucionais e procedimentos que este capítulo não verifica. O README do projeto explicita sua independência e distingue mecanismos de conformidade de certificação. O texto técnico deve manter o mesmo limite, sem transformar um recurso de engenharia em conclusão jurídica.

No processo sintético, o registro pode afirmar que a conta autenticada da autoridade aprovou a versão Pessoa A. Isso é mais preciso do que dizer que uma pessoa específica certamente agiu com intenção legítima. A primeira afirmação depende de evidências capturadas pelo sistema. A segunda exige contexto adicional. Projetar registros com essa precisão melhora a utilidade dos dados para análises futuras.

## Trate documentos externos como parte da reconstrução

Uma retificação pode referenciar um documento armazenado fora do log. Guardar somente uma URL não garante que o documento continue disponível nem que seu conteúdo permaneça o mesmo. A aplicação precisa identificar a versão, preservar uma identidade de conteúdo e definir retenção. A estratégia pode incluir cópia controlada ou repositório com objetos versionados. A escolha deve ser explicitada.

Se o documento contém dados sensíveis, copiar todo o conteúdo para vários eventos pode aumentar o risco de exposição. Uma referência bem definida evita duplicação desnecessária, mas exige controlar o objeto externo. A proteção de acesso também precisa considerar quem pode consultar o histórico antigo. Uma retificação que remove um dado da tela atual não necessariamente remove esse dado dos registros preservados.

O planejamento deve relacionar necessidades de investigação e minimização de dados. Podemos preservar um identificador de documento e um resumo técnico em um evento, enquanto o conteúdo fica sujeito a controles próprios. Podemos separar metadados de acesso e conteúdo cifrado. Esses são desenhos possíveis, não garantias automáticas do tipo `Episode`. A arquitetura precisa comprovar que a reconstrução continua possível sob sua política.

Uma exportação também deve carregar o contexto necessário. Se entrega o evento da retificação sem o protocolo corrigido, o leitor não consegue conferir o valor anterior. Se entrega o protocolo sem a regra de interpretação, não consegue determinar a projeção atual. Um conjunto de evidências útil inclui registros pertinentes, identidades, contratos e explicação do recorte. A seleção precisa ser documentada para não esconder informações relevantes.

## Caso de falha na retificação concorrente

Duas pessoas leem a versão Pessoa A. Uma solicita mudança para Pessoa B. A outra solicita mudança para Pessoa C. As duas requisições chegam próximas e são admitidas em posições consecutivas. Se a projeção escolhe apenas o último evento, mostra Pessoa C. Entretanto, nenhuma das pessoas sabia da outra retificação. Tratar a segunda como continuação consciente da primeira pode produzir uma narrativa falsa.

Uma política de concorrência otimista pode exigir que cada comando informe a versão esperada. Depois que Pessoa B é admitido, a solicitação baseada em Pessoa A encontra conflito. O sistema pode recusá-la, pedir confirmação ou registrar uma proposta pendente. A ordem de chegada continua preservada, mas o resultado de domínio depende da política. A solução não consiste em apagar a primeira correção para simplificar a sequência.

Se as duas retificações já foram admitidas sem esse controle, a equipe precisa registrar a revisão posterior. O evento de resolução identifica as alternativas e o critério aplicado. Assim, a projeção atual pode escolher Pessoa B enquanto o histórico mantém o conflito. Essa representação é mais informativa do que editar Pessoa C silenciosamente, pois explica como a organização chegou ao resultado final.

Um segundo modo de falha ocorre quando a retificação cita um evento inexistente. A aplicação pode aguardar uma importação atrasada ou rejeitar a referência. Se aceitar provisoriamente, precisa distinguir referência pendente de referência verificada. Uma seta no grafo não deve parecer evidência completa enquanto o alvo está ausente. Essa preocupação reaparecerá no estudo de causalidade explícita.

## Exercício de duas perguntas temporais

O protocolo com Pessoa A é admitido no dia 1. A autoridade aprova no dia 2. No dia 3, uma retificação informa Pessoa B com validade desde o dia 1. O agente recomenda continuidade no dia 4 após ler a retificação. Qual beneficiário deve aparecer numa consulta sobre o conhecimento do sistema no dia 2? Qual deve aparecer numa consulta sobre a validade no dia 1 usando o conhecimento do dia 4?

**Resposta comentada.** Na primeira consulta, Pessoa A era a informação conhecida antes da retificação. Na segunda, a regra do exemplo reconhece Pessoa B como válido desde o dia 1. A diferença não é contradição. São recortes em dois eixos. A aprovação do dia 2 continua ligada ao protocolo que analisou. A recomendação do dia 4 pode citar a retificação. Para evitar ambiguidades, a interface precisa indicar o eixo temporal solicitado e o limite de conhecimento usado.

O exercício revela que uma única consulta chamada histórico pode esconder semânticas diferentes. A equipe deve nomear as perguntas e documentar as respostas. Também precisa estabelecer como intervalos sobrepostos serão tratados. Se duas fontes informam validade conflitante, o banco pode preservar ambas, mas a projeção requer uma política. Não devemos usar a ordem física de admissão para apagar automaticamente a existência do conflito.

## Referências e limites

A revisão usa consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. Os campos temporais e de pais estão em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A identidade canônica e sua separação da codificação física são tratadas em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

Os contratos de retificação apresentados são propostas didáticas para o processo sintético. Não afirmam existir como tipos de produção. Não executamos consultas bitemporais nem verificamos procedimentos jurídicos. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) reforça que especificações precisam ser confrontadas com o código atual. O próximo capítulo examina como os registros lógicos ganham uma representação física verificável.
