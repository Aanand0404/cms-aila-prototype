#!/usr/bin/env bash
# Builds cms-aila-prototype.zip (source only: no node_modules, .next, out, .git or .env files).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f cms-aila-prototype.zip
python3 - <<'PY'
import os, zipfile
SKIP_DIRS = {"node_modules", ".next", "out", ".git"}
with zipfile.ZipFile("cms-aila-prototype.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if f.startswith(".env") or f.endswith(".tsbuildinfo") or f == "cms-aila-prototype.zip":
                continue
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, "."))
PY
echo "Created cms-aila-prototype.zip"
