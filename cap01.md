# O problema antes do nome

> “Embora o Logos seja comum, a maioria vive como se tivesse um entendimento particular.”
> — Heráclito, fragmento DK 2


*Parte I — Portugal: A Pergunta*


Em Portugal, comecei a organizar a ideia que viria a se tornar HeraclitusDB. O problema não era simplesmente guardar dados. Bancos tradicionais são excelentes em muitas tarefas, mas uma aplicação que precisa explicar uma decisão histórica enfrenta outra exigência: preservar os acontecimentos, reconstruir estados derivados e tornar verificável a sequência que levou ao resultado.

> — Então o banco guarda o passado — disse EVA.
> — Guarda o registro. O passado, quem tinha era a gente, e olha o estado em que ele chegou.

![Arquitetura geral](imagens/arq-geral.png)

Uma linha atualizada responde: “qual é o valor agora?”. Um histórico de eventos pode responder: “quais mudanças foram registradas para chegarmos aqui?”. A segunda pergunta é mais cara, mas em auditoria, investigação e sistemas de agentes pode ser decisiva.

Anos antes deste capítulo, eu já tinha escrito a irritação em público no ensaio “Morte ao Postgres” — título de provocação, porque o Postgres continua vivo e trabalhando neste livro como fonte do Carontes. O ensaio perguntava por que o banco guarda o estado e apaga o caminho. Este capítulo é a resposta que levou anos.

## Termos deste capítulo, sem sair do livro

> **EVA / EVA-Mind** — IA interlocutora do autor; questiona e propõe, sem substituir prova nem responsabilidade.

> **canônico / fonte canônica** — A referência oficial de reconstrução; ser canônico não é ser verdadeiro no mundo.

> **projeção** — Leitura derivada e reconstruível a partir do log; não substitui a história.

> **log** — Sequência ordenada de entradas; no livro, a fonte canônica da história.

> **índice** — Atalho derivado de leitura; ausência no índice não prova ausência no log.

> **view** — Projeção mantida e reconstruível, com marcador de progresso visível.

> **estado** — Como algo está num recorte; foto do presente, não o caminho até ele.

> **retificação** — Correção como novo registro citado e justificado; o original permanece.

> **integridade do registro** — Não alterado segundo a verificação; integridade não é verdade do conteúdo.

> **comando × evento** — Comando pede e pode ser recusado; evento registra o que foi admitido.

> **autorização** — Permissão para aquela ação, com aqueles argumentos; aprovação genérica não cobre troca de conteúdo.

> **Episode (episódio)** — Unidade do log com identidade, tempo, conteúdo, pais e validade; o resto deriva dela.

> **HLC (relógio lógico híbrido)** — Tempo físico mais contador lógico num inteiro; ordena sem confiar só no relógio de parede.

> **agente (de IA)** — Programa que propõe/executa ações com ferramentas; a declaração dele não é evidência do efeito.

> **embedding** — Vetor que representa conteúdo para busca por proximidade; vizinhança não é parentesco nem prova.

> **pais (dependências declaradas)** — Antecedentes declarados de um episódio; vazio também precisa de interpretação.

> **validade (valid_from / valid_to)** — Quando o fato vale no mundo, distinto de quando foi registrado.

> **esquema (schema) e sua versão** — Contrato de campos e unidades, versionado; ausência antiga não vira confirmação.

> **buffer / cache do sistema operacional** — Memória temporária antes do disco; escrever nela não é ter gravado em definitivo.

> **cache** — Cópia para reutilizar depressa; sem invalidação correta, acelera o erro.

> **idempotência** — Repetir com a mesma identidade não duplica o efeito.

> **transação** — Unidade indivisível de alterações, com garantias declaradas.

> **atomicidade** — Tudo ou nada: o conjunto de alterações entra inteiro ou não entra.

> **consistência (transacional)** — Preservar as regras declaradas; regra não escrita não é conferida.

> **isolamento (transacional)** — Concorrentes não enxergam o trabalho inacabado um do outro além do declarado.

> **durabilidade** — O que sobrevive a qual falha, na configuração declarada.

> **ACID** — As quatro garantias de uma transação (atomicidade, consistência, isolamento, durabilidade) — sempre dentro de um contrato declarado.

> **MVCC** — Versões internas para concorrência; não é histórico de auditoria.

> **retenção** — Prazo e finalidade de guarda; nem esquecer cedo, nem reter sem limite.

> **WAL** — Log físico de recuperação; não é histórico administrativo nem é lido pelo Carontes.

> **política (de autorização)** — Regras versionadas de permitir/negar/exigir humano; persuasão não altera política.

> **Carontes** — Ponte de ingestão com fila persistente e outbox; transporta eventos, não decide o significado deles.

> **outbox transacional** — Intenção de publicação gravada na mesma transação da origem; remoção só após confirmação.

> **trigger (gatilho)** — Ação automática do banco na alteração; gera a outbox na mesma transação.

> **invariante** — Regra que tem de valer sempre; é o que o teste tenta quebrar.

> **deduplicação** — Repetição reconhecida pela identidade não gera segundo efeito.

> **crypto-shredding** — Destruir a chave para tornar o conteúdo ilegível, preservando o registro e suas provas.


— Você quer um banco de dados ou uma máquina do tempo? — perguntou EVA.

— Uma máquina do tempo não. Quero uma trilha que não invente o passado.

A primeira distinção foi entre **fonte canônica** e **projeção**. O log seria a referência histórica. Índices, views e estruturas de consulta seriam derivados para acelerar leitura. Se uma projeção falhasse, deveria ser reconstruível. Se a fonte canônica estivesse corrompida, o sistema deveria reconhecer a falha, não fabricar uma resposta limpa.

Antes de falar de formatos, convém fixar o vocabulário, porque metade dos incidentes nasce de palavras usadas sem fronteira. **Estado** é a representação de algo num recorte: a beneficiária conhecida agora, num exemplo didático que este livro usará mais de uma vez — um processo, uma retificação, uma aprovação. **Evento** é um acontecimento admitido pelo sistema: o recebimento da retificação. **Log** é a sequência que conserva entradas numa ordem definida. **Projeção** é o cálculo que, a partir dessas entradas, produz uma leitura útil. E **canônico** é o adjetivo que marca qual fonte o contrato escolhe como referência de reconstrução. Canônico não significa que tudo o que lá está seja verdade no mundo; significa que, se duas leituras discordarem, sabemos a qual sequência recorrer para reconstruir.

— Então o log é a verdade? — perguntou EVA.

— O log é a referência. Integridade do registro não é verdade do mundo. Ele pode demonstrar o que foi registrado; não pode garantir que o evento original aconteceu exatamente como foi descrito.

Há uma segunda distinção que economiza muitos incidentes: **comando** pede uma ação e pode ser recusado; **evento** registra algo admitido como ocorrido no sistema. Receber um pedido de aprovação não é aprovar. Quem confunde as duas frases faz o processo avançar pelo poder do vocabulário. A mesma confusão reaparece em agentes: proposta não é autorização, autorização não é execução, execução iniciada não é resultado confirmado. O banco nasceu, em parte, para impedir que essas frases fossem tratadas como sinônimas.

No código que viria a existir, a unidade é o `Episode` de `heraclitus-core`: identificador, relógio lógico híbrido, agente, sessão, tipo, conteúdo, embedding opcional, atributos, pais e validade. Índices e views são derivados dele. Uma projeção pode mudar porque a regra de apresentação mudou; os episódios continuam disponíveis para reconstruir. Mas essa possibilidade tem condições: histórico completo, esquemas interpretáveis e dependências preservadas. Interface bonita não faz arqueologia de dado que nunca foi guardado.

Confirmar uma escrita também precisa de fronteira declarada. Receber dados, escrever em memória, entregar ao cache do sistema operacional e sincronizar em disco são etapas diferentes; replicar acrescenta outra. Receber, replicar, confirmar e projetar são quatro verbos. Uma entrada pode ter chegado, ter sido copiada, ter obtido confirmação e ainda não estar aplicada na projeção da tela. Chamar tudo de “gravação” economiza palavras na reunião e cobra juros no plantão. Ausência de resposta, por sua vez, é resultado desconhecido para o cliente, não ausência do acontecimento — e a retomada faz-se por identidade da operação ou por idempotência, nunca por clique repetido com identidade nova.

Comparar bancos, então, não é comparar logótipos. A comparação útil começa pelo contrato: mostrar a beneficiária atual é uma tarefa; explicar as entradas da aprovação anterior é outra; exportar uma prova verificável é uma terceira. As três podem conviver, mas precisam ser pedidas pelo nome. Codd separou modelo de armazenamento, e essa separação continua a ensinar: uma relação pode guardar estado atual ou registros históricos, conforme o esquema e as regras. O modelo relacional não exige que o passado desapareça — nem o preserva sozinho. Transação é unidade com garantias declaradas: atomicidade junta ou não junta; consistência preserva as regras que escrevemos, não as que esperávamos que o software adivinhasse; isolamento governa interferência entre concorrentes; durabilidade delimita o que sobrevive a qual falha, em qual configuração. A palavra ACID não dispensa ler o contrato operacional.

Duas siglas merecem desmonte já neste capítulo, porque voltarão quando falarmos da ponte de entrada. **MVCC** mantém versões para concorrência; as versões internas servem às transações e o espaço é reutilizado quando deixam de ser necessárias. Isso não é retenção histórica com contexto de domínio — mas também não autoriza dizer que um banco relacional impede auditoria: tabelas históricas, eventos e trilhas são desenho da aplicação. E o **WAL** apoia recuperação; preservá-lo não converte operações físicas em acontecimentos administrativos inteligíveis. Motivo da retificação e versão da política não aparecem só porque uma página mudou. Documentos flexíveis pedem o mesmo rigor por outra porta: flexibilidade sem versão de esquema produz formatos divergentes que nenhuma consulta histórica uniformiza depois, e converter na leitura não pode transformar uma ausência antiga numa confirmação que nunca existiu.

O ponto onde arquiteturas com dois sistemas costumam falhar não é nenhum dos dois bancos: é o espaço entre eles. Confirmar no operacional e publicar no log em dois passos sem contrato produz tela à frente da história. A resposta clássica é a caixa de saída transacional — registrar a intenção de publicação na mesma transação — com identidade estável e entrega repetível. No HeraclitusDB esse desenho ganharia nome e código: o Carontes, que captura alterações do PostgreSQL por outbox e trigger, na mesma transação da tabela de origem, e só remove a outbox depois da confirmação do destino. Não é leitura de WAL. Essa frase precisará estar no livro mais de uma vez, porque muda operação, privilégios e garantias.

A comparação honesta termina numa tabela de responsabilidades — alteração indivisível pede transação e invariantes; estado anterior explicável pede histórico com contexto; repetição segura pede identidade e deduplicação; consulta rápida pede projeção e índices; integridade verificável pede identidade canônica e referência confiável — e numa folha de custos: tempo de reconstrução, espaço por episódio, conteúdo sensível, comportamento da fila quando a captura falha. O HeraclitusDB entra ao lado dos sistemas existentes, sem substituir nenhum. Quem promete substituir tudo deve mais explicações, não menos.

Por fim, a lição que volta em todo o livro: não basta registrar o que escrevemos; é preciso registrar o que lemos antes de decidir. Uma projeção atrasada pode fazer um agente recomendar com a beneficiária antiga e, depois de alcançar o log, a tela passa a contar a conversa como se sempre tivesse estado em dia. Nenhum byte foi adulterado e, mesmo assim, a conclusão histórica está errada. Fronteira de leitura e identificadores das entradas consumidas fazem parte da evidência da decisão. Preservar também tem custo — espaço, dados sensíveis, interpretação futura — e a arquitetura precisaria de uma exceção desenhada para apagar conteúdo sem apagar o registro. Ela viria com o crypto-shredding: destrói-se a chave, não a história. Mas isso é assunto da Parte V. Em Portugal, o que existia era a pergunta, e a pergunta já era exigente o bastante.

> — Quatro verbos para uma gravação — disse EVA.
> — Um só bastava, até o dia em que ele faltou no plantão.
