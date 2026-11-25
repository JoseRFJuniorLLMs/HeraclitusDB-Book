# Normalização de eventos e quarentena de observações desconhecidas

> “O bom dos padrões é que existem muitos para escolher.”
>
> — Andrew S. Tanenbaum, *Computer Networks*, 1981

> “O peão passado é um criminoso que deve ser mantido sob chave e cadeado. Medidas brandas, como a vigilância policial, não bastam.”
>
> — Aron Nimzowitsch, *Meu sistema*, 1925

Gotardo encontrou a retificação na fonte e não a encontrou no painel. Fred motinha viu a nova mensagem do sistema de protocolos e sugeriu ampliar a regra até ela reconhecer tudo. Kleber Giordani pediu que lesse também as recusas. No laboratório fictício, uma atualização mudou o formato de P-2026-001. Descartar a linha apagaria uma pista; imprimir tudo poderia expor dados pessoais. Precisamos guardar o que ainda não compreendemos e investigar sem completar os campos com a resposta que gostaríamos de obter.

O Forge oferece um esquema de eventos de segurança e uma quarentena cifrada. Esmyke separa as duas responsabilidades: o esquema organiza observações reconhecidas; a quarentena guarda as que exigem investigação. Gotardo compara a uma pasta de pendências, que não equivale a um despacho aprovado. Uma observação em quarentena não deve entrar silenciosamente no histórico como fato confirmado de domínio. O painel e o reprocessamento precisam mostrar essa diferença.


## Da forma recebida ao contrato interno

Gotardo chama de protocolo; outra aplicação escreve entrada; uma terceira prefere abertura. Normalizar permite transformar essas formas numa representação comum, mas a tradução precisa conservar diferenças relevantes. Solicitação de aprovação e aprovação concedida não são sinônimos. Fred motinha tenta reduzir as etiquetas para deixar o gráfico bonito. Kleber Giordani lembra que perder um desfecho na normalização pode tornar o gráfico mais limpo e a investigação muito mais difícil.

A história de uma normalização inclui a entrada recebida e a regra aplicada. Assim, uma revisão da regra pode ser avaliada sem fingir que a observação original tinha outro conteúdo. A quarentena funciona como uma fronteira de investigação para entradas cujo significado ou formato ainda não é aceito.

## Schema, parser, enum e quarentena

Um **esquema**, ou *schema*, define estrutura e restrições. O **parser**, analisador sintático, lê uma representação conforme seu formato; um **enum**, tipo enumerado, reúne alternativas com nome. Esmyke mostra uma data bem formada num lugar incompatível com a regra do processo. A **validação sintática** pode aceitá-la; a **semântica** precisa examinar o significado. Reconhecer os caracteres e compreender o que a fonte está afirmando são etapas diferentes.

**Quarentena** separa a entrada para tratamento controlado. Desconhecido não deve virar sucesso por conveniência. A **canonicalização** define uma forma estável quando os bytes importam, como em certos cálculos de assinatura. Velho Satanico imprime duas representações que parecem iguais à distância e pede para comparar os bytes. A regra precisa dizer como essas formas serão tratadas. A aparência do texto no terminal não substitui o contrato de representação.

## Normalizar sem apagar diferenças

Eventos de Windows, Linux e aplicações podem descrever falhas de autenticação com campos diferentes. Um modelo comum facilita correlação, mas nem toda mensagem de falha representa a mesma causa. Uma credencial errada, uma conta inexistente e uma autorização negada depois de autenticação são situações distintas. Reduzi-las a um único rótulo sem preservar detalhes pode piorar a investigação.

O arquivo local `security_event.proto`, no crate do Forge `heraclitus-security-schema`, define o contrato do evento de segurança. A pessoa leitora deve consultar o esquema efetivo antes de copiar uma enumeração resumida. O domínio administrativo de P-2026-001 também não precisa ser convertido artificialmente em evento de segurança. Uma falha de acesso ao processo pode ser de segurança; uma retificação de beneficiário é outro fato de domínio.

Esmyke encontra um campo ausente e Fred motinha propõe pôr `null` em tudo. Precisamos conferir o contrato: escalares proto3 em Protocol Buffers não equivalem automaticamente aos nulos de JSON. Presença, opcionais e valores padrão dependem do esquema e da biblioteca. A orientação continua sendo não inventar informação, mas sua implementação precisa respeitar o formato efetivo. Caso contrário, uma tentativa de preservar desconhecimento pode criar um valor padrão que o consumidor confunda com afirmação.

## O desvio de formato

*Schema drift* é o desvio inesperado do formato da fonte em relação ao contrato reconhecido. Gotardo pergunta se isso indica ataque. Pode ser atualização legítima, truncamento ou conteúdo malicioso; a ausência de correspondência não decide qual hipótese vale. A quarentena conserva a observação e metadados de origem para investigar. Antes de classificar o acontecimento, precisamos reconhecer que o conector ainda não sabe interpretá-lo.

O conector reconhecia beneficiário alterado e recebe agora solicitação de correção confirmada. Gotardo chama a atenção para a palavra solicitação: foi confirmado o recebimento do pedido ou a conclusão da alteração? Precisamos verificar a semântica da fonte. Aceitar qualquer frase com correção pode fabricar fatos mais fortes do que a mensagem permite. Esmyke prefere uma pendência explicável a um sucesso obtido pela generosidade da expressão regular.

A figura apresenta os dois destinos da observação. A seta de reprocessamento depende de uma regra revisada e de acesso autorizado à chave.

![Observações reconhecidas produzem fatos, enquanto observações desconhecidas seguem para quarentena e revisão. {w=90%}](imagens/cap19-fluxo.png)

A seta que sai da quarentena representa uma nova interpretação. Kleber Giordani pede referência à observação original e à versão que não a reconheceu. Isso explica por que o fato chegou ao servidor depois da ocorrência declarada na borda. Fred motinha gostaria de ajustar a data para a linha do tempo parecer ordenada. Precisamos conservar a diferença: aprender tarde sobre uma ocorrência antiga não significa que já a conhecíamos antes.

## Cifrar e autenticar o conteúdo

Kleber Giordani abre `rust/src/quarantine.rs`: o envelope usa XChaCha20-Poly1305 e dados associados. A configuração `FORGE_QUARANTINE_KEY` fornece a chave; a versão atual registra sua identificação e a leitura mantém compatibilidade com uma anterior. O identificador não é o segredo. Ele ajuda a investigar se o registro pede outra chave, se há corrupção ou se a autenticação falhou. Esses diagnósticos precisam permanecer distinguíveis para orientar a recuperação.

A cifragem protege confidencialidade conforme as premissas do algoritmo e da guarda da chave. A autenticação ajuda a detectar alteração do conteúdo protegido. Isso não impede que alguém com acesso ao arquivo o apague, nem mantém capacidade de leitura quando a chave é perdida. Também não protege uma estação onde um processo autorizado já foi comprometido e consegue acessar o conteúdo decifrado.

Fred motinha pergunta por que limitar o tamanho da linha se o conteúdo será decifrado. Kleber Giordani mostra que o leitor precisa obter e validar o envelope antes de compreendê-lo. O teto de leitura procura impedir alocações excessivas nessa etapa. Criptografia não transforma um arquivo arbitrário em entrada barata ou segura. A defesa do formato continua necessária, inclusive nas ferramentas de suporte que exportam amostras para investigação.

## A chave tem um ciclo de vida

O serviço precisa acessar a chave conforme o desenho, com armazenamento, permissões, recuperação e rotação definidos. Uma variável de ambiente passa configuração; não é um cofre. Kleber Giordani verifica se logs, dumps e suporte podem expor seu valor. Nos exemplos, usamos marcadores de substituição em vez de segredos reais. Uma chave de demonstração não deve ser reaproveitada em produção, mesmo que tenha facilitado os primeiros testes.

Kleber Giordani troca a chave de escrita segundo a política e Kleber Giordani pergunta pelos registros antigos. Eles podem continuar exigindo a anterior. A identificação no envelope orienta a escolha, mas não guarda o segredo. Precisamos decidir prazo, autorização de leitura e retirada de uso. Se a chave for destruída, o conteúdo pode ficar irrecuperável. O arquivo permanecer no disco não demonstra, sozinho, que a equipe ainda consegue lê-lo.

Separar quarentenas por *tenant*, o contexto isolado de cliente ou organização, ajuda a administrar acesso e investigação. Gotardo pede só contagem, motivo e origem para a operação diária. O arquivo pode conter campos sensíveis ainda não normalizados; uma ferramenta não precisa despejar esse conteúdo no terminal para produzir estatística. Quando investigar o texto for necessário, o acesso deve seguir o procedimento autorizado.

## Reprocessar com identidade estável

Quando um conector novo passa a reconhecer uma observação, o reprocessamento precisa manter referência à origem e controlar duplicatas. A mesma observação pode já ter produzido um fato por outro caminho. Uma nova regra também pode produzir uma interpretação diferente da anterior. O desenho deve distinguir repetição da mesma interpretação e emissão de uma correção legítima.

No P-2026-001, a observação em quarentena chega ao servidor depois da aprovação. Seu tempo de registro central é novo, embora a ocorrência declarada seja antiga. A consulta temporal precisa conservar essa diferença. Inserir o fato como se estivesse conhecido na aprovação distorce a reprodução da decisão. O fato tardio pode motivar revisão, sem reescrever o conhecimento original.

Reprocessamento em lote merece limites de recurso e uma etapa de inspeção. Um conector corrigido pode reconhecer milhares de observações acumuladas. Antes de aplicar tudo, podemos avaliar uma amostra, conferir proporções e verificar casos negativos. A capacidade de recuperar conteúdo não é uma promessa de recuperação perfeita: alguns registros podem estar truncados, sem chave ou semanticamente insuficientes.

## Exercício com solução comentada

O exercício começa depois de uma rotação: uma quarentena antiga não decifra, e o envelope informa uma identificação diferente da chave atual. Fred motinha já a colocou na lista de arquivos corrompidos para limpeza. Kleber Giordani pede que pare a classificação. O que precisamos verificar e por que chave ausente, autenticação inválida e corrupção não devem receber o mesmo diagnóstico automático?

A identificação sugere que outra chave pode ser necessária. Consultamos inventário e política de retenção. Se a chave antiga ainda existe, uma leitura autorizada pode testar a autenticação. Se foi destruída conforme a política, o conteúdo pode estar indisponível sem que os bytes estejam corrompidos. Kleber Giordani registra o resultado sem expor segredo ou texto bruto. O diagnóstico determina a próxima ação; apagar primeiro impediria essa distinção.

A solução deve registrar o diagnóstico sem divulgar o segredo nem conteúdo bruto. Se a leitura for possível, o reprocessamento precisa usar o conector correto e preservar identidade de origem. Se não for, a limitação deve ser informada. Prometer zero perda apenas porque existe um arquivo `.hq` esconderia dependências essenciais da recuperação.

## Investigar sem transformar desconhecimento em sucesso

Uma taxa crescente de quarentena pode indicar formato novo, mas também uma fonte mal configurada. O operador deve começar pelos metadados disponíveis e pela distribuição de motivos. Se todas as linhas mudaram ao mesmo tempo, uma atualização pode ser plausível. Se apenas uma linha excedeu limites, outra hipótese merece atenção. O conteúdo bruto deve ser acessado apenas quando necessário e por quem está autorizado.

A aplicação pode apresentar quantidades e última ocorrência por fonte sem divulgar dados pessoais. Esses sinais ajudam a definir prioridade. Um processo ativo com muita quarentena pode estar coletando, mas não produzindo os fatos necessários ao painel. Para P-2026-001, a ausência da retificação na projeção pode decorrer desse estágio, e não de perda no servidor central.

### O contrato canônico efetivo

O `.proto` local documenta um contrato de fio para consumidores de outras linguagens. Seu cabeçalho explica que a forma canônica usada naquele caminho é JSON e que existe um teste de paridade entre o esquema e o modelo Rust. Portanto, a presença do arquivo não significa que todo evento trafega em protobuf ou que há geração automática de código naquele build.

Essa observação ensina a ler contratos com cuidado. Um esquema pode ser referência de interoperabilidade enquanto a serialização atual usa outra representação. A documentação precisa indicar ambos. Copiar uma mensagem simplificada e chamá-la de contrato real criaria incompatibilidade de nomes, números de campo e presença. O projeto efetivo deve ser a autoridade para integração.

### Desfecho ausente

Gotardo recebe a notícia de uma tentativa, sem desfecho. Fred motinha quer assumir sucesso porque nenhum erro aparece. O esquema local usa presença opcional para distinguir desconhecido dos valores do enum; ignorá-la pode transformar padrão em fato. No domínio do processo, a ausência de conclusão também precisa continuar visível. Podemos registrar a solicitação ou encaminhar à investigação, conforme o contrato, sem promover a falta de informação à condição de aprovação.

No caso administrativo, o mesmo princípio vale para conclusão de retificação. Se a observação não indica que a alteração terminou, o conector pode registrar uma solicitação ou encaminhar para investigação, conforme o contrato. O painel deve mostrar essa condição de modo compreensível. Uma ausência de informação não oferece autorização para completar o campo com o resultado desejado.

### Guardar conteúdo com prazo

Velho Satanico abre a pasta de quarentena e pergunta se ela virou um arquivo eterno de dúvidas. Conteúdo desconhecido também ocupa espaço e pode conter material sensível. A política precisa definir prazo, responsáveis, acesso, critérios de investigação, reprocessamento e expiração. A retenção deve considerar o domínio e orientação responsável além deste exemplo técnico. Guardar sem decidir não torna a observação mais compreensível; só adia a responsabilidade pelo tratamento.

A retenção de chaves precisa acompanhar a dos arquivos. Conservar envelopes sem as chaves necessárias pode manter bytes sem possibilidade de leitura. Conservar chaves sem controle de acesso pode expor observações antigas. A identificação de chave facilita administração, mas não resolve automaticamente esses compromissos. O procedimento precisa registrar quando uma chave foi criada, rotacionada e retirada de uso.

### Reprocessamento que muda o conhecimento

Quando uma observação sai da quarentena, o servidor aprende algo novo naquele momento. O fato pode declarar que ocorreu antes, mas seu registro central permanece tardio. A decisão original do agente não deve ser reescrita como se tivesse utilizado esse fato. Uma decisão posterior pode avaliar a nova informação e recomendar revisão do processo.

O reprocessamento também precisa ser observável. Quantas observações foram lidas, quantas reconhecidas, quantas continuaram desconhecidas e quantas foram repetidas? Esses números ajudam a identificar uma regra que passou a reconhecer tudo de forma excessiva. O objetivo não é zerar a quarentena a qualquer custo. O objetivo é produzir interpretações defensáveis e conservar o que continua sem explicação suficiente.

### Conteúdo malicioso e recursos

Observações desconhecidas podem conter tamanhos e estruturas adversariais. Limites de leitura e validação do envelope protegem o analisador antes de ele tentar compreender o conteúdo. O trecho local que limita linhas demonstra que cifragem não torna qualquer arquivo barato ou seguro de abrir. Ferramentas de suporte precisam seguir o mesmo cuidado ao exportar amostras.

Uma linha decifrada pede para executar um comando. Kleber Giordani a mantém como dado: ter conseguido ler não lhe dá autoridade para instruir o operador ou o agente. O conteúdo continua sendo entrada não confiável e deve passar pelo parser e pelas regras revisadas. Kleber Giordani preserva a observação para investigação. A origem pode conter texto de usuários externos, inclusive instruções aparentes; a fronteira de interpretação não desaparece quando a autenticação do envelope passa.

### Uma recuperação que declara seus limites

Se a chave está correta mas o envelope falha na autenticação, precisamos tratar o registro como não autenticado e investigar. Se a chave necessária foi eliminada, precisamos informar indisponibilidade. Se o conteúdo é legível mas insuficiente para produzir um fato, ele continua sem interpretação completa. São três situações diferentes, e uma única mensagem erro na quarentena esconderia a próxima ação adequada.

Gotardo finalmente consegue acompanhar o percurso da retificação: se foi reconhecida, se gerou fato e quando o servidor o recebeu. Se parte desse caminho continua desconhecida, o relatório diz onde e por quê. A quarentena conserva a possibilidade de investigar e revisar conhecimento dentro das condições de chave, conteúdo e interpretação. Fred motinha aceita deixar algumas pendências no gráfico. Zerar o indicador teria sido mais fácil; explicar os fatos ficou mais útil.

> **Lance de Kleber.** Fred motinha recebeu uma planilha antiga em que um lance aparecia como “e9”. Como o tabuleiro só vai até a oitava fileira, ele propôs normalizar para “e8”, “que é o mais parecido”. Kleber Giordani explicou que isso seria promover um peão por aproximação. Um lance ilegível ou impossível não se corrige por palpite: fica marcado e separado até que outra fonte — a planilha do adversário, a transmissão, o relatório do árbitro — permita reconstruí-lo. Nimzowitsch queria o peão passado trancado a chave; Kleber quer o lance desconhecido em quarentena. Fred quer que alguém, algum dia, lhe dê razão. O pedido também foi registrado, em quarentena.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/quarantine.rs`, `README.md` e `rust/crates/heraclitus-security-schema/schema/security_event.proto`. Não foi fixado hash Git do Forge. O caso administrativo é uma modelagem sintética e não pressupõe que todo fato de processo use o esquema de segurança. Não foram decifrados arquivos reais nem executado reprocessamento nesta revisão. O código do Forge não faz parte do repositório do HeraclitusDB e não foi relido na revisão de 25 de novembro de 2026. O plano de homologação desse repositório (`docs/md/PLANO-HOMOLOGACAO-FORGE.md`) registra como concluídas a cifra por titular de conteúdo, atributos e embeddings, a pseudonimização de `actor.id` e `session_id` por HMAC com domínios separados, e a cifra e autenticação da quarentena, sem dados pessoais em respostas e logs.
