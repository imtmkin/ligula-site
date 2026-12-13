#!/bin/sh
# 本番に出す前の検査一式。何も送らない(送るのは deploy/push-to-xserver.sh --go だけ)。
#
#   sh tools/preflight.sh            … git の状態 → 型検査 → ビルド → 本番への下見(dry-run)
#   sh tools/preflight.sh --local    … 本番への下見を飛ばす(サーバーにつながない)
#
# Claude Code と Codex のどちらが走らせてもよい。結果は今井に見せてから --go する。

set -eu

ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"

step() { printf '\n== %s\n' "$1"; }

step "1. git の状態"
BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "ブランチ: $BRANCH"
[ "$BRANCH" = "main" ] || echo "注意: main ではない。本番に出すのは main からだけ。"
if [ -n "$(git status --porcelain)" ]; then
  echo "注意: 未コミットの変更がある(ほかの AI の作業中のものかもしれない。消さないこと):"
  git status --short
fi
git fetch --quiet origin 2>/dev/null || echo "注意: origin に届かなかった(オフライン?)"
AHEAD=$(git rev-list --count origin/main..HEAD 2>/dev/null || echo "?")
BEHIND=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo "?")
echo "origin/main より 先行 $AHEAD / 遅れ $BEHIND コミット"

step "2. 開発サーバーが動いていないか(next build は動いている開発サーバーを壊す)"
if lsof -nP -iTCP:8791 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "止めました: ポート 8791 で開発サーバーが動いている。止めてからもう一度。"
  exit 1
fi
echo "なし"

step "3. 型検査"
npm --prefix web run --silent typecheck
echo "通過"

step "4. ビルド(web/out/ を作り直す)"
npm --prefix web run --silent build
echo "通過"

step "5. 社名の表記(LIGULA が書き出しに混ざっていないか)"
if grep -rl 'LIGULA' web/out --include='*.html' >/dev/null 2>&1; then
  echo "注意: LIGULA を含むページ:"; grep -rl 'LIGULA' web/out --include='*.html'
else
  echo "0件"
fi

step "6. 前回の本番反映からの差分(コミット単位)"
echo "直近のコミット:"; git log --oneline -8

if [ "${1:-}" = "--local" ]; then
  printf '\n(--local なので本番への下見は飛ばした)\n'
  exit 0
fi

step "7. 本番への下見(送らない。変わるファイルが並ぶだけ)"
sh deploy/push-to-xserver.sh

printf '\n検査おわり。今井の承認を取ってから: sh deploy/push-to-xserver.sh --go\n'
