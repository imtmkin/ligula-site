import type { MetadataRoute } from "next";

/* output: "export" では、これを書かないとビルドが落ちる。
   書き出す先が1つのファイルなので、静的で正しい。 */
export const dynamic = "force-static";

/* robots.txt も手で書かない。2026-12-07 まで本番にあったものは旧サイトの置き去り。

   **全部のクローラーを通す。**AI の検索(ChatGPT・Perplexity・AI Overviews)は
   自分で考えて答えるのではなく、検索して拾ったページを引用する。
   AI 専用のクローラー(OAI-SearchBot・PerplexityBot・ClaudeBot など)を
   ここで弾くと、AI の回答に出る道が閉じる。弾きたくなったときは、
   それが「引用されない」と同じ意味だと分かったうえで決める。 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://ligula.jp/sitemap.xml",
  };
}
