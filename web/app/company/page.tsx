import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "株式会社Ligula の会社概要です。社名はラテン語で「型破り」。地域の事業者と一緒に伸びる形で、Webとイベントの現場から仕事をしています。2022年設立。",
};

/* 中身は現行サイトの /company/ をそのまま運ぶ。
   場面は下層ページ用のひと続き（15〜21）を節の順に当て、最後の22を Contact に渡す。
   11〜14 を使い回すと7節に対して4つしかなく、途中で巻き戻る。
   文は書き換えない（本人が書いたもの）。並べ方だけ新しい意匠に合わせる。
   所在地は法定表記として会社の情報の表にだけ置く。
   地名をブランドの売りとして本文に出さない。 */

const WORDS = [
  { h: "型紙", body: "同じ文様を何度でも出すための、職人の型。社名の「型破り」はここから来ています。" },
  { h: "紋紙", body: "織る順番を穴で記した紙。人の手を離れても、同じものが織り上がります。" },
  { h: "穴をあける道具", body: "仕組みを作る側の道具です。私たちが立つのは、作る側です。" },
];

const VALUES = [
  { h: "実践値", body: "やってみて出た数字だけを、値として数えます。資料の中で完成させません。" },
  { h: "経験値", body: "一度やったことは残ります。終えた事業も値になります。" },
  { h: "絶対値", body: "他と比べません。動いた大きさだけを見ます。動かなかったときだけ、値はゼロです。" },
];

const CODE = [
  { h: "選択と集中", verb: "捨てる", body: "効かないものはやめます。やめた記録を残します。" },
  { h: "仕組み化", verb: "残す", body: "人がやらなくていいことは、人がやりません。決めることと現場だけを持ちます。" },
  { h: "共伸", yomi: "きょうしん", verb: "伸ばす", body: "クライアントと共に伸びます。相手が伸びなければ、私たちも伸びない形にします。" },
];

const FACTS: ReadonlyArray<readonly [string, React.ReactNode]> = [
  ["社名", "株式会社Ligula（リグラ）"],
  ["設立", "2022年8月31日"],
  ["代表取締役", "今井 智紀"],
  ["事業内容", "ホームページの開設・改修・運営、システム開発、SNS運用、イベント受付・記録、自社プロダクトの開発・提供"],
  ["体制", "窓口とディレクションは社内。撮影、ライティング、イベント当日のスタッフは、外部のメンバーと組んで手配します。"],
  ["お客さま", "飲食、教室、イベント会場など、現場のある事業者。一緒に伸びる形で、長く組める相手と仕事をしています。"],
  ["所在地", "〒257-0001　神奈川県秦野市鶴巻北二丁目5番20号"],
  ["連絡先", <a key="m" href="mailto:info@ligula.jp" className="en">info@ligula.jp</a>],
];

export default function CompanyPage() {
  return (
    <>
      <SiteCube turnBase={2.4} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="co-h">
        <p className="mono">Company</p>
        <h1 id="co-h" className="sec__h lede__h">
          型を、<br />ひとつ外す。
        </h1>
        <p className="sec__lead">
          株式会社Ligula の会社概要です。社名はラテン語で「型破り」。
          地域の事業者と一緒に伸びる形で、Webとイベントの現場から仕事をしています。2022年設立。
        </p>
      </section>

      <section className="sec on-paper" data-scene="16" aria-labelledby="co-hello">
        <div className="pg__say">
          <p className="mono">Greeting</p>
          <h2 id="co-hello" className="sec__h">ごあいさつ</h2>
        </div>
        <div className="pg__body prose">
          <p>
            高校生の頃、同い年で会社を立ち上げた人に出会いました。
            それまで、将来のことを相談できる相手といえば、親か学校の先生くらいでした。
            自分と同じ年の人が、もう自分の手で仕事をつくっている。そのことに驚き、私にもできるかもしれないと思いました。
            私がLigulaを立ち上げたのは、高校2年生のときです。
          </p>
          <p>
            いま、私が面白いと感じているのは、挑戦の始まりが、誰かが何十年も続けてきた仕事の中にもあることです。
          </p>
          <p>
            たとえば、昔から街の人に親しまれてきたお店。どうしてお客さんは、何十年もそこに通うのか。
            これからも残したいものは何か。店主の隣で一緒に働いてみると、外から見ているだけではわからなかったことが見えてきます。
            そこに、自分が身につけた技術やアイデアを持ち寄ったら、どんな商いが生まれるでしょうか。
          </p>
          <p>
            私たちが地域にこだわるのは、そこで仕事をする人も、暮らす人も、顔の浮かぶ相手だからです。
            いつも通うお店の人が困っていたら、少しでも力になりたい。
            そのお店が明日も開いていることは、そこに通う私たちにとっても、うれしいことです。
          </p>
          <p>
            Ligulaの仕事は、ホームページを一緒につくったり、日々の手間を減らす仕組みを考えたりするところから始まります。
            そうして顔を合わせるうちに、「実は、こんなことをやってみたかった」と話してもらえる関係を、私は大切にしたいと思っています。
          </p>
          <p>
            かつて、一人との出会いが私の世界を広げてくれました。
            今度は私たちが、街で仕事を続けてきた人と、これから自分の力で何かを始めたい人が出会い、一緒に働く機会をつくりたい。
            誰かが大切にしてきた仕事が、次の誰かの挑戦の始まりになる。そんな未来を、地域の皆さんと一緒につくっていきます。
          </p>
          <p className="pg__sign">株式会社Ligula　代表取締役　今井 智紀</p>
        </div>

      </section>

      <section className="sec on-navy sec--open" data-scene="17" aria-labelledby="co-words">
        <div className="pg__say">
          <p className="mono">Vocabulary</p>
          <h2 id="co-words" className="sec__h">言葉のもとになったもの</h2>
          <p className="sec__lead">
            型を破り、世界を広げる。まだ知らない世界を作り出すとともに、
            挑戦できる人、変化に対応できる人を増やしていきます。
            殻を破って挑むことを、私たちは「リグる」と呼んでいます。
          </p>
        </div>
        <ul className="cards pg__full">
          {WORDS.map((w) => (
            <li key={w.h} className="card">
              <h3 className="card__h">{w.h}</h3>
              <p>{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-dark sec--open" data-scene="18" aria-labelledby="co-values">
        <div className="pg__say">
          <p className="mono">Values</p>
          <h2 id="co-values" className="sec__h">理念</h2>
          <p className="sec__lead">数えるものを、三つに決めています。</p>
        </div>
        <ul className="cards pg__full">
          {VALUES.map((v) => (
            <li key={v.h} className="card">
              <h3 className="card__h">{v.h}</h3>
              <p>{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-paper" data-scene="19" aria-labelledby="co-code">
        <div className="pg__say">
          <p className="mono">Code</p>
          <h2 id="co-code" className="sec__h">行動指針</h2>
          <p className="sec__lead">捨てて、残して、一緒に伸びる。この順番で動きます。</p>
        </div>
        <ul className="cards pg__full">
          {CODE.map((c) => (
            <li key={c.h} className="card">
              <h3 className="card__h">
                {c.h}
                {c.yomi ? <span className="card__yomi">{c.yomi}</span> : null}
                <span className="card__yomi">— {c.verb}</span>
              </h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-navy sec--open" data-scene="20" aria-labelledby="co-vision">
        <div className="pg__say">
          <p className="mono">Vision</p>
          <h2 id="co-vision" className="sec__h">
            世界を広げるきっかけとなる、<br />機会と環境を用意する。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            型を破って世界を広げるには、機会と環境の巡り合わせがきっかけになります。
            それを用意することが、ミッションへの道筋です。
          </p>
        </div>
      </section>

      <section className="sec on-paper" data-scene="21" aria-labelledby="co-facts">
        <div className="pg__say">
          <p className="mono">Profile</p>
          <h2 id="co-facts" className="sec__h">会社の情報</h2>
          <p className="sec__lead">
            2026年に数字の立たない事業を自分で終わらせた経験が、そのまま仕事の中身になっています。
            終えたものの記録は <a href="/past-projects/">これまでの事業</a> に残してあります。
          </p>
        </div>
        <dl className="facts pg__full">
          {FACTS.map(([k, v]) => (
            <div key={k} style={{ display: "contents" }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Contact scene="22" />
      <Footer />
    </>
  );
}
