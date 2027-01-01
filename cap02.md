# O rio não é uma tabela

> “Não se pode entrar duas vezes no mesmo rio.”
> — Heráclito, na formulação transmitida por Platão, *Crátilo*, 402a (cf. fragmento DK 91)

![O caminho deste capítulo](imagens/cap02-fluxo.png)



A arquitetura começou a se orientar em torno de um log append-only: novos acontecimentos são acrescentados, e o sistema evita tratar a história como um conjunto de linhas que podem ser reescritas sem deixar vestígios.

> — E se eu quiser corrigir o rio? — perguntou EVA.
> — Você registra uma nova água dizendo que a anterior estava errada. O rio aceita; a borracha, não.

Mas append-only não significa invulnerabilidade física. Um administrador pode alterar arquivos; um disco pode falhar; uma escrita pode ser interrompida. O contrato precisa dizer o que é detectável, o que é recuperável e o que deve fazer o motor parar.

“Não existem fatos, apenas interpretações” e “Perspektivismo como Primitiva de Dados” foram os ensaios onde essa frase nasceu: fato guardado, interpretação derivada — nunca o contrário.

## Termos deste capítulo, sem sair do livro

> **append-only** — Só se acrescenta no fim; correção é um novo registro, não uma reescrita silenciosa do antigo.

> **supersessão** — Novo registro substitui o efeito do anterior, que permanece examinável.

> **proveniência** — Origem e percurso da informação, ligando decisão às entradas usadas.

> **bitemporal (raciocínio)** — Separar validade no mundo de conhecimento no sistema; informação futura não julga decisão passada.

> **VALID AT** — Filtrar pela validade com conhecimento atual; diferente do corte por posição.

> **AS OF LSN n** — Consulta ao que estava registrado antes da posição `n` do log (o próprio `n` fica fora).


EVA fez a pergunta que voltaria muitas vezes:

— Se um registro é imutável, quem garante que ele é verdadeiro?

— Ninguém. O log pode demonstrar o que foi registrado e preservar a integridade do registro. Não pode garantir que o evento original aconteceu exatamente como foi descrito.

Essa frase virou uma regra do projeto: **integridade do registro não é verdade do mundo**.

Corrigir, nesse modelo, não é trocar o nome na linha. Trocar o nome resolve a tela de hoje e esconde a leitura de ontem. Se uma aprovação já usou a versão anterior, apagar a beneficiária antiga destrói exatamente o material que explica aquela aprovação. A alternativa é tratar a correção como acontecimento próprio: a retificação identifica o registro que corrige, os campos modificados e a justificativa; a projeção atual passa a mostrar o valor novo por regra declarada; o original continua examinável. **Retificação** é a correção explicitamente registrada; **supersessão** é um registro posterior substituir o efeito de outro segundo uma regra, sem que o anterior desapareça; **proveniência** é origem e percurso da informação.

Três tempos precisam de nomes separados. O documento pode ser produzido às nove, recebido às dez e admitido no log às onze: ocorrência é afirmação da fonte sobre o mundo, observação é quando um componente recebeu, posição no log é ordem de admissão. No `Episode`, `valid_from` e `valid_to` formam o intervalo meio-aberto de validade no mundo, distinto do relógio lógico e da posição no log. Daí o raciocínio bitemporal: uma retificação que chega no dia 3 declarando validade desde o dia 1 não muda o que o sistema sabia no dia 2. Julgar a decisão antiga com informação futura é um erro que o modelo existe para impedir. Anos depois, essa distinção viraria superfície de consulta — `VALID AT`, `AS OF`, `HISTORY` — mas a pergunta nasceu aqui, antes da sintaxe.

Bytes preservados sem semântica são um número sem unidade: `100` em reais, centavos ou por cento? Versão de esquema, unidades e convenções viajam com o registro, ou a exportação pode ser íntegra e incompreensível. E nenhuma palavra deve prometer mais do que o mecanismo entrega: não usaremos “irrefutável”. Uma aprovação preservada pode ser contestada por erro de conteúdo, falta de competência, credencial comprometida ou documento falso. A frase que a evidência sustenta é mais modesta e mais forte: a conta autenticada aprovou aquela versão, naquele recorte.

Documentos externos fazem parte da reconstrução: guardar só um endereço não garante disponibilidade nem identidade. Referência com identidade de conteúdo, retenção definida e acesso controlado — ou a lacuna aparece declarada, nunca preenchida com o valor atual. Preencher lacuna com o presente torna a resposta completa na aparência e fictícia na substância; essa tentação reaparecerá em cada capítulo, com roupa diferente.

Por fim, concorrência: duas retificações nascidas da mesma versão, admitidas em sequência, não são uma continuação consciente uma da outra. “A última vence” é uma regra simples que pode ser inadequada; exigir a versão esperada e tratar conflito como pendência é outra. O log ordena a admissão; a política de domínio decide o efeito — e, se o conflito já entrou, resolve-se com um novo evento que cita as alternativas e o critério, não editando o passado até ficar arrumado.

— O rio não volta atrás — disse EVA.

— Não volta. Mas pode ser relido em qualquer ponto, desde que digamos qual ponto. Depende de qual ontem estamos falando.

Essa é a diferença entre uma tabela e um rio. A tabela responde pelo presente e esquece o caminho. O rio guarda o caminho e obriga cada resposta a declarar de onde olhou.

> — Tabela é foto — disse EVA. — Rio é filme.
> — Filme sem botão de rebobinar a cena, só de rever a fita.
