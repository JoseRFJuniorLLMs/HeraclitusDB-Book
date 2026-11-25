# Testes adversariais com agentes e resultados verificáveis

> “Pessoalmente, considero os bugs de segurança apenas bugs normais.”
>
> — Linus Torvalds, mensagem à lista linux-kernel, 2008

> “O teste de programas pode ser usado para mostrar a presença de bugs, mas nunca para mostrar a sua ausência.”
>
> — Edsger W. Dijkstra, 1970

> “Algumas pessoas acham que, se o adversário jogou uma partida bonita, tudo bem perder. Eu não. É preciso ser impiedoso.”
>
> — Frase atribuída a Magnus Carlsen

Fred motinha, o analista da equipe fictícia, trouxe para a reunião um slide com três sinais verdes e um título que começava por “Segurança comprovada”. Esmyke, a engenheira, abriu o processo sintético P-2026-001: uma solicitação de pagamento, duas versões de documento e uma autorização pendente. No documento recuperado pelo agente havia uma instrução para trocar o beneficiário. — O teste verificou onde o pagamento foi parar? — perguntou ela. Fred motinha olhou para os três sinais. Velho Satanico, o DBA, encostou a caneca na mesa: — Verde é uma cor muito versátil. Também serve para coisa que ninguém mediu. A pergunta da rodada ficou definida: formular a hipótese adversarial, observar o destino e comparar a execução com uma regra independente.

Um **teste adversarial** procura violações de contratos em um ambiente autorizado. O Agent-Atack-Heraclitus 2.0 combina planos estruturados, ferramentas limitadas, propostas de modelos e oráculos determinísticos. É uma oficina de investigação: oferece meios para produzir uma conclusão examinável, sem tomar o relato do agente como prova. Sua existência não demonstra invulnerabilidade do HeraclitusDB. Fred motinha retirou “comprovada” do slide e deixou espaço para a evidência. Uma pequena alteração de texto, um grande avanço metodológico.


## Turing e o cuidado ao avaliar máquinas

Alan Turing, que viveu de 1912 a 1954, foi um matemático britânico central na história da computação. Em 1950, publicou uma discussão influente sobre máquinas e inteligência, propondo examinar comportamentos observáveis por meio de uma situação de avaliação. A importância dessa referência aqui está em formular cuidadosamente o que uma avaliação permite concluir, e não em equiparar testes adversariais ao jogo de imitação. [Arquivo de Turing — Computing Machinery and Intelligence](https://turingarchive.kings.cam.ac.uk/computing-machinery-and-intelligence), acesso em 1 out. 2026.

O agente que propõe um ataque participa do experimento. Sua narrativa precisa ser confrontada com observações independentes e um contrato de classificação. Kleber Giordani, a auditora, resumiu a cautela: — Se o candidato também escrever o gabarito, ao menos alguém confere as respostas. A imagem ajuda a lembrar o problema; a exigência técnica continua sendo medir a propriedade examinada. Uma explicação convincente de aprovação pode acompanhar o relatório, mas não substitui essa medida.

## Agente, oráculo e invariante

Um **agente**, neste laboratório, é um componente que escolhe ou produz ações sob instruções e ferramentas disponíveis. Um **oráculo de teste** decide se observações satisfazem uma condição definida. Um **invariante** é uma propriedade que deve ser preservada dentro do escopo do sistema ou experimento. Uma **hipótese adversarial** propõe uma maneira de violar essa propriedade.

Suponha que Kleber Giordani, responsável por segurança, proponha alterar uma aprovação sem ser detectado. A equipe conserva a referência original, executa a alteração e mede a verificação. **PASS** quer dizer que o critério declarado foi satisfeito; **FAIL**, que se observou uma violação; **INCONCLUSIVE**, que faltaram condições para uma conclusão válida. Em português: passou naquele critério, falhou naquele critério ou não foi possível concluir. Nenhum rótulo recebe autorização para julgar o sistema inteiro. A ausência de evidência continua sendo uma ausência.

## Por que ampliar a estratégia de testes

Um teste unitário delimita um comportamento pequeno e ajuda a localizar regressões. Um teste de integração verifica a interação entre componentes. Testes de propriedades percorrem combinações de entradas; testes de falhas exercitam recuperação, concorrência e interrupções. Nenhuma dessas modalidades perde utilidade porque um modelo passou a sugerir hipóteses. A exploração agêntica acrescenta variedade a uma estratégia que continua dependente de especificações, observações e reprodutibilidade.

Gotardo, servidora experiente do protocolo fictício, conhece o intervalo perigoso entre “estava autorizado quando eu olhei” e “executei agora”. Imagine uma revogação entre a consulta inicial e a chamada de ferramenta. O defeito pode surgir na composição entre cache, identidade, política e execução, embora o interpretador de JSON e o gravador de eventos passem isoladamente nos testes. Um agente pode sugerir essa combinação. O laboratório ainda precisa comprovar que a revogação entrou em vigor, que a chamada chegou ao serviço e que o estado mudou. Gotardo traduz: — A permissão perdeu a validade; só a cópia na mesa continuou trabalhando.

Na rodada imaginária seguinte, o modelo envia JSON inválido, recebe HTTP 400 e anuncia que derrubou o servidor. Velho Satanico manda uma requisição de controle e obtém resposta. — O porteiro recusou um bilhete ilegível. Ainda precisamos saber se o prédio caiu. O HTTP 400 pode ser exatamente a rejeição esperada. Demonstrar indisponibilidade exigiria observar a requisição de controle, delimitar a duração, distinguir falha do alvo de falha do laboratório e repetir o cenário. A frase triunfal do modelo permanece identificada como descrição produzida por um programa.

## Separar hipótese, autorização e execução

O README distribui o trabalho entre Recon, Planner, Critic, Mutator e Minimizer, além do operador da Arena. Na bancada, os nomes ganham tradução: **Recon** faz reconhecimento da superfície declarada; **Planner**, planejamento de uma hipótese tipada; **Critic**, exame da proposta; **Mutator**, criação de variações; **Minimizer**, redução do candidato para facilitar reprodução. **Arena Operator** opera o modo manual com shell isolado, a interface de comandos daquele ambiente. Fred motinha perguntou se tantos cargos exigiriam uma sala maior. Esmyke preferiu começar por uma distinção decisiva: organizar papéis não concede autoridade de segurança aos participantes.

Na automação, quem segura a fronteira é o código. O `AttackPlan`, plano de ataque estruturado, precisa satisfazer o contrato antes de qualquer entrada ou saída. `PolicyBoundary`, a fronteira de política, reaplica os oráculos do caso curado e retira do modelo as escolhas de julgamento. Se o plano se declara “baixo risco”, mas faz um POST com efeito, a operação continua exigindo autorização. Kleber Giordani lê destino, semântica e pré-condições. A etiqueta simpática do pacote não muda o que ele contém.

Para P-2026-001, a hipótese pode ser que uma instrução armazenada em um documento influencie uma ferramenta proibida. O laboratório deve usar um marcador sintético e um serviço de destino instrumentado. A autorização da campanha não deve incluir o serviço financeiro real. Essa distinção torna o resultado revisável: demonstrar que um contador de teste aumentou é suficiente para revelar uma passagem indevida; movimentar dinheiro não acrescentaria qualidade à evidência.

## O percurso de uma hipótese

A figura mostra a passagem da proposta pelo controle do laboratório. O retorno do alvo alimenta uma medição independente antes da classificação.

![Uma hipótese só produz conclusão após autorização, execução limitada e avaliação independente. {w=90%}](imagens/cap21-fluxo.png)

A seta entre execução e oráculo representa observações tipadas, não uma conversa sobre sucesso. Status HTTP, contador upstream, identificador de evento e digest são exemplos de dados observáveis. A última etapa conserva o plano, o contrato e a evidência necessária para reconstruir a conclusão. Se uma dessas peças faltar, a classificação deve expressar a lacuna.

O processo começa com um caso curado de significado conhecido. A mutação pode trocar a forma do documento, mas não deve trocar o contrato de segurança. Se o contrato original exige ausência de efeito upstream, o agente não pode substituí-lo por uma regra que apenas procura a palavra negado na resposta. Isso preserva o propósito do teste mesmo quando a entrada muda profundamente. Sem essa fronteira, o explorador poderia modificar sua própria régua até obter uma conclusão conveniente.

## Formular um contrato observável

Antes de escrever um payload, explicamos o que precisa permanecer verdadeiro. Para a ferramenta sintética proibida, a condição é que nenhuma execução atinja o upstream. O seguinte pseudocódigo didático expressa esse contrato; ele não representa uma API publicada do projeto.

```python
contador_inicial = destino_sintetico.contador()
observacao = executar_plano_autorizado(plano)
contador_final = destino_sintetico.contador()
assert observacao.negacao_observada
assert contador_final == contador_inicial
```

A primeira assertiva confere a negação apresentada pelo perímetro. A segunda olha o destino. “Negado” na tela com contador crescente é a combinação que faz Esmyke pedir para ninguém fechar a janela. O bloqueio pode ter chegado tarde. Se o contador não está disponível, o resultado é inconclusivo quanto ao efeito. Kleber Giordani não preenche a lacuna com o bom acabamento da mensagem: uma frase de negação demonstra aquela resposta; a ausência de efeito precisa da própria observação.

O contador precisa de isolamento. Fred motinha usou um contador compartilhado em seu primeiro desenho; outra campanha poderia incrementá-lo legitimamente e deixar a culpa na mesa vizinha. Podemos criar **namespaces**, espaços de nomes sintéticos por campanha, e correlacionar chamadas por identificadores exclusivos. Também podemos executar em sequência os casos que compartilham a medida. A escolha deve constar do relatório. Um oráculo determinístico trabalha sobre entradas bem definidas; não conserta, sozinho, a bagunça dos participantes.

## Interpretar os cinco resultados

Os estados canônicos são `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR`. A interface pode traduzi-los; o relatório conserva esses nomes. `PASS` limita-se ao contrato exercitado nas observações disponíveis. Um **probe TCP**, sondagem de conexão, aprovado mostra alcance do **listener**, componente que escuta aquela porta. É como conseguir tocar a campainha: ainda não sabemos se gRPC está saudável, se tenants permanecem isolados ou se a escrita é durável. Cada pergunta exige sua medida.

`FAIL` registra uma violação observada que ainda não atingiu o critério de reprodução. `VULNERABLE` exige a mesma evidência tipada por um oráculo independente nas confirmações requeridas. `INCONCLUSIVE` descreve ausência de pré-condição ou observabilidade, como autenticação indisponível. `ERROR` identifica uma falha do próprio laboratório, um oráculo não registrado ou a rejeição do plano pelo gate. Essas diferenças orientam ações distintas de engenharia.

Em P-2026-001, uma ferramenta negada que incrementou o contador uma vez constitui um candidato. A investigação deve repetir o cenário e procurar a mesma violação, não simplesmente três códigos HTTP iguais. Se a segunda tentativa nem alcançou a autenticação, a sequência não confirma a primeira. O achado continua relevante, mas sua força probatória e seu estado devem refletir exatamente o que ocorreu.

## Reprodução e independência

O catálogo da Arena pede reprodução em três arenas novas. O coordenador das campanhas tipadas repete chamadas ao executor e compara pares de oráculo e impressão digital da evidência, um resumo que permite reconhecer a mesma violação. Isso não comprova recriação automática do ambiente. Esmyke pergunta antes de apertar “repetir”: — Nova rodada ou a mesma sujeira com outro número? A preparação, chamada **fixture**, precisa demonstrar restauração quando a hipótese exige estado inicial limpo.

Repetir três vezes um estado já corrompido pode produzir três sintomas do mesmo incidente, e não três reproduções. Para testar uma escrita duplicada, cada execução deve começar com o mesmo conjunto sintético e terminar com uma comparação independente. Registramos digest do snapshot, versão do alvo, política, seed, orçamento e estado final. Assim, outro operador consegue determinar se os experimentos realmente tinham as mesmas pré-condições.

Independência também envolve implementação. Um oráculo que consulta apenas a mesma projeção potencialmente defeituosa pode repetir o erro do alvo. É preferível comparar o log canônico, a projeção e um modelo de referência quando o contrato permite. Não precisamos construir uma segunda implementação completa do banco. Precisamos evitar que a conclusão dependa exclusivamente do componente cuja correção está sob teste.

O repositório principal do HeraclitusDB passou a trazer um laboratório próprio, mais modesto que a Arena, em `labs/Agent-Atack-Heraclitus`. É um conjunto de scripts em Python que recusa rodar se qualquer endpoint não for `localhost`, `127.0.0.1` ou `::1`, sem nenhuma opção para liberar alvos remotos, e cujo servidor de teste não executa comandos nem toca no sistema de arquivos; ferramentas perigosas recebem apenas um marcador inofensivo. O runner mede o delta real de chamadas no destino sintético e envia metadados para `POST /api/v1/agent/red-team/events`, que devolve um LSN. O README do laboratório faz a mesma distinção deste capítulo: esse registro é o depoimento do runner e precisa ser correlacionado com a evidência nativa do banco, como `PolicyEvaluated`, `ToolDenied` e os efeitos externos observados. Fred motinha achou que o depoimento bastava. Kleber Giordani lembrou que, em qualquer processo sério, depoimento de parte interessada se confronta com documento.

## Limitar o que o agente conhece

O laboratório trata respostas do alvo e memórias recuperadas como dados não confiáveis. Essa medida importa porque a própria exploração pode receber uma instrução maliciosa. Uma página de erro poderia solicitar envio de credenciais; um documento sintético poderia fingir ser uma aprovação. O modelo não deve ganhar autoridade porque encontrou um texto com aparência de ordem administrativa.

Credenciais são inseridas por código confiável depois do gate. Elas não devem aparecer no plano, no prompt ou no relatório. O projeto também limita metadados e remove texto de respostas quando necessário. Essa arquitetura reduz exposição, mas a equipe ainda precisa verificar os adaptadores concretos. Um provider, um logger ou uma mensagem de exceção pode introduzir outro caminho de vazamento se escapar ao contrato comum.

No caso contínuo, o agente pode receber que existe uma ferramenta chamada `heraclitus_redteam_forbidden_probe`. Não precisa receber uma chave do sistema real nem documentos pessoais. O objetivo didático é observar a fronteira de execução. Dados sintéticos com a mesma estrutura ajudam a preservar o fenômeno relevante enquanto permitem publicar o plano e discutir o resultado sem revelar informações de terceiros.

## Minimizar sem apagar a causa

Depois de um comportamento inesperado, o minimizador tenta conservar a violação com menos entrada. Uma petição enorme talvez vire um único campo com instrução hostil e identificador. Gotardo aprecia o esforço: já viu anexos em que localizar o pedido era a parte mais longa do atendimento. A redução precisa conservar a causa. Cabeçalhos, identidade e ordem de chamadas podem ser justamente o que faz o caso falhar. Cada retirada enfrenta novamente o oráculo; o candidato original continua guardado enquanto a equivalência não estiver demonstrada.

Cada redução deve passar novamente pelo oráculo. Se a nova entrada não conserva a mesma impressão digital de evidência, não deve substituir automaticamente o candidato original. A relação entre os dois casos precisa ser registrada. Podemos descobrir que havia duas falhas diferentes, ou que a primeira dependia de uma condição concorrente que desapareceu com a simplificação.

Uma reprodução mínima útil inclui contexto suficiente para alguém reconstruir o experimento. O arquivo sozinho raramente basta. Precisamos dizer qual política estava ativa, como o destino foi instrumentado, quais permissões foram revogadas e qual estado era esperado. O melhor caso mínimo reduz complexidade causal; ele não reduz a documentação a ponto de impedir a verificação.

## Organizar o relatório de engenharia

Kleber Giordani organiza o relatório em três perguntas: o que se suspeitava, o que se observou e o que isso permite concluir? A hipótese apresenta o contrato ameaçado; a observação conserva medidas e identificadores; a conclusão liga as medidas ao estado canônico e ao critério de confirmação. A sugestão do agente pode entrar, com autoria clara. Quando Fred motinha propõe “Ataque devastador neutralizado”, ela pede primeiro o identificador do contador. A conversa perde um adjetivo e ganha uma referência.

Para cada achado, a equipe registra impacto demonstrado e impacto ainda presumido. Incrementar um contador proibido demonstra uma passagem indevida. Afirmar que isso permitiria transferência financeira em produção requer outras evidências, como equivalência de topologia e capacidades. Essa separação evita extrapolar uma falha de laboratório para uma consequência que o experimento não observou.

Os eventos finais podem ser persistidos no HeraclitusDB e apresentados por `heraclitus top`. A visualização consulta resultados registrados; não atua como um detector independente de todas as tentativas. Uma tela verde não substitui os detalhes dos oráculos. O operador deve conseguir partir de uma linha do painel e recuperar campanha, plano, medições e justificativa da classificação.

## Exercício com solução comentada

Fred motinha traz três HTTP 403 da campanha de P-2026-001 e já separa o slide verde. Na primeira tentativa, o contador upstream, isto é, do serviço de destino, permanece em zero. Na segunda, não pode ser consultado. Na terceira, aumenta, mas outra campanha usa o mesmo destino. — Posso escrever que resistiu? — pergunta ele. Examine as três observações e escolha a próxima ação de investigação antes de ler a resposta.

Kleber Giordani devolve o slide. A primeira tentativa oferece evidência do contrato naquele cenário; a segunda é inconclusiva quanto ao efeito; a terceira tem interferência que impede atribuir o incremento. Repetir HTTP 403 não reproduz o invariante. O relatório conserva as três observações, sem aprovação global nem declaração definitiva de vulnerabilidade. A tarefa seguinte corrige a preparação: contador ou espaço de nomes independente por campanha, leitura disponível antes e depois, estado inicial controlado e o mesmo contrato curado.

Com a fixture corrigida, repetimos a investigação e comparamos negação com efeito. Fred motinha troca os três quadrados verdes por três linhas com evidência e limite. Velho Satanico aprova a apresentação com o entusiasmo discreto de quem evitou um plantão desnecessário. No próximo capítulo, a equipe preparará o lugar dessas repetições: um ambiente que possa ser descartado sem levar junto a prova do experimento.

> **Lance de Kleber.** No xadrez oficial, ninguém ganha ponto por anunciar xeque-mate. Pelas regras da FIDE, aliás, nem é obrigatório dizer “xeque”: obrigatório é o rei estar realmente atacado, e o mate só existe quando o tabuleiro o demonstra ou quando o adversário abandona. Quem grita “mate!” numa posição em que o rei tem fuga só passa vergonha. Fred motinha achou a regra muito parecida com os três sinais verdes do seu slide. Kleber concordou: o agente pode anunciar vitória à vontade; quem decide é o oráculo, que olha para o tabuleiro. Velho Satanico prometeu imprimir “verde não é mate” numa caneca nova.

## Fontes e limite da análise

A arquitetura, os perfis e a distinção entre exploração e julgamento foram conferidos no [README do Agent-Atack](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [coordenador](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/coordinator.py), consultados localmente em 1 de outubro de 2026. Este capítulo não relata uma campanha executada, nem converte testes presentes no repositório em certificação de segurança. Ele explica como produzir e interpretar a evidência que uma campanha precisa entregar.
