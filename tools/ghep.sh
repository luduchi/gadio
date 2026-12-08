#!/bin/bash
# Ghép src/*.js thành bridge.js
cd "$(dirname "$0")/.."
cat src/*.js > bridge.js
node --check bridge.js && echo "bridge.js: $(wc -l < bridge.js) dòng"
