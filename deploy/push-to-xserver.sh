#!/bin/sh
# ligula.jp（Xserver）へ web/out/ の中身を送る。
#
#   sh deploy/push-to-xserver.sh            … 何が変わるか見るだけ（送らない）
#   sh deploy/push-to-xserver.sh --go       … 実際に送る
#
# 前提: Xserver のサーバーパネルで SSH を ON にし、公開鍵を登録してあること。
# パスワードはこのファイルにも、このリポジトリにも書かない。鍵は ~/.ssh に置く。

set -eu

HOST="${XS_HOST:-sv12775.xserver.jp}"
PORT="${XS_PORT:-10022}"
USER="${XS_USER:-xs314724}"
DOCROOT="${XS_DOCROOT:-/home/$USER/ligula.jp/public_html}"
KEY="${XS_KEY:-$HOME/.ssh/xserver_ligula}"

HERE=$(cd "$(dirname "$0")/.." && pwd)

# 送る中身。サイトの正本は web/（Next.js の output: "export"）なので、
# 送る前に必ず書き出す。
#   cd web && npx next build        … web/out/ を作り直す
# 2026-12-05 に既定を site/ から web/out に変えた。
# それまでは XS_SRC=web/out を付け忘れると、古い手書きサイトが本番に乗った。
# ほかの場所を送りたいときだけ XS_SRC で指す。
#   XS_SRC=別のフォルダ sh deploy/push-to-xserver.sh --go
# --delete は下で使っていないので、片方にしか無いファイルは消えない。
# 既存URLを壊さないための作りなので、ここを変えても壊れない。
SRC="$HERE/${XS_SRC:-web/out}/"

[ -d "$SRC" ] || { echo "送る中身が見つからない: $SRC（先に cd web && npx next build）"; exit 1; }
[ -f "$KEY" ] || { echo "鍵が見つからない: $KEY"; exit 1; }

# .htaccess は deploy/htaccess を名前を変えて送る
cp "$HERE/deploy/htaccess" "$SRC/.htaccess"

# 権限を揃える。手元が 600 のファイルがあると、そのまま送られて Web から読めず 403 になる。
# （2026-11-08 に logo.png がこれで表示されなかった）
# macOS の rsync は --chmod に対応していないので、送る前に手元で直す。
find "$SRC" -type d -exec chmod 755 {} +
find "$SRC" -type f -exec chmod 644 {} +

SSH="ssh -p $PORT -i $KEY"

DRY="--dry-run"
[ "${1:-}" = "--go" ] && DRY=""

# 安全装置: 本当に送るときだけ、送り先にまだ WordPress が残っていないか見る。
# WordPress の index.php が残っていると、そちらが先に表示されてしまう。
if [ -z "$DRY" ] && $SSH "$USER@$HOST" "ls $DOCROOT/wp-config.php" >/dev/null 2>&1; then
  echo "止めました。送り先にまだ WordPress があります: $DOCROOT"
  echo "先にバックアップを取り、WordPress を public_html の外へ移してから、もう一度。"
  echo "（サブドメインのフォルダ11個は消さないこと）"
  exit 1
fi

echo "送り先: $USER@$HOST:$DOCROOT"
[ -n "$DRY" ] && echo "（下見だけ。実際に送るには --go を付ける）"

# --delete は使わない。public_html にサブドメインのフォルダが11個同居しているため
# （2026-12-07 に数え直した。それまで「8つ」と書いていた）。
# 送るのは web/out/ の中身だけ。あちらにしか無いものには一切触らない。
# 公開しなくてよいリポジトリ用のファイルも送らない。
# --chmod は必須。手元のファイルが 600 だと、そのまま送られて Web から読めず 403 になる。
# （2026-11-08 に logo.png がこれで表示されなかった）
rsync -rlptz $DRY \
  --exclude '.DS_Store' \
  --exclude '.taste-skill/' \
  --exclude '*.ligula.jp/' \
  --exclude 'CNAME' \
  --exclude '_redirects' \
  --exclude 'README.md' \
  --exclude '_mock.html' \
  --exclude '_study.html' \
  --exclude '_fv.html' \
  --exclude 'studio/' \
  -e "$SSH" \
  "$SRC" "$USER@$HOST:$DOCROOT/"

rm -f "$SRC/.htaccess"
echo "おわり。"
