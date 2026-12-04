# IMPLEMENTATION

指示書 v3.0（2026-12-05）の進み具合。

## Phase 0 — Audit（済）

### 現行のルート（20本）

```
/  /20_20_pr  /20_20_se  /company  /inquiry  /law-1  /ligula_id_pr
/news  /past-projects  /privacy-policy  /service  /service/event
/service/tarareba-board  /service/web  /spalie_ma  /studio
/terms-of-service  /thoughts  /works  /yume_liguee_net_pr
```

`/studio` は書き出しに含めていない（本番で 404）。

### 技術

| | いま | 指示書 §16 の推奨 |
| --- | --- | --- |
| Framework | Next.js 15.5.4 App Router | 同じ |
| 書き出し | `output: "export"` + `trailingSlash` | 記載なし |
| 3D | **素の Three.js 0.169** | React Three Fiber + drei |
| 動き | CSS（`animation-timeline: view()`） | GSAP + ScrollTrigger |
| 状態 | なし | Zustand |
| スタイル | **素の CSS（globals.css 1枚）** | Tailwind + CSS Modules |
| テスト | なし | Vitest + Playwright + axe-core |
| 配信 | **Xserver へ rsync** | Vercel 等 |

指示書 §16 は「既存の技術スタックを合理的な理由なくすべて置き換えないこと」とも言っている。
**いまの構成を土台にする。**理由は3つ。

1. 配信先を変えられない。`ligula.jp` の DNS とメールは Xserver にあり、
   `public_html` にサブドメイン8つのフォルダが同居している。Vercel へは移さない。
2. `output: "export"` なので `next.config.ts` の `redirects()` が効かない。
   **301 は `deploy/htaccess` に書く。**`Redirect permanent /ligula_search` の前例がある。
3. CSS 1枚で全14ページが成立していて、地のトークン（`.on-dark` / `.on-navy` / `.on-paper`）で
   章ごとに色が入れ替わる作りになっている。Tailwind へ移すと、この作りを作り直すことになる。

R3F と GSAP は、Phase 3 のキューブエンジンを作るときに改めて判断する。
いまの `SiteCube.tsx` は素の Three.js で、固定の Canvas 1枚・`data-scene` で場面を切り替える作り。
指示書 §10.8 の「Canvas は原則1つ」は既に満たしている。

### 画像

`web/public/img/works/` に6枚だけ。
`liguee-top` `yume-top` `board-monitor` `board-admin` `board-participant` `board-result`。
PROJECT CUBE の9ピースは埋まらない。`docs/COPY_REVIEW.md` の 4 を参照。

### Git

着手時点で未コミットの変更なし。`main` のみ。

---

## Phase 1 — Copy & Typography（着手。トップのヒーローまで）

### 入れたもの

| | 置き場所 |
| --- | --- |
| 指定コピーの構造化 | `web/content/copy/home.ts` |
| 見出し部品 | `web/components/typography/JapaneseHeading.tsx` |
| 見出しの CSS | `globals.css` の「日本語の見出し」の節 |

`JapaneseHeading` は見出しを**意味のまとまりの配列**で受け取る。
広い画面ではまとまり1つが1行、狭い画面ではまとまりとまとまりの**間**で折れる。
`nowrap` は使わない（§8.2 の禁止事項）。

### 直した不具合

**`.hero__h{ text-wrap:nowrap }` が入っていた。**指示書 §8.2 が名指しで禁じている作りで、
320px で見出しが画面からはみ出していた。

そのうえで、コピーを変えずに器と文字サイズで収めた（§8.3）。

| 直したもの | 前 | 後 | 理由 |
| --- | --- | --- | --- |
| `--t-5` の下限 | 2.6rem | 2.25rem | 320px で41.6px。7字が291px で、使える272px に入らず「組み合／わせは、」と語中で折れた |
| `--t-5` の上限 | 6.5rem | 6rem | 1920px で104px。7字が749px で、器704px に入らず2行に折れた |
| `.hero__say` の列 | 6列 | **8列** | 1024px で448px、1440px で630px しかなく、どちらも2行に折れた |
| `.hero__lead` | 制限なし | `max-width:38em` | 器を広げたぶん行が伸びる。§8.4 の「PCで30〜45字」に収める |

### 9つの幅で測った結果（§8.6）

| 幅 | 見出しの行数 | 横はみ出し |
| --- | --- | --- |
| 320 | 1 / 1 | 0 |
| 375 | 1 / 1 | 0 |
| 390 | 1 / 1 | 0 |
| 430 | 1 / 1 | 0 |
| 768 | 1 / 1 | 0 |
| 1024 | 1 / 1 | 0 |
| 1280 | 1 / 1 | 0 |
| 1440 | 1 / 1 | 0 |
| 1920 | 1 / 1 | 0 |

「1 / 1」は「組み合わせは、」「無限だ。」がそれぞれ1行に収まっていること。

### ヒーローの文言

指示書 §7 SCENE 01 のとおりに差し替えた。

- 本文: 「異なる可能性を組み合わせ、新しい価値と事業を生み出す。技術をつくり、事業を、共につくる会社です。」
  → 「人と技術。企業とアイデア。異なる可能性を組み合わせ、新しい価値を生み出す。」
- CTA: 「共創の相談をする」「事業を見る」→ 「Ligulaについて」「事業について」

**CTA の行き先は暫定。**指示書の `/about/` と `/business/` はまだ無いので、
できるまで `/company/` と `/service/` を指している。301 は `deploy/htaccess` に書く。

---

## まだ着手していないもの

| Phase | 中身 | 止まっている理由 |
| --- | --- | --- |
| 1 の残り | SCENE 02〜09 のコピー差し替え | **別のチャットが同じファイルを持っている**（下記） |
| 2 | 3D を外しても美しい静的構成 | 同上 |
| 3 | キューブエンジン（層回転・姿勢管理・面テクスチャ） | 同上 |
| 4 | 6面の情報構造とキューブ型ナビ | 同上 |
| 5 | PROJECT CUBE | 承認済み実績が4件（COPY_REVIEW 4） |
| 6 | 9シーンのスクロール連動 | Phase 3・4 のあと |
| 7–9 | レスポンシブ・検証・プレビュー | 上記のあと |

### 持ち場が重なっている

`SiteCube.tsx` と トップの SCENE 02〜10（`components/sections/` の9本）は、
**別のチャット `ligula-jp-scene-02-10` の持ち場**。
`maimai_os/CLAUDE.md` の「1チャット = 1フォルダ。同じフォルダを2本で開かない」に反する。

指示書の Phase 3〜6 はキューブエンジンの作り直しなので、ここが決まらないと進められない。
**どちらのチャットが持つかを今井さんが決める。**
