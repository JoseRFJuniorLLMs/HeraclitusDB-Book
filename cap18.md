# Conectores assinados e a administração da confiança

O conector que reconhece as mensagens do sistema de protocolos recebeu uma atualização. A mudança adiciona a retificação de beneficiário de P-2026-001, mas também altera uma regra antiga. Antes de instalar, a equipe precisa saber quem publicou o pacote, se os bytes foram modificados e se a interpretação nova é correta. Uma assinatura ajuda a responder parte dessas perguntas. As demais exigem revisão e testes.

O registry do Forge organiza artefatos e sua verificação. Neste capítulo, vamos separar autenticidade do pacote, confiança na chave e qualidade semântica do conector. Essa separação permite discutir ataques à cadeia de suprimentos sem prometer imunidade. Um pacote legitimamente assinado pode conter uma regra errada ou maliciosa se o processo de publicação foi comprometido.


## Diffie e Hellman e a separação entre chaves

Whitfield Diffie e Martin Hellman são pesquisadores de criptografia cujo artigo de 1976 apresentou uma contribuição fundamental à discussão de criptografia de chave pública. O trabalho mostrou a importância de examinar novos meios de estabelecer segredos e autenticação sem reduzir todo o problema ao compartilhamento prévio de uma única chave secreta. [Diffie e Hellman — New Directions in Cryptography](https://users.ece.cmu.edu/~adrian/731-sp04/readings/DH-76.pdf), acesso em 1 out. 2026.

Para o conector do livro, essa tradição ajuda a separar responsabilidades. O emissor pode assinar uma declaração com uma chave privada, e o receptor pode verificá-la com a chave pública correspondente. Ainda precisamos decidir como essa chave é associada a uma identidade e qual autorização a identidade possui. Verificar uma operação matemática não conclui toda a administração da confiança.

## Assinatura, HMAC, AEAD e nonce

Uma **assinatura digital** permite verificar uma declaração associada a uma chave privada usando a chave pública correspondente, conforme o algoritmo. **HMAC**, _Hash-based Message Authentication Code_, é um código de autenticação construído com hash e segredo compartilhado. Como participantes com o segredo podem produzi-lo, ele não oferece a mesma separação de papéis de uma assinatura pública.

**AEAD**, _Authenticated Encryption with Associated Data_, combina confidencialidade e autenticação, incluindo dados associados que não precisam ser cifrados. Um **nonce** é um valor cujo uso deve satisfazer as exigências do algoritmo; em muitos esquemas, reutilizá-lo com a mesma chave compromete a segurança. **Rotação de chaves** troca material ou identificadores segundo uma política. Precisamos conservar referências suficientes para verificar mensagens antigas sem aceitar chaves revogadas para novas operações.

## O pacote precisa ser identificado

O formato `.hcx` empacota conteúdo de um conector. A implementação e os scripts locais oferecem mecanismos de assinatura e verificação. O README orienta a confiança em `publisher.pub` e permite configurar uma chave pública explícita. Essa âncora não deve ficar sob o mesmo controle de escrita irrestrita que um pacote baixado, pois substituir pacote e chave ao mesmo tempo pode esvaziar a verificação pretendida.

A assinatura vincula bytes à posse da chave privada correspondente. Ela não demonstra quem revisou a regra, não prova cobertura de todos os formatos da fonte e não impede falhas em bibliotecas de execução. O desenho pode reduzir determinados riscos, mas a equipe ainda precisa cuidar das dependências, do ambiente de build e dos acessos à publicação.

Para P-2026-001, a nova regra deve distinguir pedido de retificação de retificação concluída. Uma assinatura válida sobre a regra que confunde esses estados preserva a autoria dos bytes incorretos. A revisão semântica precisa avaliar exemplos e consequências de domínio. Essa é uma pergunta diferente de verificar se um arquivo foi adulterado durante a distribuição.

## Verificar antes de executar

O caminho de carregamento descrito no Forge verifica o artefato antes de usar suas regras. Essa ordem reduz a exposição a conteúdo que não passou pelo controle de confiança. Também exige validações de formato, limites de leitura e tratamento de caminhos. Um pacote pode ser assinado e ainda explorar um parser vulnerável; assinatura e robustez do parser são controles complementares.

A figura organiza as três decisões. Um pacote passa pelo controle criptográfico e pela validação semântica antes de ser habilitado para a fonte escolhida.

![A habilitação de um conector depende da âncora de confiança, da integridade do pacote e da revisão de suas regras. {w=90%}](imagens/cap18-fluxo.png)

Observe que a revisão não desaparece depois da assinatura. A publicação registra uma decisão de distribuição, enquanto o aceite local verifica compatibilidade com a fonte e o perfil operacional. Uma atualização aprovada para uma versão do sistema pode não reconhecer corretamente outra versão.

O script local oferece uma operação de verificação do conjunto. O exemplo seguinte é uma checagem a executar no projeto Forge configurado, sem incluir chave privada e sem publicar artefatos.

```powershell
python forge_sign.py verify-all
```

O resultado precisa ser interpretado. Verificação bem-sucedida significa que os artefatos atendem ao contrato criptográfico daquela ferramenta e âncora. Não significa que o conector foi testado contra todos os logs da organização. Tampouco demonstra que o binário do runner em uso corresponde ao esperado. O inventário operacional precisa relacionar esses elementos.

## A chave pública merece um procedimento

Uma chave pública não é segredo, mas sua autenticidade importa. A implantação deve distribuí-la por um caminho controlado e registrar uma impressão digital verificável. Alterar a âncora deve ser uma operação administrada. Se uma nova chave for aceita automaticamente junto com qualquer pacote, o atacante pode escolher a própria chave e produzir uma assinatura matematicamente válida que não representa a autoridade esperada.

A chave privada precisa de proteção adequada ao ambiente. Não podemos afirmar que ela reside em HSM offline apenas porque o repositório não a contém. O livro pode recomendar armazenamento e processo controlados, mas precisa distinguir recomendação de implantação demonstrada. Backups, recuperação e revogação também precisam ser pensados, pois perder a capacidade de assinar impede atualizações legítimas.

A rotação exige uma janela de compatibilidade definida. Pacotes antigos podem continuar necessários para reproduzir interpretações históricas. Uma organização pode conservar a chave pública antiga para verificação e impedir novas publicações com a chave privada aposentada. Revogar confiança em uma chave comprometida exige avaliar artefatos publicados e definir quais continuam autorizados, com base em evidência e período.

## Versão do conector faz parte da evidência

Um fato interpretado deve permitir identificar a regra que o produziu. O caso sintético mostra por quê: uma versão do conector interpretava alteração como conclusão, enquanto a nova versão distingue tentativa e sucesso. Ao reprocessar uma observação antiga, o resultado pode mudar. A nova interpretação deve registrar que foi produzida por outra regra; substituir silenciosamente o fato antigo apagaria a história da correção.

O inventário local pode relacionar pacotes, hashes, binários e revisões. Essa relação ajuda a identificar o que estava em execução, mas precisa ser consumida pelo procedimento operacional. A existência de uma ferramenta de inventário não prova que todo serviço bloqueará automaticamente sua inicialização diante de qualquer divergência. Precisamos conferir a ligação concreta entre ferramenta e serviço.

Uma descrição de release deve explicar o problema corrigido e seu impacto. Para a atualização do processo, o texto pode informar que a regra agora diferencia uma solicitação de retificação da confirmação. Também deve apresentar amostras negativas: uma mensagem de erro não pode produzir um fato de sucesso. Essa prática é mais esclarecedora do que uma lista de siglas e algoritmos.

## Dependências e distribuição continuam relevantes

O runner e as ferramentas de assinatura possuem dependências. Um pacote de regras autenticado não protege automaticamente o compilador, a biblioteca criptográfica ou o sistema operacional. Atualizações dessas peças também precisam ser controladas. Fixar versões e revisar alterações pode ajudar a reproduzir builds, mas não elimina todo risco. O procedimento deve conservar o que foi instalado e como foi validado.

Na distribuição, o operador precisa conferir caminhos e permissões. O serviço deve ler artefatos aprovados e não escrever no diretório de confiança sem necessidade. A conta que publica não deve ser confundida com a conta que ingere. Separar responsabilidades reduz o alcance de um comprometimento de uma única conta, sem depender de afirmações absolutas sobre segurança.

O rollback também é uma decisão de domínio. Voltar ao pacote antigo pode restaurar disponibilidade, mas reintroduzir a interpretação incorreta que motivou a atualização. Se a fonte mudou o formato, o conector antigo pode mandar observações para quarentena. O operador precisa saber qual consequência é aceitável e preservar evidências do intervalo afetado.

## Exercício com solução comentada

Um pacote novo tem assinatura válida, mas seus testes mostram que a mensagem retificação recusada gera um fato retificação concluída. Um colega argumenta que o pacote deve ser aceito porque foi assinado pelo publicador. Explique o erro dessa decisão e proponha o caminho adequado.

A assinatura demonstra a relação entre o pacote e a chave confiada, não a correção da interpretação. O caso negativo mostrou uma falha semântica que pode afetar P-2026-001 e outros processos. O pacote deve voltar à revisão da regra, com um teste que preserve a diferença entre recusa e conclusão. A assinatura de uma nova versão deve ocorrer depois dessa correção conforme o processo de publicação.

A solução também precisa considerar observações já processadas pela versão defeituosa. Elas podem exigir revisão e uma nova interpretação, com referência à versão anterior. Corrigir apenas o pacote futuro não explica o passado. Assim, confiança na publicação, qualidade da regra e gestão de incidentes tornam-se partes coordenadas do mesmo procedimento.

## Organizar uma publicação que possa ser auditada

Uma publicação deve reunir artefato, versão, hash, identidade da chave e resultado dos testes de interpretação. Esses elementos respondem perguntas diferentes. O hash identifica bytes; a versão ajuda a administrar evolução; a chave vincula assinatura; os testes mostram comportamento em casos escolhidos. A organização precisa conservar o conjunto, pois qualquer elemento isolado oferece uma explicação incompleta.

A implementação local de assinatura calcula um digest do conteúdo do artefato conforme regras determinadas. Caminhos e arquivos incluídos importam. O próprio código trata links simbólicos e a exclusão específica do arquivo de assinatura. Não devemos resumir isso como assina qualquer diretório sem ressalvas. A verificação depende do mesmo contrato de empacotamento na publicação e no carregamento.

### A revisão do parser

O parser precisa reconhecer formato e preservar semântica. Uma expressão regular ampla pode aumentar a cobertura aparente e diminuir a qualidade. A versão de P-2026-001 deve conter exemplos de retificação solicitada, concluída e recusada. Se a fonte usa um campo de status, o conector deve utilizá-lo em vez de deduzir sucesso por palavras presentes na mensagem.

Também devemos verificar campos de origem. Um endereço ou usuário ausente não deve ser preenchido com uma identidade conveniente. Um valor padrão pode agrupar observações de fontes distintas e criar correlações falsas. O teste de ausência tem tanto valor quanto o teste de preenchimento correto. A normalização deve reduzir variação sem eliminar incerteza legítima.

### Chave comprometida

Quando existe suspeita de comprometimento da chave privada, novas assinaturas válidas deixam de ser suficientes para estabelecer confiança. A equipe precisa delimitar o período e revisar os artefatos publicados. O processo pode revogar distribuição e trocar a âncora, mas deve preservar evidências sobre versões antigas. Apagar todos os registros de publicação elimina justamente o material necessário para investigar o incidente.

Uma nova chave pública deve chegar aos consumidores por um canal de administração apropriado. O pacote suspeito não pode ser sua própria autorização para trocar a âncora. Essa regra é simples, mas fundamental. A confiança inicial não nasce da matemática da assinatura; nasce do procedimento que identifica qual chave representa a autoridade esperada.

### Build e binário do runner

O pacote assinado será interpretado por um binário. Se o runner foi substituído, uma verificação externa bem-sucedida não demonstra que o serviço aplica as mesmas regras. Inventário e controle de distribuição precisam incluir binários e dependências. A análise local distingue ferramentas demonstrativas e caminhos de operação. O serviço deve apontar para a versão correta, especialmente quando builds usam diretórios de saída diferentes.

O instalador local procura candidatos de binário e considera o caminho de build. Esse detalhe mostra por que um arquivo antigo pode permanecer no disco mesmo depois de uma compilação nova. A implantação deve registrar o caminho efetivo e sua identidade. Confiar apenas na data de uma pasta ou no nome do executável pode deixar a atualização pretendida fora do serviço.

### Aceite por fonte e por ambiente

Homologar um artefato no registry não equivale a homologá-lo para todas as organizações. Fontes podem variar em versão, idioma, configuração e campos disponíveis. A própria ferramenta de inventário adota classificação conservadora de homologação. O aceite local precisa verificar a amostra do ambiente e suas condições de acesso, sem alterar o artefato assinado informalmente para fazê-lo funcionar.

Se uma adaptação for necessária, ela deve produzir uma versão revisada, com novos testes e assinatura conforme o processo. Editar arquivos no diretório do pacote depois de verificar quebra a identidade que a assinatura sustentava. O operador deve receber uma forma clara de distinguir configuração permitida e conteúdo autenticado do conector.

### Correção de interpretações antigas

Um conector defeituoso pode ter produzido fatos semanticamente errados com integridade criptográfica válida. A correção deve explicar esse diagnóstico. O histórico pode conservar os fatos anteriores e registrar novas interpretações ou decisões de revisão. A assinatura antiga continua informando quais bytes foram usados, mas não passa a certificar a correção administrativa que os testes posteriores refutaram.

No P-2026-001, a retificação recusada não pode permanecer consolidada como concluída depois da descoberta. A revisão precisa identificar os processos afetados, a janela da versão defeituosa e a regra corrigida. Esse caminho transforma o incidente em informação auditável. O registry assinado participa da explicação ao identificar versões, sem substituir a responsabilidade de corrigir o domínio.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/README.md`, `forge_sign.py`, `rust/src/hcx.rs` e `tools/forge_inventory.py`. O Forge foi analisado por seus arquivos locais, sem hash Git fixado neste capítulo. Nenhuma assinatura foi gerada nem um pacote foi instalado durante a revisão editorial. Os procedimentos de rotação, distribuição e aceite são critérios de engenharia a adaptar ao ambiente, e não alegações de que toda implantação já os implementa.
