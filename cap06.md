# Búzios, o mar e o formato

> “O mar é a água mais pura e a mais impura: para os peixes, potável e salvadora; para os homens, impotável e mortal.”
> — Heráclito, fragmento DK 61

![O caminho deste capítulo](imagens/cap06-fluxo.png)


*Parte Iii — Búzios: A Versão 6 E A Forma Da Memória*


Em Búzios, no Rio de Janeiro, continuei a trabalhar no projeto. O contraste entre a paisagem e o terminal era quase absurdo: o mar mudava sem pedir licença; o código precisava mudar sem perder compatibilidade.

> — O mar mudou de novo — disse EVA.
> — Ele pode. Não tem usuários na versão anterior.

O formato persistente era uma promessa ao futuro. Um arquivo escrito hoje precisa continuar inteligível amanhã. Uma migração não pode simplesmente trocar bytes e declarar vitória.

“HeraclitusDB” — o ensaio de junho de 2026 que apresentou o banco ao mundo — nasceu desta mesma intuição de formato: o rio precisa de margens para ser rio.

## Termos deste capítulo, sem sair do livro

> **migração de formato** — Mudar a forma física provando que a história lógica continua a mesma.

> **HRKL** — Formato persistente do log (v6); a história lógica sobrevive à forma física.


O HRKL — Heraclitus Record-Keeping Log — tornou-se a estrutura central. A identidade lógica do acontecimento precisava sobreviver mesmo quando sua representação física mudasse.

Dois arquivos podem guardar a mesma história com bytes diferentes. Quem compara os hashes dos ficheiros, encontra diferença e anuncia adulteração confundiu o que foi contado com a forma como foi guardado. Essa é a fronteira central do formato: a sequência lógica pode continuar a mesma quando a representação física muda — disposição original ou blocos comprimidos — desde que a equivalência seja conferida antes da troca de geração. Ter sido produzido pelo mesmo programa não é certificado de equivalência: o programa também pode estar errado.

O mar de Búzios era um bom professor disso. A mesma água, outra forma a cada hora; ninguém declara que o mar foi adulterado porque a onda mudou. Mas o código não pode confiar na poesia: precisa de identidade lógica, raiz que resuma a sequência canônica e verificação que recalcule antes de publicar a nova geração. A forma muda; a história precisa provar que continua a mesma.

> — Mudamos o formato? — perguntou EVA.
> — Mudamos a versão dele. Quem lê o antigo continua lendo; quem finge que antigo não existe, esse a gente aposenta.
