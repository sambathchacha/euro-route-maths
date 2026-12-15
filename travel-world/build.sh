#!/bin/sh
set -eu
node_modules/.bin/esbuild main.js --bundle --minify --global-name=TravelWorld --outfile=public/travel.js
