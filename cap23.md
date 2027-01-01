# Os projetos futuros não são promessas concluídas

> “Esta entrada era destinada só a ti. Agora vou fechá-la.”
> — Franz Kafka, “Diante da Lei”, parábola em *O Processo* (1925), capítulo 9

![O caminho deste capítulo](imagens/cap23-fluxo.png)



A família de projetos tem uma direção maior. NietzscheDB, HeraclitusDB, MachiavelliDB e CarolinaDB exploram perguntas diferentes sobre conhecimento, memória, história, decisão e consistência. Mas não são uma única aplicação, nem todos estão no mesmo estágio. Um está em linha pública com releases e carga medida de vinte milhões de registros; outro é um irmão de grafos com releases próprias; outro é alpha com especificações por concluir; outro é protótipo de pesquisa com estágios não iniciados. EVA e NeuralIA completam o quadro como superfície cognitiva e superfície de pesquisa. Desenhar os seis numa única caixa, com setas entre todos, seria fácil e falso: seta em diagrama é a forma mais barata de afirmar uma integração que ninguém construiu.

> — Desenho uma seta ligando tudo? — perguntou EVA.
> — Desenha, e a gente passa o próximo ano explicando que a seta era decorativa.

A visão futura é permitir que sistemas especializados cooperem sem confundir suas responsabilidades:
- NietzscheDB pode propor relações, explorar semântica e organizar conhecimento.
- HeraclitusDB pode preservar eventos, proveniência e evidências verificáveis.
- MachiavelliDB pode simular cenários e avaliar decisões sob incerteza.
- CarolinaDB pode compilar contratos operacionais e selecionar protocolos compatíveis com invariantes e falhas declaradas.
- EVA pode atuar como interface cognitiva e agente, sob limites e registros.
- NeuralIA pode ser a superfície de pesquisa e navegação que aproxima essas ferramentas do usuário.

Isso é uma direção arquitetural, não a declaração de que a integração completa já existe. O futuro deve ser construído por contratos, APIs, testes de interoperabilidade e evidências — não por uma tabela bonita num README. Cada seta futura terá de declarar o que atravessa a fronteira, com qual identidade, qual proveniência, qual política e qual comportamento quando o outro lado parar. O contrato de ponte enunciado no capítulo 20, entre memória cognitiva e histórico canônico, é o modelo desse trabalho: primeiro as perguntas de engenharia, depois o tráfego.

Há também uma razão de método para manter os projetos separados enquanto eles amadurecem. Sistemas especializados podem ser criticados um a um, com a régua apropriada a cada pergunta. Fundidos cedo demais, eles herdam os defeitos uns dos outros e escondem as fronteiras onde os defeitos nascem. A separação atual não é falta de ambição; é a condição para que uma integração futura seja uma decisão de engenharia, com evidência, e não um acidente de organograma. Quando e se as peças se ligarem, o livro de então terá de mostrar os testes de interoperabilidade. Este livro mostra o estado de agora: projetos reais, estágios diferentes, direção declarada, integração não concluída. Quem quiser vender o futuro como presente que o faça em outro livro.

> — Futuro é promessa? — perguntou EVA.
> — Futuro é estágio com nome, data e limite. O resto é cartaz.
