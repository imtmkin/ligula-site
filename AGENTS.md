# AGENTS.md — ligula.jp の共通ルール(Claude Code と Codex の両方が読む)

株式会社Ligula の自社サイト ligula.jp の正本。**Claude Code と OpenAI Codex が同じこのフォルダで交代・並行して作業する。**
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
HANDOVER と TASKS を書き換えたら、**`maimai_os` 側でコミットする**(手順は 5 章)。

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

## 4. 作業を始めるとき(毎回)

```
git -C /Users/imaitomoki/work/ligula-site status --short --branch
git -C /Users/imaitomoki/work/ligula-site worktree list
git -C /Users/imaitomoki/work/ligula-site fetch && git -C /Users/imaitomoki/work/ligula-site log --oneline -5 origin/main
```

1. 上の3つで、**今いるブランチ・未コミットの変更・ほかの worktree** を確かめる。
   未コミットの変更が自分のものでなければ、それはほかの AI の作業中のもの。**触らない**(3章の3)。
2. **`HANDOVER.md` を読む**(「いまの状態」と、変更履歴の先頭数件)。
3. **`TASKS.md` を読み**、これからやるタスクを「進行中」に移し、担当(Claude / Codex)とブランチを書く。
4. 話題に当たる方針を読む(デザインなら `DESIGN.md`、経緯なら社内の `plan.md`)。

## 5. 作業を終えるとき(毎回)

1. 型検査とビルドを通す(`npm --prefix web run typecheck`、`npm --prefix web run build`)。
2. 自分の変更だけをコミットする(`git add <パス>`、メッセージは日本語1行。例「ligula: 会社概要の住所の表記を揃えた」)。
3. **`HANDOVER.md` を更新する。**「いまの状態」を直し、変更履歴の**先頭に1件**足す(日付・誰が・ブランチ・何をした・残り)。
4. **`TASKS.md` を更新する。**終わったものは「完了」へ、新しく見つかったものは「未着手」へ。
5. HANDOVER と TASKS は `maimai_os` 側でコミットする(この2ファイルだけを名前で挙げる):

```
git -C /Users/imaitomoki/work/maimai_os add ligula/web/ai/HANDOVER.md ligula/web/ai/TASKS.md
git -C /Users/imaitomoki/work/maimai_os commit -m "ligula: サイトの引き継ぎを更新(<何をしたか>)"
```

6. **push と本番反映はしない。**どちらも今井の指示があったときだけ。

途中で止まる(利用制限・時間切れ)ときも、できる範囲で 3〜5 をやる。
書けないまま止まったら、次に入った AI が `git status` と `git diff` から状態を復元し、HANDOVER に書き足す。

## 6. 並行して作業するとき

**同じフォルダで2つの AI を同時に動かさない。**同じファイルを2つが書くと、後から保存したほうが先の変更を黙って消す。

- 本体のフォルダ `/Users/imaitomoki/work/ligula-site`(`main`)は **1つの AI だけ**が使う。
- 2つ目以降は **git worktree** で別フォルダ・別ブランチを作って、そちらで作業する:

```
cd /Users/imaitomoki/work/ligula-site
git worktree add /Users/imaitomoki/work/ligula-site-worktrees/<作業名> -b <ai名>/<作業名>
npm --prefix /Users/imaitomoki/work/ligula-site-worktrees/<作業名>/web ci
```

- ブランチ名は `claude/<作業名>` または `codex/<作業名>`(例 `codex/news-list`)。
- worktree で開発サーバーを動かすときは**ポートを変える**:`cd web && npx next dev -p 8792`(本体は 8791)。
- **TASKS.md の「進行中」に担当とブランチを書いてから**始める。同じファイルを触るタスクを2つ同時に進めない。
- 終わったら本体(`main`)に取り込む。取り込みは本体のフォルダを持っている AI か今井が行う:

```
git -C /Users/imaitomoki/work/ligula-site merge --no-ff <ブランチ名>
git -C /Users/imaitomoki/work/ligula-site worktree remove /Users/imaitomoki/work/ligula-site-worktrees/<作業名>
git -C /Users/imaitomoki/work/ligula-site branch -d <ブランチ名>
```

- 衝突(コンフリクト)が出たら、どちらかの変更を勝手に捨てない。両方の意図を残して直すか、今井に聞く。
- **本番に出すのは、`main` に取り込んだあと、本体のフォルダからだけ。**worktree から送らない。

## 7. 本番に出すとき(今井の承認が必須)

1. `main` に必要な変更が全部入っていて、未コミットの変更が無いことを確かめる。
2. `sh tools/preflight.sh` を走らせる(型検査 → ビルド → 前回からの差分 → 本番への下見)。
3. 下見の結果(変わるファイルの一覧)と、ブラウザで見た結果を今井に見せる。
4. **今井が「出していい」と言ったら**、`sh deploy/push-to-xserver.sh --go`。
5. 本番の URL を開いて、変えたところが出ていることを確かめる。
6. HANDOVER の変更履歴に「本番反映」と書く。GitHub への push も今井の指示があれば行う(`git push origin main`)。

**出す前に本番を開いて、いまの状態を確かめる。**記録より本番のほうが新しいことがある。
