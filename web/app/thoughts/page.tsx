import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "思うこと",
  description:
    "株式会社Ligulaが、どういう考えで仕事をしているか。共創、発注先ではなく共創相手へ、現場に立つこと、終える判断について。",
};

/* 固有の案件・企業名・現場の具体的な状況は書かない。思想として書く。
   ここに書いてよいのは、要件 §1 と §4 で言葉が確定しているものだけ。 */
const ESSAYS = [
  {
    no: "01",
    h: "共創は、あとから決めた方針ではない。",
    body: [
      "会社をつくったとき、自分たちだけでできることは多くありませんでした。できないことのほうが多かったので、人に聞いて、持っているものを持ち寄って、形にするしかなかった。それが始まりです。",
      "だから共創は、事業がうまくいってから掲げた旗ではありません。最初からそれしか方法がなく、いまもそれが速いと思っているだけです。",
      "ひとつのピースでできることには限りがあります。組み合わせたときに何が起きるかは、組み合わせてみるまで分かりません。分からないから、やってみる。",
    ],
  },
  {
    no: "02",
    h: "発注先ではなく、共創相手へ。",
    body: [
      "言われたとおりに納める仕事を否定するつもりはありません。ただ、それだけだと、いちばん大事なことが抜け落ちます。何をつくるかを決める場に、つくる側がいないからです。",
      "決める場にいれば、「それは要りません」と言えます。「先にこっちを直したほうが効きます」とも言えます。つくらない判断ができるのは、つくれる人だけです。",
      "だから私たちは、仕様をもらう前の段階から入りたいと言います。そのほうが、無駄が少なくて済むと思っています。",
    ],
  },
  {
    no: "03",
    h: "現場にいるから、つくれるものがある。",
    body: [
      "会議室で聞く困りごとと、現場で起きている困りごとは、だいたい違います。現場の人は、慣れてしまった不便を困りごとだと思っていません。だから聞いても出てこない。",
      "そこに自分が立って、同じ作業をやってみて、はじめて「これは変えられる」と分かります。私たちが受付や運用そのものを引き受けているのは、人手が足りないからではなく、そこにしかない情報があるからです。",
      "技術に詳しくない人と、対等に話せること。これがいちばん難しく、いちばん大事だと思っています。専門用語で押し切るのは、対話ではありません。",
    ],
  },
  {
    no: "04",
    h: "始めた数より、終えた数。",
    body: [
      "いくつも事業を始めて、いくつも終えてきました。譲ったものもあります。終えた判断を隠さずに置いているのは、見栄えのためではありません。",
      "続けること自体が目的になると、数字が立たないものを抱えたまま、いちばん大事な仕事に使う時間がなくなります。やめる判断は、次を始めるための判断です。",
      "お客さまの仕事でも同じことを言います。効いていない施策は止めましょう、と。自分でやめたことがない会社に、それは言えません。",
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
          どういう考えで、<br />やっているか。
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
