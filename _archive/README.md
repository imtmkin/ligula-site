# _archive — もう動いていないもの

**ここにあるものは、どこからも使われていない。** 配信にも、ビルドにも関わらない。
消さずに置いてあるのは、文面と画像を読み返したいことがあるため。

2026-12-05 に畳んだ。それまで、同じリポジトリの中に**サイトの正本が2つ**あった。

| | 中身 | なぜ畳んだか |
| --- | --- | --- |
| `site/` | 2026-11 までの手書きの静的サイト | サイトの正本は `web/`（Next.js）に移った。最後の中身の変更は 2026-12-04 |
| `build/` | `site/` の HTML を書き出す Python | 書き出し先の `site/` を使わなくなった |
| `netlify.toml` | Netlify の配信設定（`publish = "site"`） | Netlify では配信していない。本番は Xserver |

同じ日に、GitHub Pages のワークフロー（`.github/workflows/pages.yml`）も消し、
GitHub 側の Pages 設定も切った。**ligula.jp の DNS は Xserver を向いていて、
GitHub Pages は一度も本番になっていない。**消しても表に出ているサイトは変わらない。

## 戻すとき

git の履歴に全部残っているので、フォルダごと戻せる。

```bash
git mv _archive/site site
```

ただし **`site/` を本番に戻すなら、`deploy/push-to-xserver.sh` の `XS_SRC` も指し直す。**
既定は `web/out` になっている。

## ここの README に書いてあることは、もう正しくない

`site/README.md` の「ここが正。」と `build/README.md` の「手で書かない」は、
畳む前の話。いまのサイトの直し方は、リポジトリの直下の `README.md` にある。
