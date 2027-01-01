# Cansado de navegar como todo mundo

> “Por mares nunca de antes navegados.”
> — Luís de Camões, *Os Lusíadas* (1572), Canto I, estrofe 1

![O caminho deste capítulo](imagens/cap19-fluxo.png)


*Carimbo de versão: descrição de NeuralIA conforme o estado conhecido em 1º de janeiro de 2027; projetos de ecossistema mudam mais rápido que este livro.*

*Parte Vii — O Navegador: Neuralia*

> — Mais uma aba? — perguntou EVA.
> — Era a quadragésima. O navegador virou depósito, e eu virei o almoxarife.


O NeuralIA nasceu de uma frustração prática: navegar na web não deveria obrigar o usuário a abrir dezenas de abas, copiar trechos, alternar entre assistentes e perder o contexto de onde veio cada resposta. Quem pesquisa um assunto sério hoje mantém, sem perceber, um arquivo mental de proveniência: esta afirmação veio daquela página, aquela página foi aberta por causa de outra, o assistente resumiu as duas e misturou as fontes. Quando o arquivo mental falha — e ele falha sempre, porque foi feito para outra coisa — resta uma resposta fluente sem origem. O NeuralIA é a tentativa de tirar a proveniência da cabeça do usuário e colocá-la na ferramenta.

O repositório descreve o NeuralIA v3.2.7 como um cliente de informação AI-first e reader-first, escrito em Rust, que usa o WebView do sistema em vez de carregar um navegador Chromium próprio. A ideia é deliberadamente diferente da corrida para construir mais um browser completo. Construir um navegador inteiro significa herdar uma superfície imensa — motor de renderização, motor JavaScript, compatibilidade com a web inteira, ciclo de segurança próprio — para resolver um problema que não era esse. O problema era fluxo de pesquisa: perguntar, comparar respostas, ler a fonte, guardar o caminho.

“NeuralIA: um navegador pensado para a era das Inteligências Artificiais” é o ensaio que virou este capítulo: ler com fonte, não só com resultado.

O fluxo central é simples: a pergunta vai ao comparador de Gemini, ChatGPT e Claude; a URL pode abrir no Reader; a página completa é aberta quando necessária. Comparar três modelos lado a lado não é um truque de abundância. É o reconhecimento, embutido no produto, de que uma resposta única de um modelo único é uma amostra, não um veredito — a mesma desconfiança do capítulo anterior, agora como interface. Onde os três concordam, há um sinal. Onde divergem, há exatamente o ponto que merece a leitura da fonte. O produto também descreve sessões de pesquisa com proveniência, memória semântica local, timeline de fontes e respostas, Split View, modo privado e agente web limitado por política.

— Você está fazendo outro navegador? — perguntou EVA.

— Estou tentando evitar que a pessoa precise usar o navegador como depósito de abas.

— E por que não embutir um Chromium inteiro?

— Porque não quero pagar o custo de recriar o que o sistema já oferece. Quero controlar o fluxo de pesquisa e abrir a Web completa quando for realmente necessário.

O NeuralIA tem regras explícitas: shell nativo em repouso, WebView sob demanda, limite de superfícies simultâneas, ausência de LLM local no build padrão, nenhum motor JavaScript próprio e controles humanos para ações sensíveis. O agente web é limitado por etapas e política; pagamentos, OTP, CAPTCHA e senhas permanecem sob controle humano. Cada uma dessas regras é uma renúncia declarada, e renúncia declarada é o que separa um produto com desenho de um produto com lista de desejos. Sem LLM local no build padrão significa que o produto não promete o que o hardware do usuário talvez não sustente. Sem motor JavaScript próprio significa não competir onde não há vantagem. Limite de superfícies simultâneas significa que a ferramenta se recusa a reproduzir, dentro de si, o depósito de abas que nasceu para eliminar.

A timeline de fontes e respostas merece atenção porque é onde o NeuralIA encontra o HeraclitusDB sem precisar dele. Uma sessão de pesquisa que conserva a ordem em que as fontes foram abertas e as respostas foram produzidas já pratica, em escala doméstica, a distinção central deste livro: a resposta é uma projeção, a fonte é o registro, e o caminho entre as duas faz parte da evidência. Um resumo sem timeline é uma view sem watermark — pode estar certo, mas ninguém sabe até onde ele leu. Guardar o caminho não torna a resposta verdadeira; torna a resposta auditável, que é o máximo que uma ferramenta de pesquisa pode honestamente oferecer.

A crítica que o livro deve manter é a mesma do HeraclitusDB: "AI-first" não significa "AI-autorizado para tudo". O navegador facilita a vida quando reduz atrito sem retirar do usuário o controle. Um agente web que navega por você é uma ferramenta; um agente web que paga, autentica e confirma por você é uma transferência de responsabilidade disfarçada de conveniência. A fronteira desenhada no NeuralIA — agente limitado por etapas e política, ações sensíveis sob controle humano — é a versão de produto da regra do gateway: intenção não é autorização, e autorização genérica não cobre o ato concreto. Quem constrói um banco que exige aprovação vinculada a argumentos exatos não pode construir um navegador que clica em "confirmar" em nome do usuário. A coerência entre os projetos não está no código compartilhado. Está nas recusas compartilhadas.

Também aqui vale a separação de estados. O README descreve a versão e as capacidades; a descrição é a visão declarada do projeto, e cada capacidade deve ser lida conforme seu estado real de implementação e teste. O livro não transforma a página do repositório em certificação, nem a ambição AI-first em promessa de que a pesquisa ficou resolvida. O que o NeuralIA demonstra, como projeto existente, é uma direção: a superfície onde o usuário encontra a informação pode ser desenhada para conservar proveniência em vez de descartá-la. Se essa direção um dia se ligar às outras peças da família — a EVA como interface cognitiva, o HeraclitusDB como registro verificável — será por contratos e testes, não por afinidade de nomes. O capítulo 23 trata exatamente dessa fronteira entre direção e promessa.

> — Navegar diferente é navegar sem fonte? — perguntou EVA.
> — É o contrário: é saber, de cada página, de onde ela veio e o que ela não prova.
