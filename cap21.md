# MachiavelliDB: o futuro hostil

> “Se conheces o inimigo e a ti mesmo, não precisas temer o resultado de cem batalhas.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 3 (“Ataque por estratagema”)

![O caminho deste capítulo](imagens/cap21-fluxo.png)


*Carimbo de versão: descrição de MachiavelliDB conforme o estado conhecido em 1º de janeiro de 2027; projetos de ecossistema mudam mais rápido que este livro.*


MachiavelliDB é outro repositório da família. O README o apresenta como motor de estratégia adversarial, simulação contrafactual e decisão em espaço de fase. Sua ambição é estudar decisões sob informação incompleta, recursos limitados e adversários ativos. Se o NietzscheDB olha para o significado e o HeraclitusDB para o passado registrado, o MachiavelliDB olha para o futuro que ainda pode dar errado — e para o adversário que trabalha para que dê.

> — O adversário leu nosso plano — disse EVA.
> — Então o plano agora inclui o adversário lendo o plano. É assim que ele deixa de ser folheto.

A proposta arquitetural menciona geometria simplética e Hamiltoniana, CFR+, MCTS/UCT, filtros de partículas, armazenamento durável, arena Copy-on-Write, linguagem PQL e planos de contingência chamados "Diques". A lista é ambiciosa e mistura, como toda lista de arquitetura ambiciosa, peças de naturezas diferentes: formalismos matemáticos, algoritmos de busca em jogos, técnicas de estimação sob incerteza e mecanismos de engenharia de armazenamento. O livro registra a lista como proposta declarada, não como inventário de capacidades qualificadas.

O próprio README marca limites importantes: versão alpha, crates planejados, especificações ainda não concluídas, mutações táticas externas bloqueadas até autorização durável e runtime CUDA sem qualificação. Isso precisa aparecer no livro. O projeto não pode ser descrito como um motor estratégico plenamente qualificado só porque a arquitetura é ambiciosa. Um crate planejado é uma intenção com nome; uma especificação não concluída é uma pergunta bem formulada; um runtime sem qualificação é código que ainda não prestou contas. A honestidade do README ao marcar esses estados é, ela mesma, parte do desenho — e é o mesmo gesto que o manifesto do HeraclitusDB faz ao declarar membros sem consumidor em vez de escondê-los.

— O que ele pergunta? — perguntou EVA.

— NietzscheDB pergunta o que algo significa. HeraclitusDB pergunta o que aconteceu. MachiavelliDB quer estudar o que pode acontecer e quais decisões resistem melhor à incerteza.

A metáfora de Maquiavel é a Fortuna: nem tudo está sob controle. A engenharia pode preparar diques, mas não abolir o acaso. Há uma lição prática escondida na metáfora, e ela vale para o banco tanto quanto para o motor de estratégia: plano de contingência não é previsão de que o pior não acontece; é decisão tomada antes, sobre o que fazer quando acontecer, registrada para que a crise não precise inventar a resposta sob pressão. Os quatro grandes defeitos pendentes do HeraclitusDB, reunidos na issue #53 e nomeados no capítulo 24, são o inverso complementar: riscos já conhecidos, provados e ainda não corrigidos, escritos onde qualquer pessoa pode lê-los. Um dique é um plano para a Fortuna. Uma issue pública de defeitos provados é um plano contra o autoengano. Os dois pertencem à mesma família de honestidade.

Também é do MachiavelliDB, como pergunta, que vem a disciplina adversarial da Parte IX: supor um adversário ativo muda o desenho dos testes. Um sistema testado apenas contra usuários bem-intencionados e entradas bem-formadas foi testado contra o mundo que gostaríamos de habitar. O capítulo 24 mostra o que acontece quando o teste supõe o contrário — payloads hostis, instruções embutidas em documentos recuperados, revogação no intervalo entre verificar e usar. A estratégia, aqui, não é um tema literário. É um método de formular hipóteses sobre como o sistema pode ser derrotado antes que alguém o derrote de verdade.

> — E se o futuro for bonzinho? — perguntou EVA.
> — Aí o MachiavelliDB tira férias e a gente comemora com o log do que realmente aconteceu.
