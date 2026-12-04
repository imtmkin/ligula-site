import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "私たちについて",
  description:
    "Webをつくる話から始めて、事業の形が変わるところまで一緒に組む会社です。株式会社Ligulaが、どういう考えで仕事をしているか。",
};

/* 固有の案件・企業名・現場の具体的な状況は書かない。思想として書く。
   ここに書いてよいのは、要件 §1 と §4 で言葉が確定しているものだけ。

   主張は現行サイトで今井が自分の言葉で書いた箇所から引いている
   （site/company/ のごあいさつ、site/index.html の「作る値段は、下がり続ける。」と
   「終えた事業も、値になる。」、site/past-projects/「始めた数より、終えた数。」、
   credo.md の絶対値）。言い回しを言い換えない。

   見出しと各段落の着地は読む人の側に向ける。自分たちの方針の言い換えにしない
   （2026-12-03 今井「見出しから違う。サイト訪問者目線じゃない」）。

   立ち位置は **Webを起点に新しい価値を生む共創の相手**
   （2026-12-04 今井「経営の視点でWebを管理する会社じゃなくて、
   Webを起点に新たな価値を生む共創パートナーとしてブランディングして」）。
   だから「順番を決める席に外から座る」「管理する」「引き受ける」の向きで書かない。
   Webという一手が隣の面まで動かし、その動いた面を一緒に組み直す、という向きで書く。

   土台はこのページの後ろで回っているキューブ。ただし
   **「ルービックキューブ」とは書かない。**要件 §2 で第三者の商標は使わないと決めてあり、
   公開上の名称は Ligula Cube / Modular Cube。6色の玩具の説明（色が足りる・足りない）も書かない。 */
const ESSAYS = [
  {
    no: "01",
    h: "足りないものは、たぶん無い。",
    body: [
      "キューブを崩しても、ピースは1つも減りません。そろっていないのは、並びだけです。",
      "会社も、たいていそうだと思っています。人がいて、場所があって、続けてきた年数があって、来てくれるお客さんがいる。足りないのは新しい何かではなく、その組み合わせのほうです。同じピースでも、組み替えれば別のものになります。",
      "この会社を始めたのは、私が高校2年生のときでした。自分には何も無いと思っていました。変わったきっかけは、同い年で学校を辞めて起業していた人に会ったことです。何かを教わったわけではありません。持っているものの組み合わせが変わっただけでした。",
    ],
  },
  {
    no: "02",
    h: "一手で、隣の面も動く。",
    body: [
      "キューブは、ひとつの面を回すと、隣の面の並びも一緒に変わります。1面だけを直して終わる手は、ありません。",
      "ホームページも同じだと思っています。作り直すと、お客さんの入り方が変わり、聞かれることが変わり、店に立つ人の動き方まで変わります。そこから新しい売り方が立つこともあります。Webの話から始まって、Webの話だけで終わることは、ほとんどありません。",
      "作る作業そのものの値段は、下がり続けています。文章も画像も、機械が数分で出すようになりました。残るのは、つられて動いた面を一緒に組み直すことと、現場に立つことだと思っています。",
    ],
  },
  {
    no: "03",
    h: "見える面は、三つまで。",
    body: [
      "キューブを手に持つと、どう構えても見えるのは3面までです。残りは持ち替えないと見えません。会議室で聞ける話も、だいたい3面ぶんです。",
      "毎日その仕事をしている人は、慣れてしまった不便を困りごとだと思っていません。だから聞いても出てきません。イベント当日に受付に立つ、来場者の声を集める、写真を撮る。ここを人に残しているのは、手が足りないからではなく、立っていないと見えない面があるからです。",
      "そのうえで、技術に詳しくない人と対等に話せること。これがいちばん難しいと思っています。言われたものを納めるだけの間柄だと、持ち替えて見つけたことを出す場所がありません。",
    ],
  },
  {
    no: "04",
    h: "そろった面を、崩せるか。",
    body: [
      "一面だけそろえて止まってしまうのは、その面を崩すのが怖いからです。キューブは、そろったところを一度動かさないと先に進みません。崩しても、ピースは減りません。",
      "2022年の創業から、いくつも事業を始めて、いくつも終えてきました。譲ったものもあります。終えた判断を記録として残しているのは、見栄えのためではありません。",
      "「効かないものはやめましょう」と言う会社は多い。やめた記録を出している会社は少ない。自分で崩したことがない人間が、あなたに「やめましょう」とは言えないと思っています。崩すところは、一緒に手をかけます。",
    ],
  },
];

export default function ThoughtsPage() {
  return (
    <>
      <SiteCube turnBase={3.4} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="th-h">
        <p className="mono th__label">About</p>
        <h1 id="th-h" className="sec__h lede__h">
          同じピースで、<br />何を組むか。
        </h1>
        <p className="sec__lead">
          Webをつくる話から始めて、事業の形が変わるところまで一緒に組みます。
          読んで、合いそうだと思ったら声をかけてください。
        </p>
      </section>

      <section className="sec on-paper th" data-scene="13" aria-labelledby="th-list-h">
        <h2 id="th-list-h" className="sr">私たちの考え方</h2>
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

      {/* 人材育成の考え方。2026-12-05 追加。
          **これは事業ではない**ので、事業紹介には並べない（指示書 §3）。
          文面は 2026-12-05 の指示書で承認済みのものをそのまま使っている。
          共同事業先の社名、始める時期、提供する内容、人材プールの話は書かない。 */}
      <section className="sec on-navy sec--open th__fde" data-scene="12" aria-labelledby="th-fde-h">
        <p className="mono">Local FDE</p>
        <h2 id="th-fde-h" className="sec__h">
          技術と対話力を、<br />地域の力に。
        </h2>
        <p className="sec__lead">
          地域の企業と直接対話し、課題の発見から技術の実装までを担う。
          技術力とコミュニケーション能力を兼ね備えたローカルFDE人材の育成に取り組みます。
        </p>
        <p className="sec__lead">共同事業構想「hatch up」として準備しています。</p>
      </section>

      {/* 会社概要と沿革への線。指示書 §8「会社概要はAboutページ内から
          アクセスできるようにする」による。ナビから COMPANY を外したので、
          ここが唯一の入口になる。消さない。 */}
      {/* 2026-12-05 `sec--open` を外した。`on-paper`（濃い文字）と組み合わせると
          節の地が透けて、後ろのページの地（#171D29）と文字色が**同じ値**になり、
          見出しもリンクも消えていた（本番で実測）。地を自分で塗る。 */}
      <section className="sec on-paper th__links" data-scene="14" aria-labelledby="th-more-h">
        <h2 id="th-more-h" className="sec__h">もっと知る</h2>
        <ul className="th__more-list">
          <li><a className="lnk" href="/company/">会社概要</a></li>
          <li><a className="lnk" href="/past-projects/">これまでの事業（沿革）</a></li>
          <li><a className="lnk" href="/vision/">長期ビジョン</a></li>
        </ul>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
