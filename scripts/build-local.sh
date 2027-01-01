#!/usr/bin/env bash
# Edição de conferência quando o Docker da editora (Tubaina2/GitBook) não está
# disponível: Pandoc + WeasyPrint, mesma correção de CSS do EPUB e mesmo
# EPUBCheck 4.2.5 como gate do padrão Casa do Código. NÃO é a composição
# oficial da editora.
set -euo pipefail
PANDOC=${PANDOC:-pandoc}
WEASY=${WEASY:-weasyprint}
JAVA=${JAVA:-java}
EPUBCHECK=${EPUBCHECK:-epubcheck-4.2.5/epubcheck.jar}
mkdir -p artifacts
FILES="intro/00-isbn.md intro/01-prefacio.md intro/02-prologo.md $(ls cap*.md) apendice-a.md apendice-b.md apendice-c.md apendice-d.md"
TITLE=$(grep '^TITLE=' book.properties | cut -d'"' -f2)
AUTHOR=$(grep '^AUTHOR=' book.properties | cut -d'"' -f2)
$PANDOC $FILES -f gfm -t epub3 --toc --toc-depth=2 \
  --metadata title="$TITLE" --metadata author="$AUTHOR" \
  --metadata publisher="Casa do Código" --metadata lang=pt-BR \
  --css=styles/pdf.css -o artifacts/book.epub
# Correção de CSS do EPUB (padrão da editora: remover overflow:hidden)
tmp=$(mktemp -d)
unzip -qo artifacts/book.epub -d "$tmp/epub"
css=$(find "$tmp/epub" -name '*.css' | head -5)
for f in $css; do sed -i '/overflow: hidden;/d' "$f"; done
rm -f artifacts/book.epub
(cd "$tmp/epub" && zip -0 -q -X "$OLDPWD/artifacts/book.epub" mimetype && zip -q -r -X "$OLDPWD/artifacts/book.epub" . -x mimetype)
# EPUBCheck como gate
$JAVA -jar "$EPUBCHECK" artifacts/book.epub
# PDF de conferência via HTML + WeasyPrint
$PANDOC $FILES -f gfm -t html5 --standalone --toc --toc-depth=2 \
  --metadata title="$TITLE" --metadata author="$AUTHOR" --metadata lang=pt-BR \
  -o artifacts/book.html
$WEASY artifacts/book.html artifacts/book.pdf
sha256sum artifacts/book.pdf artifacts/book.epub > artifacts/SHA256SUMS.txt
ls -lh artifacts/
