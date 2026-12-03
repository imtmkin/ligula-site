/* お知らせ記事（5枚）の共通部分。
   現行サイトの各記事は、見出し → 発信元と日付 → 本文 → 代表コメント →
   会社概要 → ほかのお知らせ、という同じ骨で書かれている。
   骨だけここに置き、本文は各ページが持つ。文面は1文字も変えない。

   所在地「神奈川県秦野市」は、現行の記事にある発信元の表記をそのまま運ぶ。
   ブランドの売りとして本文に足すことはしない。 */

import Link from "next/link";

export type NewsKey =
  | "yume_liguee_net_pr"
  | "20_20_se"
  | "20_20_pr"
  | "ligula_id_pr"
  | "spalie_ma";

export const NEWS: Record<NewsKey, { date: string; when: string; title: string }> = {
  yume_liguee_net_pr: { date: "2026年8月13日", when: "2026-08-13", title: "夢を語る会の専用ツールを公開" },
  "20_20_se": { date: "2026年8月13日", when: "2026-08-13", title: "Ligula広告 20_20、提供終了" },
  "20_20_pr": { date: "2026年2月3日", when: "2026-02-03", title: "Ligula広告 20_20 を公開" },
  ligula_id_pr: { date: "2025年12月26日", when: "2025-12-26", title: "Ligula ID と Ligula Portal を公開" },
  spalie_ma: { date: "2025年12月16日", when: "2025-12-16", title: "Spalie を株式会社WASABI へ譲渡" },
};

const ORDER: NewsKey[] = ["yume_liguee_net_pr", "20_20_se", "20_20_pr", "ligula_id_pr", "spalie_ma"];

/* 記事の頭。見出しと、いつ誰が出したか。
   notice は「このサービスは終了しました」のような、読む前に要る断り。 */
export function ArticleLede({
  id, head, slug, notice,
}: {
  id: string;
  head: React.ReactNode;
  slug: NewsKey;
  notice?: React.ReactNode;
}) {
  const n = NEWS[slug];
  return (
    <>
      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby={id}>
        <p className="mono">News</p>
        <h1 id={id} className="sec__h lede__h">{head}</h1>
        <p className="sec__lead">株式会社Ligula からのお知らせです。{n.date}</p>
      </section>

      <section className="sec on-navy sec--open" data-scene="16" aria-label="この記事について">
        <dl className="facts pg__full">
          <dt>日付</dt><dd>{n.date}</dd>
          <dt>出したところ</dt><dd>株式会社Ligula</dd>
          <dt>連絡先</dt>
          <dd><a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a></dd>
          <dt>関連</dt>
          <dd><Link href="/news/">お知らせ一覧</Link>／<Link href="/past-projects/">これまでの事業</Link></dd>
        </dl>
        {notice ? <p className="pg__full prose" style={{ marginTop: "2rem" }}>{notice}</p> : null}
      </section>
    </>
  );
}

/* 記事の足。会社概要と、ほかのお知らせ。全記事で同じ。 */
export function ArticleFoot({ slug }: { slug: NewsKey }) {
  const others = ORDER.filter((k) => k !== slug);
  return (
    <section className="sec on-paper" data-scene="17" aria-labelledby="ar-foot">
      <div className="pg__say">
        <p className="mono">About</p>
        <h2 id="ar-foot" className="sec__h">会社概要</h2>
      </div>
      <dl className="facts pg__full">
        <dt>社名</dt><dd>株式会社Ligula（リグラ）</dd>
        <dt>代表者</dt><dd>代表取締役　今井 智紀</dd>
        <dt>所在地</dt><dd>神奈川県秦野市</dd>
        <dt>お問い合わせ</dt>
        <dd><a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a></dd>
      </dl>

      <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
        ほかのお知らせ
      </h3>
      <ol className="tl">
        {others.map((k) => (
          <li key={k} className="tl__row">
            <p className="mono tl__when">{NEWS[k].when}</p>
            <div>
              <h4 className="tl__h"><Link href={`/${k}/`}>{NEWS[k].title}</Link></h4>
            </div>
          </li>
        ))}
      </ol>
      <p className="pg__full prose" style={{ marginTop: "2.4rem" }}>
        取材・掲載のご依頼は <a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a> へ。
        <br />
        <Link href="/past-projects/">これまでの事業</Link>／<Link href="/company/">会社概要</Link>
      </p>
    </section>
  );
}
