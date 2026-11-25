# Conectores assinados e a administração da confiança

> “Você não pode confiar em código que não criou inteiramente com as próprias mãos.”
>
> — Ken Thompson, *Reflections on Trusting Trust*, 1984

> “É sempre melhor sacrificar as peças do adversário.”
>
> — Savielly Tartakower

Fred motinha colocou o pacote novo na mesa de revisão e anunciou: assinado, portanto aprovado. Kleber Giordani perguntou quem confiava na chave; Gotardo perguntou por que retificação recusada havia virado concluída na amostra. O silêncio foi mais rápido que o download. No laboratório fictício, o conector de P-2026-001 ganhou uma atualização que também altera uma regra antiga. Precisamos conhecer o publicador, verificar os bytes e revisar a interpretação. A assinatura ajuda numa parte desse trabalho.

O *registry*, o catálogo de artefatos do Forge, organiza pacotes e verificação. Vamos separar autenticidade do pacote, confiança na chave e qualidade semântica do conector. Kleber Giordani reserva uma coluna para cada pergunta no parecer. Um pacote legitimamente assinado ainda pode carregar regra errada ou maliciosa quando o processo de publicação foi comprometido. A cadeia de suprimentos reúne etapas e responsáveis; usar criptografia numa delas não encerra a investigação das demais.


## Diffie e Hellman e a separação entre chaves

Whitfield Diffie e Martin Hellman são pesquisadores de criptografia cujo artigo de 1976 apresentou uma contribuição fundamental à discussão de criptografia de chave pública. O trabalho mostrou a importância de examinar novos meios de estabelecer segredos e autenticação sem reduzir todo o problema ao compartilhamento prévio de uma única chave secreta. [Diffie e Hellman — New Directions in Cryptography](https://users.ece.cmu.edu/~adrian/731-sp04/readings/DH-76.pdf), acesso em 1 out. 2026.

Para o conector do livro, essa tradição ajuda a separar responsabilidades. O emissor pode assinar uma declaração com uma chave privada, e o receptor pode verificá-la com a chave pública correspondente. Ainda precisamos decidir como essa chave é associada a uma identidade e qual autorização a identidade possui. Verificar uma operação matemática não conclui toda a administração da confiança.

## Assinatura, HMAC, AEAD e nonce

Kleber Giordani começa por dois mecanismos que Fred motinha havia juntado no mesmo slide. A **assinatura digital** usa a chave pública correspondente para verificar uma declaração associada à chave privada. **HMAC**, *Hash-based Message Authentication Code*, é um código de autenticação feito com hash e segredo compartilhado. Quem tem esse segredo pode produzir o código; por isso, HMAC não oferece a mesma separação de papéis de uma assinatura pública. O mecanismo precisa combinar com a evidência que queremos obter.

**AEAD**, _Authenticated Encryption with Associated Data_, combina confidencialidade e autenticação, incluindo dados associados que não precisam ser cifrados. Um **nonce** é um valor cujo uso deve satisfazer as exigências do algoritmo; em muitos esquemas, reutilizá-lo com a mesma chave compromete a segurança. **Rotação de chaves** troca material ou identificadores segundo uma política. Precisamos conservar referências suficientes para verificar mensagens antigas sem aceitar chaves revogadas para novas operações.

## O pacote precisa ser identificado

O `.hcx` empacota o conteúdo do conector. Os scripts e a implementação locais oferecem assinatura e verificação; o README orienta confiar em `publisher.pub` ou configurar outra chave pública explícita. Kleber Giordani pergunta onde essa âncora ficará guardada. Se pacote e chave puderem ser substituídos juntos sob o mesmo controle irrestrito, o atacante poderá trocar ambos. A verificação matemática continuará bonita no terminal e perderá a autoridade que deveria representar.

Kleber Giordani confere os bytes e devolve a amostra da regra. A assinatura os vincula à posse da chave privada correspondente; não informa quem revisou o significado nem se o parser cobre todos os formatos. Também não elimina falhas nas bibliotecas de execução. Dependências, ambiente de *build* — a produção do artefato executável — e acesso à publicação continuam sob responsabilidade da equipe. O selo ajuda a reconhecer o pacote; precisamos saber como ele foi feito e validado.

Gotardo coloca lado a lado pedido de retificação e retificação concluída. A nova regra de P-2026-001 deve distingui-los. Assinar uma regra que confunde esses estados preserva a autoria dos bytes incorretos, sem consertar a interpretação. A revisão semântica examina exemplos e consequências no domínio. Velho Satanico resume a diferença com a caneta de Kleber Giordani: reconhecer uma assinatura não significa concordar com tudo o que o documento afirma.

## Verificar antes de executar

A ordem do carregamento importa: o Forge descrito verifica o artefato antes de usar as regras. Kleber Giordani confere ainda formato, limites de leitura e caminhos. Fred motinha pergunta por que tanto cuidado com algo assinado. Um pacote autenticado ainda pode explorar um parser vulnerável. Assinatura e robustez do analisador cobrem problemas complementares; precisamos das duas ao lidar com um artefato que será interpretado pelo serviço.

A figura organiza as três decisões. Um pacote passa pelo controle criptográfico e pela validação semântica antes de ser habilitado para a fonte escolhida.

![A habilitação de um conector depende da âncora de confiança, da integridade do pacote e da revisão de suas regras. {w=90%}](imagens/cap18-fluxo.png)

Na figura, acompanhe as decisões sem pular o aceite local. Publicar autoriza distribuir uma versão; habilitá-la para uma fonte exige conferir compatibilidade e perfil operacional. Gotardo lembra que dois postos podem usar versões diferentes da aplicação. Uma regra aprovada para uma pode interpretar mal a outra. Kleber Giordani não precisa repetir toda a investigação a cada tela, mas precisa de evidência que corresponda à fonte que realmente produzirá as mensagens.

O script local oferece uma operação de verificação do conjunto. O exemplo seguinte é uma checagem a executar no projeto Forge configurado, sem incluir chave privada e sem publicar artefatos.

```powershell
python forge_sign.py verify-all
```

O resultado precisa ser interpretado. Verificação bem-sucedida significa que os artefatos atendem ao contrato criptográfico daquela ferramenta e âncora. Não significa que o conector foi testado contra todos os logs da organização. Tampouco demonstra que o binário do runner em uso corresponde ao esperado. O inventário operacional precisa relacionar esses elementos.

## A chave pública merece um procedimento

Fred motinha põe a chave pública no mesmo pacote para facilitar. Kleber Giordani explica: ela não é secreta, mas precisamos comprovar que é a chave da autoridade esperada. A implantação deve distribuí-la por caminho controlado e registrar sua impressão digital verificável. Trocar a âncora exige administração. Aceitar automaticamente a chave que vier com qualquer pacote permite ao atacante escolher a própria autoridade e produzir uma assinatura perfeitamente válida para ela.

A chave privada precisa de proteção compatível com o ambiente. Kleber Giordani pode recomendar um HSM, módulo de segurança de hardware, e um processo controlado de uso; a ausência da chave no repositório não comprova esse armazenamento nem que ele seja offline. Kleber Giordani pede distinguir recomendação e configuração demonstrada. Backups, recuperação e revogação fazem parte da política: perder a capacidade de assinar também impede distribuir atualizações legítimas.

A rotação exige uma janela de compatibilidade definida. Pacotes antigos podem continuar necessários para reproduzir interpretações históricas. Uma organização pode conservar a chave pública antiga para verificação e impedir novas publicações com a chave privada aposentada. Revogar confiança em uma chave comprometida exige avaliar artefatos publicados e definir quais continuam autorizados, com base em evidência e período.

## Versão do conector faz parte da evidência

Esmyke procura qual versão interpretou a observação de P-2026-001. Uma regra antiga tratava alteração como conclusão; a nova separa tentativa de sucesso. Reprocessar o mesmo texto pode produzir outro resultado. Precisamos identificar a regra e registrar a nova interpretação, com referência à anterior quando apropriado. Substituir silenciosamente o fato antigo apagaria a história da correção, justo quando Kleber Giordani precisa explicar por que a equipe acreditou nele.

O inventário local pode relacionar pacotes, hashes, binários e revisões. Essa relação ajuda a identificar o que estava em execução, mas precisa ser consumida pelo procedimento operacional. A existência de uma ferramenta de inventário não prova que todo serviço bloqueará automaticamente sua inicialização diante de qualquer divergência. Precisamos conferir a ligação concreta entre ferramenta e serviço.

Fred motinha escreve melhorias diversas na descrição da *release*, a versão publicada. Gotardo pede uma frase que ajude o atendimento: agora a regra distingue solicitação de retificação de confirmação. A nota deve explicar o problema corrigido, o impacto e as amostras negativas, como uma mensagem de erro que não pode gerar sucesso. Esse texto orienta o aceite e a revisão dos fatos já processados; a coleção de siglas pode ficar na documentação do mecanismo.

## Dependências e distribuição continuam relevantes

O runner e as ferramentas de assinatura possuem dependências. Um pacote de regras autenticado não protege automaticamente o compilador, a biblioteca criptográfica ou o sistema operacional. Atualizações dessas peças também precisam ser controladas. Fixar versões e revisar alterações pode ajudar a reproduzir builds, mas não elimina todo risco. O procedimento deve conservar o que foi instalado e como foi validado.

Na distribuição, o operador precisa conferir caminhos e permissões. O serviço deve ler artefatos aprovados e não escrever no diretório de confiança sem necessidade. A conta que publica não deve ser confundida com a conta que ingere. Separar responsabilidades reduz o alcance de um comprometimento de uma única conta, sem depender de afirmações absolutas sobre segurança.

O *rollback*, retorno à versão anterior, também afeta o domínio. Gotardo quer recuperar disponibilidade; Kleber Giordani lembra que a regra antiga pode reintroduzir a interpretação errada. Se a fonte mudou de formato, o conector anterior pode encaminhar observações à quarentena. A equipe precisa escolher a consequência aceitável, conservar as versões e preservar evidência do intervalo afetado. Voltar atrás no pacote não desfaz o que já foi interpretado.

## Exercício com solução comentada

A amostra de Gotardo volta como exercício: o pacote tem assinatura válida, mas retificação recusada gera retificação concluída. Fred motinha insiste que o publicador assinou. Explique qual pergunta a assinatura respondeu, qual falha o teste revelou e o que precisa acontecer antes de habilitar essa versão para a fonte.

Kleber Giordani confirma a relação entre pacote e chave confiada. Gotardo demonstra uma falha semântica que pode afetar P-2026-001 e outros processos. São dois resultados compatíveis. O pacote volta à revisão; um teste deve conservar a diferença entre recusa e conclusão. A nova versão será assinada depois da correção, segundo o processo de publicação. A confiança na origem ajuda a localizar responsabilidade; não obriga a aceitar uma regra cujo erro já observamos.

A solução também precisa considerar observações já processadas pela versão defeituosa. Elas podem exigir revisão e uma nova interpretação, com referência à versão anterior. Corrigir apenas o pacote futuro não explica o passado. Assim, confiança na publicação, qualidade da regra e gestão de incidentes tornam-se partes coordenadas do mesmo procedimento.

## Organizar uma publicação que possa ser auditada

Kleber Giordani organiza a publicação como um conjunto: artefato, versão, hash, identidade da chave e resultados dos testes. O hash identifica bytes; a versão organiza a evolução; a chave permite relacionar a assinatura; os testes mostram comportamento nos casos escolhidos. Fred motinha percebe por que nenhum desses itens substitui os demais. Preservar o conjunto permite investigar o que foi distribuído, quem podia autorizá-lo e que evidência sustentou o aceite.

A ferramenta de assinatura calcula um *digest*, resumo criptográfico do conteúdo, segundo regras de empacotamento. Esmyke confere quais caminhos e arquivos entram na conta. O código trata links simbólicos e a exclusão específica do arquivo de assinatura. Fred motinha percebe que assinar um diretório é uma descrição incompleta: publicação e carregamento precisam aplicar o mesmo contrato para verificar os mesmos bytes.

### A revisão do parser

O parser precisa reconhecer formato e preservar semântica. Uma expressão regular ampla pode aumentar a cobertura aparente e diminuir a qualidade. A versão de P-2026-001 deve conter exemplos de retificação solicitada, concluída e recusada. Se a fonte usa um campo de status, o conector deve utilizá-lo em vez de deduzir sucesso por palavras presentes na mensagem.

Também devemos verificar campos de origem. Um endereço ou usuário ausente não deve ser preenchido com uma identidade conveniente. Um valor padrão pode agrupar observações de fontes distintas e criar correlações falsas. O teste de ausência tem tanto valor quanto o teste de preenchimento correto. A normalização deve reduzir variação sem eliminar incerteza legítima.

### Chave comprometida

Kleber Giordani recebe uma suspeita de comprometimento da chave privada. A partir daí, novas assinaturas válidas já não bastam para estabelecer confiança. A equipe precisa delimitar o período e revisar artefatos publicados, podendo revogar distribuição e trocar a âncora conforme o procedimento. Kleber Giordani pede que o histórico de publicação permaneça: apagar os registros em nome da limpeza eliminaria material necessário para entender o incidente e avaliar versões antigas.

Uma nova chave pública deve chegar aos consumidores por um canal de administração apropriado. O pacote suspeito não pode ser sua própria autorização para trocar a âncora. Essa regra é simples, mas fundamental. A confiança inicial não nasce da matemática da assinatura; nasce do procedimento que identifica qual chave representa a autoridade esperada.

### Build e binário do runner

Velho Satanico pergunta qual *runner*, o executável que interpreta as regras, o serviço realmente usa. Se o binário foi substituído, uma verificação externa bem-sucedida não demonstra que o serviço aplica as regras esperadas. Inventário e distribuição devem incluir executáveis e dependências. Nome da pasta e data recente de um build não resolvem a pergunta. Precisamos relacionar caminho efetivo, identidade do binário e versão do pacote.

O instalador local procura candidatos de binário e considera o caminho de build. Esse detalhe mostra por que um arquivo antigo pode permanecer no disco mesmo depois de uma compilação nova. A implantação deve registrar o caminho efetivo e sua identidade. Confiar apenas na data de uma pasta ou no nome do executável pode deixar a atualização pretendida fora do serviço.

### Aceite por fonte e por ambiente

Homologar um artefato no registry não equivale a homologá-lo para todas as organizações. Fontes podem variar em versão, idioma, configuração e campos disponíveis. A própria ferramenta de inventário adota classificação conservadora de homologação. O aceite local precisa verificar a amostra do ambiente e suas condições de acesso, sem alterar o artefato assinado informalmente para fazê-lo funcionar.

Se uma adaptação for necessária, ela deve produzir uma versão revisada, com novos testes e assinatura conforme o processo. Editar arquivos no diretório do pacote depois de verificar quebra a identidade que a assinatura sustentava. O operador deve receber uma forma clara de distinguir configuração permitida e conteúdo autenticado do conector.

### Correção de interpretações antigas

Um conector defeituoso pode ter produzido fatos semanticamente errados com integridade criptográfica válida. A correção deve explicar esse diagnóstico. O histórico pode conservar os fatos anteriores e registrar novas interpretações ou decisões de revisão. A assinatura antiga continua informando quais bytes foram usados, mas não passa a certificar a correção administrativa que os testes posteriores refutaram.

Gotardo devolve P-2026-001 à revisão: a retificação recusada não pode continuar consolidada como concluída depois da descoberta. A equipe precisa identificar processos afetados, janela da versão defeituosa e regra corrigida. O histórico conserva os fatos anteriores e a explicação da correção. Fred motinha atualiza sua frase inicial: o pacote tem assinatura válida e ainda precisa passar pelo aceite semântico. Agora a assinatura participa de uma confiança que conseguimos administrar.

> **Lance de Kleber.** A assinatura dos dois jogadores na planilha prova que ambos concordaram com o resultado registrado. Não prova que nenhum deles consultou um motor escondido no banheiro, nem que o árbitro conferiu cada lance. Por isso torneios sérios combinam planilha assinada com regras de *fair play*, controle de aparelhos e análise posterior. Fred motinha, que abrira o capítulo declarando “assinado, portanto aprovado”, quis saber se então a assinatura não servia para nada. Kleber explicou que serve muito, desde que se saiba exatamente o que foi assinado e por quem. A assinatura responde “quem?”. O conteúdo ainda precisa responder “o quê?”.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/README.md`, `forge_sign.py`, `rust/src/hcx.rs` e `tools/forge_inventory.py`. O Forge foi analisado por seus arquivos locais, sem hash Git fixado neste capítulo. Nenhuma assinatura foi gerada nem um pacote foi instalado durante a revisão editorial. Os procedimentos de rotação, distribuição e aceite são critérios de engenharia a adaptar ao ambiente, e não alegações de que toda implantação já os implementa. O código do Forge não faz parte do repositório do HeraclitusDB e não foi relido na revisão de 25 de novembro de 2026. Do lado do banco, a release v3.0.6 traz o ciclo de vida dos pacotes em `crates/heraclitus-content/src/lib.rs`, que registra quem publicou cada unidade `.hcx`, quando ela foi ativada em qual tenant e com qual digest, sem ler nem executar o pacote; a regra central do módulo é que publicar e ativar são atos diferentes, e um pacote assinado pode estar publicado e ainda não autorizado num tenant.
