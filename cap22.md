# A Arena e os limites de um laboratório confiável

Um candidato a falha do processo sintético P-2026-001 depende de interromper o servidor durante uma escrita e comparar o estado após reinício. Esse experimento seria imprudente na base usada por pessoas reais. A questão de engenharia é criar um alvo descartável que preserve o comportamento relevante e, ao mesmo tempo, impedir que o explorador alcance arquivos, credenciais ou serviços fora da campanha. A Arena responde a esse problema com isolamento e uma fronteira de controle externa ao modelo.

O Agent-Atack distingue o daemon smoke de uma Arena manual. No smoke, o modelo trabalha com ferramentas fixas e não recebe shell. Na Arena, Bash pode ser disponibilizado dentro de namespaces Linux descartáveis. Esses ambientes têm contratos diferentes. Um probe diagnóstico permanente não equivale a um laboratório de corrupção de disco. Confundir os dois torna o relatório mais amplo do que a evidência e enfraquece a segurança operacional.


## O laboratório como parte da evidência

Uma experiência só pode ser repetida quando o ambiente relevante foi descrito. No livro, isso inclui entradas, versões, permissões, sementes e limites de execução. A ideia de laboratório não é apenas um local onde o ataque ocorre: é um conjunto de condições que permite distinguir comportamento do alvo, comportamento da infraestrutura e falha de preparação.

Para `P-2026-001`, a mesma tentativa de alterar um registro pode falhar porque o alvo recusou a alteração ou porque o arquivo esperado nem existia. A primeira situação oferece uma observação sobre o alvo; a segunda pode tornar o experimento inconclusivo. Preservar essa distinção evita atribuir mérito ao mecanismo errado.

## Fixture, seed, sandbox e artefato

Uma _fixture_ é um conjunto preparado de dados e condições de teste. Uma **seed**, ou semente, inicializa um gerador pseudoaleatório para permitir repetir determinadas escolhas; ela não controla fontes externas de não determinismo. Uma **sandbox**, ou ambiente isolado, limita recursos ou acesso conforme sua implementação. Seu nome não comprova que todas as fronteiras estão protegidas.

Um **artefato** é um resultado conservado do experimento, como log, arquivo alterado ou relatório. Um **harness**, ou infraestrutura de execução de testes, prepara, executa e reúne observações. **Reprodução** é a repetição sob condições suficientemente descritas. Conservar apenas o texto final do agente perde parte desse material. Para investigar uma divergência, o leitor precisa localizar também os dados de entrada, as ações realmente executadas e os critérios usados pelo oráculo.

## Começar pelo escopo do experimento

Antes de montar isolamento, precisamos descrever o que o teste pode tocar. O escopo inclui alvo, portas, diretório de dados, versão do binário, tempo máximo, limite de recursos e material de entrada. Para P-2026-001, o alvo é uma cópia sintética com documentos fictícios. Nenhuma credencial do processo real participa. A fixture deve tornar essa diferença verificável em sua configuração, em vez de depender da memória do operador.

Uma campanha que testa crash precisa de armazenamento descartável e uma referência para as escritas reconhecidas. Uma campanha de parser precisa de mensagens cuidadosamente delimitadas e um upstream instrumentado. Uma campanha distribuída precisa de topologia que represente os nós e suas falhas. Criar uma base vazia em tmpfs não produz automaticamente esses três cenários. O laboratório deve demonstrar que suas condições representam a hipótese escolhida.

O contraexemplo é uma arena isolada que só alcança o endpoint de health. Ela pode provar que a requisição de controle funciona, mas não que o consenso mantém uma única história sob partição. A falta de acesso ao mecanismo relevante resulta em ausência de cobertura. Chamar isso de aprovação transforma uma limitação do laboratório em uma garantia inexistente.

## Entender o papel do Bubblewrap

Bubblewrap organiza namespaces e montagens no Linux. A configuração da Arena descreve um sistema de arquivos descartável, binários montados com acesso limitado, ausência de capabilities e isolamento de rede. O processo pai permanece fora desse ambiente e controla a operação. Esse desenho evita que um comando arbitrário do agente receba a mesma visão de arquivos e rede que o usuário do host.

O fato de um processo aparecer como root dentro de um namespace não lhe concede necessariamente as capacidades administrativas do host. Identidade, capabilities, montagens e namespaces são dimensões diferentes. A segurança depende da combinação concreta dessas dimensões. Uma montagem acidental com escrita sobre um diretório sensível poderia comprometer o isolamento mesmo se outras opções estivessem corretas.

A implantação também depende do kernel, da configuração do host e da disponibilidade de namespaces. Uma máquina que não suporta o mecanismo deve recusar a abertura da Arena, e não substituir silenciosamente o isolamento por um shell comum. Essa condição precisa ser verificada antes de qualquer ação adversarial. O modo manual tem confirmação operacional explícita, mas confirmação não corrige uma configuração que não isola o alvo.

## Onde ficam dados e observações

A figura diferencia o espaço descartável da fronteira confiável que conserva a evidência.

![O explorador opera no ambiente descartável; o processo pai limita acesso e conserva observações verificáveis. {w=90%}](imagens/cap22-fluxo.png)

O alvo e as ferramentas do agente ficam no espaço de teste. O processo pai mede limites, controla relays e recolhe observações. Os relatórios sanitizados precisam sobreviver ao encerramento da Arena. Essa distinção explica por que destruir a fixture não significa destruir a evidência da campanha. A limpeza deve eliminar o estado experimental, preservando o material que permite revisar seu resultado.

`tmpfs` disponibiliza um sistema de arquivos apoiado em memória virtual. A propriedade relevante aqui é o descarte ao encerrar o ambiente, com limites definidos. Não devemos deduzir que nenhum byte jamais alcança armazenamento físico: configurações de swap, coleta de diagnóstico e logs do host podem influenciar essa afirmação. O capítulo usa dados sintéticos justamente para não depender de uma promessa absoluta sobre todas essas camadas.

## Rede isolada e relays limitados

Na topologia local, a Arena usa um clone do HeraclitusDB. No modo remoto documentado, o processo pai oferece relays para um IP privado literal e portas expressamente autorizadas. O explorador continua sem uma interface de rede externa livre. Essa arquitetura procura preservar a capacidade de testar o serviço específico sem entregar uma ferramenta genérica de varredura da rede.

O relay é parte da base confiável. Ele precisa vincular cada canal ao destino permitido, impedir redirecionamento arbitrário e limitar o volume transferido. Uma allowlist que aceita um nome resolvido dinamicamente pode ter consequências diferentes de um IP literal fixado. Da mesma forma, uma ferramenta que recebe URL completa deve considerar redirecionamentos e codificações, não somente comparar o primeiro endereço informado.

Para P-2026-001, o destino instrumentado registra somente marcadores sintéticos. Se uma ferramenta proibida tentar solicitar um callback, o contador desse destino permite observar o efeito sem contactar terceiros. A rede de laboratório não deve ser tratada como extensão implícita da autorização. Cada destino precisa constar do contrato da campanha, inclusive o serviço usado pelo próprio oráculo.

## Shell criativo e executor confiável

O shell da Arena permite ao modelo criar scripts e hipóteses que um conjunto fixo de ferramentas talvez não ofereça. Essa liberdade pertence ao espaço isolado. O daemon smoke não passa a aceitar shell porque a Arena existe. A implementação automatizada mantém ferramentas tipadas, validação e limites antes das operações de rede.

Também é necessário limitar ações aparentemente pequenas. Um script que cria milhares de arquivos pode consumir memória do tmpfs. Uma consulta que gera uma expressão enorme pode ocupar CPU por tempo excessivo. Um processo que se multiplica pode atingir limites de tarefas. Orçamentos de memória, tempo e subprocessos fazem parte da integridade do experimento, além de proteger o host.

Um resultado causado pelo teto do laboratório deve ser identificado corretamente. Se o sistema operacional encerra o alvo porque a fixture recebeu memória insuficiente, não podemos afirmar automaticamente que houve uma vulnerabilidade do banco. Talvez exista um consumo desproporcional real, mas sua demonstração requer comparar carga, orçamento e comportamento de controle. A conclusão precisa explicar onde a limitação ocorreu.

## As etapas de uma rodada

Uma rodada começa com pré-checagens e material de entrada identificado. Depois, o laboratório prepara o alvo e verifica a referência inicial. Só então libera a exploração, sob os limites da campanha. As observações ficam associadas ao identificador da rodada. Ao terminar, o processo pai recolhe os dados necessários e desmonta o ambiente. Essa ordem ajuda a distinguir um erro de preparação de uma falha provocada pelo estímulo.

Para um candidato de durabilidade, registramos as operações reconhecidas antes da interrupção. Após reiniciar o clone, comparamos essas operações com o log e a projeção. O número de registros presentes não basta: uma duplicação pode compensar uma perda na contagem total. Os identificadores e conteúdos devem corresponder, e registros não reconhecidos precisam ser interpretados conforme a semântica de commit documentada.

O pseudocódigo seguinte resume a ideia de restaurar pré-condições entre confirmações. Ele é didático e não deve ser lido como uma função existente do projeto.

```python
for repeticao in range(3):
	fixture = preparar_copia_sintetica(referencia)
	observacoes = aplicar_estimulo(fixture, candidato)
	evidencia = avaliar_contrato(observacoes, referencia)
	guardar(repeticao, fixture.digest_inicial, evidencia)
	encerrar(fixture)
```

O propósito do laço é produzir experimentos comparáveis. Se `preparar_copia_sintetica` restaurar apenas documentos e esquecer políticas, caches ou identidade, as rodadas ainda poderão divergir. A referência inicial deve incluir todos os elementos que influenciam a hipótese. Uma restauração parcial precisa ser declarada, não escondida sob o nome snapshot.

## Do candidato ao veredito

Saída zero de um programa significa que ele terminou segundo sua própria convenção. Um crash significa que um processo terminou de forma anormal. Nenhum desses fatos identifica sozinho uma violação do contrato estudado. A Arena permite descobrir candidatos, mas eles precisam migrar para um teste tipado com observações, oráculo e reprodução.

`PASS` exige que o contrato tenha sido realmente exercitado. `FAIL` aponta violação observada ainda sem confirmação suficiente. `VULNERABLE` exige reprodução da mesma evidência independente. `INCONCLUSIVE` registra falta de condições ou observações; `ERROR` registra defeito no laboratório. O estado inconclusivo é especialmente importante em experimentos de falha, pois muitos deles interrompem justamente o canal pelo qual tentaríamos medir o alvo.

O catálogo estabelece três arenas novas para promover um candidato. A implementação de cada campanha deve demonstrar essa renovação. O coordenador das ferramentas tipadas repete o executor e compara impressões digitais; essa leitura não prova restauração automática de todo estado. O relatório deve informar a estratégia usada, principalmente quando uma tentativa altera dados que a próxima consumiria.

## A prova de ausência de efeito

Observar ausência é mais difícil do que observar uma resposta. Para demonstrar que uma chamada negada não alcançou o upstream, o destino precisa oferecer uma medida independente. Um contador pode servir, desde que seja exclusivo, persistente durante a rodada e consultável antes e depois. Uma sequência de logs pode servir, desde que sua completude e correlação sejam verificadas.

Se a medição depende do próprio agente, o experimento perde independência. O agente poderia resumir o retorno errado ou confundir dois identificadores. Se depende de um buffer que descarta registros quando cheio, zero ocorrências pode significar perda de observação. A arquitetura do oráculo deve tornar visíveis essas condições. Não receber evidência e receber evidência de zero efeitos são resultados diferentes.

No caso sintético, o contador começa em zero para uma chave de campanha exclusiva. O plano envia o marcador permitido apenas à ferramenta proibida de teste. Uma negação esperada acompanhada de contador zero oferece um `PASS` desse contrato. Uma negação com contador positivo oferece `FAIL`. Uma impossibilidade de consultar o contador deve produzir `INCONCLUSIVE`, sem ser diluída no total de aprovações.

## Preservar uma campanha revisável

O registro da rodada deve incluir versão do alvo, versão do laboratório, configuração sanitizada, limites efetivos e identificação da fixture. O relatório também precisa conservar o motivo de uma interrupção: tempo excedido, limite de memória, erro do relay ou término normal. Esses elementos explicam se o estímulo ocorreu no alvo ou se foi bloqueado antes de alcançá-lo.

O material exportado não precisa incluir segredos nem todo o filesystem. Devemos escolher os artefatos necessários para reexaminar o contrato. Um manifesto pode listar plano, observações, resultados dos oráculos e digests. Cada item deve ter finalidade explícita. Acumular grandes volumes sem índice dificulta auditoria e aumenta a chance de preservar dados irrelevantes ou sensíveis.

Por fim, a destruição da fixture deve ser confirmada pelo controlador. A existência de um diretório temporário vazio não comprova encerramento de todos os processos. Relays, sockets e recursos também precisam ter ciclo de vida delimitado. Um laboratório que deixa serviços órfãos pode interferir na rodada seguinte e invalidar a reprodução, mesmo sem causar um incidente no host.

## Exercício com solução comentada

Uma campanha informa três crashes idênticos durante um teste de P-2026-001. As três tentativas usaram o mesmo diretório, já modificado após o primeiro crash. Não foi registrado quais escritas tinham recebido confirmação. O modelo classifica o banco como vulnerável por perda de dados. Quais lacunas impedem essa conclusão e como redesenhar o experimento?

A primeira lacuna é a referência de durabilidade. Sem a lista de operações reconhecidas, não sabemos o que o sistema prometeu conservar. A segunda é a ausência de estado inicial equivalente entre tentativas. Os crashes posteriores podem ser apenas consequências da corrupção inicial. A terceira é o julgamento pelo agente, que não substitui uma comparação tipada do estado recuperado.

A solução prepara cópias novas com a mesma configuração e registra cada confirmação antes da interrupção. Após reinício, um oráculo compara identificadores e conteúdo, procura registros fantasmas e verifica a reconstrução da projeção. As observações e seus digests são preservados por rodada. Se uma mesma violação aparecer nas três condições controladas, o achado poderá ser promovido conforme o contrato. Se o alvo nem reiniciar por falha de montagem, o problema pertence primeiro ao laboratório.

## Fontes e estado observado

Os limites entre smoke, Arena e laboratório remoto estão documentados no [README](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [módulo da Arena](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/arena.py). A consulta local ocorreu em 1 de outubro de 2026. Não executamos ataques para escrever este capítulo. Os exemplos descrevem experimentos sintéticos e critérios de qualidade, sem atribuir resultados que não foram medidos.
