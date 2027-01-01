#!/usr/bin/env bash
# Padrão Casa do Código, espelhando o NietzscheDB-Book: Tubaina2 + GitBook em
# Docker da editora, tema cdc-tema via book.properties, correção de CSS do
# EPUB e EPUBCheck 4.2.5 como gate. Endurecimentos documentados no plano de
# adaptação: set -euo pipefail e verificação dos patches com grep.
set -euo pipefail
mkdir -p artifacts
wget -q https://raw.githubusercontent.com/caelum/tubaina2/master/tubaina2.sh
sed -iE 's/mobi$/echo "não vou gerar mobi"/i' tubaina2.sh
grep -qi 'não vou gerar mobi' tubaina2.sh
THEME=$(grep '^THEME=' book.properties | cut -d= -f2)
sed -i "s/\"plugins\": \\[\"cdc\"\\]/\"styles\": {\"website\": \"styles\/pdf.css\", \"ebook\": \"styles\/pdf.css\", \"pdf\": \"styles\/pdf.css\"}, \"plugins\": [\"cdc\", \"$THEME\"]/" tubaina2.sh || true
wget -q https://github.com/w3c/epubcheck/releases/download/v4.2.5/epubcheck-4.2.5.zip
unzip -qo epubcheck-4.2.5.zip
bash tubaina2.sh "$(pwd)" --ebooks --dockerImage casadocodigo/gitbook:casadocodigo 2>>artifacts/error.log
cp .build/book.pdf .build/book.epub artifacts/
# Correção de CSS do EPUB (padrão da editora)
tmp=$(mktemp -d)
unzip -qo artifacts/book.epub stylesheet.css -d "$tmp" || true
if [ -f "$tmp/stylesheet.css" ]; then
  sed -i '/overflow: hidden;/d' "$tmp/stylesheet.css"
  (cd "$tmp" && zip -0 -q artifacts-css.zip stylesheet.css)
  zip -0 -q -j artifacts/book.epub "$tmp/stylesheet.css"
fi
# EPUBCheck como gate
java -jar ./epubcheck-4.2.5/epubcheck.jar artifacts/book.epub
sha256sum artifacts/book.pdf artifacts/book.epub > artifacts/SHA256SUMS.txt
