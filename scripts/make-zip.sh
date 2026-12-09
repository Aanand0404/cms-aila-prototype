#!/usr/bin/env bash
# Builds the project zip (source only, no node_modules, .next or out) at cms-aila-prototype.zip
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f cms-aila-prototype.zip
zip -rq cms-aila-prototype.zip . \
  -x "node_modules/*" ".next/*" "out/*" ".git/*" ".env*" "*.tsbuildinfo" "cms-aila-prototype.zip"
echo "Created cms-aila-prototype.zip"
