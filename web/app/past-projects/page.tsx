import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "これまでの事業",
  description:
    "株式会社Ligulaがこれまでに手がけたサービス、ブランド、メディアの記録。提供終了や事業譲渡に関するお知らせも掲載しています。",
};

type Row = {
  when: string;
  name: string;
  anchor?: string;
  state?: string;
  body: React.ReactNode;
};

const SERVICES: Row[] = [
  {
    when: "2026年2月〜8月",
    name: "Ligula広告 20_20",
    anchor: "ad2020",
    state: "提供終了",
    body: <>月額300円から看板を掲載できる広告プラットフォーム。出稿者どうしで集客を育てる仕組みでしたが、事業方針の見直しにともない2026年8月13日に提供を終了しました。契約が残っていた枠は日割りで返金しています。<br /><a href="/20_20_se/">終了のお知らせ</a></>,
  },
  {
    when: "2025年12月",
    name: "Spalie（スペイリー）",
    anchor: "spalie",
    state: "譲渡",
    body: <>「地球と自分の未来を考える」を掲げたアパレルブランド。同じ志を持つ株式会社WASABI のほうが前に進められると判断し、2025年12月16日に事業譲渡しました。<br /><a href="/spalie_ma/">譲渡のお知らせ</a></>,
  },
  {
    when: "2026年",
    name: "Ligula ID / Ligula Portal",
    state: "開発終了",
    body: <>各サービスをひとつのアカウントでつなぐ共通IDとポータル。受託に軸を移したため、新しい機能の開発は行っていません。<br /><a href="/ligula_id_pr/">公開時のお知らせ</a></>,
  },
];

const MEDIA: Row[] = [
  {
    when: "音声",
    name: "シン・LiguRadio / LiguRadio",
    anchor: "radio",
    state: "更新終了",
    body: "高校生起業家3人が、気になるトピックをゲストと話し合うポッドキャスト。のちに代表がひとりで発信する形に変えて続けました。",
  },
  {
    when: "記事",
    name: "Ligula創研",
    state: "終了",
    body: "LiguRadio のサイト内で運営していたWebメディア。現場の課題を聞き出すインタビュー記事を発信していました。",
  },
];

function Timeline({ rows }: { rows: Row[] }) {
  return (
    <ol className="tl">
      {rows.map((r) => (
        <li key={r.name} id={r.anchor} className="tl__row">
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
          これまでの事業
        </h1>
        <p className="sec__lead">
          広告サービスからアパレル、音声メディアまで。2022年の創業以来、私たちが手がけ、提供を終えたり、次の担い手に引き継いだりした事業を紹介します。
        </p>
      </section>

      <section className="sec on-paper" data-scene="17" aria-labelledby="pp-ended">
        <div className="pg__say">
          <p className="mono">Services &amp; Brands</p>
          <h2 id="pp-ended" className="sec__h">サービスとブランド</h2>
        </div>
        <Timeline rows={SERVICES} />
      </section>

      <section className="sec on-navy sec--open" data-scene="16" aria-labelledby="pp-media">
        <div className="pg__say">
          <p className="mono">Media</p>
          <h2 id="pp-media" className="sec__h">メディア</h2>
        </div>
        <Timeline rows={MEDIA} />
      </section>

      <section className="sec on-dark sec--open" data-scene="18" aria-labelledby="pp-why">
        <div className="pg__say">
          <p className="mono">Today</p>
          <h2 id="pp-why" className="sec__h">現在の取り組み</h2>
        </div>
        <div className="pg__body prose" id="pp-live">
          <p>
            <a href="/works/">プロジェクト一覧</a>では、地域の人たちと進める事業や、Ligueeの自主企画「夢を語る会 by Liguee」などをご紹介しています。
          </p>
          <p>
            <a href="/service/">事業紹介</a>では、Webサイトの制作・運営や業務支援をご案内しています。
            イベントに関するご相談は、<a href="/service/event/">受付代行の対応条件</a>と
            <a href="/service/tarareba-board/">たらればボード</a>をご覧ください。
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
