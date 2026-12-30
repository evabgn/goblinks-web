#!/usr/bin/env bash
# Reconstruit docs/ à partir du code. Demande Node, Python 3 (avec Pillow) et ffmpeg.
set -e
cd "$(dirname "$0")/.."
npm install --legacy-peer-deps --ignore-scripts
# Le jeu garde sa navigation en mémoire au lieu de changer l'adresse de la page.
R=node_modules/expo-router/build
sed -i.bak 's/window\.location/globalThis.__goLoc/g; s/const { location } = window;/const location = globalThis.__goLoc;/; s/window\.history/globalThis.__goHist/g; s/: location\.hash;/: globalThis.__goLoc.hash;/' $R/fork/createMemoryHistory.js $R/fork/useLinking.js $R/link/linking.js $R/ExpoRoot.js
rm -rf dist
npx expo export --clear --platform web --output-dir dist
python3 scripts/assembler.py
touch docs/.nojekyll
