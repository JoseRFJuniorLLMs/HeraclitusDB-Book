# Prólogo — O rio começou longe de casa


O HeraclitusDB não nasceu em um laboratório perfeito. Nasceu enquanto eu atravessava países, cidades e fases da vida. Portugal foi o começo. Depois vieram Santa Maria, no Distrito Federal, um período em Búzios, no Rio de Janeiro, e, por fim, Eirunepé, no Amazonas — o lugar onde a versão 6 foi sendo concluída.

O código viajou comigo. A arquitetura também mudou conforme eu entendia melhor o problema.

— Você quer contar a história do banco ou a sua história? — perguntou EVA.

— Não existe uma separada da outra. O banco é feito de decisões. E as decisões aconteceram em lugares.

— Então não transforme cada cidade em cartão-postal. Mostre o que mudou no código.

— É isso. O lugar é o cenário. A decisão é o acontecimento.

Heráclito oferece a imagem do rio: a permanência não é imobilidade; é uma identidade que atravessa a mudança. O HeraclitusDB recebeu esse nome porque queria registrar a transformação sem perder a sequência dos acontecimentos. O sistema precisava mudar, mas não podia tratar o passado como se nunca tivesse existido.

Essa frase, dita assim, parece literatura. No código, ela vira contrato. Um log append-only diz: novos acontecimentos entram no fim da sequência; correções são novos acontecimentos, não reescritas silenciosas; projeções derivadas podem ser descartadas e reconstruídas; e, quando a história selada está corrompida, o motor deve parar em vez de inventar uma história limpa. O rio não é uma metáfora para enfeitar o README. É uma regra de engenharia com consequências mensuráveis: espaço em disco, custo de replay, índices que precisam saber o que cobriram, recuperação que precisa saber parar.

Há também uma segunda travessia neste livro, e ela tem nome próprio. Na arquitetura v4, um componente chamado Carontes conduz eventos de sistemas externos até o banco. O nome vem do barqueiro da tradição grega, e o Capítulo 15 conta essa mitologia com o cuidado que ela merece. Por ora basta a imagem: entre a margem onde o acontecimento nasceu e a margem onde ele passa a ser história registrada existe um rio. Quem atravessa precisa de barco, de fila persistente e de confirmação. Quem confunde as margens perde o acontecimento no meio da água.

— E eu, onde entro? — perguntou EVA.

— Você é a voz que pergunta onde está a prova.

— E quando você não tiver a prova?

— Aí o livro diz que não tem. É para isso que você serve: para não me deixar escrever o que eu gostaria que fosse verdade.

O percurso que segue é o da primeira metade da obra: de Portugal à arquitetura v4. A pergunta nasce antes do nome; Santa Maria ensina a medir e a escolher; Búzios dá forma ao formato; Eirunepé ensina que terminar não é encerrar; e a Parte V abre a cidade que o rio ganhou — quarenta e um membros de workspace, uma única fonte de verdade, índices em disco, features como fronteira e limites conhecidos declarados no corpo do texto, não escondidos em nota de rodapé.
