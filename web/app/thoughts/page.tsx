import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "思うこと",
  description:
    "株式会社Ligulaが、どういう考えで仕事をしているか。持っているものの組み合わせ、順番を決めること、現場に立つこと、終える判断について。",
};

/* 固有の案件・企業名・現場の具体的な状況は書かない。思想として書く。
   ここに書いてよいのは、要件 §1 と §4 で言葉が確定しているものだけ。

   主張は現行サイトで今井が自分の言葉で書いた箇所から引いている
   （site/company/ のごあいさつ、site/index.html の「作る値段は、下がり続ける。」と
   「終えた事業も、値になる。」、site/past-projects/「始めた数より、終えた数。」、
   credo.md の絶対値）。言い回しを言い換えない。

   見出しと各段落の着地は読む人の側に向ける。自分たちの方針の言い換えにしない
   （2026-12-03 今井「見出しから違う。サイト訪問者目線じゃない」）。
   土台はこのページの後ろで回っているキューブ。ただし
   **「ルービックキューブ」とは書かない。**要件 §2 で第三者の商標は使わないと決めてあり、
   公開上の名称は Ligula Cube / Modular Cube。6色の玩具の説明（色が足りる・足りない）も書かない。 */
const ESSAYS = [
  {
    no: "01",
    h: "足りないものは、たぶん無い。",
    body: [
      "キューブを崩しても、ピースは1つも減りません。そろっていないのは、並びだけです。",
      "会社も、たいていそうだと思っています。人がいて、場所があって、続けてきた年数があって、来てくれるお客さんがいる。足りないのは新しい何かではなく、その並べ方のほうです。",
      "この会社を始めたのは、私が高校2年生のときでした。自分には何も無いと思っていました。変わったきっかけは、同い年で学校を辞めて起業していた人に会ったことです。何かを教わったわけではありません。持っているものの並べ方が変わっただけでした。",
    ],
  },
  {
    no: "02",
    h: "回す順番は、誰が決めるのか。",
    body: [
      "キューブは一手ずつしか動きません。言われたとおりに回すのは、誰にでもできます。難しいのは、どの順で回すかを決めることです。",
      "ホームページを作る。SNSを始める。チラシを刷る。どれも一手です。頼まれた一手を納める相手しかいないと、順番を決める人がいないままになります。小さな会社や個人のお店に、それを専任でやる社員はいません。",
      "私たちはその席に、外から座ります。作る作業そのものの値段は、下がり続けています。文章も画像も、機械が数分で出すようになりました。残るのは、決めることと、現場に立つことの二つだけだと思っています。",
    ],
  },
  {
    no: "03",
    h: "見える面は、三つまで。",
    body: [
      "キューブを手に持つと、どう構えても見えるのは3面までです。残りは持ち替えないと見えません。会議室で聞ける話も、だいたい3面ぶんです。",
      "毎日その仕事をしている人は、慣れてしまった不便を困りごとだと思っていません。だから聞いても出てきません。催しの日に受付に立つ、来場者の声を集める、写真を撮る。ここを人に残しているのは、手が足りないからではなく、立っていないと見えない面があるからです。",
      "そのうえで、技術に詳しくない人と対等に話せること。これがいちばん難しいと思っています。専門用語で押し切るのは、対話ではありません。",
    ],
  },
  {
    no: "04",
    h: "そろった面を、崩せるか。",
    body: [
      "一面だけそろえて止まってしまうのは、その面を崩すのが怖いからです。キューブは、そろったところを一度動かさないと先に進みません。崩しても、ピースは減りません。",
      "2022年の創業から、いくつも事業を始めて、いくつも終えてきました。譲ったものもあります。終えた判断を記録として残しているのは、見栄えのためではありません。",
      "「効かないものはやめましょう」と言う会社は多い。やめた記録を出している会社は少ない。自分で崩したことがない人間が、あなたに「やめましょう」とは言えないと思っています。",
    ],
  },
];

export default function ThoughtsPage() {
  return (
    <>
      <SiteCube turnBase={3.4} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="th-h">
        <p className="mono th__label">Thoughts</p>
        <h1 id="th-h" className="sec__h lede__h">
          同じピースで、<br />何を組むか。
        </h1>
        <p className="sec__lead">
          会社の説明では抜け落ちることを、そのまま書いています。
          読んで、合いそうだと思ったら声をかけてください。
        </p>
      </section>

      <section className="sec on-paper th" data-scene="13" aria-labelledby="th-list-h">
        <h2 id="th-list-h" className="sr">思うこと</h2>
        {ESSAYS.map((e) => (
          <article key={e.no} className="th__essay">
            <p className="mono th__no">{e.no}</p>
            <h3 className="th__h">{e.h}</h3>
            <div className="th__say">
              {e.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </article>
        ))}
      </section>

      <section className="sec on-navy sec--open th__end" data-scene="12" aria-labelledby="th-end-h">
        <h2 id="th-end-h" className="sec__h th__end-h">
          可能性は、<br />ここで終わらない。
        </h2>
        <p className="sec__lead">
          テクノロジーで、時間を。事業で、幸福を。資本で、未来を。
          長期の構想であって、いま提供している事業ではありません。
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
