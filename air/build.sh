#!/bin/sh
set -eu
cd "$(dirname "$0")"
../travel-world/node_modules/.bin/esbuild index.mjs --bundle --minify --outfile=../js/world.js
