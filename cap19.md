# Normalização de eventos e quarentena de observações desconhecidas

Depois de uma atualização do sistema de protocolos, a mensagem de retificação de P-2026-001 muda de formato. O conector deixa de reconhecê-la. Descartar a linha pode apagar uma observação importante; imprimir o conteúdo completo pode expor dados pessoais. Precisamos de um destino para o que ainda não sabemos interpretar e de uma política para transformar esse conteúdo em conhecimento sem inventar campos.

O Forge possui um esquema de eventos de segurança e uma quarentena cifrada. Os dois mecanismos resolvem problemas diferentes. O esquema organiza observações reconhecidas; a quarentena preserva observações que exigem investigação. Um registro em quarentena não deve aparecer automaticamente no histórico como fato confirmado de domínio. Essa diferença precisa ficar clara no painel e no procedimento de reprocessamento.


## Da forma recebida ao contrato interno

Fontes diferentes podem dizer protocolo, entrada ou abertura para observações parecidas. Essa diversidade motiva a normalização: transformar representações heterogêneas em uma forma que o sistema consegue interpretar. A transformação precisa conservar diferenças relevantes. Se uma fonte descreve solicitação de aprovação e outra descreve aprovação concedida, reduzir ambas ao mesmo rótulo destrói significado.

A história de uma normalização inclui a entrada recebida e a regra aplicada. Assim, uma revisão da regra pode ser avaliada sem fingir que a observação original tinha outro conteúdo. A quarentena funciona como uma fronteira de investigação para entradas cujo significado ou formato ainda não é aceito.

## Schema, parser, enum e quarentena

Um **esquema**, também chamado _schema_, define estrutura e restrições de dados. Um **parser**, ou analisador sintático, interpreta uma representação conforme uma gramática ou formato. Um **enum**, ou tipo enumerado, reúne alternativas nomeadas. **Validação sintática** verifica a forma; **validação semântica** examina restrições de significado. Uma data bem formada pode ser incompatível com a regra do processo.

**Quarentena** é a separação de uma entrada para tratamento controlado, sem admiti-la silenciosamente como evento conhecido. Um **valor desconhecido** deve ser representado conforme o contrato, sem ser convertido automaticamente em sucesso ou aprovação. **Canonicalização** define uma representação estável para operações que dependem da forma, como certos cálculos de assinatura. Duas representações visualmente semelhantes podem possuir bytes diferentes; a regra precisa resolver essa diferença explicitamente.

## Normalizar sem apagar diferenças

Eventos de Windows, Linux e aplicações podem descrever falhas de autenticação com campos diferentes. Um modelo comum facilita correlação, mas nem toda mensagem de falha representa a mesma causa. Uma credencial errada, uma conta inexistente e uma autorização negada depois de autenticação são situações distintas. Reduzi-las a um único rótulo sem preservar detalhes pode piorar a investigação.

O arquivo local `security_event.proto`, no crate do Forge `heraclitus-security-schema`, define o contrato do evento de segurança. A pessoa leitora deve consultar o esquema efetivo antes de copiar uma enumeração resumida. O domínio administrativo de P-2026-001 também não precisa ser convertido artificialmente em evento de segurança. Uma falha de acesso ao processo pode ser de segurança; uma retificação de beneficiário é outro fato de domínio.

Campos ausentes merecem representação apropriada. Em Protocol Buffers, escalares de proto3 não equivalem automaticamente a campos nulos de JSON. Presença, valores padrão e campos opcionais dependem do esquema e da biblioteca. Portanto, a orientação de não inventar valores deve ser implementada conforme o contrato concreto, sem prometer que qualquer campo desconhecido será literalmente `null`.

## O desvio de formato

O chamado *schema drift*, ou mudança inesperada do formato, ocorre quando a fonte emite uma observação que o contrato atual não reconhece. A causa pode ser uma atualização legítima, uma linha truncada ou conteúdo malicioso. Não devemos assumir sucesso nem ataque só pela ausência de correspondência. A quarentena conserva material para investigação com metadados suficientes para localizar sua origem.

No processo sintético, o conector reconhecia beneficiário alterado e agora recebe solicitação de correção confirmada. A nova expressão pode ter a mesma intenção, mas precisa ser verificada. Um parser permissivo que aceita qualquer texto contendo correção pode produzir falsos fatos. É melhor sinalizar a falta de interpretação do que atribuir uma conclusão que a fonte não demonstrou.

A figura apresenta os dois destinos da observação. A seta de reprocessamento depende de uma regra revisada e de acesso autorizado à chave.

![Observações reconhecidas produzem fatos, enquanto observações desconhecidas seguem para quarentena e revisão. {w=90%}](imagens/cap19-fluxo.png)

Observe que sair da quarentena é uma nova interpretação. A investigação deve preservar a referência à observação original e à versão que não a reconheceu. Isso permite explicar por que o fato apareceu no servidor depois da data em que a ocorrência foi observada na borda.

## Cifrar e autenticar o conteúdo

`rust/src/quarantine.rs` utiliza XChaCha20-Poly1305 e dados associados para proteger o envelope. A chave é obtida por uma configuração específica, `FORGE_QUARANTINE_KEY`. A versão atual do envelope contém uma identificação de chave, enquanto a leitura mantém compatibilidade com uma versão anterior. O identificador ajuda a distinguir registros que exigem uma chave antiga de registros corrompidos ou com autenticação inválida.

A cifragem protege confidencialidade conforme as premissas do algoritmo e da guarda da chave. A autenticação ajuda a detectar alteração do conteúdo protegido. Isso não impede que alguém com acesso ao arquivo o apague, nem mantém capacidade de leitura quando a chave é perdida. Também não protege uma estação onde um processo autorizado já foi comprometido e consegue acessar o conteúdo decifrado.

O código impõe um teto de leitura por linha do envelope. Esse limite procura evitar alocações excessivas antes da validação. É um exemplo de defesa de formato que continua relevante mesmo com criptografia. Um arquivo cifrado pode ser apresentado por uma origem não confiável, e o leitor deve validar tamanho e estrutura sem presumir que tudo é seguro porque será decifrado depois.

## A chave tem um ciclo de vida

O serviço precisa acessar a chave para escrever e ler conforme o desenho. A equipe deve definir armazenamento, permissões, recuperação e rotação. Uma variável de ambiente é um mecanismo de passagem de configuração, não um cofre por si só. Logs, dumps e procedimentos de suporte podem expor valores se forem mal configurados. O exemplo do livro deve usar placeholders, nunca uma chave de demonstração reaproveitada em produção.

Ao rotacionar, os registros antigos podem exigir a chave anterior. O identificador no envelope orienta essa seleção, mas não conserva o segredo. A política precisa decidir por quanto tempo manter chaves de leitura, quem pode utilizá-las e o que ocorre no fim da retenção. Destruir a chave pode tornar o conteúdo irrecuperável, o que deve ser compatível com a política autorizada.

Separar quarentenas por tenant ajuda a organizar acesso e investigação. O arquivo pode conter observações que não foram corretamente normalizadas, inclusive campos sensíveis. Uma ferramenta de análise não deve despejar todo o conteúdo no terminal só para produzir uma estatística. Contagem, motivo e origem podem ser suficientes para operação diária, enquanto o conteúdo exige acesso restrito.

## Reprocessar com identidade estável

Quando um conector novo passa a reconhecer uma observação, o reprocessamento precisa manter referência à origem e controlar duplicatas. A mesma observação pode já ter produzido um fato por outro caminho. Uma nova regra também pode produzir uma interpretação diferente da anterior. O desenho deve distinguir repetição da mesma interpretação e emissão de uma correção legítima.

No P-2026-001, a observação em quarentena chega ao servidor depois da aprovação. Seu tempo de registro central é novo, embora a ocorrência declarada seja antiga. A consulta temporal precisa conservar essa diferença. Inserir o fato como se estivesse conhecido na aprovação distorce a reprodução da decisão. O fato tardio pode motivar revisão, sem reescrever o conhecimento original.

Reprocessamento em lote merece limites de recurso e uma etapa de inspeção. Um conector corrigido pode reconhecer milhares de observações acumuladas. Antes de aplicar tudo, podemos avaliar uma amostra, conferir proporções e verificar casos negativos. A capacidade de recuperar conteúdo não é uma promessa de recuperação perfeita: alguns registros podem estar truncados, sem chave ou semanticamente insuficientes.

## Exercício com solução comentada

Uma quarentena antiga falha na decifragem depois de uma rotação. O envelope informa uma identificação diferente da chave atual. O operador propõe apagar os registros porque seriam corrupção. Explique a interpretação correta e o que precisa ser verificado.

A divergência de identificação sugere que o registro pode exigir outra chave. Primeiro, devemos consultar o inventário de chaves e a política de retenção. Se a chave antiga está disponível, a leitura autorizada pode testar a autenticação. Se foi destruída conforme uma política, o conteúdo pode estar irrecuperável sem ser corrupção. Esses resultados têm significados operacionais diferentes.

A solução deve registrar o diagnóstico sem divulgar o segredo nem conteúdo bruto. Se a leitura for possível, o reprocessamento precisa usar o conector correto e preservar identidade de origem. Se não for, a limitação deve ser informada. Prometer zero perda apenas porque existe um arquivo `.hq` esconderia dependências essenciais da recuperação.

## Investigar sem transformar desconhecimento em sucesso

Uma taxa crescente de quarentena pode indicar formato novo, mas também uma fonte mal configurada. O operador deve começar pelos metadados disponíveis e pela distribuição de motivos. Se todas as linhas mudaram ao mesmo tempo, uma atualização pode ser plausível. Se apenas uma linha excedeu limites, outra hipótese merece atenção. O conteúdo bruto deve ser acessado apenas quando necessário e por quem está autorizado.

A aplicação pode apresentar quantidades e última ocorrência por fonte sem divulgar dados pessoais. Esses sinais ajudam a definir prioridade. Um processo ativo com muita quarentena pode estar coletando, mas não produzindo os fatos necessários ao painel. Para P-2026-001, a ausência da retificação na projeção pode decorrer desse estágio, e não de perda no servidor central.

### O contrato canônico efetivo

O `.proto` local documenta um contrato de fio para consumidores de outras linguagens. Seu cabeçalho explica que a forma canônica usada naquele caminho é JSON e que existe um teste de paridade entre o esquema e o modelo Rust. Portanto, a presença do arquivo não significa que todo evento trafega em protobuf ou que há geração automática de código naquele build.

Essa observação ensina a ler contratos com cuidado. Um esquema pode ser referência de interoperabilidade enquanto a serialização atual usa outra representação. A documentação precisa indicar ambos. Copiar uma mensagem simplificada e chamá-la de contrato real criaria incompatibilidade de nomes, números de campo e presença. O projeto efetivo deve ser a autoridade para integração.

### Desfecho ausente

Um evento sem desfecho não deve ser interpretado como sucesso. O esquema local usa presença opcional para diferenciar desconhecido de valores do enum. Essa diferença é essencial quando uma fonte informa apenas tentativa de acesso. Um consumidor que ignora presença pode transformar o valor padrão em afirmação não emitida pela origem.

No caso administrativo, o mesmo princípio vale para conclusão de retificação. Se a observação não indica que a alteração terminou, o conector pode registrar uma solicitação ou encaminhar para investigação, conforme o contrato. O painel deve mostrar essa condição de modo compreensível. Uma ausência de informação não oferece autorização para completar o campo com o resultado desejado.

### Guardar conteúdo com prazo

Quarentena não deve ser um depósito indefinido sem política. O conteúdo pode acumular material sensível e ocupar espaço. A organização precisa definir prazo, critérios de investigação, quem autoriza reprocessamento e como trata expiração. O prazo deve considerar o valor da observação e as obrigações do domínio, com orientação responsável fora do escopo deste exemplo técnico.

A retenção de chaves precisa acompanhar a dos arquivos. Conservar envelopes sem as chaves necessárias pode manter bytes sem possibilidade de leitura. Conservar chaves sem controle de acesso pode expor observações antigas. A identificação de chave facilita administração, mas não resolve automaticamente esses compromissos. O procedimento precisa registrar quando uma chave foi criada, rotacionada e retirada de uso.

### Reprocessamento que muda o conhecimento

Quando uma observação sai da quarentena, o servidor aprende algo novo naquele momento. O fato pode declarar que ocorreu antes, mas seu registro central permanece tardio. A decisão original do agente não deve ser reescrita como se tivesse utilizado esse fato. Uma decisão posterior pode avaliar a nova informação e recomendar revisão do processo.

O reprocessamento também precisa ser observável. Quantas observações foram lidas, quantas reconhecidas, quantas continuaram desconhecidas e quantas foram repetidas? Esses números ajudam a identificar uma regra que passou a reconhecer tudo de forma excessiva. O objetivo não é zerar a quarentena a qualquer custo. O objetivo é produzir interpretações defensáveis e conservar o que continua sem explicação suficiente.

### Conteúdo malicioso e recursos

Observações desconhecidas podem conter tamanhos e estruturas adversariais. Limites de leitura e validação do envelope protegem o analisador antes de ele tentar compreender o conteúdo. O trecho local que limita linhas demonstra que cifragem não torna qualquer arquivo barato ou seguro de abrir. Ferramentas de suporte precisam seguir o mesmo cuidado ao exportar amostras.

Depois da decifragem, o conteúdo continua não confiável como entrada de processamento. Um texto não deve ser executado como comando nem tratado como instrução para o operador ou para um agente. A interpretação deve usar o parser e as regras revisadas. Essa fronteira mantém observações como dados, especialmente quando a fonte pode conter mensagens inseridas por usuários externos.

### Uma recuperação que declara seus limites

Se a chave está correta mas o envelope falha na autenticação, precisamos tratar o registro como não autenticado e investigar. Se a chave necessária foi eliminada, precisamos informar indisponibilidade. Se o conteúdo é legível mas insuficiente para produzir um fato, ele continua sem interpretação completa. São três situações diferentes, e uma única mensagem erro na quarentena esconderia a próxima ação adequada.

Para P-2026-001, a investigação final deve dizer se a retificação foi reconhecida, se gerou um fato e quando esse fato chegou ao servidor. A explicação conserva o intervalo em que o sistema ainda não sabia interpretar a observação. Assim, a quarentena ajuda a preservar e revisar conhecimento sem prometer que todos os bytes armazenados resultarão inevitavelmente em fatos válidos.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/quarantine.rs`, `README.md` e `rust/crates/heraclitus-security-schema/schema/security_event.proto`. Não foi fixado hash Git do Forge. O caso administrativo é uma modelagem sintética e não pressupõe que todo fato de processo use o esquema de segurança. Não foram decifrados arquivos reais nem executado reprocessamento nesta revisão.
