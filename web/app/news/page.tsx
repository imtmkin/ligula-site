import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "お知らせ",
  description:
    "サービスの公開や終了、事業譲渡のお知らせです。取材・掲載のご依頼も、下の連絡先へお願いします。",
};

/* 中身は現行サイトの /news/ をそのまま運ぶ。文は書き換えない。
   記事5枚の URL も現行のまま（/20_20_pr/ など）。既存のURLを壊さない。 */

type Item = { when: string; name: string; href: string; body: string };

const LIVE: Item[] = [
  {
    when: "2026-08-13",
    name: "夢を語る会の専用ツールを公開",
    href: "/yume_liguee_net_pr/",
    body: "夢を語り、仲間と出会い、行動する場所。専用プラットフォーム「夢を語る会 by Liguee」を公開しました。",
  },
];

const ENDED: Item[] = [
  {
    when: "2026-08-13",
    name: "Ligula広告 20_20、提供終了",
    href: "/20_20_se/",
    body: "月額300円から看板を掲載できる広告プラットフォームの提供を終了しました。残っていた枠は日割りで返金しています。",
  },
  {
    when: "2026-02-03",
    name: "Ligula広告 20_20 を公開",
    href: "/20_20_pr/",
    body: "月額300円から。売上の30%を広告運用に再投資し、出稿者全員で集客力を育てる広告枠を公開しました。",
  },
  {
    when: "2025-12-26",
    name: "Ligula ID と Ligula Portal を公開",
    href: "/ligula_id_pr/",
    body: "当社のサービスをひとつのアカウントでつなぐ共通IDと、ポータルサイトを公開しました。",
  },
  {
    when: "2025-12-16",
    name: "Spalie を株式会社WASABI へ譲渡",
    href: "/spalie_ma/",
    body: "アパレルブランド「Spalie」を株式会社WASABI へ事業譲渡しました。",
  },
];

function List({ items }: { items: Item[] }) {
  return (
    <ol className="tl">
      {items.map((n) => (
        <li key={n.href} className="tl__row">
          <p className="mono tl__when">{n.when}</p>
          <div>
            <h3 className="tl__h">
              <a href={n.href}>{n.name}</a>
            </h3>
            <p>{n.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function NewsPage() {
  return (
    <>
      <SiteCube turnBase={3.2} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="nw-h">
        <p className="mono">News</p>
        <h1 id="nw-h" className="sec__h lede__h">
          公開と、<br />終了のお知らせ。
        </h1>
        <p className="sec__lead">
          サービスの公開や終了、事業譲渡のお知らせです。
          取材・掲載のご依頼も、下の連絡先へお願いします。
        </p>
      </section>

      <section className="sec on-navy sec--open" data-scene="16" aria-labelledby="nw-live">
        <div className="pg__say">
          <p className="mono">Running</p>
          <h2 id="nw-live" className="sec__h">いまのサービス</h2>
        </div>
        <List items={LIVE} />
      </section>

      <section className="sec on-paper" data-scene="17" aria-labelledby="nw-ended">
        <div className="pg__say">
          <p className="mono">Ended</p>
          <h2 id="nw-ended" className="sec__h">提供を終えたサービス</h2>
        </div>
        <List items={ENDED} />
        <div className="pg__full prose" style={{ marginTop: "2.4rem" }}>
          <p>
            2025年11月より前のお知らせは <a href="/past-projects/">これまでの事業</a> にまとめています。
          </p>
          <p>
            関連：<a href="/past-projects/">これまでの事業</a>／<a href="/company/">会社概要</a>／<a href="/works/">いまやっている仕事</a>
          </p>
          <p>
            取材・掲載のご依頼は{" "}
            <a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a> へ。
          </p>
        </div>
      </section>

      <Contact scene="18" />
      <Footer />
    </>
  );
}
