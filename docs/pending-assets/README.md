# 承認待ちの素材

公開の許可が下りていないので、サイトから外して置いてある画像。
`web/public/` に置くと本番に出てしまうので、ここに避ける。

| ファイル | 中身 | いつ外したか | 戻す条件 |
| --- | --- | --- | --- |
| `n-match.webp` | N-Match の画面（入居者一覧と手元の画面） | 2026-12-05 | 今井さんが掲載の許可を取ったら。`web/content/projects.ts` の `n-match` を `approved: true` にして、この画像を `web/public/img/works/` に戻し、`thumbnail` を書く |
| `hotta-top.webp` | ほった眼科のホームページ（先方の公開ページの写し） | 2026-12-05 | **先方に一言入れて可否をもらったら。**`web/public/img/works/` に戻して `web/content/projects.ts` の `hotta` に `thumbnail: { src: "/img/works/hotta-top.webp", w: 800, h: 537 }` を書く。**社名・改修を引き受けた事実・リンクは掲載可。**外したのは写しだけ |

**戻す先は `web/content/projects.ts` の1か所だけ。**トップのキューブも実績ページも
そこを読んでいるので、片方だけ戻ることはない。

**本番のサーバーに残った写しは別に消すこと。**
送るしくみ（`deploy/push-to-xserver.sh`）は `--delete` を使っていないので、
手元から消しても向こうには残る。公開台帳は `maimai_os/ligula/web/publication-control.md`。
