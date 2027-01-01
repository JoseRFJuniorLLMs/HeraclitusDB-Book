# A árvore que prova apenas o que promete


Hashes e árvores de Merkle ajudam a verificar integridade e inclusão. Assinaturas podem associar declarações a chaves. Carimbos de tempo podem acrescentar evidência temporal. Mas nenhum mecanismo isolado resolve a verdade do mundo.

Um hash não prova autoria. Uma prova de inclusão não prova completude. Uma assinatura não prova que o conteúdo assinado é verdadeiro. Um carimbo de tempo depende de protocolo, autoridade e validação.

— Então não podemos chamar isso de prova? — perguntou EVA.

— Podemos, desde que digamos prova de quê.

A palavra “prova” precisa vir acompanhada da pergunta que responde, das premissas, da raiz de confiança e do procedimento de verificação.

Recalcular um hash e encontrar o mesmo valor prova pouco se a referência veio do mesmo pacote que se quer questionar. Quem troca o arquivo pode trocar o pacote. A árvore de Merkle organiza identidades de muitos registros e produz provas de inclusão pequenas; a raiz, porém, precisa vir de uma referência confiável — outro sistema, uma assinatura, um procedimento de publicação com premissas conhecidas. Se o mesmo adversário substituir conjunto e raiz, entrega outro conjunto perfeitamente consistente. A conta confere; a pergunta histórica continua aberta.

No HRKL v6 as regras são explícitas e não são as de um exemplo genérico: domínios distintos para folha, nó e raiz; folha derivada do hash canônico do registro; nó combinando esquerdo e direito com o seu prefixo; raiz final incorporando a contagem de folhas. O último nó de um nível ímpar é **promovido**, não duplicado. Um verificador que duplica a última folha não confere a mesma árvore, mesmo usando o mesmo algoritmo de hash: algoritmo igual não compensa regras diferentes, e a diferença pequena no desenho vira diferença completa no resultado. O acumulador processa em fluxo, sem manter todas as folhas em memória — o que não gera automaticamente qualquer pacote de evidências ou política de exportação.

A prova de inclusão carrega os irmãos do caminho, a posição e as regras; o caminho cresce com o logaritmo do número de folhas, mas “prova pequena” descreve crescimento, não um tamanho universal de bytes. E o alcance é delimitado: inclusão na raiz fornecida não diz se houve revogação posterior, se a aprovação era a última, se a retificação foi considerada ou se a exportação reuniu tudo. Uma prova válida da aprovação com a revogação fora da apresentação é o engano da ficha atual em versão criptográfica.

Verificar localmente começa por versões: codec canônico, regras da árvore, comprimentos e limites validados antes de processar, contagem e posição conferidas, identidades recalculadas, comparação com a raiz confiável. Um campo “verificado” dentro do pacote é declaração do produtor; tela offline que só repete a palavra recebida não fez verificação independente. O adjetivo precisa corresponder a uma operação.

Resultados negativos também pedem precisão: verificação que falha pode ser conteúdo alterado, prova errada, raiz errada, codec incompatível ou erro do verificador. Indica que a combinação não satisfaz o contrato; não demonstra ataque nem distribui etiquetas de “hardware” e “fraude”. E o positivo proporcional diz exatamente isto: o conteúdo apresentado produz esta identidade, incluída nesta raiz, sob este contrato. Não diz que o documento é verdadeiro, que a aprovação é legítima ou que nada foi omitido.

Na v4, essa tese ganhou inventário: comprovante por registro conferível fora do banco, estado assinado, árvore no padrão RFC 9162, auditor externo que guarda o último estado assinado e compara históricos, carimbos RFC 3161 com âncoras instaladas pelo operador — nenhuma vem pronta. Isso não muda a tese; muda o que já existe para sustentá-la, e cada mecanismo entra com o seu limite: assinatura é da base, não de quem gravou; carimbo depende da autoridade escolhida; âncora institucional real é qualificação do operador, não capacidade que o livro possa declarar pronta. A árvore prova apenas o que promete. O resto é trabalho de quem verifica.
