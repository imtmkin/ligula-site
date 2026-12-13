# AGENTS.md — ligula.jp の共通ルール(Claude Code と Codex の両方が読む)

株式会社Ligula の自社サイト ligula.jp の正本。**Claude Code と OpenAI Codex が同じリポジトリを使い、交代時は同じフォルダ、並行時は別の作業フォルダで開発する。**
このファイルが両者に共通の決まり。Claude Code 固有のことは `CLAUDE.md`、見た目の決まりは `DESIGN.md`。

返答・コミットメッセージ・文書はすべて日本語。依頼者(今井)はエンジニアではないので、技術用語はかみ砕く。

## 0. このリポジトリは public

GitHub `imtmkin/ligula-site` は **public(誰でも読める)**。ここに書いたものは全部外に出る前提で扱う。

- 社内の判断・検討の記録、金額の交渉、顧客の連絡先や契約条件は**ここに書かない。**
- そういうものと、作業の引き継ぎ・タスク一覧は、**非公開の社内リポジトリ**の下に置いてある(次の節)。

## 1. 情報の置き場所

| ファイル | 中身 | 場所 |
| --- | --- | --- |
| `AGENTS.md` | 共通の開発ルール・技術構成・禁止事項(このファイル) | このリポジトリ |
| `CLAUDE.md` | Claude Code 固有の指示(このファイルを読み込むだけ+α) | このリポジトリ |
| `DESIGN.md` | デザイン方針・配色・UI のルール | このリポジトリ |
| **`HANDOVER.md`** | いまの開発状況・変更履歴・次の作業 | **`/Users/imaitomoki/work/maimai_os/ligula/web/ai/HANDOVER.md`**(非公開) |
| **`TASKS.md`** | 進行中・未着手・完了のタスク | **`/Users/imaitomoki/work/maimai_os/ligula/web/ai/TASKS.md`**(非公開) |
| 方針・決定の経緯・要確認 | `plan.md` ほか | `/Users/imaitomoki/work/maimai_os/ligula/web/`(非公開) |
| 料金の正本 | `pricing.md` | `/Users/imaitomoki/work/maimai_os/ligula/pricing.md`(非公開) |
| 実装メモ・文言レビュー・承認待ちの素材 | `IMPLEMENTATION.md` ほか | `/Users/imaitomoki/work/maimai_os/ligula/web/site-docs/`(非公開) |

`maimai_os` は今井の私的な司令室で、**このリポジトリとは別の git リポジトリ**。
引き継ぎの変更は社内側だけに残す。両リポジトリとも承認がない限り未コミットで終了する。

## 2. 技術構成

| | |
| --- | --- |
| サイトの正本 | `web/`。Next.js 15(App Router、`output: "export"` で静的書き出し)、React 19、TypeScript、three.js |
| 書き出し先 | `web/out/`(git には入れない。ビルドのたびに作り直す) |
| 文言・実績のデータ | `web/content/`(`projects.ts`、`copy/`) |
| 部品 | `web/components/`、3D は `web/lib/`(`cube.ts`、`cubeScene.ts`、`modularCube.ts`) |
| 見た目 | `web/app/globals.css`(色・文字・余白の変数は冒頭。詳細は `DESIGN.md`) |
| 配信 | **Xserver(`sv12775`)だけ。**`deploy/push-to-xserver.sh` が `web/out/` を rsync で送る |
| 転送設定 | `deploy/htaccess`(旧 URL の 301 転送。送るとき `.htaccess` に名前を変える) |
| 記録 | 実装メモ・情報設計・文言レビュー・承認待ちの素材は**非公開側** `/Users/imaitomoki/work/maimai_os/ligula/web/site-docs/`(2026-12-14 に移した)。もう使っていないものは `_archive/` |

**GitHub に push しても本番には出ない。**GitHub Actions も GitHub Pages も Netlify も使っていない(2026-12-05 に廃止)。
本番に出るのは、人が `deploy/push-to-xserver.sh --go` を走らせたときだけ。

### よく使うコマンド(リポジトリ直下から)

```
npm --prefix web ci                 # 依存を入れる(worktree を作った直後など)
npm --prefix web run dev            # 開発サーバー http://localhost:8791
npm --prefix web run typecheck      # 型の検査
npm --prefix web run build          # 静的書き出し → web/out/
sh tools/preflight.sh               # 本番に出す前の検査一式(型・ビルド・差分・下見)
```

- **`next build` は動いている開発サーバーを壊す。**ビルドする前に、同じフォルダの開発サーバーを止める。
- 自動テストは無い。確認は「型検査 + ビルド + ブラウザで見る」。

## 3. 禁止事項

1. **今井の承認なしに本番へ出さない。**`deploy/push-to-xserver.sh --go` は、今井がチャットで「出していい」と言ったときだけ。
   下見(`--go` なし)は何度走らせてもよい。
2. **パスワード・API キー・トークン・秘密鍵をリポジトリに入れない。**SSH 鍵は `~/.ssh/` に置く。`.env` 系はコミットしない。
3. **ほかの AI(またはほかのチャット)が途中まで書いた未コミットの変更を、無断で消さない。**
   `git checkout -- .`、`git restore .`、`git reset --hard`、`git clean`、`git stash` で他人の変更を巻き込まない。
   見覚えのない変更があったら、触らずに今井に聞く。
4. **`git add -A` / `git add .` を使わない。**自分が変えたファイルだけ `git add <パス>` で名前を挙げる。
5. **`git push --force` をしない。**履歴を書き換えない(`rebase` で公開済みのコミットを書き直さない)。
6. **`deploy/push-to-xserver.sh` に `--delete` を足さない。**本番の `public_html` にはサブドメインのフォルダが 11 個同居している。
7. **今回の依頼に無い機能・デザインの変更をしない。**ついでの「改善」はしない。気付いたことは TASKS.md に書いて今井に出す。
8. **社名は「株式会社Ligula」。**`LIGULA` は誤り。社名を含む要素に CSS の `text-transform:uppercase` を当てない。
9. `web/components/estimate/Estimate.tsx`(見積りの計算機)は**凍結中**。今井から解除の指示があるまで触らない。
   金額を変えるときは社内の `pricing.md` が先(サイトだけ直すとずれる)。
10. `web/out/` の HTML を手で直さない。直すのは `web/` の元のほう。
11. 公開しない素材(案件写真・社内資料・作業メモ)をここに置かない。置き場は社内の `maimai_os/ligula/web/_unused-assets/` と `site-docs/`。
    **コードのコメントにも、今井の発言の引用・顧客の評価・金額の交渉を書かない**(コメントも public で読める)。

## 4. 作業を始めるとき

1. 対象が公式サイトか確認し、この文書と関連資料を読む。現行は Next.js。旧 Python 版はアーカイブ。既存の TypeScript の型・部品・CSS 変数を再利用し、文言は既存のデータ配置と表記に合わせる。外観は DESIGN.md、経緯は必要な範囲で社内の plan.md を参照する。
2. 今開いている作業フォルダで次を実行する。本体と別の worktree を取り違えない。

```sh
git rev-parse --show-toplevel
git status --short --branch
git worktree list
git diff --stat
git diff --cached --stat
git -C ~/work/maimai_os status --short --branch -- ligula/web/ai
```

3. HANDOVER.md の現状と最新履歴、TASKS.md の担当と対象を読む。交代時は前任の編集停止を確認する。起動中の有無だけで判断しない。競合中・不明なら編集を始めず報告する。
4. 目的・対象ファイル・完了条件を明示し、担当とブランチを記録する（並行時は6章）。引き継いだ差分と自分の変更を区別する。必要なら接続可能なときに origin の最新状態を確認し、手元の記録と区別する。

## 5. 終了・交代と承認

- **サイト・社内台帳とも、コミット、push、マージ、本番反映はそれぞれ今井が対象を明示して承認した操作だけ行う。** 社内の一般的な終了時コミットの例外。作業依頼や他の操作の許可から推定しない。強制 push は禁止。リモート設定は変えない。
- 変更ファイルを確認し、実装変更は開発サーバー停止を確認して `sh tools/preflight.sh --local` とブラウザ確認を行う。文書だけなら参照先と記述の整合性を確認する。両リポジトリで対象の git status、git diff、git diff --cached、git diff --check と未追跡ファイルを確認する。
- 承認されたコミットは対象ファイルだけを指定し、既存のステージ済み変更を巻き込まない。日本語1行で記録する。push 前に送る全コミットを確認し、無関係な変更があれば止める。
- HANDOVER.md の現状を直し、履歴の先頭に日時（JST）・担当・ブランチ・実施内容・変更ファイル・未完了・エラー・検証結果・コミット・push・本番状況・次の一手を記録する。TASKS.md の状態も更新する。並行時は6章に従う。未解決点と本番反映の有無を含め、日本語で報告する。
- 利用制限の前や作業の節目にも記録する。急停止なら後任は停止確認後に未追跡・ステージ済みを含む差分から復元し、推定と確認済みを分ける。台帳に書けなければ更新文を返し、公開側に代替ファイルを置かない。

## 6. 並行作業

- 本体は1人だけが使う。追加担当は確認済みの基点から `git worktree add -b <AI名>/<作業名> <別の空きパス> <基点>` で分離する。例は `codex/news-list`、`claude/footer`。Codex デスクトップは指定の worktrees 配下で作成しチャットに関連付ける。未コミットの内容は引き継がれない。共有ルールも各作業先で最新版か確認する。
- 調整役1人だけが HANDOVER.md と TASKS.md を更新する。開始前に担当・対象・ブランチ・完了条件を登録する。対象が重なれば順番に行う。追加担当は非公開の台帳と同じ場所の専用メモ（例 `codex-news-list.md`）だけを更新し、調整役が節目に集約する。担当交代時もこのメモを読む。
- 別フォルダでは必要に応じて `npm --prefix web ci`。本体の8791と重ならないよう、別側は例として `cd web && npx next dev -p 8792`。本体での統合は担当者が承認後に行い、競合は双方の意図を確認する。作業フォルダやブランチを自動削除しない。
- 本番へは統合・再検証した本体の main からのみ送る。

## 7. 本番に出すとき(今井の承認が必須)

1. `main` に必要な変更が全部入っていて、未コミットの変更が無いことを確かめる。
2. `sh tools/preflight.sh` を走らせる(型検査 → ビルド → 前回からの差分 → 本番への下見)。
3. 下見の結果(変わるファイルの一覧)と、ブラウザで見た結果を今井に見せる。
4. **今井が「出していい」と言ったら**、`sh deploy/push-to-xserver.sh --go`。
5. 本番の URL を開いて、変えたところが出ていることを確かめる。
6. HANDOVER の変更履歴に「本番反映」と書く。GitHub への push も今井の指示があれば行う(`git push origin main`)。

**出す前に本番を開いて、いまの状態を確かめる。**記録より本番のほうが新しいことがある。
