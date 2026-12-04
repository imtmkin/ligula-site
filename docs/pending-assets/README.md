# 承認待ちの素材

公開の許可が下りていないので、サイトから外して置いてある画像。
`web/public/` に置くと本番に出てしまうので、ここに避ける。

| ファイル | 中身 | いつ外したか | 戻す条件 |
| --- | --- | --- | --- |
| `n-match.webp` | N-Match の画面（入居者一覧と手元の画面） | 2026-12-05 | 今井さんが掲載の許可を取ったら。`web/content/projects.ts` の `n-match` を `approved: true` にして、この画像を `web/public/img/works/` に戻し、`thumbnail` を書く |
| `hotta-top.webp` | ほった眼科のホームページ（先方の公開ページの写し） | 2026-12-05 | **いまのところ戻さない。**写しの可否を確かめる前に、**案件ごと出さない判断になった**（今井さん「結構前の案件で、クオリティもそこそこ」）。気が変わったら `web/content/projects.ts` の `hotta` を `approved: true` にして、この画像を `web/public/img/works/` に戻し `thumbnail` を書く |

**戻す先は `web/content/projects.ts` の1か所だけ。**トップのキューブも実績ページも
そこを読んでいるので、片方だけ戻ることはない。

**本番のサーバーに残った写しは別に消すこと。**
送るしくみ（`deploy/push-to-xserver.sh`）は `--delete` を使っていないので、
手元から消しても向こうには残る。公開台帳は `maimai_os/ligula/web/publication-control.md`。
