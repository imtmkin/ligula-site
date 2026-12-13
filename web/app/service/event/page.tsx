import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import Estimate from "@/components/estimate/Estimate";

export const metadata: Metadata = {
  title: "イベント受付代行",
  description:
    "イベント受付代行のご案内。開催地、日時、必要な人数を伺い、スタッフの確保と会場までの移動が可能か確認してお返事します。",
};

/* 現行サイトの /service/event/ を新しい意匠で組み直す。文は書き換えない。
   概算見積りの単価は Estimate.tsx に集めてある（正本は ligula/pricing.md）。

   現行サイトにある写真と、その説明（「機械に渡せる作業と、人が立たないと
   進まない場所」）は運んでいない。2026-12-03 に本人の判断で型紙・穿孔機・紋紙の
   写真を全廃したので、あとから足すものでもない。説明だけ残すと何を指すのか
   分からなくなるため、文も外してある。 */

const SCOPE = [
  { h: "前", body: "受付の流れを設計します。名簿の作り方、当日の導線、必要な人数と道具を決めて先にお渡しします。" },
  { h: "当日", body: "人が現地に入ります。受付、案内、来場者の声を集める道具の設置と撤収まで。" },
  { h: "記録", body: "写真を撮ります。あとで使えるように、使ってよい範囲を先に決めてから撮ります。" },
  { h: "後", body: "来場者数、集まった声、写真をまとめた1枚をお送りします。" },
];

const IDEA = [
  { h: "現場だけ", body: "機械に渡せる作業は渡してあります。人が現地に入るのは、渡せない部分があるからです。" },
  { h: "回数で", body: "毎月の契約ではなく、日程が決まった日だけの受託です。続けても毎月の手間は増えません。" },
  { h: "声を持ち帰る", body: "受付だけで終わらせず、たらればボードで来場者の声を集めて、次の企画の材料にします。" },
];

export default function ServiceEventPage() {
  return (
    <>
      <SiteCube turnBase={1.5} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="se-h">
        <p className="mono">Event Desk</p>
        <h1 id="se-h" className="sec__h lede__h">
          イベントの<br />受付代行。
        </h1>
        <p className="sec__lead">
          まずは会場の所在地、開催日時、必要な人数をお知らせください。スタッフの予定と会場までの移動手段を確認してお返事します。開催地や時間帯によっては、少人数でもお引き受けできない場合があります。
        </p>
        <p className="sec__lead">
          大学生への告知もご相談いただけます。イベントの内容や地域に応じて、学生同士のつながりを通じてお知らせできるか、受付代行とは別に確認します。
        </p>
      </section>

      <section className="sec on-paper" data-scene="16" aria-labelledby="se-scope">
        <div className="pg__say">
          <p className="mono">Scope</p>
          <h2 id="se-scope" className="sec__h">引き受ける範囲</h2>
        </div>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {SCOPE.map((s) => (
            <li className="card" key={s.h}>
              <p className="card__h">{s.h}</p>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-navy sec--open" data-scene="17" aria-labelledby="se-idea">
        <div className="pg__say">
          <p className="mono">Why</p>
          <h2 id="se-idea" className="sec__h">考え方</h2>
        </div>
        <ul className="cards pg__full">
          {IDEA.map((i) => (
            <li className="card" key={i.h}>
              <p className="card__h">{i.h}</p>
              <p>{i.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-paper" data-scene="18" aria-labelledby="se-est">
        <div className="pg__say">
          <p className="mono">Estimate</p>
          <h2 id="se-est" className="sec__h">概算を出す</h2>
          <div className="prose">
            <p>
              数を入れて、要るものを選ぶと、その場で金額が出ます。これは画面上の概算です。
              正式なお見積もりは、イベントの内容を伺ってからお出しします。
            </p>
          </div>
        </div>
        <div className="pg__full">
          <p>概算は料金の目安です。スタッフの確保や予約は確定しません。</p>
          <Estimate kind="event" subject="イベント受付代行" />
        </div>
      </section>

      <Contact scene="19" />
      <Footer />
    </>
  );
}
