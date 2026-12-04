# 承認待ちの素材

公開の許可が下りていないので、サイトから外して置いてある画像。
`web/public/` に置くと本番に出てしまうので、ここに避ける。

| ファイル | 中身 | いつ外したか | 戻す条件 |
| --- | --- | --- | --- |
| `n-match.webp` | N-Match の画面（入居者一覧と手元の画面） | 2026-12-05 | 今井さんが掲載の許可を取ったら。戻す先はキューブの札（`web/content/copy/cube.ts` の `PIECE_WORKS`）と実績ページ（`web/app/works/page.tsx`）の2か所 |

**本番のサーバーに残った写しは別に消すこと。**
送るしくみ（`deploy/push-to-xserver.sh`）は `--delete` を使っていないので、
手元から消しても向こうには残る。公開台帳は `maimai_os/ligula/web/publication-control.md`。
