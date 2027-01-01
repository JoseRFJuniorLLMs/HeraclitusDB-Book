# HeraclitusDB — O homem, a máquina e o rio que não esquece

Livro reconstruído em 2027 sobre a base narrativa do manuscrito reescrito, com a parte técnica dos capítulos anteriores conferida contra o código real do HeraclitusDB **v4.1.0** (branch `v4/linux-only`, head `983eba5`, tag `v4.1.0`, mergeada na `main` em `1d03d62`; PR #52 foi o veículo dos índices em disco e das correções da auditoria).

São capítulos em partes, prólogo e epílogo, incluindo o capítulo das fichas dos 41 membros do workspace — sem apêndices e sem glossário: cada termo é explicado onde aparece. A voz é autor + EVA. Números provados aparecem com método e limites; funcionalidade planejada nunca é apresentada como implementada.

## Organização

- `intro/` — informações editoriais, prefácio e prólogo.
- `cap00.md` — o mapa do sistema, antes da Parte I.
- `cap01.md` a `cap27.md` — capítulos, título sem numeração manual (a diagramação numera); não há `cap28.md`.
- `cap29.md` — as geometrias e as linguagens, com exemplos.
- `cap30.md` — como o banco foi construído.
- `cap31.md` — cada peça, pelo nome: os 41 membros com função, dependências, testes, limites e exemplo.
- `cap32.md` — epílogo.
- `partes.json` — as 10 partes e seus capítulos, espelhando o `sumario.afc`.
- `cover.jpg` — capa.
- `book.properties` — metadados no padrão Casa do Código (`cdc-tema`).
- `sumario.afc` — sumário no formato simples do padrão da editora.
- `styles/pdf.css` — folha de estilos do padrão (tabela não parte entre páginas).
- `.jenkins/` — pipeline no padrão Casa do Código (Jenkins + Tubaina2 + EPUBCheck como gate), espelhando o NietzscheDB-Book.

## Build

O padrão oficial da editora é Jenkins + Tubaina2 (GitBook em Docker `casadocodigo/gitbook:casadocodigo`), com correção de CSS do EPUB e EPUBCheck 4.2.5 como gate — ver `.jenkins/build.sh`. Artefatos não são commitados no padrão; vivem arquivados no Jenkins e em release.

Quando o Docker da editora não está disponível, `scripts/build-local.sh` gera PDF/EPUB equivalentes para conferência (Pandoc + WeasyPrint), aplicando a mesma correção de CSS e o mesmo EPUBCheck como gate. Essa edição de conferência **não** é a composição oficial da Casa do Código: não certifica projeto gráfico, ficha catalográfica nem ISBN.
