#!/usr/bin/env bash
# Deja listo un proyecto de videos. Uso: preparar.sh <carpeta>
# Si la carpeta ya tiene package.json, no toca sus archivos: solo instala lo que falte.
set -euo pipefail
destino="${1:?Uso: preparar.sh <carpeta>}"
base="$(cd "$(dirname "$0")/../assets/proyecto" && pwd)"
if [ ! -f "$destino/package.json" ]; then
  if [ -d "$destino" ] && [ -n "$(ls -A "$destino")" ]; then echo "La carpeta $destino no está vacía. Elige otra." >&2; exit 1; fi
  mkdir -p "$destino"
  cp -R "$base/." "$destino/"
  mv "$destino/gitignore.txt" "$destino/.gitignore"
fi
cd "$destino"
mkdir -p material public publicaciones salida referencias
npm install --no-fund --no-audit
[ -d .venv ] || python3 -m venv .venv
.venv/bin/python -m pip install -q -r requirements.txt numpy
echo "Proyecto listo en $(pwd)"
