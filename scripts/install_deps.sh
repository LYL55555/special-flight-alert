#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
if [[ ! -x .venv/bin/python ]]; then "${PYTHON:-python3}" -m venv .venv; fi
.venv/bin/python -m pip install -r requirements.txt
echo 'Installed into .venv. Launch with ./scripts/run_demo.sh'
