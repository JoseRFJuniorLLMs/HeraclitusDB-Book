# De C para Rust: a mudança que mudou o método


A passagem de C para Rust foi uma decisão de engenharia, não uma troca de moda. C permite controle direto e exige disciplina rigorosa com memória, ponteiros, concorrência e ciclo de vida. Rust oferece ownership, borrowing, lifetimes e verificações em compilação que tornam certas classes de erro mais difíceis de introduzir.

— Rust vai eliminar os bugs? — perguntou EVA.

— Não. Vai me obrigar a expressar melhor algumas regras e vai reduzir certas possibilidades de erro. Ainda posso desenhar uma arquitetura ruim.

— E vai cobrar o preço de aprender outro modelo mental.

— Melhor pagar esse preço conscientemente do que fingir que controle manual não tem custo.

A linguagem passou a fazer parte da arquitetura. Tipos, fronteiras de módulo, ownership e concorrência deixaram de ser detalhes posteriores e passaram a influenciar como o sistema era organizado. Quando o dono de um buffer é explícito no tipo, a pergunta “quem pode alterar isto enquanto outro lê?” deixa de depender de comentário bem-intencionado. Quando um erro é um valor que precisa ser tratado, o caminho de falha deixa de ser um rodapé. Nada disso impede um desenho ruim — impede, apenas, que certas classes de desenho ruim passem despercebidas até o plantão.

O repositório público atual documenta a linha Rust. O histórico consultado registra a publicação do código-fonte Rust em 13 de agosto de 2026, commit `bc65cec8`, e a publicação do repositório público em 13 de agosto, commit `33852d73`. Esses marcos documentam a linha pública; não reconstituem cada passo privado ou anterior da migração. O livro registra a fronteira do que sabe: o Git prova que a alteração foi registrada naquela data; o motivo, a hesitação e o custo de reaprender são interpretação do autor, e aparecem como tal.

Há uma consequência menos visível dessa escolha que só apareceria anos depois, na arquitetura v4: um workspace de quarenta e um membros em que fronteiras de crate são fronteiras de responsabilidade. O compilador não sabe o que é fonte canônica, mas sabe impedir que um índice importe o que não deveria, que um tipo atravesse uma fronteira sem ser declarado, que uma feature desligada deixe de compilar em silêncio. A disciplina que Portugal pediu ao modelo — separar comando de evento, referência de verdade — Rust ajudaria a pedir ao código: separar dono de leitor, erro de ausência, capacidade compilada de capacidade apenas desejada.

— Então a linguagem é parte da prova? — perguntou EVA.

— Não. É parte do método. Prova continua sendo teste, medição e reprodução. Rust só torna mais difícil mentir para mim mesmo sobre memória e concorrência. O resto continua sendo meu trabalho.
