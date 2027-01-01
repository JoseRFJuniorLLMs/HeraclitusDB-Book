# Búzios, o mar e o formato

*Parte Iii — Búzios: A Versão 6 E A Forma Da Memória*


Em Búzios, no Rio de Janeiro, continuei a trabalhar no projeto. O contraste entre a paisagem e o terminal era quase absurdo: o mar mudava sem pedir licença; o código precisava mudar sem perder compatibilidade.

O formato persistente era uma promessa ao futuro. Um arquivo escrito hoje precisa continuar inteligível amanhã. Uma migração não pode simplesmente trocar bytes e declarar vitória.

O HRKL — Heraclitus Record-Keeping Log — tornou-se a estrutura central. A identidade lógica do acontecimento precisava sobreviver mesmo quando sua representação física mudasse.

Dois arquivos podem guardar a mesma história com bytes diferentes. Quem compara os hashes dos ficheiros, encontra diferença e anuncia adulteração confundiu o que foi contado com a forma como foi guardado. Essa é a fronteira central do formato: a sequência lógica pode continuar a mesma quando a representação física muda — disposição original ou blocos comprimidos — desde que a equivalência seja conferida antes da troca de geração. Ter sido produzido pelo mesmo programa não é certificado de equivalência: o programa também pode estar errado.

O mar de Búzios era um bom professor disso. A mesma água, outra forma a cada hora; ninguém declara que o mar foi adulterado porque a onda mudou. Mas o código não pode confiar na poesia: precisa de identidade lógica, raiz que resuma a sequência canônica e verificação que recalcule antes de publicar a nova geração. A forma muda; a história precisa provar que continua a mesma.
