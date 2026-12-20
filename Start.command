#!/bin/bash
cd "$(dirname "$0")" || exit 1
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/miniforge3/bin:/opt/homebrew/Caskroom/miniforge/base/bin"
exec bash scripts/run_demo.sh "$@"
