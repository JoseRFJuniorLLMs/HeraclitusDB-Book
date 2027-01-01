# A recuperação tem que saber parar


Uma escrita interrompida na cauda do segmento ativo não é igual a corrupção no interior de um segmento selado. O sistema precisa distinguir os casos.

Em outubro, a auditoria recursiva levou a correções de escrita e recuperação. O commit `88ac0054` registra reversão de escrita parcial no escritor RAW; `afcc4ade` registra que uma falha de fsync no append deveria envenenar o motor v6; `a45ade8d` reforça que a verificação do log deve falhar diante de segmento selado corrompido.

— Por que não tentar seguir mesmo assim? — perguntou EVA.

— Porque continuar depois de perder a confiança pode transformar uma falha detectável em uma história falsa.

A recuperação não deve apagar a cicatriz para que o sistema pareça saudável. Deve preservar o que sabe, declarar o que não consegue provar e impedir que corrupção selada seja silenciosamente aceita.

Uma cauda incompleta e um histórico selado corrompido podem falhar na mesma verificação e não podem receber a mesma tesoura. Essa frase organiza toda a recuperação do HeraclitusDB. Abrir o servidor não basta se a recuperação apagar registros e produzir uma história aparentemente limpa: recalcular uma raiz depois de eliminar o problema faz desaparecer também a evidência do problema.

Antes da falha, a pergunta é o que foi prometido. Escrita atravessa buffers, chamadas de sistema, caches e dispositivo; confirmação de uma chamada não é persistência sob o contrato esperado, e sincronização de arquivo estabelece fronteira mais forte conforme sistema operacional, dispositivo e configuração. Sem registrar quais operações receberam sucesso e sob qual política, abrir o arquivo depois só comprova que ele abre. Um registro completo encontrado na recuperação pode não ter sido reconhecido ao cliente — conforme o contrato, isso pode ser válido. O teste compara invariantes e confirmações, não exige coincidência artificial entre último pedido enviado e último persistido.

Interrupções alcançam camadas diferentes e não são intercambiáveis: matar o processo mantém sistema operacional e caches, que podem continuar a escrever depois da morte da aplicação; reinício abrupto alcança outra camada; perda de energia atinge caches e hardware, e uma controladora com proteção pode preservar o que outra perderia. Injeção determinística — parar depois do cabeçalho, antes da sincronização, depois do temporário, antes do manifesto — modela aquelas interrupções, não “qualquer desastre”. Uma contagem única de reinícios bem-sucedidos esconde exatamente a diferença que se quer verificar: cada falha precisa de expectativa escrita antes do resultado.

No HRKL v6, o reparo da cauda ativa verifica primeiro se há fechamento que indique segmento selado — antes de varrer registros, porque corrupção no meio pode impedir a varredura de chegar ao fechamento. Só na condição legítima de cauda ativa é que identifica o ponto incompleto, ajusta o tamanho e sincroniza, preservando o prefixo aceito sem inventar os bytes que faltam. CRC inválido, sozinho, não autoriza truncamento: estado do arquivo, fechamento e catálogo participam da decisão. Um serviço que para diante de história selada corrompida e preserva os bytes não fracassou; um arquivo que abre depois de cortar tudo até “ficar bom” pode ser bem pior para a investigação.

Um teste de regressão guarda essa lição em código: uma versão anterior reparava segmentos antigos como se fossem ativos, cortava no ponto de corrupção e podia recalcular raiz sobre os sobreviventes. O teste altera um bit num segmento selado e espera recusa de abertura sem redução do arquivo — e, em par, mantém a recuperação legítima da cauda ativa. Ler um teste, executá-lo e generalizar o resultado são três passos com evidências diferentes; números de campanha sem comando, versão, ambiente e saídas não entram no livro como fato.

Diante de corrupção selada, o diagnóstico vem antes do reparo: proteger o arquivo, conservar representação sob procedimento controlado, calcular identidades, registrar localização, erros e estado do catálogo. Restauração registra qual geração foi usada e quais registros ficaram indisponíveis — a recuperação merece o seu próprio histórico operacional. E reabrir tem critérios por camada: log verificado para qual recorte, projeção aplicada até onde, escrita disponível sob qual política, busca ainda a reconstruir? Medir abertura do processo não mede reconstrução de índice. Cinquenta milissegundos de uma tarefa não são cinquenta milissegundos da outra.

A regra generalizou-se com os artefatos derivados em disco da v4: segmentos do índice de atributos com CRC próprio são recusados se inválidos e o índice reconstrói por replay; checkpoint de view corrompido é detectado antes de descodificar. Derivado recusa e reconstrói; canônico para e preserva. Com Linux-only, fsync e semântica de rename são contratos nomeáveis, não abstrações portáveis — e é sobre eles que a recuperação apoia o pé.
