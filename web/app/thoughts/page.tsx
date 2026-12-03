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
   ここに書いてよいのは、要件 §1 と §4 で言葉が確定しているものだけ。

   文章は会社の口調で書き起こさない。現行サイトで今井が自分の言葉で書いた箇所
   （site/company/ のごあいさつ、site/index.html の「作る値段は、下がり続ける。」と
   「終えた事業も、値になる。」、site/past-projects/ の「始めた数より、終えた数。」）と、
   ligula/credo.md の理念・行動指針から引いている。言い回しを言い換えない。 */
const ESSAYS = [
  {
    no: "01",
    h: "共創は、あとから決めた方針ではない。",
    body: [
      "この会社を作ったのは、私が高校2年生のときでした。当時、相談できる大人は親と学校の先生くらいで、この先どうなるのか不安なまま過ごしていました。",
      "変わったきっかけは、同い年で学校を辞めて起業していた人との出会いです。何かを教わったわけではありません。そういう人がいると知っただけで、世界が急に広くなりました。",
      "あのとき自分の世界を広げてもらったのと同じことを、いまは仕事としてやっています。だから共創は、事業がうまくいってから掲げた旗ではありません。会社を作った理由そのものです。",
    ],
  },
  {
    no: "02",
    h: "発注先ではなく、共創相手へ。",
    body: [
      "小さな会社や個人のお店に、Web担当の社員はいません。ホームページは作ったきりになり、SNSは最初の数本で止まる。やる気がないからではなく、やる人がいないからです。",
      "私たちはその席に、外から座ります。作って納めて終わりにすると、何を出すのか、効いていないものをやめるのかを決める人が、いないままになります。",
      "文章も、画像も、毎月の更新も、機械が数分で出すようになりました。作る作業そのものに、昔ほどの値段はつきません。では、何が残るのか。決めることと、現場に立つことの二つだけだと思っています。",
    ],
  },
  {
    no: "03",
    h: "現場にいるから、つくれるものがある。",
    body: [
      "会議室で聞く困りごとと、現場で起きている困りごとは、だいたい違います。毎日やっている人は、慣れてしまった不便を困りごとだと思っていません。だから聞いても出てきません。",
      "催しの日に人が受付に立つ。来場者の声を集める。写真を撮る。その場にいないとできない仕事です。ここを人に残しているのは、手が足りないからではなく、立っていないと分からないことがあるからです。",
      "技術に詳しくない人と、対等に話せること。これがいちばん難しいと思っています。専門用語で押し切るのは、対話ではありません。",
    ],
  },
  {
    no: "04",
    h: "始めた数より、終えた数。",
    body: [
      "2022年の創業から、いくつも事業を始めて、いくつも終えてきました。譲ったものもあります。終えた判断を記録として残しているのは、見栄えのためではありません。",
      "「効かないものはやめます」と書く会社は多い。やめた記録を出している会社は少ない。始めることより、終えることのほうが難しいからです。",
      "失敗を減点だとは思っていません。動かなかったときだけ、値はゼロです。やめる判断を実際にした人間が、同じ物差しをお客さまのWebにも当てます。",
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
