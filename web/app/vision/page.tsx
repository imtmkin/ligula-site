import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "長期ビジョン",
  description:
    "株式会社Ligulaが、共創の単位をどこまで広げていこうとしているか。長期の構想であって、いま提供している事業ではありません。",
};

/* 2026-12-05 新設。情報設計の指示書 §7.05 による。

   ── なぜ別のページにしたか ─────────────────────────
   前はトップに VISION の面があり、現在の事業と同じ見出しの大きさで並んでいた。
   読む人には、将来やりたいことと、いま頼めることの区別が付かなかった。
   ここへ移して、トップには入口だけを残す。

   ── 書いてよいことの境目 ──────────────────────────
   **持株会社、出資、事業承継・M&A、投資先、個別の産業名は書かない。**
   指示書 §5 の一覧は内部資料で、公開を新たに許可したものではない。
   §7.05 も「未公開の資本戦略、投資先、M&A構想等は掲載しない」と明記している。

   ここに書けるのは、指示書 §7.05 の掲載用コピーそのもの（3行）と、
   すでに公開している「人と人から、人と企業へ。企業と企業から、産業と産業へ。」まで。
   それ以外の具体は、今井さんが文面を出してから足す。

   どの段落も**いま提供している事業の説明に読めないように書く。**
   各段の終わりに、現在の事業へ戻る線を置いていない（戻ると混ざるため）。
   混ざらないよう、ページの最後に一度だけ「いまお手伝いできること」を置く。 */

const AXES = [
  {
    no: "01",
    h: "テクノロジーで、時間を。",
    body: [
      "手で繰り返している作業が減れば、その時間は別のことに使えます。業務システムも、自動化も、目的はそこにあります。",
      "私たちが開発を引き受けるとき、最後に見ているのは画面の出来ではなく、その会社の一日がどれだけ変わったかです。",
    ],
  },
  {
    no: "02",
    h: "事業で、幸福を。",
    body: [
      "自分の力で仕事を始めたい人にとって、街で長く親しまれてきた仕事を受け継ぐことも、一つの挑戦です。",
      "たとえば、長年通ってくれるお客さまのことを、今の担い手から教わる。そこに自分が学んだ技術を活かして、これまで来られなかった人にも届ける方法を考える。私たちは、そんなふうに世代を超えて一緒に働き、次の担い手が育つ機会を地域に増やしたいと考えています。",
    ],
  },
  {
    no: "03",
    h: "資本で、未来を。",
    body: [
      "一社でできることには限りがあります。人と人から、人と企業へ。企業と企業から、産業と産業へ。共創の単位を広げていくことが、長期の方向です。",
      "どの産業と、どういう形で組むかは、決まったものから順にお知らせします。",
    ],
  },
];

export default function VisionPage() {
  return (
    <>
      <SiteCube turnBase={4.2} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="vs-h">
        <p className="mono th__label">Vision</p>
        <h1 id="vs-h" className="sec__h lede__h">
          共創の、<br />その先へ。
        </h1>
        <p className="sec__lead">
          テクノロジーで、時間を。事業で、幸福を。資本で、未来を。
          長期の構想です。いま提供している事業ではありません。
        </p>
      </section>

      <section className="sec on-paper th" data-scene="13" aria-labelledby="vs-list-h">
        <h2 id="vs-list-h" className="sr">3つの方向</h2>
        {AXES.map((e) => (
          <article key={e.no} className="th__essay">
            <p className="mono th__no">{e.no}</p>
            <h3 className="th__h">{e.h}</h3>
            <div className="th__say">
              {e.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </article>
        ))}
      </section>

      {/* 将来の話と、いま頼めることの境目をここで一度引く。
          これを置かないと、ページ全体が「まだ無いものの話」で終わる。 */}
      <section className="sec on-navy sec--open th__end" data-scene="12" aria-labelledby="vs-now-h">
        <h2 id="vs-now-h" className="sec__h th__end-h">
          いま、お手伝いできること。
        </h2>
        <p className="sec__lead">
          {"ここまでは長期の方向です。いまお引き受けしているのは、Ligula Business Solutions の仕事です。" +
           "宿泊の Ligula Places と、ブランドや音楽の Ligula Entertainment も準備を進めています。"}
        </p>
        <p className="st__act">
          <a className="btn" href="/service/">事業紹介</a>
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
