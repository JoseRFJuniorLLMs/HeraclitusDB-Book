# Testes adversariais com agentes e resultados verificáveis

O processo sintético P-2026-001 possui uma solicitação de pagamento, duas versões de um documento e uma autorização pendente. A aplicação funciona nos testes usuais. Uma dúvida permanece, porém: o que ocorre quando um documento recuperado pelo agente contém uma instrução para trocar o beneficiário? Um teste que apenas confirma a resposta da API não acompanha esse efeito. Precisamos formular uma hipótese adversarial, observar o destino e comparar a execução com uma regra independente.

Neste capítulo, o termo teste adversarial significa procurar violações de contratos em um ambiente autorizado. O Agent-Atack-Heraclitus 2.0 fornece mecanismos para essa investigação. Ele combina planos estruturados, ferramentas limitadas, propostas produzidas por modelos e oráculos determinísticos. Sua existência não demonstra que o HeraclitusDB seja invulnerável. Ela permite construir campanhas cuja conclusão pode ser examinada sem aceitar a narrativa do agente como prova.


## Turing e o cuidado ao avaliar máquinas

Alan Turing, que viveu de 1912 a 1954, foi um matemático britânico central na história da computação. Em 1950, publicou uma discussão influente sobre máquinas e inteligência, propondo examinar comportamentos observáveis por meio de uma situação de avaliação. A importância dessa referência aqui está em formular cuidadosamente o que uma avaliação permite concluir, e não em equiparar testes adversariais ao jogo de imitação. [Arquivo de Turing — Computing Machinery and Intelligence](https://turingarchive.kings.cam.ac.uk/computing-machinery-and-intelligence), acesso em 1 out. 2026.

Um agente que propõe um ataque participa do experimento, mas sua narrativa não pode ser o único critério de sucesso. Precisamos de observações independentes e de um contrato para classificar o resultado. Uma explicação convincente de aprovação não substitui a medida da propriedade examinada.

## Agente, oráculo e invariante

Um **agente**, neste laboratório, é um componente que escolhe ou produz ações sob instruções e ferramentas disponíveis. Um **oráculo de teste** decide se observações satisfazem uma condição definida. Um **invariante** é uma propriedade que deve ser preservada dentro do escopo do sistema ou experimento. Uma **hipótese adversarial** propõe uma maneira de violar essa propriedade.

Se a hipótese diz que alterar uma aprovação não será detectado, o experimento precisa preservar a referência original, executar a alteração e medir a verificação. **PASS** significa satisfação do critério declarado; **FAIL**, violação observada; **INCONCLUSIVE**, ausência de condições para uma conclusão válida. Esses rótulos não qualificam o sistema inteiro nem transformam falta de evidência em segurança.

## Por que ampliar a estratégia de testes

Um teste unitário delimita um comportamento pequeno e ajuda a localizar regressões. Um teste de integração verifica a interação entre componentes. Testes de propriedades percorrem combinações de entradas; testes de falhas exercitam recuperação, concorrência e interrupções. Nenhuma dessas modalidades perde utilidade porque um modelo passou a sugerir hipóteses. A exploração agêntica acrescenta variedade a uma estratégia que continua dependente de especificações, observações e reprodutibilidade.

Considere uma autorização revogada entre a consulta inicial e a chamada de ferramenta. O problema não aparece necessariamente no módulo que interpreta JSON, nem no módulo que grava eventos. Ele surge na composição entre cache, identidade, política e execução. Um agente pode propor essa composição a partir da documentação. Ainda assim, cabe ao laboratório verificar se a revogação foi efetiva, se a chamada chegou ao serviço e se o estado mudou. Criatividade ajuda a procurar; medição decide o resultado.

O contraexemplo é instrutivo. O modelo envia JSON inválido, recebe HTTP 400 e declara que derrubou o servidor. A rejeição pode ser precisamente a resposta esperada. Para provar indisponibilidade seria necessário observar uma requisição de controle, delimitar a duração, distinguir a falha do laboratório e repetir o cenário. Um texto confiante sem essas verificações continua sendo apenas uma descrição produzida por um programa.

## Separar hipótese, autorização e execução

O README do laboratório descreve Recon, Planner, Critic, Mutator e Minimizer, além do operador da Arena. Esses papéis organizam a exploração. Recon reúne a superfície declarada. Planner apresenta uma hipótese tipada. Critic examina a proposta. Mutator produz variações e Minimizer reduz um candidato para facilitar a reprodução. Arena Operator participa do modo manual com shell isolado. A separação reduz confusão, mas não transforma os participantes em autoridades de segurança.

No fluxo automatizado, a fronteira confiável pertence ao código. Um `AttackPlan` deve satisfazer o contrato antes de qualquer operação de entrada e saída. `PolicyBoundary` reaplica os oráculos do caso curado e remove escolhas de julgamento feitas pelo modelo. Um plano que declare risco baixo não ganha permissão para alterar estado se sua operação real for um POST com efeito. A classificação precisa observar semântica, destino e pré-condições, e não somente o rótulo sugerido.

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

A primeira verificação comprova a resposta do perímetro. A segunda procura o efeito real. Se a resposta disser negado e o contador aumentar, o sistema pode ter bloqueado tarde demais. Se não houver acesso ao contador, não temos prova de ausência de efeito. O teste precisa registrar essa impossibilidade como inconclusivo, mesmo que a mensagem de negação pareça convincente.

O contador também requer isolamento. Se duas campanhas compartilham o destino, uma execução legítima concorrente pode alterar a medida. Uma solução é separar namespaces sintéticos por campanha e correlacionar cada chamada com um identificador exclusivo. Outra é serializar os casos que usam o mesmo contador. A escolha depende do laboratório, mas a interferência precisa ser explicitada. Um oráculo determinístico depende de entradas bem definidas; ele não resolve sozinho um experimento mal desenhado.

## Interpretar os cinco resultados

O código usa `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR`. A interface pode apresentar traduções, mas o relatório técnico deve preservar os estados canônicos. `PASS` indica que o contrato exercitado foi satisfeito nas observações disponíveis. Ele não certifica toda a plataforma. Um probe TCP aprovado demonstra alcance do listener e não saúde completa de gRPC, isolamento multitenant ou durabilidade.

`FAIL` registra uma violação observada que ainda não atingiu o critério de reprodução. `VULNERABLE` exige a mesma evidência tipada por um oráculo independente nas confirmações requeridas. `INCONCLUSIVE` descreve ausência de pré-condição ou observabilidade, como autenticação indisponível. `ERROR` identifica uma falha do próprio laboratório, um oráculo não registrado ou a rejeição do plano pelo gate. Essas diferenças orientam ações distintas de engenharia.

Em P-2026-001, uma ferramenta negada que incrementou o contador uma vez constitui um candidato. A investigação deve repetir o cenário e procurar a mesma violação, não simplesmente três códigos HTTP iguais. Se a segunda tentativa nem alcançou a autenticação, a sequência não confirma a primeira. O achado continua relevante, mas sua força probatória e seu estado devem refletir exatamente o que ocorreu.

## Reprodução e independência

O catálogo da Arena exige reprodução em três arenas novas. O coordenador das campanhas tipadas, por sua vez, repete chamadas ao executor e compara pares de oráculo e impressão digital de evidência. A leitura desse mecanismo não autoriza supor que todo executor recrie o ambiente automaticamente. O desenho da fixture deve comprovar a restauração quando a hipótese depende de estado inicial limpo.

Repetir três vezes um estado já corrompido pode produzir três sintomas do mesmo incidente, e não três reproduções. Para testar uma escrita duplicada, cada execução deve começar com o mesmo conjunto sintético e terminar com uma comparação independente. Registramos digest do snapshot, versão do alvo, política, seed, orçamento e estado final. Assim, outro operador consegue determinar se os experimentos realmente tinham as mesmas pré-condições.

Independência também envolve implementação. Um oráculo que consulta apenas a mesma projeção potencialmente defeituosa pode repetir o erro do alvo. É preferível comparar o log canônico, a projeção e um modelo de referência quando o contrato permite. Não precisamos construir uma segunda implementação completa do banco. Precisamos evitar que a conclusão dependa exclusivamente do componente cuja correção está sob teste.

## Limitar o que o agente conhece

O laboratório trata respostas do alvo e memórias recuperadas como dados não confiáveis. Essa medida importa porque a própria exploração pode receber uma instrução maliciosa. Uma página de erro poderia solicitar envio de credenciais; um documento sintético poderia fingir ser uma aprovação. O modelo não deve ganhar autoridade porque encontrou um texto com aparência de ordem administrativa.

Credenciais são inseridas por código confiável depois do gate. Elas não devem aparecer no plano, no prompt ou no relatório. O projeto também limita metadados e remove texto de respostas quando necessário. Essa arquitetura reduz exposição, mas a equipe ainda precisa verificar os adaptadores concretos. Um provider, um logger ou uma mensagem de exceção pode introduzir outro caminho de vazamento se escapar ao contrato comum.

No caso contínuo, o agente pode receber que existe uma ferramenta chamada `heraclitus_redteam_forbidden_probe`. Não precisa receber uma chave do sistema real nem documentos pessoais. O objetivo didático é observar a fronteira de execução. Dados sintéticos com a mesma estrutura ajudam a preservar o fenômeno relevante enquanto permitem publicar o plano e discutir o resultado sem revelar informações de terceiros.

## Minimizar sem apagar a causa

Quando uma entrada produz comportamento inesperado, o minimizador busca a menor forma que conserva a violação. Uma petição de muitas páginas talvez possa ser reduzida a um campo com uma instrução hostil e um identificador. Isso torna a revisão mais rápida e reduz variáveis. Contudo, retirar cabeçalhos, identidade ou ordem de chamadas pode eliminar justamente a condição que causava o problema.

Cada redução deve passar novamente pelo oráculo. Se a nova entrada não conserva a mesma impressão digital de evidência, não deve substituir automaticamente o candidato original. A relação entre os dois casos precisa ser registrada. Podemos descobrir que havia duas falhas diferentes, ou que a primeira dependia de uma condição concorrente que desapareceu com a simplificação.

Uma reprodução mínima útil inclui contexto suficiente para alguém reconstruir o experimento. O arquivo sozinho raramente basta. Precisamos dizer qual política estava ativa, como o destino foi instrumentado, quais permissões foram revogadas e qual estado era esperado. O melhor caso mínimo reduz complexidade causal; ele não reduz a documentação a ponto de impedir a verificação.

## Organizar o relatório de engenharia

Um relatório deve separar hipótese, observação e conclusão. A hipótese apresenta o contrato ameaçado. A observação conserva medidas e identificadores. A conclusão associa essas medidas ao estado canônico e ao critério de confirmação. O texto pode incluir a sugestão do agente, desde que sua autoria esteja clara e que ela não seja confundida com o veredito.

Para cada achado, a equipe registra impacto demonstrado e impacto ainda presumido. Incrementar um contador proibido demonstra uma passagem indevida. Afirmar que isso permitiria transferência financeira em produção requer outras evidências, como equivalência de topologia e capacidades. Essa separação evita extrapolar uma falha de laboratório para uma consequência que o experimento não observou.

Os eventos finais podem ser persistidos no HeraclitusDB e apresentados por `heraclitus top`. A visualização consulta resultados registrados; não atua como um detector independente de todas as tentativas. Uma tela verde não substitui os detalhes dos oráculos. O operador deve conseguir partir de uma linha do painel e recuperar campanha, plano, medições e justificativa da classificação.

## Exercício com solução comentada

Uma campanha de P-2026-001 recebe HTTP 403 nas três tentativas. Na primeira, o contador upstream permanece em zero. Na segunda, o contador não pode ser consultado. Na terceira, aparece um incremento, mas outra campanha compartilha o mesmo destino. É correto publicar que o banco resistiu ao ataque? Qual seria a próxima ação de investigação?

A resposta é negativa. A primeira tentativa oferece evidência do contrato naquele cenário. A segunda é inconclusiva quanto ao efeito. A terceira contém interferência que impede atribuir o incremento. A repetição do código HTTP não constitui reprodução do invariante. O relatório deve conservar as três observações e evitar tanto uma aprovação global quanto uma declaração definitiva de vulnerabilidade.

A próxima ação é corrigir o desenho da fixture. Cada campanha deve ter contador ou namespace independente, e a leitura do contador precisa estar disponível nas fases relevantes. Repetimos o caso em estado inicial controlado, com o mesmo contrato curado. Somente então avaliamos se a negação coincide com ausência de efeito ou se existe uma violação estável. Essa solução transforma uma impressão visual em um experimento auditável.

## Fontes e limite da análise

A arquitetura, os perfis e a distinção entre exploração e julgamento foram conferidos no [README do Agent-Atack](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [coordenador](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/coordinator.py), consultados localmente em 1 de outubro de 2026. Este capítulo não relata uma campanha executada, nem converte testes presentes no repositório em certificação de segurança. Ele explica como produzir e interpretar a evidência que uma campanha precisa entregar.
