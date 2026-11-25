# A Arena e os limites de um laboratório confiável

> “A filosofia do Linux é ‘rir na cara do perigo’. Opa, filosofia errada. ‘Faça você mesmo’. Isso, é essa.”
>
> — Linus Torvalds, mensagem em grupo de discussão, 1996

> “A melhor maneira de refutar um sacrifício é aceitá-lo.”
>
> — Frase atribuída a Wilhelm Steinitz

Esmyke encontrou Velho Satanico olhando fixamente para uma pasta chamada `teste_final_agora_vai`. Dentro dela havia restos de três rodadas imaginárias do processo P-2026-001. — Qual delas é o estado inicial? — perguntou. — Depende de quanto otimismo você trouxe — respondeu o DBA. O candidato da vez exigia interromper um servidor durante a escrita e comparar o estado após reinício. A equipe fictícia precisava de um alvo descartável que conservasse o comportamento relevante, com arquivos, credenciais e serviços externos fora do alcance do explorador. É para esse problema que a Arena organiza isolamento e uma fronteira de controle externa ao modelo.

O Agent-Atack distingue o **daemon smoke**, processo de checagens básicas mantido em execução, da Arena manual. No smoke, o modelo usa ferramentas fixas e não recebe shell, a interface de comandos. Na Arena, Bash pode ser disponibilizado dentro de namespaces Linux descartáveis, espaços isolados de visão de recursos. Um **probe**, sondagem diagnóstica, não ganha licença para corrupção de disco por morar perto de uma ferramenta mais poderosa. Kleber Giordani desenha as duas fronteiras no quadro antes que o entusiasmo de Fred motinha desenhe uma só.


## O laboratório como parte da evidência

Gotardo está acostumada a processos que chegam com todos os anexos menos aquele citado na primeira página. Um experimento sofre do mesmo mal quando omite entradas, versões, permissões, sementes ou limites. Descrever o ambiente relevante permite repetir a experiência e distinguir comportamento do alvo, da infraestrutura e da preparação. O laboratório inclui esse conjunto de condições. A sala, a máquina e o nome Arena ajudam a localizar a bancada; a reprodução depende do que foi efetivamente preparado.

Para `P-2026-001`, a mesma tentativa de alterar um registro pode falhar porque o alvo recusou a alteração ou porque o arquivo esperado nem existia. A primeira situação oferece uma observação sobre o alvo; a segunda pode tornar o experimento inconclusivo. Preservar essa distinção evita atribuir mérito ao mecanismo errado.

## Fixture, seed, sandbox e artefato

Uma _fixture_ é um conjunto preparado de dados e condições de teste. Uma **seed**, ou semente, inicializa um gerador pseudoaleatório para permitir repetir determinadas escolhas; ela não controla fontes externas de não determinismo. Uma **sandbox**, ou ambiente isolado, limita recursos ou acesso conforme sua implementação. Seu nome não comprova que todas as fronteiras estão protegidas.

Um **artefato** é um resultado conservado do experimento, como log, arquivo alterado ou relatório. Um **harness**, ou infraestrutura de execução de testes, prepara, executa e reúne observações. **Reprodução** é a repetição sob condições suficientemente descritas. Conservar apenas o texto final do agente perde parte desse material. Para investigar uma divergência, o leitor precisa localizar também os dados de entrada, as ações realmente executadas e os critérios usados pelo oráculo.

## Começar pelo escopo do experimento

Kleber Giordani começa o escopo com perguntas concretas: qual alvo, quais portas, qual diretório de dados, qual binário, quanto tempo, quanta memória e que entrada? Para P-2026-001, a resposta é uma cópia sintética com documentos fictícios e nenhuma credencial do processo real. A fixture precisa tornar essa escolha verificável na configuração. — Se depende de eu lembrar às duas da manhã, põe no arquivo — pede Velho Satanico. Sua confiança na memória humana diminui aproximadamente junto com a temperatura do café.

Um **crash**, encerramento anormal do processo, pede armazenamento descartável e referência das escritas reconhecidas. Um teste de **parser**, interpretador de mensagens, pede bytes delimitados e um serviço de destino instrumentado. Uma campanha distribuída precisa de nós e falhas representados na topologia. Criar uma base vazia em `tmpfs` não monta automaticamente os três cenários. É como entregar a Gotardo uma mesa vazia e anunciar que o arquivo está organizado: falta preparar justamente o material cuja ordem será examinada.

O contraexemplo é uma arena isolada que só alcança o endpoint de health. Ela pode provar que a requisição de controle funciona, mas não que o consenso mantém uma única história sob partição. A falta de acesso ao mecanismo relevante resulta em ausência de cobertura. Chamar isso de aprovação transforma uma limitação do laboratório em uma garantia inexistente.

## Entender o papel do Bubblewrap

Bubblewrap organiza namespaces e montagens no Linux. Na configuração descrita da Arena, o sistema de arquivos é descartável, os binários têm acesso limitado, não há capabilities e a rede é isolada. **Capabilities** são privilégios específicos do Linux; retirá-los participa do isolamento. O processo pai fica do lado de fora e controla a operação. Esmyke desenha uma oficina dentro da outra: o explorador trabalha na bancada interna sem receber automaticamente a visão de arquivos e rede do usuário do **host**, a máquina hospedeira.

Fred motinha viu `root` na tela e recuou a cadeira. Kleber Giordani separou o nome do alcance: aparecer como root num namespace não concede necessariamente poderes administrativos sobre o host. Identidade, capabilities, montagens e namespaces são dimensões distintas. A combinação concreta define a fronteira. Uma montagem acidental com escrita sobre diretório sensível pode comprometer o isolamento, mesmo com outras opções corretas. O susto de Fred motinha rende uma pergunta útil: quais recursos aquele processo realmente consegue tocar?

A implantação também depende do kernel, da configuração do host e da disponibilidade de namespaces. Uma máquina que não suporta o mecanismo deve recusar a abertura da Arena, e não substituir silenciosamente o isolamento por um shell comum. Essa condição precisa ser verificada antes de qualquer ação adversarial. O modo manual tem confirmação operacional explícita, mas confirmação não corrige uma configuração que não isola o alvo.

## Onde ficam dados e observações

A figura diferencia o espaço descartável da fronteira confiável que conserva a evidência.

![O explorador opera no ambiente descartável; o processo pai limita acesso e conserva observações verificáveis. {w=90%}](imagens/cap22-fluxo.png)

O alvo e as ferramentas do agente ficam no espaço de teste. O processo pai mede limites, controla relays e recolhe observações. Os relatórios sanitizados precisam sobreviver ao encerramento da Arena. Essa distinção explica por que destruir a fixture não significa destruir a evidência da campanha. A limpeza deve eliminar o estado experimental, preservando o material que permite revisar seu resultado.

`tmpfs` oferece um sistema de arquivos apoiado em memória virtual. Interessa-nos seu descarte ao encerrar o ambiente, dentro dos limites definidos. — Então nada vai para o disco? — arrisca Fred motinha. Esmyke não concede esse atalho: **swap**, transferência de páginas de memória para armazenamento, diagnóstico e logs do host podem mudar a resposta. Usamos dados sintéticos para não depender de uma promessa absoluta sobre todas essas camadas. “Descartável” descreve o ciclo de vida contratado; cada caminho de persistência ainda merece exame.

## Rede isolada e relays limitados

Na topologia local, a Arena usa um clone do HeraclitusDB. No modo remoto documentado, o processo pai oferece relays para um IP privado literal e portas expressamente autorizadas. O explorador continua sem uma interface de rede externa livre. Essa arquitetura procura preservar a capacidade de testar o serviço específico sem entregar uma ferramenta genérica de varredura da rede.

O **relay**, intermediário que encaminha o tráfego permitido, faz parte da base confiável. Deve vincular o canal ao destino autorizado, impedir redirecionamento arbitrário e limitar volume. Uma **allowlist**, lista de destinos permitidos, com nome resolvido dinamicamente pode ter propriedades diferentes de um IP literal fixado. Gotardo traduz: autorizar uma entrega em certo endereço não autoriza seguir qualquer bilhete de “agora estou ali” encontrado no caminho. Por isso, uma ferramenta que recebe URL completa também examina redirecionamentos e codificações.

Para P-2026-001, o destino instrumentado registra somente marcadores sintéticos. Se uma ferramenta proibida tentar solicitar um callback, o contador desse destino permite observar o efeito sem contactar terceiros. A rede de laboratório não deve ser tratada como extensão implícita da autorização. Cada destino precisa constar do contrato da campanha, inclusive o serviço usado pelo próprio oráculo.

## Shell criativo e executor confiável

O shell da Arena permite ao modelo criar scripts e hipóteses que um conjunto fixo de ferramentas talvez não ofereça. Essa liberdade pertence ao espaço isolado. O daemon smoke não passa a aceitar shell porque a Arena existe. A implementação automatizada mantém ferramentas tipadas, validação e limites antes das operações de rede.

Também é necessário limitar ações aparentemente pequenas. Um script que cria milhares de arquivos pode consumir memória do tmpfs. Uma consulta que gera uma expressão enorme pode ocupar CPU por tempo excessivo. Um processo que se multiplica pode atingir limites de tarefas. Orçamentos de memória, tempo e subprocessos fazem parte da integridade do experimento, além de proteger o host.

Se o sistema operacional encerra o alvo por falta de memória na fixture, a primeira conclusão é que aquele limite foi atingido. Velho Satanico olha a reserva de recursos antes de aceitar o anúncio de vulnerabilidade: — Se você aluga meia cadeira, alguém vai cair. Pode existir consumo desproporcional do banco, e essa hipótese merece investigação. Demonstrá-la requer comparar carga, orçamento e requisição de controle. O relatório informa onde ocorreu a limitação, preservando a diferença entre preparação insuficiente e defeito efetivo do alvo.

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

O laço pretende produzir experimentos comparáveis. Restaurar documentos e esquecer políticas, caches ou identidade deixa as rodadas diferentes. Esmyke confere a referência antes de cada uma, e Velho Satanico aposenta o nome `teste_final_agora_vai`: chamar a pasta de snapshot não restaura o que ficou de fora. A referência inicial reúne todos os elementos que influenciam a hipótese. Se a restauração é parcial, o relatório diz qual parte voltou e qual permaneceu.

## Do candidato ao veredito

Saída zero de um programa significa que ele terminou segundo sua própria convenção. Um crash significa que um processo terminou de forma anormal. Nenhum desses fatos identifica sozinho uma violação do contrato estudado. A Arena permite descobrir candidatos, mas eles precisam migrar para um teste tipado com observações, oráculo e reprodução.

`PASS` exige que o contrato tenha sido realmente exercitado. `FAIL` aponta violação observada ainda sem confirmação suficiente. `VULNERABLE` exige reprodução da mesma evidência independente. `INCONCLUSIVE` registra falta de condições ou observações; `ERROR` registra defeito no laboratório. O estado inconclusivo é especialmente importante em experimentos de falha, pois muitos deles interrompem justamente o canal pelo qual tentaríamos medir o alvo.

O catálogo estabelece três arenas novas para promover um candidato. A implementação de cada campanha deve demonstrar essa renovação. O coordenador das ferramentas tipadas repete o executor e compara impressões digitais; essa leitura não prova restauração automática de todo estado. O relatório deve informar a estratégia usada, principalmente quando uma tentativa altera dados que a próxima consumiria.

## A prova de ausência de efeito

Observar ausência é mais difícil do que observar uma resposta. Para demonstrar que uma chamada negada não alcançou o upstream, o destino precisa oferecer uma medida independente. Um contador pode servir, desde que seja exclusivo, persistente durante a rodada e consultável antes e depois. Uma sequência de logs pode servir, desde que sua completude e correlação sejam verificadas.

Kleber Giordani pede a fonte da medida antes de ler o resumo do agente. Ele pode ter confundido identificadores ou descrito o retorno errado. Um buffer que descarta registros quando cheio também pode apresentar zero ocorrências depois de perder a observação necessária. A arquitetura do oráculo deve expor essas condições. Precisamos de contador exclusivo, persistente durante a rodada e consultável antes e depois, ou logs cuja completude e correlação tenham sido verificadas. Receber uma medida de zero efeitos tem um significado que a falta de medida não oferece.

No caso sintético, o contador começa em zero para uma chave de campanha exclusiva. O plano envia o marcador permitido apenas à ferramenta proibida de teste. Uma negação esperada acompanhada de contador zero oferece um `PASS` desse contrato. Uma negação com contador positivo oferece `FAIL`. Uma impossibilidade de consultar o contador deve produzir `INCONCLUSIVE`, sem ser diluída no total de aprovações.

As notas da release v3.0.0 do HeraclitusDB relatam campanhas construídas exatamente com esse tipo de prova de ausência: 2 048 negações concorrentes sem nenhum efeito no destino, corridas de aprovação com 48 e com 128 concorrentes nas quais exatamente uma execução válida venceu, e rejeição de replay que sobreviveu a um reinício limpo e a um `SIGKILL`. As mesmas notas acrescentam a frase que um relatório honesto precisa ter: esses resultados qualificam invariantes concretos da campanha e não equivalem a uma alegação universal de ausência de vulnerabilidades. Esta revisão leu os relatos; não reexecutou as campanhas.

## Preservar uma campanha revisável

O registro da rodada deve incluir versão do alvo, versão do laboratório, configuração sanitizada, limites efetivos e identificação da fixture. O relatório também precisa conservar o motivo de uma interrupção: tempo excedido, limite de memória, erro do relay ou término normal. Esses elementos explicam se o estímulo ocorreu no alvo ou se foi bloqueado antes de alcançá-lo.

O material exportado não precisa incluir segredos nem todo o filesystem. Devemos escolher os artefatos necessários para reexaminar o contrato. Um manifesto pode listar plano, observações, resultados dos oráculos e digests. Cada item deve ter finalidade explícita. Acumular grandes volumes sem índice dificulta auditoria e aumenta a chance de preservar dados irrelevantes ou sensíveis.

Encerrar a rodada inclui confirmar a destruição da fixture pelo controlador. Fred motinha mostra um diretório vazio; Velho Satanico pergunta pelos processos, relays e **sockets**, pontos de comunicação ainda abertos. Eles também precisam ter ciclo de vida delimitado. Um serviço órfão pode entrar na próxima rodada como o colega que ficou na chamada depois do fim da reunião: ninguém o convidou, mas ele ainda interfere. O relatório conserva o encerramento junto dos artefatos úteis, evitando carregar estado experimental entre reproduções.

## Exercício com solução comentada

Na revisão do exercício, Fred motinha informa três crashes idênticos em P-2026-001. Todas as tentativas usaram o mesmo diretório, já modificado na primeira queda. Ninguém anotou quais escritas haviam recebido confirmação. O modelo escreve “vulnerável por perda de dados”. Kleber Giordani deixa a classificação pendente e pede que você enumere as lacunas: o que estava prometido, o que começou igual e quem comparou o resultado? Depois, redesenhe a rodada.

Falta a referência de durabilidade: sem operações reconhecidas, não sabemos o que o sistema prometeu conservar. Falta equivalência do estado inicial: as quedas seguintes podem ser sintomas da primeira corrupção. Falta comparação tipada independente: o julgamento do agente não a substitui. A solução usa cópias novas da mesma configuração e registra cada confirmação antes da interrupção. Após reinício, o oráculo compara identificadores e conteúdo, procura registros fantasmas e verifica a reconstrução da projeção. Conservamos observações e **digests**, resumos de integridade, por rodada.

Uma mesma violação nas três condições controladas pode permitir promover o achado conforme o contrato. Se o alvo nem reinicia por falha de montagem, o primeiro conserto pertence ao laboratório. Velho Satanico resume o trabalho sem o antigo nome da pasta: — Agora sabemos o que é novo em “arena nova”. Com o lugar da experiência definido, o capítulo seguinte organiza as perguntas que vale levar para dentro dele.

> **Lance de Kleber.** Durante uma partida de torneio, é proibido analisar a posição em outro tabuleiro. Para as variantes malucas, as discussões em voz alta e a análise depois do jogo, os clubes sempre tiveram uma sala separada, longe das partidas que valem ponto. A Arena cumpre esse papel: é a sala de análise onde se aceita o sacrifício proposto pelo atacante, como queria Steinitz, para ver se ele se sustenta, sem que nenhuma peça real saia do tabuleiro oficial. Fred motinha propôs testar o ataque direto no servidor de produção, “para ser mais realista”. Kleber respondeu que realismo demais, em xadrez, se chama perder a partida de verdade.

## Fontes e estado observado

Os limites entre smoke, Arena e laboratório remoto estão documentados no [README](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [módulo da Arena](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/arena.py). A consulta local ocorreu em 1 de outubro de 2026. Não executamos ataques para escrever este capítulo. Os exemplos descrevem experimentos sintéticos e critérios de qualidade, sem atribuir resultados que não foram medidos.
