import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import Estimate from "@/components/estimate/Estimate";

export const metadata: Metadata = {
  title: "たらればボード",
  description:
    "QRで読んで、スマホから書いて、会場のモニターに出す。催しが終わったら、集まった声と投票をまとめた1枚が残ります。",
};

/* 現行サイトの /service/tarareba-board/ を新しい意匠で組み直す。文は書き換えない。
   概算見積りの単価は Estimate.tsx に集めてある（正本は ligula/pricing.md）。

   現行サイトにある画面写真3枚（会場モニター・来場者の手元・主催者の画面）と、
   その説明は運んでいない。画像はもう1本のチャットの持ち場。2026-12-03 の写真の全廃で
   残ったのは実績の画面3枚だけで、そのうち board-monitor.webp は /works/ にある。
   この3枚をここにも出すかは未決。出すならあちらから。 */

const DAY = [
  { h: "置く", body: "会場にQRコードを置きます。アプリは要りません。来場者はスマホで読むだけです。" },
  { h: "書く", body: "「こうだったらいいのに」を書いてもらいます。用意した選択肢へのファン投票も同じ画面から。" },
  { h: "出る", body: "届いた声が会場のモニターに流れます。読まれているのが見えるので、次の人が書きます。" },
  { h: "残る", body: "終わったあと、集まった声と投票結果をまとめた1枚が残ります。次の企画の材料になります。" },
];

const USES = [
  { h: "来場者の声", body: "アンケート用紙を配らずに済みます。書いた人も、ほかの人が何を書いたかを見られます。" },
  { h: "ファン投票", body: "次に出すもの、次にやることを、その場で来場者に選んでもらえます。" },
  { h: "事後の報告", body: "集まった声と投票結果を、出展者や協賛先に渡せる形でまとめます。" },
  { h: "会場の飾り", body: "モニターが文字で埋まっていくので、何もしていない壁が減ります。" },
];

export default function ServiceBoardPage() {
  return (
    <>
      <SiteCube turnBase={1.8} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="sb-h">
        <p className="mono">Tarareba Board</p>
        <h1 id="sb-h" className="sec__h lede__h">
          来場者の声を、<br />その場で集める。
        </h1>
        <p className="sec__lead">
          QRで読んで、スマホから書いて、会場のモニターに出す。
          催しが終わったら、集まった声と投票をまとめた1枚が残ります。
        </p>
      </section>

      <section className="sec on-paper" data-scene="16" aria-labelledby="sb-day">
        <div className="pg__say">
          <p className="mono">On the day</p>
          <h2 id="sb-day" className="sec__h">催しの日に起きること</h2>
        </div>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {DAY.map((d) => (
            <li className="card" key={d.h}>
              <p className="card__h">{d.h}</p>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-navy sec--open" data-scene="17" aria-labelledby="sb-use">
        <div className="pg__say">
          <p className="mono">Uses</p>
          <h2 id="sb-use" className="sec__h">使う場面</h2>
        </div>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {USES.map((u) => (
            <li className="card" key={u.h}>
              <p className="card__h">{u.h}</p>
              <p>{u.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-paper" data-scene="18" aria-labelledby="sb-est">
        <div className="pg__say">
          <p className="mono">Estimate</p>
          <h2 id="sb-est" className="sec__h">概算を出す</h2>
          <div className="prose">
            <p>
              数を入れて、要るものを選ぶと、その場で金額が出ます。これは画面上の概算です。
              正式なお見積もりは、催しの内容を伺ってからお出しします。
            </p>
          </div>
        </div>
        <div className="pg__full">
          <Estimate kind="board" subject="たらればボード" />
        </div>
      </section>

      <Contact scene="19" />
      <Footer />
    </>
  );
}
