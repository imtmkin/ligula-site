# ligula-site

株式会社Ligula の自社サイト ligula.jp の中身。**ここが正本。**

2026-11-08 に社内の作業用リポジトリから切り出した。
お知らせの管理画面をあとで足すには、サイトがリポジトリそのものである必要があるため。

**配信は Xserver だけ。** `deploy/push-to-xserver.sh` が `web/out/` を rsync で送る。
GitHub Pages と Netlify は 2026-12-05 にやめた（経緯は `_archive/README.md`）。
**push では本番に出ない。**出すのは下のコマンドを自分で走らせたときだけ。

## AI で作業するとき

Claude Code と Codex を併用している。**先に `AGENTS.md`（共通ルール）を読む。**
Claude 固有のことは `CLAUDE.md`、見た目の決まりは `DESIGN.md`。
引き継ぎとタスク一覧は、社内の非公開リポジトリ側にある（場所は `AGENTS.md`）。

## 構成

| | |
| --- | --- |
| `web/` | **サイトの正本。**Next.js（App Router、`output: "export"`）。書き出し先は `web/out/` |
| `deploy/` | Xserver へ送るスクリプトと `.htaccess`（旧 URL の301転送を持っている） |
| `tools/` | `extract-copy.py`。書き出した全ページから画面に出る文言だけを1枚に抜く |
| `_archive/` | もう動いていないもの（2026-11 までの手書きサイト、その生成スクリプト、Netlify 設定） |

## 直し方

```
npm --prefix web run dev
```

ローカルは http://localhost:8791（Claude Code のプレビューは `.claude/launch.json` の `ligula-next`）。

出すときは、**書き出してから送る**。

```
cd web && npx next build
```

```
cd /Users/imaitomoki/work/ligula-site && XS_SRC=web/out sh deploy/push-to-xserver.sh --go
```

`XS_SRC` は既定が `web/out` なので省いてもよい。手順の詳細は `deploy/README.md`。

公開前は Taste Skill の `inspect.mjs` を **`web/out/` の中から**走らせる（cwd が HTTP ルートになるため）。

## 台帳はここには無い

実装メモ・情報設計・文言レビュー・承認待ちの素材も、2026-12-14 に社内の `maimai_os/ligula/web/site-docs/` へ移した(public に置けない中身だったため)。

方針・要確認・料金の正本・クレドは、社内の別リポジトリにある。**このリポジトリは public。**

**見積りの `web/components/estimate/Estimate.tsx` の `RATE` は、社内の料金台帳
（`maimai_os/ligula/pricing.md`）と同じ数字でなければならない。**
片方だけ直すとずれる。金額を変えるときは、必ず台帳のほうから。

## 入れてはいけないもの

- 顧客の連絡先・契約条件・見積額。
- パスワード、API キー、トークン。
- 公開対象から外した案件写真（社内の別リポジトリに置いてある）。
- 社内の判断や検討の記録。**ここは public なので、外に出してよいものだけ。**
