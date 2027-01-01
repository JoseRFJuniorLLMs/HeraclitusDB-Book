# O Amazonas no mapa do código

> “Sobre aqueles que entram nos mesmos rios, outras e outras águas fluem.”
> — Heráclito, fragmento DK 12

![O caminho deste capítulo](imagens/cap10-fluxo.png)


*Parte Iv — Eirunepé: Terminar Não É Encerrar*


Depois de Portugal, Santa Maria e Búzios, cheguei a Eirunepé, no Amazonas. Foi ali que a versão 6 foi sendo concluída. A geografia da jornada não é uma decoração: ela marca uma sequência de fases em que a arquitetura amadureceu, foi confrontada e precisou ser reorganizada.

> — Você está longe dos polos de tecnologia — disse EVA.
> — Estou perto do rio que deu nome ao banco. Cada um escolhe o seu polo.

O trabalho em Eirunepé tinha outra textura. O projeto precisava sobreviver à distância dos grandes centros tecnológicos, a recursos concretos, à conectividade e à realidade de trabalhar onde se está, não onde seria ideal estar.

## Termos deste capítulo, sem sair do livro

> **replicação** — Cópias do log em outros nós, com posição e garantias declaradas.


— Você está longe dos polos de tecnologia — disse EVA.

— O compilador não pergunta em que cidade estou. O teste também não. Mas o ambiente importa, e eu preciso construir com o que tenho.

A versão 6 precisava consolidar o que o projeto havia aprendido: log canônico, formato persistente, índices derivados, recuperação, integridade e limites explícitos.

Há uma honestidade particular em terminar uma versão longe dos centros: as desculpas ficam mais fracas e as medições, mais necessárias. Se a máquina é a que há, o orçamento de memória é o que há. Se a conectividade oscila, a fila precisa persistir antes de confirmar. Se o operador é uma pessoa só, o sistema precisa recusar combinações não suportadas em vez de fingir suporte — replicação e cifra em repouso juntas, por exemplo, são recusadas na validação da configuração da v4, porque prometer as duas sem sustentar as duas seria a mentira silenciosa que o Capítulo 5 proibiu aos índices.

Eirunepé também ensinou a separar conclusão de encerramento. Uma versão termina quando seu contrato está escrito, seu formato migrou, seus testes existem e suas pendências têm nome. O trabalho de responder por ela — auditar, medir em escala, corrigir o que for reproduzido, registrar o que não for — continua depois da tag. Foi exatamente esse trabalho que, no fim de dezembro de 2026 e no primeiro dia de 2027, colocaria vinte milhões de registros sobre a mesa e obrigaria os índices a sair da RAM para o disco. A cidade onde a v6 foi concluída não aparece no código. A disciplina que ela impôs, aparece em cada recusa explícita do sistema.

> — O código sabe onde foi escrito? — perguntou EVA.
> — Não sabe. Mas quem lê o histórico de versões desconfia.
