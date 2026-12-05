# Xserver へ出す（DNS を触らない方法）

ligula.jp のネームサーバーも A レコードも**触らずに**、いまのサーバーの中身だけを
WordPress から静的サイトへ差し替える手順。**メールの危険はゼロ。**

| | |
| --- | --- |
| サーバー | `sv12775.xserver.jp`（183.181.96.136） |
| 置き場所 | `/home/<アカウント>/ligula.jp/public_html` |
| 送る中身 | `web/out/` の全部 ＋ `deploy/htaccess` を `.htaccess` として |

**パスワードはこのリポジトリに書かない。**公開リポジトリなので、鍵もここには置かない。

## 1回だけの準備

### SSH を ON にする

サーバーパネル → **SSH設定** → 「ONにする」。

### 鍵を作って登録する

Mac で（鍵は `~/.ssh` に置く。リポジトリには入れない）:

```
[ -f ~/.ssh/xserver_ligula ] || ssh-keygen -t ed25519 -f ~/.ssh/xserver_ligula -N "" -C "ligula-site deploy"; cat ~/.ssh/xserver_ligula.pub
```

出てきた1行をコピーして、サーバーパネル → SSH設定 → **公開鍵登録・設定** に貼る。

### つながるか試す

```
ssh -p 10022 <アカウント>@sv12775.xserver.jp -i ~/.ssh/xserver_ligula
```

アカウント名はサーバーパネルの「FTPアカウント設定」で確認できる（初期ドメイン `xs314724` と同じはず）。

## 出すとき

**先に書き出す。** `web/out/` を送るので、ここが古いと古いものが出る。

```
cd web && npx next build
```

そのうえで、リポジトリの直下から:

```
sh deploy/push-to-xserver.sh        # 下見。何が変わるか出るだけ
sh deploy/push-to-xserver.sh --go   # 実際に送る
```

- アカウント名や置き場所が違うときは、`XS_USER=... XS_DOCROOT=... sh deploy/push-to-xserver.sh` のように渡す。
- **送り先に WordPress が残っていると、スクリプトは止まる。**`index.php` が残っていると
  そちらが先に表示され、送った静的サイトが出ないため。
  先にバックアップを取り、WordPress を `public_html` の外へ移すこと。
- `--delete` は使っていない。`public_html` にサブドメインのフォルダが同居しているため、
  **あちらにしか無いファイルは消えない。**

## WordPress の退避（最初の1回）

**消さない。外へ出すだけ。**戻せるようにしておく。

1. サーバーパネル → **バックアップ** で、ファイルとデータベースの両方を取る。
   （自動バックアップからの復元は有料のことがある。**手元にも落としておく。**）
2. SSH で、`public_html` の中身を一段上の退避フォルダへ移す。
3. 静的サイトを送る。

**`doc.ligula.jp` は別のフォルダなので触らない。**`liguee.net` も別。

## GitHub Pages はやめた（2026-12-05）

ワークフロー（`.github/workflows/pages.yml`）を消し、GitHub 側の Pages 設定も切った。
**ligula.jp の DNS は Xserver を向いていて、GitHub Pages は一度も本番になっていない。**
配信の経路は、このスクリプト1本だけになった。

もう一度 GitHub Pages を使うなら、ワークフローを git の履歴から戻し、
DNS を GitHub の4本（185.199.108〜111.153）に向ける。
**そのときは先に MX を直すこと**（社内の台帳 `mail-migration.md` 参照）。
