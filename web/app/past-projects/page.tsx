import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "これまでの事業",
  description:
    "2022年の創業から、いくつもの事業を始めて、いくつも終えてきました。続いているものと、終えたものを並べます。",
};

/* 中身は現行サイトの /past-projects/ をそのまま運ぶ。文は書き換えない。
   /works/ と似た年表だが別のページ。あちらは「どういう仕事を引き受けているか」が主で、
   こちらは「始めたものと終えたもの」の記録。URL も別なので残す。 */

type Row = {
  when: string;
  name: string;
  state?: string;
  body: React.ReactNode;
};

const LIVE: Row[] = [
  {
    when: "2022〜",
    name: "ホームページの開設・改修・運営",
    body: <>ホームページの制作と保守、SNS運用、ライティング。いまの中心です。中身は <a href="/service/web/">ホームページの開設・改修・運営</a> に書いてあります。</>,
  },
  {
    when: "2026〜",
    name: "イベント受付代行と、イベントアンケートボード",
    body: <>イベント当日に受付へ人が立ち、来場者の声をその場で集めて会場のモニターに出す仕組みを持ち込みます。<br /><a href="/service/event/">イベント受付代行</a>／<a href="/service/tarareba-board/">イベントアンケートボード</a></>,
  },
  {
    when: "2022〜",
    name: "Liguee（リグイー）",
    body: "「一歩踏み出したい人のためのブースター」を掲げたアパレル。糸の鳥がトレードマークです。受注生産で公式ショップを続けています。",
  },
  {
    when: "2022〜",
    name: "夢を語る会",
    body: <>月に一度、自分のやりたいことや将来を語り合う集まり。2026年8月に <a href="/yume_liguee_net_pr/">専用ツールを公開</a> しました。</>,
  },
];

const ENDED: Row[] = [
  {
    when: "2026-02〜2026-08",
    name: "Ligula広告 20_20",
    state: "提供終了",
    body: <>月額300円から看板を掲載できる広告プラットフォーム。出稿者どうしで集客を育てる仕組みでしたが、事業方針の見直しにともない2026年8月13日に提供を終了しました。契約が残っていた枠は日割りで返金しています。<br /><a href="/20_20_se/">終了のお知らせ</a></>,
  },
  {
    when: "〜2025-12",
    name: "Spalie（スペイリー）",
    state: "譲渡",
    body: <>「地球と自分の未来を考える」を掲げたアパレルブランド。同じ志を持つ株式会社WASABI のほうが前に進められると判断し、2025年12月16日に事業譲渡しました。<br /><a href="/spalie_ma/">譲渡のお知らせ</a></>,
  },
  {
    when: "〜2026",
    name: "Ligula ID / Ligula Portal",
    state: "開発終了",
    body: <>各サービスをひとつのアカウントでつなぐ共通IDとポータル。受託に軸を移したため、新しい機能の開発は行っていません。<br /><a href="/ligula_id_pr/">公開時のお知らせ</a></>,
  },
  {
    when: "〜更新終了",
    name: "シン・LiguRadio / LiguRadio",
    state: "更新終了",
    body: "高校生起業家3人が、気になるトピックをゲストと話し合うポッドキャスト。のちに代表がひとりで発信する形に変えて続けました。",
  },
  {
    when: "〜終了",
    name: "Ligula創研",
    state: "終了",
    body: "LiguRadio のサイト内で運営していたWebメディア。現場の課題を聞き出すインタビュー記事を発信していました。",
  },
];

function Timeline({ rows }: { rows: Row[] }) {
  return (
    <ol className="tl">
      {rows.map((r) => (
        <li key={r.name} className="tl__row">
          <p className="mono tl__when">{r.when}</p>
          <div>
            <h3 className="tl__h">
              {r.name}
              {r.state ? <span className="mono tl__state">{r.state}</span> : null}
            </h3>
            <p>{r.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function PastProjectsPage() {
  return (
    <>
      <SiteCube turnBase={2.8} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="pp-h">
        <p className="mono">Past Projects</p>
        <h1 id="pp-h" className="sec__h lede__h">
          始めた数より、<br />終えた数。
        </h1>
        <p className="sec__lead">
          2022年の創業から、いくつもの事業を始めて、いくつも終えてきました。
          続いているものと、終えたものを並べます。
        </p>
      </section>

      <section className="sec on-navy sec--open" data-scene="16" aria-labelledby="pp-live">
        <div className="pg__say">
          <p className="mono">Running</p>
          <h2 id="pp-live" className="sec__h">いま続いているもの</h2>
        </div>
        <Timeline rows={LIVE} />
      </section>

      <section className="sec on-paper" data-scene="17" aria-labelledby="pp-ended">
        <div className="pg__say">
          <p className="mono">Ended</p>
          <h2 id="pp-ended" className="sec__h">終えたもの、譲ったもの</h2>
        </div>
        <Timeline rows={ENDED} />
      </section>

      <section className="sec on-dark sec--open" data-scene="18" aria-labelledby="pp-why">
        <div className="pg__say">
          <p className="mono">Why</p>
          <h2 id="pp-why" className="sec__h">
            やめた判断も、<br />記録に残す。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            始めたことだけでなく、終えた判断もここに残しています。
            何をやめたかが分かるほうが、いま何をやっている会社なのかも伝わると考えているからです。
          </p>
          <p>
            関連：<a href="/works/">いまやっている仕事</a>／<a href="/news/">お知らせ</a>／<a href="/company/">会社概要</a>
          </p>
          <p>
            終えた事業についてのお問い合わせは{" "}
            <a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a> へ。
          </p>
        </div>
      </section>

      <Contact scene="19" />
      <Footer />
    </>
  );
}
