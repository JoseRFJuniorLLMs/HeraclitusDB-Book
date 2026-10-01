# Integridade criptográfica e confiança institucional

Anos depois de uma decisão sobre o processo sintético P-2026-001, a equipe precisa examinar um pacote de evidência. O arquivo ainda existe e seu hash confere com um valor armazenado ao lado dele. Isso é suficiente? Se um operador pudesse substituir ambos, a comparação não provaria a conservação do compromisso original. Precisamos relacionar bytes, identidade, tempo, âncoras de confiança e procedimentos de custódia. Cada mecanismo responde a uma pergunta diferente.

Este capítulo trata de engenharia de evidência, sem atribuir conformidade jurídica automática ao banco. Assinatura, carimbo e armazenamento protegido podem sustentar verificações técnicas. A adequação a uma finalidade institucional depende também de coleta, autorização, documentação, gestão de chaves, privacidade e avaliação competente. Um sistema pode preservar com integridade uma declaração incorreta. A criptografia não transforma o conteúdo dessa declaração em um fato material verdadeiro.


## A confiança possui uma história além dos bytes

A preservação de documentos torna necessário explicar quem recebeu, quem assinou e qual referência de tempo foi utilizada. Essa sequência de responsabilidades pode ser comparada didaticamente à cadeia de custódia: não basta possuir um objeto; precisamos documentar seu percurso e as operações relevantes. A comparação não substitui requisitos institucionais ou avaliação jurídica de um caso concreto.

A criptografia acrescenta verificações sobre representações e chaves. Sua importância é permitir que determinadas relações sejam examinadas mesmo fora do sistema que produziu o documento. Para isso, o verificador precisa conhecer o protocolo, as referências de confiança e as condições de validade. Um arquivo com aparência de certificado não satisfaz automaticamente essas exigências.

## PKI, HSM, TSA e âncora de confiança

**PKI**, _Public Key Infrastructure_, é infraestrutura de chaves públicas que organiza relações entre identidades, chaves e certificados. Um **certificado** contém uma declaração assinada conforme um formato e uma política. **HSM**, _Hardware Security Module_, é um módulo de hardware voltado à proteção e ao uso controlado de material criptográfico; suas garantias dependem do dispositivo e da configuração.

**TSA**, _Time-Stamping Authority_, é uma autoridade de carimbo do tempo conforme o protocolo adotado. Uma **âncora de confiança** é uma referência aceita pelo verificador para iniciar uma cadeia de validação. **Revogação** declara que uma credencial deixou de ser aceita conforme critérios da política. A sigla **ICP-Brasil** identifica a Infraestrutura de Chaves Públicas Brasileira. Integrar um mecanismo de assinatura ao produto não demonstra, por si, enquadramento nessa infraestrutura nem conformidade integral de um procedimento.

## Separar as perguntas da verificação

Um checksum ajuda a detectar corrupção acidental conforme suas propriedades. Um hash criptográfico resume bytes e permite comparar compromissos. Uma assinatura associa um compromisso a uma chave privada, sob um algoritmo e uma política de confiança. Um carimbo de tempo de uma autoridade vincula um compromisso ao tempo declarado por essa autoridade. Uma prova de inclusão mostra a participação de um item em um conjunto comprometido.

Nenhum mecanismo substitui automaticamente os demais. Uma assinatura sem vínculo de identidade verificado comprova apenas que determinada chave produziu a assinatura. Um carimbo de uma autoridade não confiável pode estar matematicamente correto e ainda não oferecer a confiança exigida. Uma árvore Merkle com raiz recalculada pelo adulterador conserva estrutura, mas perdeu a referência independente. Precisamos dizer de onde vêm as chaves e os compromissos aceitos.

No caso contínuo, o pacote pode demonstrar que uma autorização sintética foi registrada e incluída em certo segmento. Isso não demonstra que a pessoa que deveria autorizar realmente concordou, se a autenticação era apenas um nome em cabeçalho. Também não demonstra que a transferência ocorreu, se o pacote conserva somente a proposta. A interpretação precisa acompanhar as fronteiras de evidência dos capítulos anteriores.

## Chaves em software e chaves em hardware

Uma chave privada em arquivo pode ser copiada por um processo com acesso suficiente. Um HSM procura manter o material privado em um limite de hardware e oferecer operações controladas. PKCS#11 é uma interface usada para essa integração. A adoção requer selecionar módulo, slots, sessões, mecanismos permitidos e política de autenticação. Nomear a interface não equivale a integrar e homologar um dispositivo concreto.

O código consultado possui `InstitutionalSigner`, `SoftKeySigner` e `Pkcs11Signer`. O assinador em software é destinado ao desenvolvimento. `Pkcs11Signer::sign_snapshot` retorna `Unsupported`, explicitando a lacuna de integração. Logo, não é correto afirmar que a build analisada já assina snapshots em um HSM institucional. Existe a fronteira de integração, mas o backend concreto ainda precisa ser fornecido e qualificado.

Mesmo um HSM bem instalado não decide se uma operação de negócio é legítima. Se uma aplicação autorizada pede a assinatura de uma decisão indevida, o dispositivo pode assinar corretamente. Precisamos controlar quem pode solicitar a operação, qual digest é assinado e como a aprovação foi obtida. A proteção do material privado reduz uma classe de risco; ela não elimina abuso de uma capacidade legitimamente acessível.

## Um fluxo de compromisso verificável

A figura separa compromisso, assinatura, carimbo e verificação independente.

![A confiança no pacote depende dos bytes comprometidos, das identidades verificadas e das âncoras usadas na conferência. {w=90%}](imagens/cap26-fluxo.png)

A primeira etapa define exatamente os bytes ou a representação canônica abrangida. A assinatura institucional e o carimbo oferecem vínculos distintos. O pacote reúne material para que uma pessoa verificadora refaça as checagens. A âncora de confiança não deve ser importada cegamente do próprio pacote: o emissor poderia fornecer sua própria raiz e declarar-se confiável.

Para P-2026-001, um manifesto precisa informar algoritmo, versão do formato, escopo e referências de eventos. Se a assinatura cobre somente a raiz, a verificação do documento depende também da prova de inclusão e da canonicalização. Se cobre uma seleção exportada, o pacote deve declarar os critérios de seleção. Uma assinatura válida de um subconjunto não comprova que o subconjunto seja uma história completa.

## O que um carimbo RFC 3161 oferece

O protocolo RFC 3161 permite solicitar a uma autoridade um token sobre um imprint, isto é, um compromisso de mensagem. A autoridade não precisa receber todo o documento para carimbar esse compromisso. Ainda assim, o cliente deve validar resposta, status, token, assinatura, cadeia, política, nonce e correspondência do imprint. HTTP 200 não demonstra que a autoridade concedeu o carimbo.

Essa distinção aparece concretamente no histórico do projeto. `STATUS.md` registra que uma implementação anterior persistia o corpo de `TimeStampResp` sem interpretar `PKIStatus`. Uma resposta de recusa podia ser armazenada como se fosse evidência válida. A atualização de 30 de agosto de 2026 descreve parsing do status e `failInfo`, além de integração do cliente seguro. O exemplo mostra por que presença de componentes e testes verdes não basta para avaliar o contrato completo.

Um carimbo indica que o compromisso foi apresentado à autoridade no instante declarado segundo a política aplicável. Não demonstra necessariamente que o acontecimento de negócio ocorreu naquele segundo, nem que o conteúdo era verdadeiro. Um documento pode descrever um fato antigo e ser carimbado hoje. No livro, distinguimos tempo alegado no conteúdo, tempo de registro, ordem do log e tempo atestado externamente.

## O cliente seguro e sua configuração

O estado documentado informa que `SecureTsaClient` implementa o contrato do cliente e verifica dentro da operação de carimbo. O worker pode selecioná-lo por modo HTTPS. Há também reverificação de recibos e importação diferida com verificador. Essas conexões corrigem uma diferença importante entre ter um verificador disponível e realmente usá-lo no caminho que produz o recibo.

A configuração continua fazendo parte da garantia. Um cliente de desenvolvimento local não deve ser apresentado como uma ACT credenciada. Um caminho HTTP sem validação completa não deve receber o mesmo estado de um token externamente verificado. O relatório precisa preservar qual backend foi usado e quais verificações ocorreram. Estados de evidência devem distinguir desenvolvimento, token externo e token verificado.

O pseudocódigo didático seguinte enfatiza a ordem lógica, sem representar uma API pronta do crate.

```python
resposta = solicitar_carimbo(compromisso, nonce)
token = interpretar_status_e_token(resposta)
verificar_imprint(token, compromisso)
verificar_nonce_e_politica(token, nonce, politica)
verificar_assinatura_e_cadeia(token, ancoras)
verificar_revogacao(token, material_offline)
guardar_recibo_verificado(token)
```

Persistir antes de verificar pode ser útil como coleta de material bruto, desde que o estado seja explicitamente não verificado. O erro é promover o material bruto a evidência confiável sem concluir as checagens. A aplicação e o exportador devem impedir que esses estados sejam visualmente indistinguíveis para quem revisa o pacote.

## Âncoras de confiança e ICP-Brasil

O status do repositório informa que âncoras ICP-Brasil reais não estão instaladas. Sua obtenção pelo canal oficial e conferência fora de banda dependem da organização. Enquanto o trust store estiver vazio, o modo de produção deve recusar o início conforme o desenho documentado. Isso é uma pré-condição institucional, e não um arquivo que o livro possa inventar para completar uma demonstração.

A interoperabilidade com uma ACT credenciada também não está comprovada no estado analisado. Os testes usam PKI sintética. Esse material pode demonstrar comportamento do parser e do verificador sob casos controlados, mas cadeias e tokens reais podem conter parâmetros e atributos ainda não exercitados. A qualificação precisa conservar um token real de laboratório, a cadeia correspondente e o resultado independente de validação.

O vínculo de confiança também precisa ter ciclo de vida. Raízes podem mudar, intermediários podem expirar e políticas podem ser atualizadas. Um pacote de longa duração deve conservar material suficiente para explicar o estado de confiança pertinente ao carimbo, sem depender exclusivamente de serviços de rede que talvez desapareçam. A preservação não elimina a necessidade de documentar como a organização decidiu confiar naquelas âncoras.

## Revogação e interpretação temporal

A revogação não pode ser reduzida a uma comparação simples entre data atual e expiração. O status documenta uma política que considera o instante do carimbo e o motivo da revogação. Revogação anterior ao `genTime` recusa; revogação posterior por motivo comum pode preservar a interpretação de um carimbo emitido enquanto a chave era válida. Comprometimento de chave ou de autoridade exige tratamento mais conservador.

A implementação usa CRLs offline e política de frescura, em vez de acrescentar uma chamada OCSP a toda verificação. Essa escolha ajuda a manter operação sem rede, mas requer preservar e validar material adequado. Uma CRL ausente quando a política exige consulta não pode produzir um resultado que pareça limpo. A pessoa verificadora precisa saber se revogação foi consultada e sob qual janela de atualidade.

Para P-2026-001, um pacote verificado hoje talvez precise ser reexaminado anos depois. O laudo técnico deve conservar certificados, material de revogação e política aplicada. Se algum elemento faltar, o estado deve indicar a limitação. Aceitar silenciosamente ausência de material por conveniência destrói precisamente a distinção entre verificação concluída e confiança presumida.

## Soberania e controle de egresso

Residência de dados é uma dimensão de governança; distribuição de chaves, operadores, fornecedores e fluxo de informações são outras. Hospedar localmente não resolve por si só acesso indevido. Contratar uma nuvem com certificados também não determina automaticamente adequação de toda a aplicação. A análise precisa examinar finalidade, dados transmitidos, controle de credenciais, contingência e responsabilidades contratuais.

O projeto possui uma guarda de soberania para clientes externos, mas o status informa que ela fica desligada por padrão. Isso evita apresentar uma política permissiva como controle efetivo. A organização deve configurar destinos e decisões concretas, e medir o egresso relevante. Um campo que declare permitido não prova que todos os caminhos de rede estejam cobertos.

O processo sintético permite exercitar esses controles sem documentos reais. Um compromisso enviado à ACT, um contexto enviado a provider de modelo e um pacote exportado para revisão têm naturezas diferentes. O inventário de fluxos precisa listar cada um. Redigir apenas o corpo do documento não elimina metadados de processo, identidade, volume e tempo que também podem ter relevância institucional.

## Retenção, privacidade e custódia

Um histórico append-only não autoriza retenção ilimitada. Dados pessoais exigem finalidade, minimização, controle de acesso e uma política de retenção aplicável. A [LGPD, em seu texto oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), deve ser examinada com os responsáveis pela aplicação. Este livro não declara que um formato de log, algoritmo ou funcionalidade isolada demonstra conformidade integral com a lei.

Legal hold, WORM e destruição de chaves têm funções diferentes. Hold expressa uma restrição de preservação; WORM depende das propriedades do armazenamento e de sua configuração; destruição de chave pode tornar conteúdo cifrado inacessível, mas precisa considerar cópias, caches e material exportado. O resultado deve ser descrito conforme o que a operação realmente alcança, sem prometer apagamento universal apenas porque uma chave deixou de existir em um local.

A custódia inclui pessoas e procedimentos. Quem coletou o material, qual ferramenta foi usada, qual versão estava ativa e quem teve acesso são perguntas que o pacote deve ajudar a responder. O banco conserva registros que lhe são fornecidos e aplica controles implementados; ele não observa automaticamente todos os acessos físicos ou todas as cópias realizadas fora da sua fronteira.

## Exercício com solução comentada

O pacote de P-2026-001 tem assinatura válida de uma chave de desenvolvimento e token emitido por uma PKI sintética. Seu manifesto diz conformidade ICP-Brasil garantida. O verificador não encontrou âncoras reais e não consultou a CRL exigida. Como classificar o material e corrigir a apresentação?

O pacote serve como demonstração técnica de desenvolvimento sob as chaves sintéticas conhecidas. Não deve receber a alegação institucional apresentada. A ausência de âncoras e de revogação exigida impede completar a verificação pretendida. O relatório precisa preservar o que foi verificado, identificar o backend e marcar as checagens incompletas. Trocar a etiqueta do pacote não substitui a integração ausente.

A qualificação exige instalar âncoras oficiais conferidas, integrar um backend concreto quando HSM for requisito, validar interoperabilidade com ACT e preservar o material de confiança. Também exige definir custódia e privacidade para o uso real. Mesmo após essas etapas, a conclusão técnica continuará limitada aos compromissos, identidades e instantes verificados, sem certificar que o conteúdo do processo era verdadeiro ou que uma decisão era juridicamente correta.

## Fontes

As diferenças entre integração existente e lacunas foram conferidas em [signer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-compliance/src/signer.rs) e no [status auditado das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md), consultados localmente em 1 de outubro de 2026. O histórico de status contém atualizações que substituem conclusões anteriores; este capítulo utiliza as notas posteriores quando elas explicitamente corrigem o estado registrado.
