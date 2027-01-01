# O índice não pode mandar no passado


O índice é um atalho. Se o atalho vira autoridade, a arquitetura fica vulnerável a uma mentira silenciosa: dizer que um registro não existe quando, na verdade, o índice não terminou de reconstruí-lo.

— Se o índice não encontrou nada, podemos responder vazio? — perguntou EVA.

— Só se ele souber que cobriu a faixa relevante.

— E se houver uma lacuna no replay?

— Então a resposta correta é “não sei”.

A distinção entre ausência e desconhecimento tornou-se central. Uma consulta vazia não prova inexistência se a estrutura auxiliar está incompleta.

O histórico de 3 de outubro de 2026 documenta correções importantes: `99638a97` faz `Log::open` recusar lacunas de LSN entre segmentos; `9462f76b` corrige um índice de atributos que poderia responder como completo apesar de lacuna de replay; `808de249` otimiza a inicialização para que uma passagem pelo log alimente views e índice.

Esses commits são mais do que manutenção. São capítulos sobre autoridade: quem pode afirmar o quê, e com qual evidência? Um índice que responde “não existe” sem ter coberto a faixa é um funcionário que assina sem ler. A correção não foi fazê-lo mais rápido; foi fazê-lo saber o que cobriu — watermark, faixa, lacuna — e recusar a resposta que não pode sustentar.

A mesma disciplina vale para estruturas auxiliares em geral. Mapas de zona, filtros e categorias aceleram leitura e não são autoridade: ausência numa estrutura derivada não prova ausência no log. Quando a v4 selou segmentos do índice de atributos em disco, com bloom, índice esparso e CRC próprio, a regra se generalizou: derivado inválido é recusado e reconstruído por replay; canônico corrompido faz o motor parar e preservar os bytes. “Derivado recusa e reconstrói; canônico para e preserva” é uma frase que Santa Maria ainda não conhecia, mas que nasce diretamente da pergunta de EVA: se o atalho não sabe, ele não pode responder pela estrada.

Há também um custo escondido nessa autoridade. Índice em memória parece gratuito até a carga crescer: cada registro paga seus bytes residentes, e o total vira teto de escala. Santa Maria ensinou a medir; a v4 aprenderia, da maneira cara, que índice residente é uma decisão de capacidade disfarçada de detalhe de implementação. O índice não pode mandar no passado — e também não pode decidir, sozinho, quanta história cabe na máquina.
