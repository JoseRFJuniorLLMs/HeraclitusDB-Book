# Verifique inclusão com uma raiz de confiança

Uma pessoa recebe uma exportação da aprovação de `P-2026-001`. O arquivo contém o texto, o identificador e um hash. Ela recalcula o hash e obtém o mesmo valor informado. Isso demonstra que o conteúdo corresponde àquele valor, mas ainda existe uma pergunta essencial. Quem forneceu a referência? Se quem altera o conteúdo também pode substituir o hash, a comparação não estabelece a origem histórica da aprovação.

Uma árvore de Merkle permite organizar identidades de muitos registros e produzir provas de inclusão pequenas em relação ao conjunto. A prova mostra que uma folha participa da raiz escolhida sob as regras da árvore. Entretanto, a raiz precisa de uma referência de confiança. Ela pode ser preservada em outro sistema, assinada ou vinculada a um procedimento de publicação. Sem essa fronteira, um adversário pode apresentar outro conjunto com outra raiz consistente.

Este capítulo explica o mecanismo e seus limites com os acontecimentos do processo sintético. Vamos separar identidade de conteúdo, inclusão, autenticidade da referência e significado do registro. Essa separação permite verificar o que a matemática realmente sustenta e evita transformar uma prova de bytes em conclusão sobre intenção, autorização ou verdade no mundo.


## Ralph Merkle e compromissos com muitos registros

Ralph Merkle é um cientista da computação e pesquisador de criptografia. Sua pesquisa contribuiu para a criptografia de chave pública e para estruturas de autenticação baseadas em hashes. Sua tese de Stanford, de 1979, é uma referência histórica para esses trabalhos. A árvore que leva seu nome é importante porque permite relacionar um item a um compromisso resumido sobre muitos itens sem enviar o conjunto inteiro. [Tese de Merkle — Secrecy, Authentication, and Public Key Systems](https://www.ralphmerkle.com/papers/Thesis1979.pdf), acesso em 1 out. 2026.

Não precisamos associar essa estrutura exclusivamente a moedas digitais. O problema do livro é documental: mostrar que uma aprovação participa do conjunto comprometido por uma raiz conhecida. A estrutura fornece uma prova sobre a representação e o conjunto; a confiança na origem da raiz é uma responsabilidade adicional.

## Folha, raiz, colisão e prova de inclusão

Uma **folha** é um elemento na base da árvore. Um **nó interno** combina valores de outros nós segundo a regra do protocolo. A **raiz** resume o conjunto estruturado. Uma **prova de inclusão** fornece os valores e posições necessários para recalcular o caminho de uma folha até a raiz. O verificador compara o resultado com a referência que já aceita.

Uma **colisão** ocorre quando entradas diferentes produzem o mesmo hash. A resistência a construir colisões é uma propriedade exigida de funções criptográficas usadas nesses compromissos. **Hash** não é criptografia reversível: calcular a identidade de um documento não oculta seu conteúdo. Se o documento contém dados pessoais, publicar o hash também exige examinar se informações previsíveis permitem testar hipóteses sobre o conteúdo.

## Comece pela identidade de um registro

Uma função de hash criptográfica transforma uma sequência de bytes em um valor de tamanho fixo. O valor permite comparar identidades sob propriedades do algoritmo e do contrato de codificação. Uma pequena alteração no conteúdo normalmente produz outro valor. Porém, o procedimento precisa definir exatamente quais bytes entram. Se versões diferentes serializam o mesmo objeto de formas distintas, seus hashes podem divergir sem que o significado de domínio tenha mudado.

O HRKL v6 usa uma identidade canônica para registros. Essa identidade lógica é separada do digest físico do arquivo. A diferença permite comprimir e reorganizar representações sem mudar a sequência canônica. Para a aprovação, precisamos conhecer o codec e os campos que participam da identidade. Não basta aplicar um hash ao texto visível na tela e chamar o resultado de hash do registro inteiro.

O conteúdo também pode incluir referências externas. Um hash do episódio preserva os bytes da referência, mas não garante que o documento apontado continue disponível. Se a referência contém identidade de conteúdo, ela ajuda a conferir o documento quando ele for obtido. A estratégia de preservação deve abranger o objeto necessário à investigação. Integridade de metadados não recupera um anexo perdido.

Um hash não identifica, sozinho, o autor humano. Ele também não impede alteração. Detecta divergência quando comparado a uma referência adequada. Para atribuição a uma chave, precisamos de assinatura e política de confiança. Para atribuição a uma pessoa ou autorização, precisamos de identidade, credenciais e contexto. A arquitetura deve preservar essas camadas sem fundi-las em uma única expressão de prova absoluta.

## Construa a árvore com regras explícitas

Uma árvore de Merkle começa com folhas derivadas das identidades de registros. Pares de folhas produzem nós internos. Pares de nós produzem níveis seguintes até uma raiz. A posição da folha e a ordem dos pares importam. Se protocolo e aprovação trocam de lugar, a raiz pode mudar. O contrato precisa definir a ordem e o tratamento de quantidades que não formam pares completos.

No módulo `v6/merkle.rs`, existem domínios distintos para folha, nó e raiz. A folha é derivada do hash canônico do registro com um prefixo de domínio. Um nó combina filho esquerdo e direito com outro prefixo. A raiz final incorpora a contagem de folhas. Essa disciplina evita ambiguidades entre papéis e comprimentos. Não deve ser substituída por um exemplo genérico que ignora tais regras e se apresenta como implementação do formato.

O esquema seguinte é didático e representa a estrutura, sem fornecer código de verificação HRKL.

```text
folha_protocolo = H(dominio_folha, hash_protocolo)
folha_retificacao = H(dominio_folha, hash_retificacao)
no = H(dominio_no, folha_protocolo, folha_retificacao)
raiz = H(dominio_raiz, contagem, acumulacao)
```

A regra de folhas sem par também é explícita. O código promove o último nó em um nível ímpar em vez de duplicá-lo. Além disso, a contagem participa da raiz final. Essas escolhas são parte do protocolo. Um verificador que duplica a folha ímpar ou omite a contagem não está verificando a mesma árvore, mesmo que use BLAKE3.

O acumulador trabalha com níveis pendentes e não precisa manter todas as folhas em memória para calcular a raiz. Essa propriedade facilita processamento sequencial. Entretanto, produzir e verificar provas envolve informações adicionais. O leitor não deve concluir que o cálculo incremental da raiz gera automaticamente qualquer pacote de evidências ou política de exportação desejada.

## Entenda o caminho de inclusão

Para verificar uma folha, precisamos dos nós irmãos que permitem reconstruir o caminho até a raiz. Também precisamos da posição e das regras de combinação. A cada nível, o verificador combina o valor atual com o irmão na direção correta. Depois aplica o fechamento da raiz conforme o contrato. O resultado deve corresponder à raiz de referência.

A figura usa quatro acontecimentos para mostrar o caminho da aprovação. Ela ilustra a estrutura conceitual e não pretende reproduzir todos os bytes de uma prova HRKL.

![A prova de inclusão da aprovação reúne os irmãos necessários para recalcular a raiz do conjunto preservado. {w=90%}](imagens/cap09-fluxo.png)

O tamanho do caminho cresce aproximadamente com o logaritmo da quantidade de folhas em árvores balanceadas. Isso torna a verificação de um registro possível sem transferir todo o segmento, sob o contrato definido. O tamanho real do pacote inclui campos, versões e outros metadados. Portanto, não apresentaremos uma quantidade fixa de bytes como universal para qualquer prova.

Uma prova válida demonstra inclusão na raiz fornecida. Não demonstra que o conjunto exportado é completo. Também não demonstra que a aprovação foi o último ato do processo, que não existe revogação posterior ou que a retificação foi considerada. Essas perguntas exigem consulta a outros registros e critérios de recorte. A prova é uma peça da análise, não a análise inteira.

## Preserve a raiz fora da fronteira que deseja questionar

Se o servidor armazena evento, prova e raiz, e um operador pode substituir os três, uma verificação posterior precisa de referência independente para detectar a substituição. Uma cópia anterior da raiz em outro domínio de controle pode ajudar. Uma assinatura pode vincular a raiz a uma chave. Um carimbo de tempo pode agregar outra informação sob sua cadeia de confiança. Cada mecanismo tem premissas próprias.

Uma assinatura exige verificar algoritmo, chave, cadeia aplicável e política. Uma chave válida para um uso não é automaticamente autorizada para publicar qualquer evidência. Uma assinatura preservada também precisa ser avaliada diante de comprometimento ou revogação conforme o procedimento adotado. O hash do conteúdo não resolve essas perguntas. O sistema deve oferecer dados suficientes para o verificador aplicar sua política.

O README do HeraclitusDB descreve capacidades de evidência e distingue posicionamento técnico de certificação institucional. A revisão não auditou integralmente os caminhos de assinatura e carimbo. Por isso, não atribuiremos a cada manifesto uma assinatura ou carimbo obrigatório, nem concluiriremos que qualquer exportação possui um estado jurídico específico. O texto permanece na fronteira de verificação de engenharia examinada.

Para `P-2026-001`, um pacote útil pode conter a aprovação, sua identidade, a prova, a raiz publicada e a indicação de onde essa raiz foi obtida. Se a análise também envolve a retificação, precisa conter a versão correspondente e sua relação com a aprovação. O pacote deve explicar qual pergunta pretende responder. Uma prova válida de um ato isolado pode ser insuficiente para a investigação completa.

## Verifique localmente com entradas bem definidas

Uma verificação independente começa por identificar versões. O verificador precisa reconhecer o codec canônico e as regras da árvore. Deve validar comprimentos e limites antes de processar dados. Deve conferir que a prova se refere à contagem e à posição esperadas. Depois recalcula identidades e compara com a raiz confiável. Um retorno positivo deve descrever exatamente quais verificações foram realizadas.

O procedimento não deve aceitar a identidade de folha fornecida sem compará-la ao conteúdo quando a pergunta inclui integridade do conteúdo. Caso contrário, pode provar a inclusão de um hash e ainda exibir um documento diferente ao usuário. A ligação entre bytes apresentados, identidade canônica e folha é parte essencial da análise. Interfaces devem deixar clara essa cadeia.

Também não devemos confiar apenas em um campo chamado verificado dentro do arquivo. Esse campo é uma declaração do produtor. O consumidor precisa executar suas verificações ou confiar explicitamente numa assinatura e política que cubra a declaração. Copiar o resultado informado pelo servidor para uma tela offline não é verificação independente.

O laboratório posterior do livro usa uma árvore didática com SHA-256 para ensinar o raciocínio. Essa escolha não implementa HRKL, BLAKE3, domínio e serialização do projeto. A utilidade do laboratório está em observar a mudança de raiz e o caminho de prova. A edição precisa manter esse limite para que o exemplo não seja confundido com ferramenta de verificação de produção.

## Use resultados negativos com precisão

Se a verificação falha, pode haver conteúdo alterado, prova errada, raiz errada, codec incompatível ou erro do verificador. O resultado indica que a combinação de entradas não satisfaz o contrato. Ele não demonstra automaticamente um ataque. O relatório deve registrar o ponto de divergência e preservar as entradas para diagnóstico. Atribuir intenção exige outras evidências.

Um CRC pode continuar correto depois de alteração porque foi recalculado. Um hash pode divergir por corrupção acidental. Um arquivo pode conter uma prova de outra folha por erro de seleção. Esses casos mostram por que não devemos mapear CRC inválido para falha de hardware e hash inválido para fraude como uma regra infalível. Mecanismos detectam relações matemáticas, não motivações.

Uma verificação positiva também precisa de precisão. Podemos afirmar que o conteúdo apresentado produz determinada identidade e que essa identidade está incluída na raiz de referência sob o contrato verificado. Não podemos afirmar, somente daí, que o documento é verdadeiro, a aprovação é legítima ou nenhum registro foi omitido. Resultados proporcionais à evidência permitem usar a prova sem promessas indevidas.

É útil separar estados de verificação. Conteúdo conferido. Inclusão conferida. Referência autenticada sob uma política. Recorte histórico avaliado. Essas condições podem aparecer separadamente no relatório. Um único selo verde tende a esconder quais perguntas permaneceram sem resposta e dificulta comparar verificadores diferentes.

## Caso de falha com raiz substituída

Um operador altera o beneficiário exibido na aprovação e produz uma árvore nova. Entrega conteúdo, prova e raiz novos ao auditor. O verificador recebe apenas esse pacote e encontra consistência interna. A verificação funciona matematicamente, mas não detecta a substituição porque não possui a raiz publicada antes da alteração nem outra referência autenticada pertinente.

O tratamento é corrigir a fronteira de confiança. A raiz usada para comparação precisa vir de um procedimento que o adversário considerado não possa substituir silenciosamente. Isso pode envolver publicação externa, assinatura com controle separado ou cópia preservada. O mecanismo deve ser escolhido conforme o modelo de ameaça. Não basta aumentar o tamanho do hash ou acrescentar mais níveis à árvore.

Se a raiz anterior estiver disponível, a nova representação não corresponderá a ela. O relatório pode registrar a divergência. Ainda será necessário investigar quem alterou o conteúdo e por qual caminho. A matemática ajuda a detectar a diferença; os registros de acesso e operação ajudam a atribuir responsabilidade. A separação permite uma investigação mais sólida.

Outro caso ocorre quando a prova válida da aprovação é usada para ocultar uma revogação posterior. A inclusão é verdadeira, mas a conclusão de aprovação vigente é falsa. Para avaliar vigência, precisamos do recorte histórico e da regra de projeção. Prova de inclusão e consulta de estado respondem a perguntas diferentes.

## Exercício de alcance de uma prova

O pacote de `P-2026-001` contém a aprovação, uma prova válida e uma raiz autenticada sob a política do exemplo. Não contém a retificação nem informações de atos posteriores. O relatório afirma que a aprovação pertence ao conjunto publicado e que o processo permanece aprovado atualmente. Avalie as duas afirmações.

**Resposta comentada.** A primeira pode ser sustentada pela inclusão e pela referência, desde que conteúdo, codec e contexto tenham sido conferidos. A segunda exige informação sobre atos posteriores e regra de vigência. A prova isolada não demonstra ausência de revogação ou correção. O relatório deve limitar sua conclusão ao conjunto e recorte efetivamente verificados.

Uma extensão pergunta se o pacote prova que a autoridade analisou Pessoa B. Não, a menos que o registro e suas relações preservem a versão de entrada relevante e ela também seja examinada. A árvore demonstra pertencimento de representações. A explicação da decisão exige conteúdo e proveniência. O exercício ajuda a evitar que o mecanismo criptográfico receba perguntas para as quais não foi projetado.

## Referências e limites

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. Domínios, promoção de folha ímpar, contagem e acumulador estão em [crates/heraclitus-log/src/v6/merkle.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/merkle.rs). A separação de identidades aparece em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

O posicionamento institucional está no [README](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md). Esta revisão não executou uma verificação HRKL nem mediu velocidade de BLAKE3. Não atribuímos tamanho fixo a provas nem garantia automática de autoria, intenção ou admissibilidade. As demonstrações são conceituais e preparam o leitor para examinar um verificador real com suas entradas e política de confiança.
