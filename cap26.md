# Integridade criptográfica e confiança institucional

> “Se você acha que a tecnologia pode resolver seus problemas de segurança, então não entende os problemas e não entende a tecnologia.”
>
> — Bruce Schneier, *Segredos e mentiras*, 2000

> “Durante uma competição, o mestre de xadrez deve ser uma combinação de fera e monge.”
>
> — Frase atribuída a Alexander Alekhine

Kleber Giordani abriu uma caixa de arquivo do laboratório fictício e encontrou o pacote de P-2026-001. Fred motinha havia conservado o documento, o hash e um bilhete: “Conferido, pode confiar”. O hash ainda coincidia com o valor ao lado. — E se alguém trocou os dois? — perguntou ela. Velho Satanico leu o bilhete: — A confiança envelheceu melhor que a documentação. A cena, imaginada anos depois da decisão, reúne as perguntas deste capítulo: como ligar bytes, identidade, tempo, âncoras de confiança e custódia? O arquivo presente precisa de uma história verificável do compromisso que se desejava preservar.

A equipe examina engenharia de evidência. Assinatura, carimbo e armazenamento protegido podem sustentar verificações técnicas; adequação institucional também depende de coleta, autorização, documentação, gestão de chaves, privacidade e avaliação competente. Gotardo lembra a distinção pelo trabalho de protocolo: receber e preservar corretamente um papel não confirma tudo o que foi escrito nele. A criptografia pode proteger com rigor uma declaração incorreta. A conformidade jurídica e a verdade material continuam tendo perguntas e responsáveis próprios.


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

O código consultado oferece `InstitutionalSigner`, contrato de assinador institucional, `SoftKeySigner`, assinador em software para desenvolvimento, e `Pkcs11Signer`, fronteira de integração por PKCS#11. A chamada `Pkcs11Signer::sign_snapshot` retorna `Unsupported`, operação sem suporte naquele caminho. Esmyke deixa esse retorno visível no roteiro: a build analisada não demonstra assinatura de snapshots em HSM institucional. A fronteira existe; o **backend**, implementação concreta que fará o trabalho, ainda precisa ser fornecido e qualificado. Na v3.0.6 a situação é a mesma, e a mensagem de erro ficou mais clara: a assinatura por PKCS#11 exige o provedor homologado do órgão, que não vem embutido no núcleo aberto. Kleber Giordani gosta de mostrar esse retorno ao lado da nota da release v3.0.6, que fala em produção assinando no HSM via PKCS#11. A nota descreve o desenho pretendido; o código descreve o que existe hoje no repositório. Fred motinha perguntou em qual dos dois acreditar. Kleber respondeu que se acredita no que se consegue executar, e se cobra o resto.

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

Guardar a resposta antes de verificar pode servir à coleta de material bruto. O estado precisa continuar explicitamente “não verificado”. Gotardo separa uma pasta de recebidos e outra de conferidos: o cuidado que ela já usa no protocolo também evita promover bytes brutos a evidência confiável. Aplicação e exportador devem tornar os estados distinguíveis para quem revisa. A presença de um token no pacote não comprova que todas as checagens foram concluídas.

## Âncoras de confiança e ICP-Brasil

No estado documentado, âncoras ICP-Brasil reais não estão instaladas. A organização precisa obtê-las pelo canal oficial e conferi-las fora de banda, isto é, por um caminho de confirmação independente. Com o **trust store**, repositório de confiança, vazio, o modo de produção deve recusar o início conforme o desenho descrito. Fred motinha pergunta se uma raiz de teste resolve a demonstração. Resolve apenas a demonstração sob confiança sintética. A pré-condição institucional permanece e não pode ser preenchida por um arquivo inventado pelo livro.

A interoperabilidade com uma ACT credenciada também não está comprovada no estado analisado. Os testes usam PKI sintética. Esse material pode demonstrar comportamento do parser e do verificador sob casos controlados, mas cadeias e tokens reais podem conter parâmetros e atributos ainda não exercitados. A qualificação precisa conservar um token real de laboratório, a cadeia correspondente e o resultado independente de validação.

O projeto criou ferramentas para dar esse passo sem pôr o sistema a ancorar em produção. O comando `heraclitus trust-store <dir>` lista as âncoras instaladas com a impressão digital SHA-256 de cada uma e mostra o motivo de cada arquivo recusado, um motivo que o código já calculava e não mostrava a ninguém. O comando `heraclitus verify-token` recebe um `.tst` emitido por uma ACT, o trust store, as listas de revogação, o imprint esperado e o OID da política, e diz se o verificador o aceita; sem o imprint, o relatório avisa que o carimbo não foi ligado a conteúdo nenhum. Na qualificação, o gate `act_interoperability` permanece inconclusivo até receber uma atestação externa assinada, ligada ao binário exato da release. O documento de bloqueios de produção resume o que falta numa frase curta: falta o token.

O vínculo de confiança também precisa ter ciclo de vida. Raízes podem mudar, intermediários podem expirar e políticas podem ser atualizadas. Um pacote de longa duração deve conservar material suficiente para explicar o estado de confiança pertinente ao carimbo, sem depender exclusivamente de serviços de rede que talvez desapareçam. A preservação não elimina a necessidade de documentar como a organização decidiu confiar naquelas âncoras.

## Revogação e interpretação temporal

A revogação não pode ser reduzida a uma comparação simples entre data atual e expiração. O status documenta uma política que considera o instante do carimbo e o motivo da revogação. Revogação anterior ao `genTime` recusa; revogação posterior por motivo comum pode preservar a interpretação de um carimbo emitido enquanto a chave era válida. Comprometimento de chave ou de autoridade exige tratamento mais conservador.

A implementação usa **CRLs**, listas de certificados revogados, offline, com política de frescura, isto é, exigência de atualidade desse material. Não acrescenta consulta OCSP, protocolo de consulta de status de certificado, a cada verificação. A escolha ajuda a operar sem rede e exige preservar e validar as listas adequadas. Kleber Giordani inclui no laudo se houve exame de revogação e sob qual janela. Se a política exige uma CRL ausente, a falta não pode aparecer como verificação limpa.

Para P-2026-001, um pacote verificado hoje talvez precise ser reexaminado anos depois. O laudo técnico deve conservar certificados, material de revogação e política aplicada. Se algum elemento faltar, o estado deve indicar a limitação. Aceitar silenciosamente ausência de material por conveniência destrói precisamente a distinção entre verificação concluída e confiança presumida.

## Soberania e controle de egresso

Residência de dados é uma dimensão de governança; distribuição de chaves, operadores, fornecedores e fluxo de informações são outras. Hospedar localmente não resolve por si só acesso indevido. Contratar uma nuvem com certificados também não determina automaticamente adequação de toda a aplicação. A análise precisa examinar finalidade, dados transmitidos, controle de credenciais, contingência e responsabilidades contratuais.

O projeto possui uma guarda de soberania para clientes externos, mas o status informa que ela fica desligada por padrão. Isso evita apresentar uma política permissiva como controle efetivo. A organização deve configurar destinos e decisões concretas, e medir o egresso relevante. Um campo que declare permitido não prova que todos os caminhos de rede estejam cobertos. Desde a terceira rodada de bloqueios de produção, porém, o padrão desligado vale para desenvolvimento: com `production_mode = true`, o servidor exige soberania `controlled`, listas de revogação instaladas e o OID da política da ACT, e não arranca sem âncoras no trust store. O modo `controlled` autoriza exatamente um destino, derivado do mesmo endereço que o cliente de carimbo vai usar, para que a lista de permissões não autorize um host enquanto o cliente se conecta a outro. Velho Satanico apreciou a escolha: um porteiro que deixa entrar quem está na lista, mas confere se a pessoa que entrou é a mesma da lista.

O processo sintético permite exercitar esses controles sem documentos reais. Um compromisso enviado à ACT, um contexto enviado a provider de modelo e um pacote exportado para revisão têm naturezas diferentes. O inventário de fluxos precisa listar cada um. Redigir apenas o corpo do documento não elimina metadados de processo, identidade, volume e tempo que também podem ter relevância institucional.

## Retenção, privacidade e custódia

Um histórico append-only não autoriza retenção ilimitada. Dados pessoais exigem finalidade, minimização, controle de acesso e uma política de retenção aplicável. A [LGPD, em seu texto oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), deve ser examinada com os responsáveis pela aplicação. Este livro não declara que um formato de log, algoritmo ou funcionalidade isolada demonstra conformidade integral com a lei.

**Legal hold** expressa restrição de preservação; **WORM**, sigla de escrever uma vez e ler muitas, depende das propriedades e da configuração do armazenamento. Destruir uma chave pode tornar conteúdo cifrado inacessível, mas exige inventariar cópias, caches e exportações. Velho Satanico faz a pergunta prática antes de qualquer promessa de apagamento: — A outra cópia usa qual chave? O relato deve dizer o que a operação alcançou. A chave desaparecer de um lugar não prova que todo conteúdo se tornou inacessível em todos os outros.

Duas correções de outubro de 2026 mudam detalhes importantes dessa discussão. O envelope de cifra passou à versão `HRKLENC2`, que autentica junto com o texto cifrado o agente, o identificador do evento e a finalidade do bloco; na versão anterior, o ciphertext de um evento podia ser recortado e colado no lugar de outro evento do mesmo agente e ainda decifrava sem erro. E a destruição de chave passou a respeitar a retenção regulatória: enquanto uma regra exigir conservar o dado, o crypto-shred é recusado. Gotardo achou a segunda correção mais importante que a primeira, porque já viu gente apagar com pressa o que a lei mandava guardar. Do lado físico, o tier frio conhece modos WORM de governança e de conformidade, mas o backend presente no repositório é local; um bucket com bloqueio de objeto provisionado e auditado continua sendo trabalho da organização.

A custódia inclui pessoas e procedimentos. Quem coletou o material, qual ferramenta foi usada, qual versão estava ativa e quem teve acesso são perguntas que o pacote deve ajudar a responder. O banco conserva registros que lhe são fornecidos e aplica controles implementados; ele não observa automaticamente todos os acessos físicos ou todas as cópias realizadas fora da sua fronteira.

## Exercício com solução comentada

No exercício, Kleber Giordani recebe o pacote de P-2026-001 com assinatura válida de chave de desenvolvimento e token de PKI sintética. O manifesto anuncia “conformidade ICP-Brasil garantida”. O verificador não encontrou âncoras reais nem consultou a CRL exigida. Gotardo coloca uma etiqueta de pendência sobre a conclusão. Como classificar o material, conservar seu valor didático e corrigir a apresentação?

O material é demonstração técnica de desenvolvimento sob as chaves sintéticas conhecidas. A conclusão institucional está além do que foi verificado. Âncoras ausentes e revogação exigida sem consulta impedem completar a verificação pretendida. O relatório identifica o backend, lista checagens realizadas e marca as incompletas. Kleber Giordani retira a alegação indevida, sem jogar fora o experimento. Trocar a etiqueta pode corrigir o relato; completar a integração é um trabalho adicional.

A qualificação requer âncoras oficiais conferidas, backend concreto quando HSM for requisito, interoperabilidade validada com ACT e preservação do material de confiança. Custódia e privacidade entram no procedimento real. Mesmo então, a conclusão se limita a compromissos, identidades e instantes verificados. A verdade do conteúdo e a correção jurídica de uma decisão exigem avaliação própria. Gotardo fecha a caixa com um registro melhor do que o antigo bilhete: quem verificou, o que verificou e o que ainda ficou pendente.

> **Lance de Kleber.** Partidas do século XIX aparecem em livros diferentes com lances diferentes. Um copista errou, um editor “corrigiu” uma jogada que achou fraca, uma revista reproduziu outra revista. Os historiadores do xadrez fazem, diante dessas versões, a mesma pergunta que Kleber Giordani faz diante do bilhete de Fred motinha: qual é a fonte, quando foi produzida e quem a conservou? Uma partida copiada com perfeição de uma fonte errada continua errada, por mais bonita que seja a encadernação. O hash coincide com o arquivo; a confiança depende de onde veio o arquivo. Fred, inspirado, passou a datar e assinar seus bilhetes. Ainda escreve “pode confiar”, mas agora cita a fonte.

## Fontes

As diferenças entre integração existente e lacunas foram conferidas em [signer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-compliance/src/signer.rs) e no [status auditado das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/md/SPEC-new/STATUS.md), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, junto com [docs/BLOQUEIOS-PRODUCAO.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/BLOQUEIOS-PRODUCAO.md), `crates/heraclitus-crypto/src/lib.rs` e `crates/heraclitus-tier/src/immutable.rs`. O histórico de status contém atualizações que substituem conclusões anteriores; este capítulo utiliza as notas posteriores quando elas explicitamente corrigem o estado registrado.
