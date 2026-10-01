# Qualificar uma plataforma que conserva a história

O processo sintético P-2026-001 percorreu o livro como um fio condutor. Recebemos documentos, registramos mudanças, reconstruímos estados, testamos fronteiras, governamos chamadas e examinamos evidência. Agora precisamos decidir o que esse percurso permite afirmar sobre uma plataforma e quais verificações ainda seriam necessárias antes de usá-la em um ambiente real. A resposta não cabe em um manifesto de infalibilidade. Ela exige contratos, medidas e critérios de aceitação.

Uma plataforma que conserva história oferece instrumentos para explicar acontecimentos registrados. Seu valor depende da qualidade da coleta, da integridade do armazenamento, da interpretação das projeções e da governança dos efeitos. Um log íntegro pode conter informação falsa. Uma assinatura válida pode abranger uma decisão indevida. Uma consulta histórica pode usar uma projeção atrasada. A síntese técnica precisa preservar essas distinções para orientar um piloto responsável e verificável.


## Qualificação como acumulação de perguntas respondidas

Ao acompanhar a história das ideias, vimos problemas diferentes surgirem sob nomes familiares: Codd ajudou a separar representação lógica e armazenamento; Lamport tornou explícita a ordem em sistemas distribuídos; Merkle contribuiu para compromissos autenticados com conjuntos de dados. Essas contribuições não se substituem. Um sistema pode implementar bem uma estrutura e ainda falhar numa fronteira operacional diferente.

Qualificar a plataforma significa reunir evidências proporcionais às promessas. A história de cada resultado precisa mostrar qual pergunta foi respondida, por qual mecanismo e sob quais condições. Esse é o vínculo entre explicação didática e decisão de produção: entender o termo permite perceber qual teste realmente examina sua propriedade.

## Critério de aceitação, SLI, SLO, RPO e RTO

Um **critério de aceitação** define condições observáveis para admitir um resultado. **SLI**, _Service Level Indicator_, é um indicador de comportamento do serviço. **SLO**, _Service Level Objective_, é uma meta para esse indicador. Declarar disponibilidade exige definir período, operações contabilizadas e o que conta como sucesso; uma porcentagem isolada omite parte do contrato.

**RPO**, _Recovery Point Objective_, é um objetivo sobre a perda de dados tolerável em uma recuperação, frequentemente expresso como distância temporal. **RTO**, _Recovery Time Objective_, é o objetivo de tempo para restabelecer a capacidade definida. **Backup** é uma cópia conservada para recuperação; **restauração** é o procedimento que a utiliza. Possuir a cópia não demonstra que ela pode ser lida, validada e aplicada dentro desses objetivos.

## Escolher o contrato de qualificação

A primeira decisão é o escopo. Podemos qualificar uma base local para auditoria de mudanças, um cluster para continuidade operacional, um gateway para ferramentas ou um pipeline Sentinel para investigação. Cada escopo possui riscos e pré-condições diferentes. Um resultado aprovado em um módulo não se estende automaticamente aos demais. A matriz deve informar build, configuração, topologia e operação exercitada.

Para P-2026-001, o piloto inicial pode abranger recepção de documentos sintéticos, correção com versão esperada, leitura histórica e uma ferramenta de destino simulado. HSM real, ACT credenciada e executor de infraestrutura ficam como integrações separadas. A equipe evita misturar no mesmo critério o que consegue verificar offline e o que depende de confiança e homologação externas.

O contrato também define comportamento diante de falha. Um dado canônico corrompido pode exigir recusa de operação e investigação. Uma projeção corrompida pode ser descartada e reconstruída. Um resultado externo desconhecido pode exigir reconciliação. Esses casos não devem ter a mesma resposta automática. A arquitetura precisa identificar o papel de cada artefato e a consequência de perder sua confiança.

## Uma cadeia de evidências para cada afirmação

A figura mostra o percurso de uma afirmação de projeto até um critério de aceitação sustentado por observação.

![A qualificação liga contrato, fixture, observação e revisão; lacunas permanecem explícitas no roteiro. {w=90%}](imagens/cap30-fluxo.png)

Começamos com uma afirmação delimitada, como operações reconhecidas sobrevivem ao reinício sob determinada configuração. Transformamos a afirmação em cenário e pré-condições. Executamos em fixture adequada, recolhemos observações e aplicamos um oráculo. A revisão conserva versão, evidência e limite. Se uma etapa faltar, o roteiro registra a lacuna em vez de apresentar a afirmação como concluída.

Essa organização evita usar documentação de intenção como prova de implementação. O status das especificações do projeto mostra exemplos de componentes propostos que foram descritos de forma excessivamente definitiva. Algumas notas posteriores registram implementação e correções reais. A equipe precisa acompanhar a cronologia e verificar o código correspondente, sem considerar todo documento antigo atual ou todo nome de SPEC implementado.

## Durabilidade que pode ser observada

A qualificação de armazenamento começa com a fronteira de confirmação. O cliente precisa saber quando a plataforma promete conservar a operação. O teste registra a confirmação, provoca interrupção controlada e compara o estado após recuperação. Não basta contar registros; precisamos comparar identidades e conteúdo e procurar duplicações ou registros fantasmas.

O cenário inclui cauda incompleta, segmentos selados, falha de escrita e reinício. A resposta esperada depende do contrato de cada artefato. Recuperar uma cauda não confirmada não é o mesmo que aceitar silenciosamente corrupção de um compromisso selado. A equipe deve verificar que erros relevantes aparecem e que a operação não produz uma história nova para ocultar o problema.

Para P-2026-001, preservamos abertura, primeira versão, correção e aprovação reconhecidas. Após reinício, o replay deve produzir estado compatível na fronteira escolhida. Se a projeção ainda está atrasada, o teste informa seu watermark e espera ou consulta outra referência. Uma avaliação que ignora atraso pode confundir recuperação em andamento com perda, ou esconder perda sob uma tela temporariamente incompleta.

## Projeções e reconstrução

O contrato de view exige aplicação determinística dos eventos e conserva um watermark. A recuperação deve distinguir checkpoint válido de estado derivado que precisa ser reconstruído. Um arquivo de watermark sozinho não demonstra que a projeção correspondente exista. O par entre estado e posição precisa ser coerente, ou o sistema deve voltar a uma reconstrução segura conforme seu contrato.

Rebuild tem custo. A equipe mede tempo, memória e impacto sobre leituras enquanto o volume cresce. Checkpoints podem reduzir o trabalho, mas precisam ser avaliados quanto a versão, integridade e compatibilidade. Prometer reconstrução instantânea de qualquer histórico ignora esse custo. O plano operacional deve prever capacidade para executar o procedimento dentro do objetivo de recuperação.

Uma alteração na lógica de projeção também precisa de qualificação. Comparamos estados esperados em um corpus versionado e registramos diferenças intencionais. Se um bug antigo foi corrigido, o novo resultado pode ser mais adequado sem ser idêntico ao anterior. A auditoria deve saber qual versão produziu a interpretação histórica usada em uma decisão. Reprocessamento não deve apagar essa informação.

## Consenso e continuidade

Quando o escopo inclui replicação, a fixture precisa representar a topologia real. Testamos partições, reinício de nós, mudança de membros e atrasos relevantes. O oráculo observa a história confirmada e as condições de quórum, e não somente se algum processo responde. Um listener disponível não comprova continuidade com consistência suficiente para a operação de negócio.

Também avaliamos a experiência do cliente durante falhas. Timeouts e respostas perdidas precisam ter semântica de retry e idempotência. Se um comando foi confirmado no servidor e a resposta não chegou, o cliente deve poder reenviar sem duplicar efeito ou consultar seu estado. Essa exigência atravessa transporte, identidade da operação e persistência do registro correspondente.

Os resultados devem ser limitados à configuração exercitada. Um teste em um único host não demonstra comportamento sob perda de datacenter. Uma simulação de atraso não substitui todos os defeitos de rede possíveis. A matriz deve registrar o que foi exercitado, quais falhas foram modeladas e o que permanece fora do piloto. Isso permite expandir cobertura sem reescrever o significado das aprovações anteriores.

## Backup e restore como parte do produto

Backup útil não é apenas uma cópia que terminou sem erro. Precisamos restaurá-la em ambiente separado, verificar identidade dos dados, políticas relevantes, chaves e versões, e comparar estados. Um backup de payload cifrado sem material necessário à recuperação pode ser íntegro e inutilizável. Um restore com política antiga pode recuperar conteúdo enquanto reintroduz permissões indevidas.

O plano define RPO, a perda máxima de dados admitida, e RTO, o prazo de recuperação desejado. Esses objetivos dependem de cadência de cópia, replicação, volume e capacidade. A equipe mede restauração, reconstrução de índices e retorno da aplicação. O prazo não deve considerar somente o tempo de copiar arquivos se o sistema ainda precisa de horas para ficar consultável.

Em P-2026-001, restauramos uma referência e aplicamos eventos posteriores disponíveis. Conferimos que a versão vigente e o histórico coincidem com o corpus esperado. Depois, testamos uma cópia deliberadamente inválida para verificar recusa ou tratamento adequado. A capacidade de detectar um backup defeituoso é tão relevante quanto a demonstração de que um backup bom pode ser restaurado.

## Segurança da administração e do gateway

O gateway precisa ser qualificado junto com sua topologia. Verificamos identidade autenticada, interpretação canônica de ferramenta, digest dos argumentos, política, aprovação e efeito upstream. Também testamos acesso direto, portas alternativas e credenciais fora da fronteira. Uma regra bem escrita não garante ausência de bypass se o agente conserva capacidade de contactar o destino por outro caminho.

A administração exige tratamento distinto para efeitos privilegiados. As fundações de `trusted_admin.rs` descrevem intenção, resultado e aprovações, mas a ligação completa aos endpoints precisa ser demonstrada. O piloto deve verificar persistência antes de efeito, reconstrução de idempotência e reconciliação de estados desconhecidos. Um tipo chamado token não é evidência de que todos os produtores e consumidores respeitam o protocolo.

Para a operação sintética de exportação, o teste procura exatamente essa sequência. A intenção deve existir sob a fronteira de durabilidade antes do destino receber o pedido. Se a resposta externa se perde, a recuperação consulta a chave idempotente. O relatório conserva as janelas de falha e identifica quais resultados são definitivos e quais exigem revisão. A governança deve tornar a incerteza visível.

## Detecção e resposta com limites

O Sentinel acrescenta normalização, detecção, correlação e investigação, mas cada etapa tem watermark, configuração e versão. A qualificação mede lag, overflow, catch-up e reconstrução. Um sinal ausente não demonstra ausência de atividade se o consumidor ainda não processou o evento. A equipe precisa poder examinar diretamente as fontes e a fronteira de derivação.

Providers e executores reais são integrações qualificadas à parte. Um dry run demonstra a formação da proposta e a decisão, sem provar efeito em infraestrutura. Um executor reversível em memória ajuda nos testes, sem representar automaticamente uma revogação de sessão real. A avaliação inclui permissões mínimas, idempotência do destino e reconciliação após falhas.

Autonomia depende de evidência de qualidade e recuperação. O piloto começa com ações limitadas, observação e revisão. A ampliação exige métricas com denominadores claros e contraexemplos representativos. Falsos positivos não devem ser escondidos por uma taxa agregada, pois uma ação indevida de alto impacto pode dominar o risco mesmo quando quase todos os sinais são corretos.

## Confiança institucional e privacidade

Quando assinatura institucional e carimbo externo são requisitos, verificamos backends concretos, âncoras, políticas e material de revogação. O estado analisado distingue cliente seguro integrado de lacunas como HSM concreto e interoperabilidade com ACT real. A matriz de produção deve conservar essas pendências. Uma PKI sintética é instrumento de teste, não uma autoridade institucional substituta.

A privacidade também integra a qualificação. Documentamos finalidades, campos coletados, redação de segredos, retenção e acesso a pacotes. Conteúdo redigido e conteúdo original devem ter representação clara. Um digest permite comparação sob condições apropriadas, mas não elimina toda possibilidade de correlação ou adivinhação. O inventário inclui backups, caches e exportações.

No caso contínuo, todos os dados são fictícios. A passagem para dados reais não é mera substituição de nomes. Ela exige política e procedimentos aplicáveis ao domínio, além de validação técnica dos controles. A plataforma apoia a custódia de registros; responsáveis pela aplicação continuam precisando decidir o que coletar, conservar, transmitir e expurgar.

## Um laboratório pequeno antes do piloto

O capítulo seguinte oferece um laboratório didático offline em Python com biblioteca padrão. Ele permite exercitar eventos, replay, idempotência, consultas históricas e uma árvore Merkle simplificada. Seu objetivo é tornar os contratos visíveis em um programa pequeno. Ele não implementa o formato HRKL nem substitui o HeraclitusDB. A hash SHA-256 do exemplo tem papel pedagógico e não deve ser confundida com os formatos e algoritmos do motor real.

Ao usar o laboratório, a pessoa leitora compara previsão e resultado. Antes da execução, escreve qual estado espera em cada fronteira. Depois, introduz duplicação e alteração de conteúdo e observa os testes. Essa disciplina ajuda a compreender o que um oráculo realmente verifica. O mesmo método pode ser transferido para uma fixture do motor, mantendo claras as diferenças de implementação.

Um exemplo mínimo também ajuda a identificar limites. Ele não oferece consenso distribuído, integração institucional, parser completo ou isolamento de tenants reais. Em vez de esconder essas ausências, a equipe pode transformá-las em itens do roteiro. O laboratório fornece uma base de raciocínio que precisa ser ampliada com os componentes efetivos do piloto.

## Critérios de aceitação e operação

A matriz de aceitação associa requisito, cenário, observação, resultado e responsável. Os estados `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR` ajudam a separar situações. Não contabilizamos inconclusivos como aprovação, e não classificamos falha do laboratório como vulnerabilidade do banco. Candidatos adversariais exigem reprodução independente conforme o contrato, com estado inicial controlado.

A operação recebe procedimentos para reinício, atraso de views, perda de provider, restore e resultado desconhecido. Cada procedimento informa como reconhecer a condição e qual evidência conservar. Também identifica quem pode autorizar ações privilegiadas. Um bom runbook reduz improvisação e permite que a recuperação seja auditada com a mesma atenção dada ao funcionamento normal.

A manutenção versiona regras, políticas, schemas e artefatos cognitivos. Toda mudança relevante precisa de motivo e verificação adequada. A equipe não precisa repetir todos os testes por qualquer ajuste pequeno, mas deve identificar quais contratos a mudança afeta. O histórico de qualificação torna esse julgamento revisável e evita depender apenas da memória de quem conhece o sistema.

## Exercício com solução comentada

Uma equipe possui testes de replay e Merkle aprovados no laboratório Python, smoke aprovado no Agent-Atack e um gateway em shadow. Ela deseja declarar P-2026-001 pronto para produção com HSM e resposta autônoma. Quais conclusões são sustentadas e quais etapas faltam?

Os testes do laboratório sustentam comportamentos do exemplo didático. O smoke sustenta somente os contratos exercitados naquele alvo e configuração. Shadow oferece avaliação simulada de política, sem bloqueio por essa decisão. Nada disso demonstra integração HSM, enforcement completo ou executor autônomo qualificado. A declaração de produção excede a evidência disponível.

A solução delimita um piloto sintético e constrói sua matriz. Exercita persistência e restore no motor real, demonstra topologia do gateway, verifica políticas e aprovações, qualifica executores e observa efeitos independentes. Integra confiança institucional quando for requisito e documenta privacidade e custódia. Só depois amplia o escopo, preservando lacunas em vez de substituí-las por linguagem de certeza.

## Fontes e próximos passos

Os contratos de projeção, os limites do Sentinel e o estado das especificações foram conferidos em [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs), no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/README.md) e no [status das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md), consultados localmente em 1 de outubro de 2026. O próximo passo concreto é executar o laboratório didático e usar seus contratos como perguntas para a qualificação do piloto. Conservar história é uma capacidade importante; demonstrar seu alcance exige evidência que outras pessoas possam conferir.
