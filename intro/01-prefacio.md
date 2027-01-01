# Prefácio

## O homem, a máquina e o rio que não esquece
## Uma crônica de código, lugares, conflitos e futuros possíveis

**José R. F. Junior**
**Com EVA — a inteligência artificial que participa das decisões**

_Edição narrativa expandida — 1º de janeiro de 2027_


> “Torna-te quem tu és.” — Nietzsche, em tradução corrente de uma ideia central de sua obra.

> “A suprema arte da guerra é derrotar o inimigo sem lutar.” — formulação tradicional atribuída a Sun Tzu; traduções variam.

## Nota ao leitor — O que é real e o que foi reconstruído

Este livro mistura realidade técnica, memória autobiográfica e cenas literárias. O protagonista humano é sempre José R. F. Junior. A segunda voz é EVA, sua inteligência artificial. Não há equipe fictícia, colegas inventados, clientes imaginários nem personagens secundários que assumam a história. Os lugares são cenários reais da jornada; as conversas são reconstruções narrativas, não transcrições literais, salvo quando identificadas como tais.

Os repositórios públicos são a fonte para nomes de componentes, estado declarado, versões, commits e arquitetura. O histórico Git prova que uma alteração foi registrada; não prova automaticamente por que ela foi feita nem que todo o comportamento está correto. Por isso, o livro separa:

- **fato documentado:** consta do código, README, especificação, teste ou histórico;
- **interpretação do autor:** leitura sobre o sentido de uma decisão;
- **cena reconstruída:** diálogo literário que representa um conflito ou uma escolha;
- **projeto futuro:** direção desejada, ainda não apresentada como produto concluído.

As frases filosóficas são epígrafes, alusões ou paráfrases. Não atribuo citações inventadas a Heráclito, Nietzsche, Sun Tzu ou Dostoiévski. A filosofia inspira perguntas; não substitui teste, benchmark ou prova.

Uma referência atravessa esta edição. Quando o livro fala da arquitetura v4, fala da versão **4.1.0**, na linha principal identificada pelo commit `1d03d62` da `main`. Rastreabilidade da referência: a v4.1.0 nasceu na branch `v4/linux-only`, cujo head `983eba5` recebeu a tag `v4.1.0`; o PR #52 foi o veículo dos índices em disco e das correções da auditoria; `1d03d62` é o merge dessa mesma linha na `main` — mesmo conteúdo, mais o commit de merge. Quando este livro cita `1d03d62`, cita a `main` já com a 4.1.0 dentro. É contra essa referência — manifestos, código, testes escritos e medições relatadas com método — que as afirmações técnicas da Parte V devem ser lidas. Versões posteriores podem corrigir, remover ou acrescentar; este livro não finge conhecer o futuro. E quando um número aparece — vinte milhões de registros, memória entre 0,87 e 1,20 GB, cerca de quarenta e oito defeitos corrigidos — ele aparece com o ambiente e o limite que o tornam honesto. Número sem método é propaganda. Número com método é evidência, ainda que evidência local.

Também é preciso dizer o que este livro não faz. Ele não transforma presença no workspace em integração, especificação em implementação, teste escrito em teste executado, nem benchmark em promessa universal. Essa disciplina não é modéstia decorativa. É o assunto do banco aplicado ao próprio livro: declarar não é provar, e a frase mais forte é aquela que sabe onde termina.
