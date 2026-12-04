#!/usr/bin/env python3
"""書き出された web/out の全ページから、画面に出る文言だけを1枚のHTMLに抜き出す。

今井さんが文言を考えるための下敷き。デザインは入れない。読む順に、
どの見出しの下にあるか・どの種類の要素かが分かるように並べるだけ。

注意が2つある。
1. Next.js の書き出した HTML には RSC のデータが <script> の中に丸ごと入っている。
   そのままだと同じ文が2回ずつ出るので、<script> と <style> と <template> は捨てる。
2. ヘッダーとフッターは14枚すべてに同じものが出る。毎ページ繰り返すと読めないので、
   最初に1回だけ「全ページ共通」としてまとめ、各ページからは外す。

使い方: python3 tools/extract-copy.py   （先に npx next build を済ませておく）
"""

from html.parser import HTMLParser
from pathlib import Path
import html as html_mod
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "web" / "out"
DEST = ROOT / "サイトの文言一覧.html"

DROP = {"script", "style", "template", "noscript", "svg", "canvas"}
# 文のまとまりとして扱う要素。これ以外のタグは中身をつなげるだけ。
BLOCK = {
    "h1", "h2", "h3", "h4", "p", "li", "dt", "dd", "figcaption",
    "button", "summary", "legend", "label", "th", "td", "blockquote",
}

# ページを出す順。サイトの導線の順に並べる。
ORDER = [
    ("", "トップ"),
    ("service", "サービス"),
    ("service/web", "サービス｜ホームページの開設・改修・運営"),
    ("service/event", "サービス｜イベント受付代行"),
    ("service/tarareba-board", "サービス｜イベントアンケートボード"),
    ("works", "ワークス"),
    ("past-projects", "これまでの事業"),
    ("thoughts", "ものの見方"),
    ("company", "会社概要"),
    ("news", "お知らせ"),
    ("inquiry", "お問い合わせ"),
    ("terms-of-service", "利用規約"),
    ("privacy-policy", "プライバシーポリシー"),
    ("law-1", "特定商取引法に基づく表記"),
    ("20_20_se", "お知らせ｜20_20 提供終了"),
    ("spalie_ma", "お知らせ｜Spalie 事業譲渡"),
    ("ligula_id_pr", "お知らせ｜Ligula ID"),
    ("yume_liguee_net_pr", "お知らせ｜夢を語る会ツール"),
]


class Collect(HTMLParser):
    """ブロック要素ごとに、中の文字をひとかたまりにして集める。"""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows: list[tuple[str, str, str]] = []   # (region, tag, text)
        self.skip = 0
        self.stack: list[str] = []
        self.buf: list[str] = []
        self.buf_tag = ""
        self.region = "本体"
        self.region_stack: list[str] = []

    # --- 置き場所（ヘッダー / 本体 / フッター）---
    def _region_for(self, tag, attrs):
        d = dict(attrs)
        cls = d.get("class", "")
        if tag == "header" or "hdr" in cls.split():
            return "ヘッダー"
        if tag == "footer" or "ftr" in cls.split():
            return "フッター"
        return None

    def handle_starttag(self, tag, attrs):
        if tag in DROP:
            self.skip += 1
            return
        if self.skip:
            return
        r = self._region_for(tag, attrs)
        if r:
            self.region_stack.append(self.region)
            self.region = r
            self.stack.append(f"__region__{tag}")
            return
        if tag in BLOCK:
            self._flush()
            self.buf_tag = tag
        self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in DROP:
            self.skip = max(0, self.skip - 1)
            return
        if self.skip:
            return
        if self.stack and self.stack[-1] == f"__region__{tag}":
            self._flush()
            self.stack.pop()
            if self.region_stack:
                self.region = self.region_stack.pop()
            return
        if tag in BLOCK:
            self._flush()
        if tag in self.stack:
            # 直近の同名タグまで戻す（閉じ忘れに強くする）
            while self.stack and self.stack.pop() != tag:
                pass

    def handle_data(self, data):
        if self.skip:
            return
        if data.strip():
            self.buf.append(data)

    def _flush(self):
        if not self.buf:
            self.buf_tag = ""
            return
        text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        self.buf = []
        tag = self.buf_tag or "p"
        self.buf_tag = ""
        if text:
            self.rows.append((self.region, tag, text))

    def close(self):
        self._flush()
        super().close()


def read(path: Path):
    p = Collect()
    p.feed(path.read_text(encoding="utf-8"))
    p.close()
    return p.rows


LABEL = {
    "h1": "大見出し", "h2": "見出し", "h3": "小見出し", "h4": "小見出し",
    "p": "本文", "li": "箇条", "dt": "語", "dd": "値",
    "figcaption": "図の説明", "button": "ボタン", "label": "入力の名前",
    "summary": "開閉の見出し", "th": "表の見出し", "td": "表の値",
}


def block(rows):
    out = []
    for tag, text in rows:
        out.append(
            f'<div class="row r-{tag}"><span class="tag">{LABEL.get(tag, tag)}</span>'
            f'<span class="txt">{html_mod.escape(text)}</span></div>'
        )
    return "\n".join(out)


def main():
    if not OUT.exists():
        sys.exit("web/out がない。先に `cd web && npx next build` を走らせる。")

    pages = []
    shared_header = None
    shared_footer = None
    missing = []

    for slug, title in ORDER:
        f = OUT / slug / "index.html" if slug else OUT / "index.html"
        if not f.exists():
            missing.append(slug or "/")
            continue
        rows = read(f)
        head = [(t, x) for r, t, x in rows if r == "ヘッダー"]
        foot = [(t, x) for r, t, x in rows if r == "フッター"]
        body = [(t, x) for r, t, x in rows if r == "本体"]
        if shared_header is None:
            shared_header, shared_footer = head, foot
        url = "/" + (slug + "/" if slug else "")
        pages.append((url, title, body))

    nav = "\n".join(
        f'<li><a href="#p{i}">{html_mod.escape(t)}</a>'
        f'<span class="u">{html_mod.escape(u)}</span></li>'
        for i, (u, t, _) in enumerate(pages)
    )
    body_html = "\n".join(
        f'<section id="p{i}"><h2>{html_mod.escape(t)}'
        f'<span class="u">{html_mod.escape(u)}</span></h2>{block(rows)}</section>'
        for i, (u, t, rows) in enumerate(pages)
    )

    doc = f"""<!doctype html>
<html lang="ja"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>サイトの文言一覧｜株式会社Ligula</title>
<style>
  :root{{ color-scheme:light dark }}
  body{{ font:16px/1.9 system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;
    margin:0; padding:2.5rem 1.5rem 6rem; max-width:52rem; margin-inline:auto;
    background:#F4F3EF; color:#171D29 }}
  h1{{ font-size:1.6rem; margin:0 0 .4rem }}
  .lead{{ color:#5E6673; font-size:.9rem; margin:0 0 2.5rem }}
  nav ol{{ padding-left:1.4rem; columns:2; column-gap:2rem }}
  nav li{{ margin:.2rem 0; break-inside:avoid }}
  nav a{{ color:#4F5D80 }}
  .u{{ color:#8A93A3; font-size:.78rem; margin-left:.6rem; font-family:ui-monospace,monospace }}
  section{{ margin-top:3.5rem; border-top:2px solid #171D29; padding-top:1rem }}
  section h2{{ font-size:1.15rem; margin:0 0 1rem }}
  .row{{ display:grid; grid-template-columns:5.5rem 1fr; gap:1rem;
    padding:.45rem 0; border-bottom:1px solid #DCD9D2; align-items:baseline }}
  .tag{{ font-size:.72rem; color:#8A93A3; letter-spacing:.04em }}
  .txt{{ white-space:pre-wrap }}
  .r-h1 .txt{{ font-size:1.5rem; font-weight:600; line-height:1.4 }}
  .r-h2 .txt{{ font-size:1.2rem; font-weight:600 }}
  .r-h3 .txt{{ font-size:1.02rem; font-weight:600 }}
  .r-li .txt, .r-dt .txt, .r-dd .txt{{ color:#3C4350 }}
  @media (prefers-color-scheme:dark){{
    body{{ background:#171D29; color:#DCE2EB }}
    section{{ border-top-color:#DCE2EB }} .row{{ border-bottom-color:#2C3342 }}
    .r-li .txt,.r-dt .txt,.r-dd .txt{{ color:#B9C2D1 }} nav a{{ color:#8E9CB8 }}
  }}
</style>
<h1>サイトの文言一覧</h1>
<p class="lead">ligula.jp の全{len(pages)}ページ。画面に出る文字だけを、読む順に抜き出したもの。
  ヘッダーとフッターは全ページ同じなので、最後に1回だけ置いています。
  見た目は入れていません（文言を見るためのものなので）。</p>
<nav><ol>{nav}</ol></nav>
{body_html}
<section id="shared"><h2>全ページ共通<span class="u">ヘッダー</span></h2>
{block(shared_header or [])}</section>
<section><h2>全ページ共通<span class="u">フッター</span></h2>
{block(shared_footer or [])}</section>
</html>
"""
    DEST.write_text(doc, encoding="utf-8")
    print(f"{DEST} に書き出した（{len(pages)}ページ）")
    if missing:
        print("見つからなかった:", ", ".join(missing))


if __name__ == "__main__":
    main()
