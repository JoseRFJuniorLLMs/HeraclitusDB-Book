# Verifique inclusão com uma raiz de confiança

> “Cuidado com os bugs no código acima; eu apenas provei que ele está correto, não o testei.”
>
> — Donald Knuth, nota a Peter van Emde Boas, 1977

> “Não basta ser um bom jogador. É preciso também jogar bem.”
>
> — Frase atribuída a Siegbert Tarrasch

Fred motinha levou a Kleber Giordani um arquivo de aprovação, um hash e a satisfação de quem havia descoberto uma conferência objetiva. Recalculou o valor: igual. Kleber Giordani perguntou de onde viera a referência.

— Do mesmo pacote.

— E quem troca o arquivo consegue trocar o pacote?

O silêncio era conhecido; a equipe já o havia encontrado no primeiro capítulo. Em `P-2026-001`, conferir que os bytes correspondem ao valor informado é útil. Para detectar substituição histórica, ainda precisamos saber por que aceitamos aquele valor como referência.

Uma **árvore de Merkle** organiza identidades de muitos registros e permite produzir provas de inclusão relativamente pequenas. Com uma prova, verificamos que uma folha participa da raiz escolhida sob as regras da árvore. A raiz, porém, precisa vir de uma referência confiável: outro sistema, uma assinatura ou um procedimento de publicação com premissas conhecidas. Se o mesmo adversário puder substituir conjunto e raiz, pode entregar outro conjunto perfeitamente consistente. A conta confere; a pergunta histórica continua aberta.

Este capítulo explica o mecanismo e seus limites com os acontecimentos do processo sintético. Vamos separar identidade de conteúdo, inclusão, autenticidade da referência e significado do registro. Essa separação permite verificar o que a matemática realmente sustenta e evita transformar uma prova de bytes em conclusão sobre intenção, autorização ou verdade no mundo.


## Ralph Merkle e compromissos com muitos registros

Ralph Merkle é um cientista da computação e pesquisador de criptografia. Sua pesquisa contribuiu para a criptografia de chave pública e para estruturas de autenticação baseadas em hashes. Sua tese de Stanford, de 1979, é uma referência histórica para esses trabalhos. A árvore que leva seu nome é importante porque permite relacionar um item a um compromisso resumido sobre muitos itens sem enviar o conjunto inteiro. [Tese de Merkle — Secrecy, Authentication, and Public Key Systems](https://www.ralphmerkle.com/papers/Thesis1979.pdf), acesso em 1 out. 2026.

Gotardo dispensa a excursão às moedas digitais: seu problema já é suficientemente interessante. Ela quer mostrar que a aprovação participa do conjunto representado por uma raiz conhecida. A estrutura oferece essa prova sobre representação e conjunto. A confiança na origem da raiz continua como responsabilidade adicional. É essa divisão que interessa ao livro de processos.

## Folha, raiz, colisão e prova de inclusão

Uma **folha** é um elemento na base da árvore. Um **nó interno** combina valores de outros nós segundo a regra do protocolo. A **raiz** resume o conjunto estruturado. Uma **prova de inclusão** fornece os valores e posições necessários para recalcular o caminho de uma folha até a raiz. O verificador compara o resultado com a referência que já aceita.

Uma **colisão** ocorre quando entradas diferentes produzem o mesmo hash. A resistência a construir colisões é uma propriedade exigida de funções criptográficas usadas nesses compromissos. **Hash** não é criptografia reversível: calcular a identidade de um documento não oculta seu conteúdo. Se o documento contém dados pessoais, publicar o hash também exige examinar se informações previsíveis permitem testar hipóteses sobre o conteúdo.

## Comece pela identidade de um registro

Uma função de hash criptográfica transforma uma sequência de bytes em um valor de tamanho fixo. O valor permite comparar identidades sob propriedades do algoritmo e do contrato de codificação. Uma pequena alteração no conteúdo normalmente produz outro valor. Porém, o procedimento precisa definir exatamente quais bytes entram. Se versões diferentes serializam o mesmo objeto de formas distintas, seus hashes podem divergir sem que o significado de domínio tenha mudado.

Esmyke retoma os dois arquivos do capítulo de armazenamento. No HRKL v6, a identidade canônica do registro é distinta do digest físico do arquivo. Isso permite comprimir e reorganizar bytes sem mudar a sequência lógica. Para conferir a aprovação, precisamos conhecer o **codec**, a regra de codificação canônica, e os campos incluídos na identidade. Calcular o hash do texto que a tela mostra não equivale, necessariamente, a conferir o registro inteiro. A tela pode estar mostrando só uma parte dele.

Kleber Giordani clica no anexo e encontra um endereço sem objeto. O hash do episódio preservou a referência, mas não trouxe o documento de volta. Se a referência contiver identidade de conteúdo, poderá ajudar a conferir o anexo quando ele for obtido. Disponibilidade exige sua própria política de preservação. Kleber Giordani compara a situação a guardar um recibo de entrega sem garantir onde ficou a caixa: o recibo é útil, mas não substitui o conteúdo perdido.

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

Fred motinha encontra uma implementação genérica que duplica a última folha quando o nível é ímpar. Parece uma substituição simples. Esmyke aponta o contrato do HRKL: ali o último nó é **promovido**, não duplicado, e a contagem participa da raiz final. Um verificador que faz outra escolha não confere a mesma árvore, mesmo usando BLAKE3. Algoritmo de hash igual não compensa regras de árvore diferentes. A diferença pequena no desenho vira uma diferença completa no resultado.

O acumulador trabalha com níveis pendentes e não precisa manter todas as folhas em memória para calcular a raiz. Essa propriedade facilita processamento sequencial. Entretanto, produzir e verificar provas envolve informações adicionais. O leitor não deve concluir que o cálculo incremental da raiz gera automaticamente qualquer pacote de evidências ou política de exportação desejada.

O projeto também mantém um modelo formal da árvore em Lean, e sua história rende uma lição de humildade. Uma versão do modelo assumia que uma soma era injetiva, o que é falso; a release v3.0.4 corrigiu a premissa, e o modelo atual usa termos simbólicos com domínios distintos para folhas e nós. O próprio README avisa o alcance: o modelo prova a identidade de árvores válidas nesse mundo simbólico; não prova resistência a colisões de um hash finito nem que o código Rust implementa o modelo. Kleber Giordani lembrou a epígrafe de Knuth, que provou um código sem testá-lo. Aqui é o contrário: o código é testado, e a prova é de um modelo. As duas coisas valem, cada uma no seu tamanho.

## Entenda o caminho de inclusão

Para verificar uma folha, precisamos dos nós irmãos que permitem reconstruir o caminho até a raiz. Também precisamos da posição e das regras de combinação. A cada nível, o verificador combina o valor atual com o irmão na direção correta. Depois aplica o fechamento da raiz conforme o contrato. O resultado deve corresponder à raiz de referência.

A figura usa quatro acontecimentos para mostrar o caminho da aprovação. Ela ilustra a estrutura conceitual e não pretende reproduzir todos os bytes de uma prova HRKL.

![A prova de inclusão da aprovação reúne os irmãos necessários para recalcular a raiz do conjunto preservado. {w=90%}](imagens/cap09-fluxo.png)

A prova evita que Gotardo precise carregar todo o segmento para conferir uma aprovação. Em árvores balanceadas, o caminho cresce aproximadamente com o logaritmo do número de folhas. Ainda assim, o pacote real inclui campos, versões e metadados. Fred motinha quer reservar um tamanho fixo para a exportação; Kleber Giordani pede primeiro o contrato. “Prova pequena” descreve uma relação de crescimento, não um número universal de bytes.

Gotardo confere a inclusão da aprovação e pergunta se o processo segue aprovado. Precisamos buscar outros atos. A prova não diz, sozinha, se houve revogação, se a aprovação era a última ou se a retificação foi considerada. Também não demonstra que a exportação reuniu tudo. A matemática respondeu ao pertencimento na raiz fornecida; o estado atual exige recorte e regra de interpretação.

## Preserve a raiz fora da fronteira que deseja questionar

Kleber Giordani coloca evento, prova e raiz dentro da mesma pasta controlada pelo mesmo operador. Se ele puder trocar os três, a comparação interna não detectará a substituição. Uma raiz anterior sob outro domínio de controle pode ajudar; uma assinatura pode vinculá-la a uma chave; um carimbo de tempo pode acrescentar informação sob sua própria cadeia de confiança. O mecanismo precisa corresponder à fronteira que queremos questionar. Guardar outra cópia na mesma fronteira não a torna independente por mudança de nome.

Uma assinatura exige verificar algoritmo, chave, cadeia aplicável e política. Uma chave válida para um uso não é automaticamente autorizada para publicar qualquer evidência. Uma assinatura preservada também precisa ser avaliada diante de comprometimento ou revogação conforme o procedimento adotado. O hash do conteúdo não resolve essas perguntas. O sistema deve oferecer dados suficientes para o verificador aplicar sua política.

O README do HeraclitusDB descreve capacidades de evidência e distingue posicionamento técnico de certificação institucional. A revisão não auditou integralmente os caminhos de assinatura e carimbo. Por isso, não atribuiremos a cada manifesto uma assinatura ou carimbo obrigatório, nem concluiriremos que qualquer exportação possui um estado jurídico específico. O texto permanece na fronteira de verificação de engenharia examinada.

Para `P-2026-001`, um pacote útil pode conter a aprovação, sua identidade, a prova, a raiz publicada e a indicação de onde essa raiz foi obtida. Se a análise também envolve a retificação, precisa conter a versão correspondente e sua relação com a aprovação. O pacote deve explicar qual pergunta pretende responder. Uma prova válida de um ato isolado pode ser insuficiente para a investigação completa.

## Verifique localmente com entradas bem definidas

Uma verificação independente começa por identificar versões. O verificador precisa reconhecer o codec canônico e as regras da árvore. Deve validar comprimentos e limites antes de processar dados. Deve conferir que a prova se refere à contagem e à posição esperadas. Depois recalcula identidades e compara com a raiz confiável. Um retorno positivo deve descrever exatamente quais verificações foram realizadas.

Fred motinha coloca conteúdo e identidade lado a lado no roteiro de verificação: o valor fornecido precisa ser conferido contra os bytes quando a pergunta inclui integridade do conteúdo. Sem essa ligação, poderíamos verificar a inclusão de um hash e mostrar ao leitor outro documento. Identidade canônica, folha e bytes apresentados precisam formar uma cadeia explícita. A interface deve ajudar o consumidor a conferir essa cadeia.

O pacote de Fred motinha contém um campo `verificado`. Kleber Giordani pergunta quem o verificou. O campo é uma declaração do produtor: o consumidor precisa executar as verificações ou confiar explicitamente numa assinatura e política que cubram essa declaração. Uma tela **offline**, sem conexão, que só repete a palavra recebida não fez verificação independente. O adjetivo precisa corresponder a uma operação, não apenas a um rótulo verde.

O laboratório posterior do livro usa uma árvore didática com SHA-256 para ensinar o raciocínio. Essa escolha não implementa HRKL, BLAKE3, domínio e serialização do projeto. A utilidade do laboratório está em observar a mudança de raiz e o caminho de prova. A edição precisa manter esse limite para que o exemplo não seja confundido com ferramenta de verificação de produção.

## Use resultados negativos com precisão

Se a verificação falha, pode haver conteúdo alterado, prova errada, raiz errada, codec incompatível ou erro do verificador. O resultado indica que a combinação de entradas não satisfaz o contrato. Ele não demonstra automaticamente um ataque. O relatório deve registrar o ponto de divergência e preservar as entradas para diagnóstico. Atribuir intenção exige outras evidências.

Velho Satanico apresenta três cartões: bytes alterados com CRC recalculado, hash divergente por corrupção acidental e prova de outra folha selecionada por engano. Os resultados não permitem distribuir automaticamente as etiquetas “hardware” e “fraude”. O mecanismo identifica uma relação matemática que falhou. A causa pede outras evidências. O relatório preserva entradas e ponto da divergência antes de tentar atribuir intenção.

Uma verificação positiva também precisa de precisão. Podemos afirmar que o conteúdo apresentado produz determinada identidade e que essa identidade está incluída na raiz de referência sob o contrato verificado. Não podemos afirmar, somente daí, que o documento é verdadeiro, a aprovação é legítima ou nenhum registro foi omitido. Resultados proporcionais à evidência permitem usar a prova sem promessas indevidas.

Kleber Giordani divide o parecer em verificações específicas: conteúdo conferido, inclusão conferida, referência autenticada sob determinada política, recorte histórico avaliado. Agora a equipe consegue ver o que foi feito e o que permanece aberto. Fred motinha perde um selo verde enorme e ganha um relatório em que alguém pode confiar por razões visíveis.

## Caso de falha com raiz substituída

No exercício de ameaça de Kleber Giordani, o operador altera a beneficiária da aprovação e produz conteúdo, prova e raiz novos. Entrega tudo a Kleber Giordani, que dispõe apenas daquele pacote. A consistência interna passa. A troca não é detectada porque falta a raiz publicada antes da alteração ou outra referência autenticada pertinente. A árvore funcionou; a fronteira de confiança foi insuficiente. Aumentar a árvore não a faz lembrar da raiz que ninguém preservou.

O tratamento é corrigir a fronteira de confiança. A raiz usada para comparação precisa vir de um procedimento que o adversário considerado não possa substituir silenciosamente. Isso pode envolver publicação externa, assinatura com controle separado ou cópia preservada. O mecanismo deve ser escolhido conforme o modelo de ameaça. Não basta aumentar o tamanho do hash ou acrescentar mais níveis à árvore.

Se a raiz anterior estiver disponível, a nova representação não corresponderá a ela. O relatório pode registrar a divergência. Ainda será necessário investigar quem alterou o conteúdo e por qual caminho. A matemática ajuda a detectar a diferença; os registros de acesso e operação ajudam a atribuir responsabilidade. A separação permite uma investigação mais sólida.

Há um segundo truque mais discreto: usar uma prova válida da aprovação e deixar a revogação posterior fora da apresentação. A inclusão continua verdadeira, mas a frase “permanece aprovado” pode ser falsa. Gotardo já conhece o engano da ficha atual; agora vê sua versão criptográfica. Precisamos do recorte histórico e da regra de vigência, além da prova do ato escolhido.

## Exercício de alcance de uma prova

Para o exercício, o pacote de `P-2026-001` contém aprovação, prova válida e raiz autenticada sob a política do exemplo. Retificação e atos posteriores ficaram fora. Fred motinha escreve duas frases: “A aprovação pertence ao conjunto publicado” e “O processo permanece aprovado atualmente”. Kleber Giordani pede que você revise as duas antes de liberar o relatório: qual pode ser sustentada, com quais condições, e qual informação ainda falta?

**Resposta comentada.** A primeira pode ser sustentada pela inclusão e pela referência, desde que conteúdo, codec e contexto tenham sido conferidos. A segunda exige informação sobre atos posteriores e regra de vigência. A prova isolada não demonstra ausência de revogação ou correção. O relatório deve limitar sua conclusão ao conjunto e recorte efetivamente verificados.

Uma extensão pergunta se o pacote prova que a autoridade analisou Pessoa B. Não, a menos que o registro e suas relações preservem a versão de entrada relevante e ela também seja examinada. A árvore demonstra pertencimento de representações. A explicação da decisão exige conteúdo e proveniência. O exercício ajuda a evitar que o mecanismo criptográfico receba perguntas para as quais não foi projetado.

> **Lance de Kleber.** Ao fim de uma partida oficial, os dois jogadores assinam as duas planilhas, com o resultado. O que vale para a classificação é esse registro conferido, não o placar que alguém anotou num guardanapo. Fred motinha tentou provar a Kleber que vencera uma partida no clube mostrando a foto da posição final; ela perguntou quem tinha assinado a foto. Em inglês, *check* serve tanto para xeque quanto para conferência, e Kleber considera essa a única coincidência linguística honesta do idioma: um rei em xeque e um hash conferido exigem que alguém olhe o tabuleiro a partir de uma referência que não foi escolhida por quem quer vencer.

## Referências e limites

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O modelo formal está em `lean/ProofMerkleTree.lean`, com o escopo descrito em `lean/README.md`. Domínios, promoção de folha ímpar, contagem e acumulador estão em [crates/heraclitus-log/src/v6/merkle.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/merkle.rs). A separação de identidades aparece em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs).

O posicionamento institucional está no [README](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/README.md). Esta revisão não executou uma verificação HRKL nem mediu velocidade de BLAKE3. Não atribuímos tamanho fixo a provas nem garantia automática de autoria, intenção ou admissibilidade. As demonstrações são conceituais e preparam o leitor para examinar um verificador real com suas entradas e política de confiança.
