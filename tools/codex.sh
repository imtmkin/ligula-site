#!/bin/sh
# Codex をこのリポジトリで起動する。
#
#   sh tools/codex.sh               … 対話で始める
#   sh tools/codex.sh "続きをやって"  … 最初の指示つきで始める
#   sh tools/codex.sh resume --last … 前回の Codex の会話の続き
#
# 引き継ぎ(HANDOVER.md / TASKS.md)はリポジトリの外(非公開の maimai_os)にあるので、
# そのフォルダも書き込めるように --add-dir で渡す。

set -eu

ROOT=$(cd "$(dirname "$0")/.." && pwd)
AI_DIR="/Users/imaitomoki/work/maimai_os/ligula/web/ai"

command -v codex >/dev/null 2>&1 || { echo "codex が見つからない。npm install -g @openai/codex"; exit 1; }
[ -d "$AI_DIR" ] || { echo "引き継ぎのフォルダが見つからない: $AI_DIR"; exit 1; }

exec codex -C "$ROOT" --add-dir "$AI_DIR" "$@"
