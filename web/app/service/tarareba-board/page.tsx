import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import Estimate from "@/components/estimate/Estimate";

export const metadata: Metadata = {
  title: "イベントアンケートボード",
  description:
    "QRで読んで、スマホから書いて、会場のモニターに出す。イベントが終わったら、集まった声と投票をまとめた1枚が残ります。",
};

/* 現行サイトの /service/tarareba-board/ を新しい意匠で組み直す。文は書き換えない。
   概算見積りの単価は Estimate.tsx に集めてある（正本は ligula/pricing.md）。

   画面写真は4枚（現行サイトも4枚。3枚ではない）。すべて自社プロダクトの画面で、
   中身は架空の「秋のマルシェ 2026」のデモ。実在のイベント・顧客・個人に結びつくものは無い
   （出店名も作り物、属性は区分だけ、メールは example.com、URL は /b/demo）。

   キャプションの決まり: 数字が写っている3枚には「見本である」と1文入れる。
   モニターの投票数（128/96/74…）、手元の「18件」、結果レポートの 18 / 440 は、
   要件 §7 が禁じている「架空の数値（利用者数・投稿数…）」そのものの形で、
   断りが無いと実績として読まれる。ページ下の総括的な断りではこの図には届かない。
   主催者の画面だけは数字が無いので要らない。

   width / height は必ず入れる。省くと読み込み前に場所を取らず、版面が動く。
   alt は空。隣の figcaption が同じことを言うので、読み上げが二度になる。 */

/* ボード本体の公開トップ。特定のイベントのボード（/b/…）や管理画面（/admin）には張らない。 */
const BOARD_URL = "https://tarareba.ligula.jp/";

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
          イベントが終わったら、集まった声と投票をまとめた1枚が残ります。
        </p>
        <div className="hero__acts">
          <a className="btn" href={BOARD_URL} target="_blank" rel="noopener noreferrer">
            たらればボードのサイトを見る<span aria-hidden="true">&nbsp;↗</span>
          </a>
        </div>
      </section>

      <section className="sec on-paper" data-scene="16" aria-labelledby="sb-day">
        <div className="pg__say">
          <p className="mono">On the day</p>
          <h2 id="sb-day" className="sec__h">イベント当日に起きること</h2>
        </div>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {DAY.map((d) => (
            <li className="card" key={d.h}>
              <p className="card__h">{d.h}</p>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
        <figure className="shot--band pg__full">
          <img src="/img/works/board-monitor.webp" width={1400} height={787} alt="" />
          <figcaption>
            会場のモニター。届いた声と、用意した選択肢への投票がそのまま流れます。
            画面の中身は見本で、実在のイベントのものではありません。
          </figcaption>
        </figure>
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
        {/* --pair-cols は、この2枚の縦横比の逆比。1400/647 と 1400/1186 なので
            幅を 0.5455 : 1 にすると丈がそろい、どちらも切らずに全体が出る。
            渡さないと半分ずつになり、手元の画面だけ丈が倍になる。 */}
        <div
          className="shots--pair pg__full"
          style={{ "--pair-cols": "0.5455fr 1fr" } as React.CSSProperties}
        >
          <figure>
            <img src="/img/works/board-participant.webp" width={647} height={1400} alt="" />
            <figcaption>
              来場者の手元。QRで開いて、書いて送るまでが1画面に収まります。
              文言も選択肢も、イベントごとに主催者と決めます。画面の中身は見本です。
            </figcaption>
          </figure>
          <figure>
            <img src="/img/works/board-result.webp" width={1186} height={1400} alt="" />
            <figcaption>
              終わったあとに残る1枚。カテゴリ別の件数と、届いた声が並びます。
              数字も投稿も見本で、実際の集計ではありません。
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sec on-paper" data-scene="18" aria-labelledby="sb-est">
        <figure className="shot--band pg__full">
          <img src="/img/works/board-admin.webp" width={1200} height={836} alt="" />
          <figcaption>
            主催者の画面。ボードを作って、参加・モニター・結果の各画面を開きます。
          </figcaption>
        </figure>
        <div className="pg__say">
          <p className="mono">Estimate</p>
          <h2 id="sb-est" className="sec__h">概算を出す</h2>
          <div className="prose">
            <p>
              数を入れて、要るものを選ぶと、その場で金額が出ます。これは画面上の概算です。
              正式なお見積もりは、イベントの内容を伺ってからお出しします。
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
