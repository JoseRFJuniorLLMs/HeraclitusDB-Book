# Revisão editorial — Voz narrativa e elenco

Data: 26 de outubro de 2026.

Base: branch `main` do repositório `JoseRFJuniorLLMs/HeraclitusDB-Book`, commit `a977c98e1062f289c29b37db7b01090d2065d439`. Referência de linguagem: `full_book.md` do livro NietzscheDB fornecido pelo autor, com 20 capítulos e aproximadamente 120 mil palavras.

## Objetivo

Aplicar uma nova passagem narrativa ao manuscrito de 31 capítulos e um laboratório complementar: imagens literárias de rio, testemunha e memória; cenas com cinco colegas; diálogos didáticos e transições mais humanas, mantendo o assunto específico de cada capítulo.

Elenco fixado pelo autor:

| Personagem | Função narrativa |
|---|---|
| Esmyke | Engenharia de sistemas e arquitetura |
| Velho Satanico | Administração de banco de dados e recuperação |
| Gotardo | Protocolo e atendimento |
| Fred motinha | Análise de sistemas e perguntas do leitor |
| Kleber Giordani | Segurança, auditoria e cadeia de evidências |

Dedicatória: Lais Electra, Coraline Ximenes e Elizabeth Bedoya.

## O que foi alterado nesta passagem

- Reescrita de todas as 32 aberturas de capítulos, com cenas adequadas a seus temas; todos os cinco integrantes aparecem ao longo de cada capítulo.
- Inserção de 32 fechos narrativos para ligar exercícios à reflexão final, antes das referências.
- Reescrita da abertura e da conclusão do prefácio; ajuste da dedicatória.
- 18 correções pontuais de concordância, referências pronominais, repetições e identificação de cenários temporais.
- Terminologia técnica, cautelas sobre simulação e limites das garantias foram preservadas no corpo dos capítulos.

O texto técnico intermediário foi **mantido como base**, e não reescrito frase por frase nesta passagem. A edição é uma revisão narrativa transversal completa, não uma nova verificação de implementação nem uma refundação do conteúdo técnico.

## Conferência estrutural

| Controle | Resultado |
|---|---|
| Capítulos revisados | 32 de 32 |
| Palavras nos capítulos antes | 84.973 |
| Palavras nos capítulos após | 85.713 |
| Alteração de títulos H1/H2/H3 | Nenhuma |
| Alteração em blocos de código | Nenhuma |
| Alteração em destinos de links | Nenhuma |
| Alteração em referências a imagens | Nenhuma |
| Nomes do elenco presentes em todos os capítulos | Sim |
| Dados sintéticos de `P-2026-001` | Mantidos |

A revisão de concordância evitou presumir relações pessoais dos cinco personagens e empregou descrições funcionais nos pontos potencialmente ambíguos. As cenas continuam fictícias.

## Pendências para fechar a edição

1. Revisão humana de estilo e de eventual preferência individual de gênero ou grafia dos apelidos.
2. Nova compilação de PDF e EPUB: os arquivos binários presentes na base `main` são da edição anterior a esta passagem.
3. Execução de testes do laboratório, validação de diagramação e conferência editorial das edições geradas. Estes passos não foram realizados nesta alteração de texto.
4. Nova auditoria técnica caso se queira atualizar os fatos de implementação além dos snapshots citados nos capítulos.

O arquivo `MANUSCRITO-INTEGRAL-REVISAO.md` é uma cópia de leitura gerada a partir dos componentes editoriais; as fontes de composição permanecem `intro/*.md` e `cap*.md`.
