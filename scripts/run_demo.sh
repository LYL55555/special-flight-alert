#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
if [[ -n "${PYTHON:-}" ]]; then exec "$PYTHON" run.py "$@"; fi
for py in .venv/bin/python python3.12 python3.13 python3 python3.11 python3.10; do
  if "$py" -c 'import sys; sys.exit(sys.version_info < (3, 10))' 2>/dev/null; then
    exec "$py" run.py "$@"
  fi
done
echo 'Please install Python 3.10+ (3.12 recommended).' >&2
exit 1
