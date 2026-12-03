/* /inquiry/ — 現行サイトから続いている URL。実ページではなく、飛ばすだけの1枚。
   新しい作りでは問い合わせ先が全ページの最後（Contact、id="say"）にあるので、
   このページは持たせず、トップの同じ節へ送る。

   消さない理由: この URL は現行サイトで公開済みで、外からのリンクと
   ブックマークが向いている可能性がある（要件「既存URLを壊さない」）。

   やっていることは現行サイトの site/inquiry/index.html と同じ。
   - noindex（中身の無いページを検索結果に出さない）
   - canonical はトップ。`#say` を書いても Next が断片を落とすが、
     断片は検索側では別の URL にならないので、これが正しい形
   - 0秒の meta refresh と location.replace の両方
     meta refresh だけだと戻るボタンでここに戻り、また飛ばされて行き止まりになる。
     replace は履歴を置き換えるので、戻るボタンが元のページに戻る。 */

import type { Metadata } from "next";

const TO = "/#say";

export const metadata: Metadata = {
  /* layout.tsx の title.template が "%s｜株式会社Ligula" を足す。
     ここで社名まで書くと二重になる */
  title: "お問い合わせ",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://ligula.jp/#say" },
};

export default function Inquiry() {
  return (
    <>
      {/* React が head へ上げる。metadata では http-equiv を書けない */}
      <meta httpEquiv="refresh" content={`0; url=${TO}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(TO)})` }} />
      <main className="sec on-dark">
        <p className="pg__full">
          お問い合わせのご案内は <a href={TO}>こちら</a> に移りました。
        </p>
      </main>
    </>
  );
}
