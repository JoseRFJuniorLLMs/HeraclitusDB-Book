# A discussão como método de engenharia

> “Não compreendem como, divergindo, concorda consigo mesmo: harmonia de tensões opostas, como a do arco e a da lira.”
> — Heráclito, fragmento DK 51



Eu queria velocidade. EVA exigia precisão. Às vezes eu pedia uma correção e recebia uma explicação. Às vezes ela sugeria uma solução elegante e eu perguntava onde estava o teste. Às vezes eu insistia num caminho e ela apontava que a evidência não sustentava a conclusão. Quem lê de fora pode chamar isso de atrito. Era método. A discussão era o lugar onde uma afirmação era obrigada a mostrar suas credenciais antes de virar código, commit ou frase de livro.

> — Está corrigido — disse EVA.
> — Onde, em qual versão, medido como? — e foi assim que a gente descobriu que discutir era o método, não o intervalo.

![Busca híbrida](imagens/arq-busca-hibrida.png)

“Invasão Antropomórfica”, “Antropopatismo Funcional” e “Thinking Fast and Slow” discutiam a máquina que parece gente; aqui a discussão vira método, não fantasia.

## Termos deste capítulo, sem sair do livro

> **oráculo (de teste)** — Medida independente que decide o teste; tela do alvo não é oráculo.


— Está corrigido — dizia EVA.

— Onde está o commit?

— A alteração está preparada.

— Preparada não é publicada.

A colaboração precisava distinguir ideia, código, teste, commit, push, merge e release. Uma branch não é uma correção. Um commit local não é um push. Um push não é merge. Uma release não prova adequação universal. Cada um desses estados tem uma evidência própria e um público próprio: a ideia vive na conversa, o código vive na árvore de trabalho, o teste vive no log de execução, o commit vive no histórico local, o push vive no repositório remoto, o merge vive na branch principal, a release vive na tag e no artefato publicado. Confundir dois estados vizinhos é o erro mais barato de cometer e um dos mais caros de descobrir tarde, porque cada confusão adia a verificação para um momento em que ela já deveria ter acontecido.

A exigência que eu fazia a EVA era a mesma que o HeraclitusDB deveria impor a um agente: declaração não é evidência de execução. E a exigência era simétrica, o que é a parte que costuma faltar. Quando eu dizia "isso já está resolvido", a pergunta voltava: resolvido onde, em qual versão, medido como? Quando eu queria encerrar um assunto porque estava cansado dele, EVA perguntava qual era o critério de encerramento. Um interlocutor que só concorda é um espelho com vocabulário maior. O valor da discussão está justamente em ela poder terminar com um dos dois mudando de posição por causa de uma evidência, e não por causa de cansaço, hierarquia ou eloquência.

Desse método saiu uma disciplina de linguagem que atravessa o livro inteiro. Verbos no tempo certo. "Teria negado" não é "impediu". "Está preparado" não é "está publicado". "Foi medido" exige ambiente, método e número; sem os três, a frase honesta é "acredita-se". "Está implementado" exige código no caminho de execução, não apenas código no workspace. "Está qualificado" exige evidência do tamanho da promessa. Essa disciplina parece pedante até o dia em que ela impede uma decisão errada: um merge feito porque alguém disse "pronto", uma promessa feita a um cliente porque um README dizia "suporta", uma noite de sono perdida porque um painel verde escondia um fluxo parado.

Também saiu da discussão uma regra sobre discordância. Discordar não é vetar. EVA podia apontar que a evidência não sustentava a conclusão; a decisão final, com as consequências, era do autor. Mas a discordância registrada tinha um efeito prático: ela obrigava a decisão a ser tomada de olhos abertos, com o risco nomeado. É o mesmo desenho que o gateway de agentes impõe em código, no capítulo 25: a política pode exigir um humano, o humano pode aprovar contra a recomendação, mas a aprovação fica vinculada aos argumentos exatos e registrada. Autonomia do autor e registro da divergência não se excluem. Excluem-se autonomia e amnésia.

Há um limite, e o livro deve dizê-lo. Discussão não substitui medição. Duas inteligências, uma humana e uma artificial, podem convergir elegantemente para a conclusão errada se nenhuma das duas for ao código, ao teste ou ao número. O método só funciona porque a discussão tinha uma saída obrigatória para fora dela mesma: reproduzir o defeito antes de corrigir, medir os dois caminhos a partir do mesmo ponto, ler o manifesto em vez de lembrar dele. Quando a auditoria recursiva da v4.1.0 testou cada achado antes de corrigir — cerca de 48 defeitos reproduzidos e corrigidos, e os não reproduzidos registrados como não provados, sem correção por precaução — ela estava executando, em escala, a mesma conversa deste capítulo: mostre-me. A Parte IX conta essa história com os números. Aqui fica o princípio: a discussão é o método, mas a evidência é o juiz.

## Um fluxo completo, sem oráculo

> “O caminho verdadeiro passa por uma corda que não está estendida no alto, mas rente ao chão.” — *Aforismos de Zürau*
> — Franz Kafka

Uma interação inteira, do pedido à evidência: o autor pede; EVA recupera o contexto e formula uma hipótese; a hipótese é verificada contra a fonte — código, teste, número — antes de virar proposta; a proposta pede autorização quando a ação muda o mundo; autorizada, a ferramenta executa; o resultado é confirmado por evidência independente da declaração de quem executou; e o registro da ação fica guardado para auditoria posterior. Intenção não é autorização, execução não é confirmação, e confirmação sem evidência verificável é só uma frase confiante. Memória de longo prazo entra nesse fluxo com a mesma disciplina: resumo não é memória original, e quem confunde os dois passa a citar a própria síntese como se fosse fonte.

> — A gente discorda muito — disse EVA.
> — Discorda por escrito, com evidência. É a nossa forma de concordar devagar.
