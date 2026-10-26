# Integridade criptográfica e confiança institucional

Kleber Giordani encontrou no arquivo um documento, seu hash e um bilhete de Fred motinha: “Conferido; pode confiar”. O resumo coincidia. Velho Satanico perguntou se o bilhete também fora assinado. Gotardo perguntou quem havia recebido o original. Esmyke perguntou qual parte da cadeia de custódia podia ser demonstrada sem pedir fé ao leitor.

Um compromisso criptográfico relaciona determinado conteúdo a um valor verificável. Uma assinatura liga esse compromisso a uma chave sob premissas de identidade e custódia. Um carimbo temporal pode acrescentar uma afirmação sobre tempo. Nenhum desses mecanismos, isolado, prova que a decisão administrativa era justa ou que o documento inicial dizia a verdade.

O capítulo trata o caso fictício de `P-2026-001` como laboratório de limites. HSM, gestão de chaves e referências a infraestrutura institucional são requisitos e arquiteturas a examinar, não selos automáticos de conformidade. A força de uma evidência está também no que ela declara não cobrir. Quando o pacote sair desta sala, outra pessoa deverá poder refazer a verificação sem depender do carisma de Fred nem do bilhete na capa.

## A confiança possui uma história além dos bytes

Ao receber a caixa, Gotardo pergunta quem coletou, quem assinou e qual referência de tempo foi usada. É o percurso que a equipe precisa documentar. A comparação didática com **cadeia de custódia** ajuda: possuir o objeto é uma etapa; explicar sua circulação e as operações relevantes é outra responsabilidade. A analogia não substitui requisitos institucionais nem avaliação jurídica do caso. Um certificado com aparência solene também precisa enfrentar protocolo, referências de confiança e condições de validade.

A criptografia acrescenta verificações sobre representações e chaves. Sua importância é permitir que determinadas relações sejam examinadas mesmo fora do sistema que produziu o documento. Para isso, o verificador precisa conhecer o protocolo, as referências de confiança e as condições de validade. Um arquivo com aparência de certificado não satisfaz automaticamente essas exigências.

## PKI, HSM, TSA e âncora de confiança

**PKI**, _Public Key Infrastructure_, é infraestrutura de chaves públicas que organiza relações entre identidades, chaves e certificados. Um **certificado** contém uma declaração assinada conforme um formato e uma política. **HSM**, _Hardware Security Module_, é um módulo de hardware voltado à proteção e ao uso controlado de material criptográfico; suas garantias dependem do dispositivo e da configuração.

**TSA**, _Time-Stamping Authority_, é uma autoridade de carimbo do tempo conforme o protocolo adotado. Uma **âncora de confiança** é uma referência aceita pelo verificador para iniciar uma cadeia de validação. **Revogação** declara que uma credencial deixou de ser aceita conforme critérios da política. A sigla **ICP-Brasil** identifica a Infraestrutura de Chaves Públicas Brasileira. Integrar um mecanismo de assinatura ao produto não demonstra, por si, enquadramento nessa infraestrutura nem conformidade integral de um procedimento.

## Separar as perguntas da verificação

Esmyke separa as peças na bancada. Um **checksum**, soma de verificação, auxilia na detecção de corrupção acidental conforme suas propriedades. Um **hash criptográfico** resume bytes e permite comparar compromissos. Uma **assinatura** liga compromisso e chave privada sob algoritmo e política de confiança. Um **carimbo do tempo** vincula compromisso ao tempo declarado pela autoridade. Uma **prova de inclusão** mostra participação num conjunto comprometido. Fred motinha procura uma peça que faça tudo; encontra cinco perguntas distintas. A montagem exige dizer qual delas está sendo respondida em cada verificação.

Uma assinatura sem vínculo de identidade verificado demonstra o uso de determinada chave. Um carimbo pode estar matematicamente correto e vir de autoridade que o verificador não aceita. Uma árvore Merkle pode ser recalculada por quem adulterou o conteúdo e continuar estruturalmente coerente. Kleber Giordani volta ao bilhete encontrado na caixa: o emissor pode declarar confiança em si mesmo à vontade; a referência aceita pelo revisor precisa ter origem explicada. Chaves e compromissos confiáveis fazem parte da entrada da verificação.

No caso contínuo, o pacote pode demonstrar que uma autorização sintética foi registrada e incluída em certo segmento. Isso não demonstra que a pessoa que deveria autorizar realmente concordou, se a autenticação era apenas um nome em cabeçalho. Também não demonstra que a transferência ocorreu, se o pacote conserva somente a proposta. A interpretação precisa acompanhar as fronteiras de evidência dos capítulos anteriores.

## Chaves em software e chaves em hardware

Fred motinha propõe guardar a chave privada num arquivo chamado `nao_abrir`. Kleber Giordani aprecia a intenção e explica o limite: um processo com acesso suficiente ainda pode copiá-la. Um HSM, módulo de segurança em hardware, procura conservar material privado dentro de uma fronteira e permitir operações controladas. PKCS#11 oferece uma interface para essa integração. É preciso escolher módulo, slots, sessões, mecanismos permitidos e autenticação. O nome da interface não instala nem homologa um equipamento concreto.

O código consultado oferece `InstitutionalSigner`, contrato de assinador institucional, `SoftKeySigner`, assinador em software para desenvolvimento, e `Pkcs11Signer`, fronteira de integração por PKCS#11. A chamada `Pkcs11Signer::sign_snapshot` retorna `Unsupported`, operação sem suporte naquele caminho. Esmyke deixa esse retorno visível no roteiro: a build analisada não demonstra assinatura de snapshots em HSM institucional. A fronteira existe; o **backend**, implementação concreta que fará o trabalho, ainda precisa ser fornecido e qualificado.

Um HSM instalado corretamente pode assinar uma decisão indevida solicitada por aplicação autorizada. Ele protege a chave dentro de seu contrato; não conhece automaticamente a legitimidade do pagamento de P-2026-001. Gotardo pergunta quem pediu, qual digest foi assinado e como a aprovação foi obtida. Proteger material privado reduz uma classe de risco. Controlar o uso da capacidade continua necessário, inclusive quando ninguém conseguiu copiar a chave.

## Um fluxo de compromisso verificável

A figura separa compromisso, assinatura, carimbo e verificação independente.

![A confiança no pacote depende dos bytes comprometidos, das identidades verificadas e das âncoras usadas na conferência. {w=90%}](imagens/cap26-fluxo.png)

A montagem começa por definir os bytes ou representação canônica abrangidos. Assinatura e carimbo acrescentam vínculos diferentes; o pacote conserva material para refazer a conferência. Kleber Giordani recusa importar cegamente uma raiz vinda do próprio pacote. Seria aceitar uma carteira de identificação acompanhada apenas da frase “eu mesmo atesto”. A âncora de confiança precisa chegar pelo procedimento aceito pelo verificador, com origem e política documentadas.

Para P-2026-001, um manifesto precisa informar algoritmo, versão do formato, escopo e referências de eventos. Se a assinatura cobre somente a raiz, a verificação do documento depende também da prova de inclusão e da canonicalização. Se cobre uma seleção exportada, o pacote deve declarar os critérios de seleção. Uma assinatura válida de um subconjunto não comprova que o subconjunto seja uma história completa.

## O que um carimbo RFC 3161 oferece

RFC 3161 permite pedir à autoridade um token sobre um **imprint**, compromisso da mensagem, sem necessariamente enviar todo o documento. O cliente verifica resposta, status, token, assinatura, cadeia, política, nonce e correspondência do imprint. **Nonce** é um valor que ajuda a vincular pedido e resposta naquela troca. Fred motinha aponta HTTP 200; Esmyke pergunta pelo status dentro do protocolo. A entrega do envelope não demonstra concessão do carimbo.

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

Guardar a resposta antes de verificar pode servir à coleta de material bruto. O estado precisa continuar explicitamente “não verificado”. Gotardo separa uma pasta de recebidos e outra de conferidos: o cuidado que Gotardo já adota no protocolo também evita promover bytes brutos a evidência confiável. Aplicação e exportador devem tornar os estados distinguíveis para quem revisa. A presença de um token no pacote não comprova que todas as checagens foram concluídas.

## Âncoras de confiança e ICP-Brasil

No estado documentado, âncoras ICP-Brasil reais não estão instaladas. A organização precisa obtê-las pelo canal oficial e conferi-las fora de banda, isto é, por um caminho de confirmação independente. Com o **trust store**, repositório de confiança, vazio, o modo de produção deve recusar o início conforme o desenho descrito. Fred motinha pergunta se uma raiz de teste resolve a demonstração. Resolve apenas a demonstração sob confiança sintética. A pré-condição institucional permanece e não pode ser preenchida por um arquivo inventado pelo livro.

A interoperabilidade com uma ACT credenciada também não está comprovada no estado analisado. Os testes usam PKI sintética. Esse material pode demonstrar comportamento do parser e do verificador sob casos controlados, mas cadeias e tokens reais podem conter parâmetros e atributos ainda não exercitados. A qualificação precisa conservar um token real de laboratório, a cadeia correspondente e o resultado independente de validação.

O vínculo de confiança também precisa ter ciclo de vida. Raízes podem mudar, intermediários podem expirar e políticas podem ser atualizadas. Um pacote de longa duração deve conservar material suficiente para explicar o estado de confiança pertinente ao carimbo, sem depender exclusivamente de serviços de rede que talvez desapareçam. A preservação não elimina a necessidade de documentar como a organização decidiu confiar naquelas âncoras.

## Revogação e interpretação temporal

A revogação não pode ser reduzida a uma comparação simples entre data atual e expiração. O status documenta uma política que considera o instante do carimbo e o motivo da revogação. Revogação anterior ao `genTime` recusa; revogação posterior por motivo comum pode preservar a interpretação de um carimbo emitido enquanto a chave era válida. Comprometimento de chave ou de autoridade exige tratamento mais conservador.

A implementação usa **CRLs**, listas de certificados revogados, offline, com política de frescura, isto é, exigência de atualidade desse material. Não acrescenta consulta OCSP, protocolo de consulta de status de certificado, a cada verificação. A escolha ajuda a operar sem rede e exige preservar e validar as listas adequadas. Kleber Giordani inclui no laudo se houve exame de revogação e sob qual janela. Se a política exige uma CRL ausente, a falta não pode aparecer como verificação limpa.

Para P-2026-001, um pacote verificado hoje talvez precise ser reexaminado anos depois. O laudo técnico deve conservar certificados, material de revogação e política aplicada. Se algum elemento faltar, o estado deve indicar a limitação. Aceitar silenciosamente ausência de material por conveniência destrói precisamente a distinção entre verificação concluída e confiança presumida.

## Soberania e controle de egresso

Residência de dados é uma dimensão de governança; distribuição de chaves, operadores, fornecedores e fluxo de informações são outras. Hospedar localmente não resolve por si só acesso indevido. Contratar uma nuvem com certificados também não determina automaticamente adequação de toda a aplicação. A análise precisa examinar finalidade, dados transmitidos, controle de credenciais, contingência e responsabilidades contratuais.

O projeto possui uma guarda de soberania para clientes externos, mas o status informa que ela fica desligada por padrão. Isso evita apresentar uma política permissiva como controle efetivo. A organização deve configurar destinos e decisões concretas, e medir o egresso relevante. Um campo que declare permitido não prova que todos os caminhos de rede estejam cobertos.

O processo sintético permite exercitar esses controles sem documentos reais. Um compromisso enviado à ACT, um contexto enviado a provider de modelo e um pacote exportado para revisão têm naturezas diferentes. O inventário de fluxos precisa listar cada um. Redigir apenas o corpo do documento não elimina metadados de processo, identidade, volume e tempo que também podem ter relevância institucional.

## Retenção, privacidade e custódia

Um histórico append-only não autoriza retenção ilimitada. Dados pessoais exigem finalidade, minimização, controle de acesso e uma política de retenção aplicável. A [LGPD, em seu texto oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), deve ser examinada com os responsáveis pela aplicação. Este livro não declara que um formato de log, algoritmo ou funcionalidade isolada demonstra conformidade integral com a lei.

**Legal hold** expressa restrição de preservação; **WORM**, sigla de escrever uma vez e ler muitas, depende das propriedades e da configuração do armazenamento. Destruir uma chave pode tornar conteúdo cifrado inacessível, mas exige inventariar cópias, caches e exportações. Velho Satanico faz a pergunta prática antes de qualquer promessa de apagamento: — A outra cópia usa qual chave? O relato deve dizer o que a operação alcançou. A chave desaparecer de um lugar não prova que todo conteúdo se tornou inacessível em todos os outros.

A custódia inclui pessoas e procedimentos. Quem coletou o material, qual ferramenta foi usada, qual versão estava ativa e quem teve acesso são perguntas que o pacote deve ajudar a responder. O banco conserva registros que lhe são fornecidos e aplica controles implementados; ele não observa automaticamente todos os acessos físicos ou todas as cópias realizadas fora da sua fronteira.

## Exercício com solução comentada

No exercício, Kleber Giordani recebe o pacote de P-2026-001 com assinatura válida de chave de desenvolvimento e token de PKI sintética. O manifesto anuncia “conformidade ICP-Brasil garantida”. O verificador não encontrou âncoras reais nem consultou a CRL exigida. Gotardo coloca uma etiqueta de pendência sobre a conclusão. Como classificar o material, conservar seu valor didático e corrigir a apresentação?

O material é demonstração técnica de desenvolvimento sob as chaves sintéticas conhecidas. A conclusão institucional está além do que foi verificado. Âncoras ausentes e revogação exigida sem consulta impedem completar a verificação pretendida. O relatório identifica o backend, lista checagens realizadas e marca as incompletas. Kleber Giordani retira a alegação indevida, sem jogar fora o experimento. Trocar a etiqueta pode corrigir o relato; completar a integração é um trabalho adicional.

A qualificação requer âncoras oficiais conferidas, backend concreto quando HSM for requisito, interoperabilidade validada com ACT e preservação do material de confiança. Custódia e privacidade entram no procedimento real. Mesmo então, a conclusão se limita a compromissos, identidades e instantes verificados. A verdade do conteúdo e a correção jurídica de uma decisão exigem avaliação própria. Gotardo fecha a caixa com um registro melhor do que o antigo bilhete: quem verificou, o que verificou e o que ainda ficou pendente.

No arquivo, o bilhete “pode confiar” foi substituído por referências, assinaturas verificáveis e ressalvas proporcionais. Velho Satanico aprovou a melhora do papel. Kleber Giordani lembrou que um sistema confiável não dispensa a instituição de decidir em quem, e sob quais condições, deposita confiança.

## Fontes

As diferenças entre integração existente e lacunas foram conferidas em [signer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-compliance/src/signer.rs) e no [status auditado das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md), consultados localmente em 1 de outubro de 2026. O histórico de status contém atualizações que substituem conclusões anteriores; este capítulo utiliza as notas posteriores quando elas explicitamente corrigem o estado registrado.
