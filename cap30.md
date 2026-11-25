# Qualificar uma plataforma que conserva a história

> “Só os fracos usam backup em fita: os homens de verdade simplesmente põem suas coisas importantes num FTP e deixam o resto do mundo espelhá-las ;)”
>
> — Linus Torvalds, mensagem à lista linux-kernel, 1996

> “Para melhorar seu jogo, você deve estudar os finais antes de qualquer outra coisa.”
>
> — José Raúl Capablanca

Velho Satanico chegou ao último ensaio com uma cópia de segurança e um cronômetro. Fred motinha sugeriu melhorar o roteiro: em vez de parar o relógio quando os arquivos terminassem de copiar, só encerraríamos a medição quando Gotardo conseguisse consultar o processo `P-2026-001`. Kleber Giordani acrescentou mais uma condição: o resultado precisava estar certo. — É um cronômetro exigente — comentou Velho Satanico. Era justamente o instrumento de que precisávamos. Depois de tantos mecanismos, faltava descobrir quais promessas a equipe conseguiria sustentar diante de uma falha.

O percurso trouxe documentos, retificações, aprovações e decisões de agentes. Conservar essa história ajuda a explicar os acontecimentos registrados, mas o valor da plataforma depende da coleta, do armazenamento, das projeções e dos efeitos. Um log íntegro ainda pode conter informação falsa. Uma assinatura válida pode acompanhar uma decisão indevida. Uma consulta ao passado pode usar uma projeção atrasada. Antes de entregar o sistema a quem espera atendimento, precisamos transformar essas diferenças em critérios observáveis.


## Qualificação como acumulação de perguntas respondidas

Ao acompanhar a história das ideias, vimos problemas diferentes surgirem sob nomes familiares: Codd ajudou a separar representação lógica e armazenamento; Lamport tornou explícita a ordem em sistemas distribuídos; Merkle contribuiu para compromissos autenticados com conjuntos de dados. Essas contribuições não se substituem. Um sistema pode implementar bem uma estrutura e ainda falhar numa fronteira operacional diferente.

Qualificar é juntar evidências do tamanho das promessas. Kleber Giordani reservou uma ficha para cada resultado: pergunta, mecanismo, configuração e observação. Fred motinha propôs acrescentar o que o teste deixava em aberto. A coluna pareceu antipática no começo, até poupar uma discussão inteira sobre uma integração que ninguém havia exercitado. Entender os termos permite escolher o teste que examina a propriedade certa.

## Critério de aceitação, SLI, SLO, RPO e RTO

Gotardo perguntou o que a equipe chamaria de serviço recuperado. Essa pergunta inicia um **critério de aceitação**: condições observáveis para admitir um resultado. **SLI**, _Service Level Indicator_, é um indicador do comportamento do serviço; **SLO**, _Service Level Objective_, é a meta escolhida para esse indicador. Se a promessa for disponibilidade, precisamos definir período, operações contabilizadas e sucesso. Um número com muitos noves pode impressionar na parede; sem denominador, não diz a Gotardo quando seu trabalho vai funcionar.

**RPO**, _Recovery Point Objective_, expressa o objetivo sobre a perda de dados tolerável na recuperação, frequentemente como distância temporal. **RTO**, _Recovery Time Objective_, é o objetivo de tempo para restabelecer a capacidade definida. Velho Satanico resumiu para o ensaio: quanto podemos perder e quanto podemos demorar? **Backup** é a cópia conservada; **restauração** é o procedimento que a usa. A cópia guardada não demonstra que conseguimos ler, validar e aplicar seu conteúdo dentro desses objetivos.

## Escolher o contrato de qualificação

Esmyke desenhou quatro possíveis bancadas: uma base local para auditoria de mudanças, um **cluster**, conjunto de nós coordenados, para continuidade; um **gateway**, intermediário que controla chamadas de ferramentas; e um **pipeline**, sequência de etapas, do Sentinel para investigação. Cada bancada exige condições próprias. Aprovar uma não aprova as outras. A matriz de qualificação identifica a **build**, versão compilada, a configuração, a topologia e a operação exercitada.

Para P-2026-001, o piloto inicial pode abranger recepção de documentos sintéticos, correção com versão esperada, leitura histórica e uma ferramenta de destino simulado. HSM real, ACT credenciada e executor de infraestrutura ficam como integrações separadas. A equipe evita misturar no mesmo critério o que consegue verificar offline e o que depende de confiança e homologação externas.

O contrato também define comportamento diante de falha. Um dado canônico corrompido pode exigir recusa de operação e investigação. Uma projeção corrompida pode ser descartada e reconstruída. Um resultado externo desconhecido pode exigir reconciliação. Esses casos não devem ter a mesma resposta automática. A arquitetura precisa identificar o papel de cada artefato e a consequência de perder sua confiança.

O HeraclitusDB tem hoje seu próprio contrato de qualificação, e ele vale como modelo pelo que se recusa a fazer. Os planos ficam em `qa/qualification/plans/`: desenvolvimento, candidato a release, pré-voo de laboratório e produção governamental. A documentação separa o que o repositório consegue rodar sozinho, como carga, ciclos de queda e reinício, corrupção controlada, soak, restauração, atualização, SBOM, proveniência, fuzzing e monitor de egresso, do que só um laboratório pode provar: corte de energia real, perda de um host, ausência de egresso medida por um tap de rede independente, red team feito por outra equipe, soak de 168 horas em hardware de referência, recuperação de desastre, instalação sem internet e runbooks executados por quem não os escreveu. Rodar o plano governamental sem essas atestações devolve `Unqualified`, com código de saída 2, e a documentação chama isso de resultado correto, não de falso PASS. Na v3.0.6, a pasta de atestações contém um README e um exemplo. Fred motinha achou a pasta triste. Kleber Giordani achou a pasta honesta, que é uma forma de alegria mais durável.

## Uma cadeia de evidências para cada afirmação

A figura mostra o percurso de uma afirmação de projeto até um critério de aceitação sustentado por observação.

![A qualificação liga contrato, fixture, observação e revisão; lacunas permanecem explícitas no roteiro. {w=90%}](imagens/cap30-fluxo.png)

Kleber Giordani escolheu uma frase para a primeira ficha: operações reconhecidas sobrevivem ao reinício sob determinada configuração. A partir dela, Esmyke define cenário e pré-condições; a equipe prepara uma **fixture**, ambiente de teste repetível; recolhe observações e aplica um oráculo, a regra independente que julga o resultado. A revisão conserva versão, evidência e limite. Uma ficha com uma etapa vazia continua pendente. O papel aceita um carimbo em qualquer lugar; a evidência, felizmente, dá mais trabalho.

Essa organização evita usar documentação de intenção como prova de implementação. O status das especificações do projeto mostra exemplos de componentes propostos que foram descritos de forma excessivamente definitiva. Algumas notas posteriores registram implementação e correções reais. A equipe precisa acompanhar a cronologia e verificar o código correspondente, sem considerar todo documento antigo atual ou todo nome de SPEC implementado.

A mesma cautela vale para provas formais. O projeto mantém sete modelos em Lean 4, sobre append-only, idempotência de aprovação, mapa denso, replay determinístico, HLC, árvore Merkle e isolamento de chamadas de ferramenta, compilados no CI sem `sorry` nem axiomas próprios. O relatório gerado marca os modelos como verificados e mantém a implementação Rust como não verificada, porque nenhum deles prova que o código implementa o modelo. Velho Satanico chamou isso de duas colunas numa planilha que finalmente não mente: o que foi provado e sobre o quê.

## Durabilidade que pode ser observada

A qualificação de armazenamento começa com a fronteira de confirmação. O cliente precisa saber quando a plataforma promete conservar a operação. O teste registra a confirmação, provoca interrupção controlada e compara o estado após recuperação. Não basta contar registros; precisamos comparar identidades e conteúdo e procurar duplicações ou registros fantasmas.

O cenário inclui cauda incompleta, segmentos selados, falha de escrita e reinício. A resposta esperada depende do contrato de cada artefato. Recuperar uma cauda não confirmada não é o mesmo que aceitar silenciosamente corrupção de um compromisso selado. A equipe deve verificar que erros relevantes aparecem e que a operação não produz uma história nova para ocultar o problema.

No roteiro de `P-2026-001`, guardamos abertura, primeira versão, correção e aprovação reconhecidas. Após o reinício, o **replay**, reaplicação dos eventos, precisa produzir estado compatível com a fronteira escolhida. Gotardo pode ainda ver uma tela atrasada: nesse caso, registramos seu **watermark**, a posição até onde a projeção avançou, e esperamos ou consultamos outra referência. O teste precisa distinguir recuperação em andamento, perda e tela incompleta. A expressão “está voltando” não é um estado suficientemente preciso.

## Projeções e reconstrução

A **view**, visão derivada dos eventos, tem seu contrato: aplicação determinística e um watermark conservado. Velho Satanico mostra o arquivo de progresso. Esmyke pede também o estado a que ele se refere. Um recibo de “li até aqui” não recria sozinho o trabalho que deveria ter sido salvo. A recuperação distingue **checkpoint**, marco de progresso válido, de estado derivado que precisa ser reconstruído. Estado e posição devem formar um par coerente; sem isso, retomamos uma reconstrução segura conforme o contrato.

**Rebuild** significa reconstrução. Fred motinha inclui no ensaio o tempo, a memória e o impacto sobre as consultas conforme o volume cresce. Checkpoints podem reduzir o trabalho, desde que versão, integridade e compatibilidade sejam válidas. Prometer reconstrução instantânea para qualquer histórico só empurra a surpresa para o plantão. O plano operacional precisa reservar capacidade para concluir o procedimento dentro do objetivo de recuperação.

Uma alteração na lógica de projeção também precisa de qualificação. Comparamos estados esperados em um corpus versionado e registramos diferenças intencionais. Se um bug antigo foi corrigido, o novo resultado pode ser mais adequado sem ser idêntico ao anterior. A auditoria deve saber qual versão produziu a interpretação histórica usada em uma decisão. Reprocessamento não deve apagar essa informação.

## Consenso e continuidade

Quando o escopo inclui replicação, a fixture precisa representar a topologia real. Testamos partições, reinício de nós, mudança de membros e atrasos relevantes. O oráculo observa a história confirmada e as condições de quórum, e não somente se algum processo responde. Um listener disponível não comprova continuidade com consistência suficiente para a operação de negócio.

Gotardo acrescenta uma situação ao roteiro: o pedido saiu, a tela ficou esperando e ninguém sabe se deve clicar outra vez. Um **timeout**, esgotamento do prazo de espera, e uma resposta perdida precisam de semântica de **retry**, nova tentativa, e idempotência. Se o servidor confirmou o comando, o cliente deve poder consultar seu estado ou reenviar sob identidade estável, sem duplicar efeito. O contrato atravessa transporte, identidade da operação e persistência do registro.

Os resultados devem ser limitados à configuração exercitada. Um teste em um único host não demonstra comportamento sob perda de datacenter. Uma simulação de atraso não substitui todos os defeitos de rede possíveis. A matriz deve registrar o que foi exercitado, quais falhas foram modeladas e o que permanece fora do piloto. Isso permite expandir cobertura sem reescrever o significado das aprovações anteriores.

## Backup e restore como parte do produto

Velho Satanico sabe que uma cópia terminada sem erro ainda deve prestar contas. O **restore**, procedimento de restauração, ocorre em ambiente separado e confere identidade dos dados, políticas, chaves, versões e estados. Kleber Giordani lembra que uma carga útil cifrada pode estar intacta e ser impossível de recuperar sem o material necessário. E acrescenta outro cuidado: restaurar uma política antiga pode devolver os documentos e trazer de volta permissões indevidas. Recuperar tudo inclui decidir o que não deve voltar a valer.

Fred motinha ajusta o cronômetro do começo do capítulo. RPO, a perda máxima admitida, e RTO, o prazo desejado de recuperação, dependem da frequência de cópia, replicação, volume e capacidade. Vamos medir restauração, reconstrução dos índices e retorno da aplicação. Se Gotardo ainda precisa esperar horas para consultar o processo, terminar a cópia dos arquivos não encerrou o prazo do serviço.

Em P-2026-001, restauramos uma referência e aplicamos eventos posteriores disponíveis. Conferimos que a versão vigente e o histórico coincidem com o corpus esperado. Depois, testamos uma cópia deliberadamente inválida para verificar recusa ou tratamento adequado. A capacidade de detectar um backup defeituoso é tão relevante quanto a demonstração de que um backup bom pode ser restaurado.

## Segurança da administração e do gateway

Kleber Giordani percorre a topologia do gateway como quem confere as portas de uma sala antes de guardar um documento. Verifica identidade autenticada, interpretação canônica da ferramenta, **digest**, resumo dos argumentos, política, aprovação e efeito **upstream**, no serviço de destino. Depois procura acesso direto, portas alternativas e credenciais fora da fronteira. Uma política bem escrita não impede **bypass**, contorno do controle, se o agente ainda consegue alcançar o destino por outro caminho.

A administração exige tratamento distinto para efeitos privilegiados. Na v3.0.6, `execute_admin` grava e sincroniza a intenção antes do efeito nas operações que passam por ele, reconstrói o diário no arranque e reconcilia estados desconhecidos. O piloto deve verificar esse comportamento sob falha, ativar a política de quatro olhos, que não é a padrão, e documentar os caminhos que não passam pelo protocolo, como o acesso direto ao sistema de arquivos. Um percurso implementado é um bom começo; um percurso exercitado sob queda é o que vai para o relatório.

Para a operação sintética de exportação, o teste procura exatamente essa sequência. A intenção deve existir sob a fronteira de durabilidade antes do destino receber o pedido. Se a resposta externa se perde, a recuperação consulta a chave idempotente. O relatório conserva as janelas de falha e identifica quais resultados são definitivos e quais exigem revisão. A governança deve tornar a incerteza visível.

## Detecção e resposta com limites

O Sentinel normaliza, detecta, correlaciona e apoia a investigação. Cada etapa conserva posição, configuração e versão. No ensaio, Esmyke mede **lag**, atraso; **overflow**, excesso além da capacidade; **catch-up**, recuperação do atraso; e reconstrução. Um painel silencioso pode significar que nada foi detectado ou que o consumidor nem chegou ao evento. Kleber Giordani quer acesso às fontes e à fronteira de processamento antes de chamar o silêncio de tranquilidade.

**Providers**, provedores de modelos ou serviços, e executores reais precisam de qualificação própria. Um **dry run**, ensaio sem executar o efeito real, mostra a formação da proposta e sua decisão. Um executor reversível em memória ajuda nos testes, mas não demonstra uma revogação de sessão na infraestrutura. Kleber Giordani verifica permissões mínimas, idempotência do destino e reconciliação após falhas. A qualidade do ensaio depende de sabermos onde termina a simulação.

Autonomia depende de evidência de qualidade e recuperação. O piloto começa com ações limitadas, observação e revisão. A ampliação exige métricas com denominadores claros e contraexemplos representativos. Falsos positivos não devem ser escondidos por uma taxa agregada, pois uma ação indevida de alto impacto pode dominar o risco mesmo quando quase todos os sinais são corretos.

## Confiança institucional e privacidade

Quando assinatura institucional e carimbo externo são requisitos, verificamos backends concretos, âncoras, políticas e material de revogação. O estado analisado distingue cliente seguro integrado de lacunas como HSM concreto e interoperabilidade com ACT real. A matriz de produção deve conservar essas pendências. Uma PKI sintética é instrumento de teste, não uma autoridade institucional substituta.

A privacidade também integra a qualificação. Documentamos finalidades, campos coletados, redação de segredos, retenção e acesso a pacotes. Conteúdo redigido e conteúdo original devem ter representação clara. Um digest permite comparação sob condições apropriadas, mas não elimina toda possibilidade de correlação ou adivinhação. O inventário inclui backups, caches e exportações.

No caso contínuo, todos os dados são fictícios. A passagem para dados reais não é mera substituição de nomes. Ela exige política e procedimentos aplicáveis ao domínio, além de validação técnica dos controles. A plataforma apoia a custódia de registros; responsáveis pela aplicação continuam precisando decidir o que coletar, conservar, transmitir e expurgar.

## Um laboratório pequeno antes do piloto

Antes de ampliar o piloto, Esmyke propõe uma bancada pequena: o laboratório complementar, no fim do livro, é **offline**, sem rede, escrito em Python e com a biblioteca padrão. Antes dele, dois capítulos levam a qualificação para o serviço público e para a lista do que ainda falta. Nele veremos eventos, replay, idempotência, consultas históricas e uma árvore Merkle simplificada. O programa não implementa HRKL nem substitui o HeraclitusDB. Usa SHA-256 para ensinar o princípio, com contratos diferentes dos formatos e algoritmos do motor real. Pequeno, aqui, é uma vantagem: dá para acompanhar cada passagem sem perder a pergunta de vista.

Kleber Giordani entrega a folha de previsão antes de Esmyke abrir o terminal. Escreva qual estado espera em cada fronteira; depois introduza repetição ou alteração numa cópia e compare com os testes. Fred motinha sugere trocar as previsões entre colegas: quem discordar precisa mostrar o evento e a regra. Essa disciplina ensina o que o oráculo realmente verifica e pode ser transferida para uma fixture do motor, com as diferenças de implementação identificadas.

Um exemplo mínimo também ajuda a identificar limites. Ele não oferece consenso distribuído, integração institucional, parser completo ou isolamento de tenants reais. Em vez de esconder essas ausências, a equipe pode transformá-las em itens do roteiro. O laboratório fornece uma base de raciocínio que precisa ser ampliada com os componentes efetivos do piloto.

## Critérios de aceitação e operação

A matriz de aceitação associa requisito, cenário, observação, resultado e responsável. Os estados `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR` ajudam a separar situações. Não contabilizamos inconclusivos como aprovação, e não classificamos falha do laboratório como vulnerabilidade do banco. Candidatos adversariais exigem reprodução independente conforme o contrato, com estado inicial controlado.

Quando o piloto terminar, Gotardo não pode receber apenas um número de telefone e a recomendação de “chamar o Velho Satanico”. A operação precisa de procedimentos para reinício, atraso de views, perda de provider, restore e resultado desconhecido. Um **runbook**, guia operacional, explica como reconhecer a condição, qual evidência conservar e quem autoriza ações privilegiadas. O objetivo é reduzir improvisação e tornar a recuperação tão revisável quanto o funcionamento normal. O repositório já traz onze runbooks de operação, de instalação a resposta a vulnerabilidade, e sete runbooks de qualificação, mas a própria regra do projeto diz que um runbook só conta como validado depois de executado, revisto e anexado a uma atestação assinada. Ter o documento é o primeiro passo; Gotardo executá-lo sozinho numa madrugada, sem ligar para ninguém, é o segundo.

A manutenção versiona regras, políticas, schemas e artefatos cognitivos. Toda mudança relevante precisa de motivo e verificação adequada. A equipe não precisa repetir todos os testes por qualquer ajuste pequeno, mas deve identificar quais contratos a mudança afeta. O histórico de qualificação torna esse julgamento revisável e evita depender apenas da memória de quem conhece o sistema.

## Exercício com solução comentada

Na última ficha, Kleber Giordani propõe um caso à equipe e a você. Há testes de replay e Merkle aprovados no laboratório Python, um **smoke**, teste inicial reduzido, aprovado no Agent-Atack e um gateway em **shadow**, modo de observação sem aplicar a decisão de bloqueio. Podemos declarar `P-2026-001` pronto para produção com HSM e resposta autônoma? Separe o que os resultados sustentam das etapas que ainda faltam.

Fred motinha responde primeiro: os testes Python dizem algo sobre o exemplo didático; o smoke, sobre os contratos exercitados naquele alvo e configuração. Shadow permite avaliar uma política, mas não demonstra seu bloqueio. Ainda faltam integração HSM, **enforcement**, aplicação efetiva dos controles, e executor autônomo qualificado. Kleber Giordani concorda. A resposta ganhou precisão sem precisar de um carimbo maior.

A solução delimita um piloto sintético e constrói sua matriz. Exercita persistência e restore no motor real, demonstra topologia do gateway, verifica políticas e aprovações, qualifica executores e observa efeitos independentes. Integra confiança institucional quando for requisito e documenta privacidade e custódia. Só depois amplia o escopo, preservando lacunas em vez de substituí-las por linguagem de certeza.

> **Lance de Kleber.** Capablanca mandava estudar os finais primeiro porque é neles que a vantagem precisa virar ponto. Posição ganha não entra na tabela; quem já viu um jogador “ganho” empatar um final de torres sabe disso. O cronômetro de Velho Satanico aplica a mesma lição ao backup: cópia terminada não é serviço de volta; só conta quando Gotardo consulta `P-2026-001` e o resultado está certo. A epígrafe de Torvalds é uma piada de 1996, e o ponto e vírgula seguido de parêntese no final avisa isso. Fred motinha leu a frase sem o emoticon e propôs desligar o backup. Kleber devolveu a frase com o emoticon e um final de torres para ele estudar.

## Fontes e próximos passos

Os contratos de projeção, os limites do Sentinel e o estado das especificações foram conferidos em [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-views/src/lib.rs), no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-sentinel/README.md) e no [status das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/md/SPEC-new/STATUS.md), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O contrato de qualificação está em [docs/qualification/README.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/qualification/README.md) e em `qa/qualification/`; os modelos formais e seu escopo, em `lean/README.md`; os runbooks, em `docs/runbooks/`. O próximo passo concreto é executar o laboratório didático e usar seus contratos como perguntas para a qualificação do piloto. Conservar história é uma capacidade importante; demonstrar seu alcance exige evidência que outras pessoas possam conferir.
