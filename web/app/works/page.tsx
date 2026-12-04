import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "ワークス",
  description:
    "株式会社Ligulaがつくってきたもの。自社で立ち上げて運用し、終えてきた事業と、引き受けているWebサイトの制作・運営、イベントの受付。",
};

/* お客さまの案件は、掲載の許可をいただいたものから載せる。
   名前・写真・画面・導入した事実は、許可の前にここへ書かない。
   いま書けるのは「どういう仕事を引き受けているか」と「自社でつくったもの」だけ。 */
const KINDS = [
  {
    ja: "ホームページの開設・改修・運営",
    body: "開設と改修から、公開したあとの運営とSNS、必要な仕組みの開発まで。つくって終わりにしません。",
    href: "/service/web/",
  },
  {
    ja: "イベントの受付と記録",
    body: "受付の流れを設計して、当日は現地に立ちます。写真の記録と、終わったあとの報告まで。",
    href: "/service/event/",
  },
  {
    ja: "来場者の声を集める仕組み",
    body: "会場にQRコードを置いて、集まった声を会場のモニターに出します。終わったあとは1枚で残ります。",
    href: "/service/tarareba-board/",
  },
];

/* 自社でつくって運用してきたもの。現行サイトの「これまでの事業」に出ている事実だけ。 */
type Own = {
  when: string;
  name: string;
  state: string;
  body: string;
  /* いま動いているサイトだけが持つ。終えた事業には画面がない */
  shot?: { src: string; w: number; h: number; cap: string };
};

const OWN: Own[] = [
  {
    when: "2022〜",
    name: "Liguee（リグイー）",
    state: "続いている",
    body: "「一歩踏み出したい人のためのブースター」を掲げたアパレル。糸の鳥がトレードマークです。受注生産で公式ショップを続けています。",
    shot: {
      src: "/img/works/liguee-top.webp", w: 784, h: 499,
      cap: "liguee.net のいまのトップ。",
    },
  },
  {
    when: "2022〜",
    name: "夢を語る会",
    state: "続いている",
    body: "月に一度、自分のやりたいことや将来を語り合う集まり。2026年8月に専用のツールを公開しました。",
    shot: {
      src: "/img/works/yume-top.webp", w: 784, h: 499,
      cap: "yume.liguee.net。申し込みから当日の受付までを1か所にまとめている。",
    },
  },
  {
    when: "2026〜",
    name: "たらればボード",
    state: "続いている",
    body: "イベント当日に来場者の声を集めて、会場のモニターに出す仕組み。自社でつくって、自分たちで現地に持ち込んでいます。",
    shot: {
      src: "/img/works/board-monitor.webp", w: 1400, h: 787,
      cap: "会場のモニターに出る画面。内容は見本で、実在のイベントのものではない。",
    },
  },
  {
    when: "2026-02〜2026-08",
    name: "Ligula広告 20_20",
    state: "提供終了",
    body: "月額300円から看板を掲載できる広告プラットフォーム。事業方針の見直しにともない、2026年8月13日に提供を終了しました。",
  },
  {
    when: "〜2025-12",
    name: "Spalie（スペイリー）",
    state: "事業譲渡",
    body: "「地球と自分の未来を考える」を掲げたアパレルブランド。株式会社WASABI のほうが前に進められると判断し、2025年12月16日に事業を譲渡しました。",
  },
  {
    when: "〜2026",
    name: "Ligula ID / Ligula Portal",
    state: "開発終了",
    body: "各サービスをひとつのアカウントでつなぐ共通IDとポータル。受託に軸を移したため、新しい機能の開発は行っていません。",
  },
  {
    when: "〜更新終了",
    name: "LiguRadio / シン・LiguRadio",
    state: "更新終了",
    body: "気になるトピックをゲストと話し合うポッドキャスト。更新を終えました。",
  },
  {
    when: "〜終了",
    name: "Ligula創研",
    state: "終了",
    body: "現場の課題を聞き出すインタビュー記事を発信していたWebメディア。終了しました。",
  },
];

export default function WorksPage() {
  return (
    <>
      <SiteCube turnBase={2.1} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="wk-h">
        <p className="mono wk__label">Works</p>
        <h1 id="wk-h" className="sec__h lede__h">
          つくったものを、<br />順に置きます。
        </h1>
        <p className="sec__lead">
          お客さまから引き受けた仕事と、自社で立ち上げて運用してきた事業。
          始めたものだけでなく、終えたものも同じ場所に並べています。
        </p>
      </section>

      <section className="sec on-navy sec--open wk" data-scene="12" aria-labelledby="wk-kind-h">
        <div className="wk__say">
          <p className="mono">Commissioned</p>
          <h2 id="wk-kind-h" className="sec__h">引き受けている仕事</h2>
          <p className="sec__lead">
            お客さまの案件は、掲載の許可をいただいたものから順に載せます。
            許可をいただく前に、会社名も、施設名も、画面も、写真も出しません。
            いまここに書けるのは、どういう仕事を引き受けているかまでです。
          </p>
        </div>
        <ul className="wk__kinds">
          {KINDS.map((k) => (
            <li key={k.ja} className="wk__kind">
              <h3 className="wk__kind-h">{k.ja}</h3>
              <p>{k.body}</p>
              <a href={k.href}>くわしい話<span aria-hidden="true"> →</span></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-paper wk__own" data-scene="13" aria-labelledby="wk-own-h">
        <div className="wk__own-say">
          <p className="mono">In-house</p>
          <h2 id="wk-own-h" className="sec__h">自社でつくったもの</h2>
          <p className="sec__lead">
            2022年の創業から、いくつも始めて、いくつも終えてきました。
            何をやめたかが分かるほうが、いま何をやっている会社なのかも伝わると考えています。
          </p>
        </div>
        <ol className="tl">
          {OWN.map((o) => (
            <li key={o.name} className="tl__row">
              <p className="mono tl__when">{o.when}</p>
              <div>
                <h3 className="tl__h">
                  {o.name}
                  <span className="mono tl__state">{o.state}</span>
                </h3>
                <p>{o.body}</p>
                {/* 自社で運用しているサイトの、いまのトップ画面。
                    お客さまの画面は許可が要るので、ここには自社のものだけを置く。
                    切り抜かずに丸ごと出す（画面を切ると別のものに見える）。 */}
                {o.shot ? (
                  <figure className="tl__shot">
                    <img src={o.shot.src} alt={`${o.name}の画面`}
                         width={o.shot.w} height={o.shot.h}
                         loading="lazy" decoding="async" />
                    <figcaption className="tl__shot-cap">{o.shot.cap}</figcaption>
                  </figure>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="wk__more">
          終えた事業のくわしい経緯は <a href="/past-projects/">これまでの事業</a> に残しています。
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
