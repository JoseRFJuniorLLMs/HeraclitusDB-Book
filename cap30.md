# Como o banco foi construído — e por que cada peça é do jeito que é

> “A guerra é de vital importância para o Estado; é o domínio da vida ou da morte, o caminho para a sobrevivência ou a perda do Império.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 1

![Do evento à visão e à prova](imagens/cap31-fluxo.png)


“Semantic Kernel (SK)”, “MCP (Multi-Client Protocol): Da Complexidade à Modularidade” — título da época, quando eu chamava assim o que hoje o mundo chama de Model Context Protocol — e “Blueprints em Machine Learning” foram a caixa de ferramentas antes da caixa de ferramentas.

Nenhuma tecnologia deste banco foi escolhida por moda. Cada uma entrou porque a anterior falhou de um jeito que doeu.

Começou em C, como quase tudo que precisa ser rápido e teimoso. C ensinou o método — medir, desconfiar, olhar o byte — e cobrou o preço: memória emprestada a dois donos, erro que só aparece em produção, madrugada. A mudança para Rust não foi troca de sintaxe; foi troca de contrato. O borrow checker virou o revisor que nunca dorme: se duas partes do código querem ser donas da mesma memória, ele recusa na compilação, em vez de deixar o servidor descobrir às três da manhã.

— E o borrow checker virou sócio? — perguntou EVA.

— Virou o sócio chato que lê o contrato antes de assinar. Foi aí que entrou o resto da caixa de ferramentas.

**Lean** entrou só para provar, nunca para rodar. São arquivos de prova formal sobre as propriedades do núcleo — log, relógio HLC, árvore de Merkle — que não consomem um byte do servidor em produção. Provar no papel o que o código promete é diferente de testar: teste mostra exemplos, prova cobre o espaço inteiro das possibilidades daquela propriedade.

**BLAKE3** é a impressão digital de cada registro porque é rápido o bastante para não virar gargalo e forte o bastante para a corrente de hashes significar alguma coisa; o **SHA-256** fica com a árvore de prova RFC 9162, porque prova que o mundo lá fora confere precisa falar o dialeto que o mundo lá fora já fala. **CRC** mora nos segmentos porque detectar rasgo de escrita precisa ser barato e imediato. **Linux-only** foi decisão de foco: tribunal roda servidor Linux, e cada plataforma a mais é uma família de bugs a mais — o Windows saiu da v4 e o projeto ficou mais leve no mesmo dia.

**Arrow e Parquet** entraram pela porta do lago de dados: Arrow é o contrato colunar para mover dados sem traduzir tudo para JSON, Parquet é o arquivo que o analista abre com qualquer ferramenta. **Raft** entrou porque três cópias que concordam valem mais que uma cópia com backup torcendo. E o **PostgreSQL** ficou — a provocação do ensaio antigo perdeu para a realidade: ele é a fonte transacional dos órgãos, e o Carontes atravessa o que ele escreve.

## A caixa de ferramentas que vigia o código

> “O presente das coisas passadas é a memória; o presente das coisas presentes, a atenção; o presente das coisas futuras, a esperança.”
> — Santo Agostinho

Código sem vigia vira opinião. O HeraclitusDB é vigiado em camadas: o **clippy**, o lint do Rust, roda com avisos tratados como erro — foi ele que segurou a publicação da v4.1.0 por três achados reais que a leitura humana tinha deixado passar. Os **testes** são milhares, contados crate a crate no capítulo das fichas, e a regra da auditoria virou lei da casa: defeito só se corrige depois de reproduzido; o que não reproduz, não se "corrige" — registra-se. O **fuzz** joga entrada malformada contra os parsers para descobrir onde eles quebram antes de um atacante descobrir. E o **auditor independente** confere o estado assinado sem confiar no servidor, porque vigia que pede licença ao vigiado é decoração.

— E quem vigia o vigia? — perguntou EVA.

— O próximo teste. É vigia até o fim, EVA. Igualzinho ao log.

## A linguagem de consulta

> “O espírito espera, está atento e se recorda.”
> — Santo Agostinho

Consultar o HeraclitusDB é perguntar em geometrias diferentes, e a linguagem principal, a **GQL**, foi desenhada para isso: `MATCH` para atributos, `HISTORY` e `AS OF` para o tempo, `RECALL` para a busca híbrida que funde palavra, sentido e relação, `NEIGHBORS`, `TRAVERSE` e `WHY` para o grafo e a proveniência. Não existe uma pergunta única disfarçada: cada geometria responde ao tipo de pergunta que ela sabe responder, e o capítulo das geometrias mostra cada uma trabalhando com dado de verdade.

Ao lado da GQL moram as outras superfícies: SQL analítico para somar e agrupar, API e SDK para a aplicação, e os comandos de decisão que só agem com evidência. Linguagem de consulta, aqui, não é enfeite de sintaxe: é o contrato de quais perguntas o banco aceita responder — e de quais ele recusa, em voz alta, em vez de responder qualquer coisa.

## Versão a versão, a história curta

> “Chego aos campos e vastos palácios da memória, onde estão os tesouros de inumeráveis imagens.”
> — Santo Agostinho

A v3 consolidou o núcleo e o formato. A v4 cortou o Windows, ganhou o Carontes, os recibos e o auditor — e quase morreu sufocada pelo próprio índice em RAM, morrendo por falta de memória por volta de 5,3 milhões de registros na escrita e batendo no platô de boot de 7.341.000. A v4.1.0 é a versão que aprendeu a lição: índices em disco, vinte milhões de registros com cerca de um gigabyte de memória, dezenas de defeitos de auditoria reproduzidos e corrigidos, e quatro grandes defeitos provados esperando a próxima versão, reunidos na issue #53: orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado. Cada versão é um capítulo deste livro porque cada uma foi uma briga diferente com a realidade.

— E a próxima? — perguntou EVA.

— A próxima começa onde esta termina: com a lista do que ainda pode quebrar. Append-only, EVA. Até a evolução é append-only.
