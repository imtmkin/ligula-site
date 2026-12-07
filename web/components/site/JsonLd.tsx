/* 構造化データ(JSON-LD)を1か所から出す。

   なぜ入れるか。AI の検索(ChatGPT・Perplexity・AI Overviews)は自分で考えて答えず、
   検索して拾ったページを引用する。そのとき「株式会社Ligula が何者か」を機械が読める形で
   書いていないと、別会社(株式会社LIG・株式会社LIGUNA)と混ざる。2026-12-07 に実際に混ざった。

   **ここに書く値は、すべてサイトで既に公開しているものに限る。**
   画面に出していない事実を構造化データだけに入れると、見えないところで公開することになる。
   要件 v2.0 §9.7「非公開情報はCSSによる非表示で管理しない」と同じ考え方。 */

export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  /* `</script>` が値に混ざるとタグが閉じて壊れる(文面を入れる FAQ では現実に起こりうる)。
     `<` を Unicode エスケープすれば JSON としては同じ意味のまま安全になる。 */
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      /* JSON-LD は本文ではないので、React に要素として組ませる方法が無い。
         上のエスケープが前提。 */
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
