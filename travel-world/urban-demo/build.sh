#!/bin/sh
# Démonstration V7.4 : un seul fichier ES (three inclus), aucune dépendance réseau hors de travel-world/library.
set -eu
cd "$(dirname "$0")"
../node_modules/.bin/esbuild demo.mjs --bundle --format=esm --minify --target=es2022 --outfile=demo.js
