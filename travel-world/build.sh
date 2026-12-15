#!/bin/sh
set -eu
node_modules/.bin/esbuild main.js --bundle --minify --outfile=public/travel.js
