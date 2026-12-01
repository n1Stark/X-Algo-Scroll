#!/bin/sh
# Builds dist/x-vibe-scroll-{firefox,chromium}.zip and copies them to the repo
# root as x-vibe-scroll-<version>-*.zip (replacing older root zips).
# Needs icons/icon-{16,48,128}.png (rendered from icons/*.svg; see docs/TECHNICAL.md).
set -eu
cd "$(dirname "$0")/.."
v=$(sed -n 's/^\/\/ @version *//p' x-vibe-scroll.user.js)
grep -q "const VERSION = '$v'" x-vibe-scroll.user.js
grep -q "\"version\": \"$v\"" manifest.json
grep -q "\"version\": \"$v\"" chromium/manifest.json
# content.js is the userscript without its metadata block
awk 'f{print} /==\/UserScript==/{f=1}' x-vibe-scroll.user.js | sed '1{/^$/d}' > content.js
files="content.js LICENSE icons/icon-16.png icons/icon-48.png icons/icon-128.png party/common.js party/background.js party/bridge.js party/panel.html party/panel.css party/panel.js"
tmp=$(mktemp -d)
for b in firefox chromium; do
  mkdir -p "$tmp/$b"
  for f in $files; do mkdir -p "$tmp/$b/$(dirname "$f")"; cp "$f" "$tmp/$b/$f"; done
  if [ $b = firefox ]; then cp manifest.json "$tmp/$b/"; else cp chromium/manifest.json "$tmp/$b/"; fi
  rm -f "dist/x-vibe-scroll-$b.zip"
  (cd "$tmp/$b" && zip -qrX "$OLDPWD/dist/x-vibe-scroll-$b.zip" .)
done
rm -f x-vibe-scroll-*-firefox.zip x-vibe-scroll-*-chromium.zip
cp dist/x-vibe-scroll-firefox.zip "x-vibe-scroll-$v-firefox.zip"
cp dist/x-vibe-scroll-chromium.zip "x-vibe-scroll-$v-chromium.zip"
echo "built $v"
[ -n "${KEEP:-}" ] && echo "$tmp" || rm -rf "$tmp"
