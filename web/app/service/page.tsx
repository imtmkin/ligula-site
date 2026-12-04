import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import ServiceFigure from "@/components/figures/ServiceFigure";
import { BUSINESS } from "@/content/copy/cube";

export const metadata: Metadata = {
  title: "事業紹介",
  description:
    "株式会社Ligulaが引き受けている仕事と、その料金。ホームページの開設・改修・運営、システム開発、イベント受付代行、来場者の声を集めるイベントアンケートボード。つくって終わらせず、現場に入って直し続けます。",
};

/* いま実際に引き受けている4つ。現行サイトの詳細ページに書いてある内容だけを使う。
   3列のカードにはしない（要件 §7）。1本の罫の上に並べる。

   2026-12-04 今井の指示で4つに組み替えた。「システム開発もできる」→ 独立した行。
   04 の名前は事業の名前。道具の名前「たらればボード」はリードの中に残している。
   URL（/service/tarareba-board/）は変えない（既存URLを壊さない）。

   ── 2026-12-05 番号をやめた ───────────────────────
   前はこの4つに 01〜04 を振っていた。上の「私たちの事業」も 01〜03 を持つので、
   **同じページに「02」が2つ出ていた**（02 業務支援事業 と 02 システム開発）。
   事業の番号は情報設計の指示書 §4 が決めたもので動かせないため、こちらを外す。
   行の区切りは罫がしている。番号が無くても並びは読める。 */

type Work = {
  /* 右の列に置く図。4つとも components/figures/ServiceFigure.tsx にある。 */
  fig: "web" | "system" | "event" | "board";
  /** ページ内リンクの行き先。詳細ページが無い行を他のページから指すために使う。 */
  id?: string;
  ja: string;
  en: string;
  lead: string;
  body: string;
  does: readonly string[];
  time: string;
  href?: string;
  /** 行き先が詳細ページでないときの札。既定は「〜のくわしい話」。 */
  linkLabel?: string;
};
const WORK: ReadonlyArray<Work> = [
  {
    fig: "web" as const,
    ja: "ホームページの開設・改修・運営",
    en: "Web Build & Operations",
    lead: "つくるところから、毎月動かすところまで。必要な仕組みは自分たちでつくります。",
    body:
      "追う数字を最初にひとつ決めて、そこから逆算してひと月の打ち手を組みます。" +
      "効いていなければやめます。翌月5日に、何をして、どの数字がどう動いたかだけを書いた1枚が届きます。",
    does: ["ホームページの開設・改修", "必要な仕組みの開発", "数字を読む／やめる判断", "保守・表示とリンクの点検", "SNSの計画・制作・予約投稿", "ライティング", "月次の経営報告"],
    time: "経営者に使っていただくのは、ひと月に50分",
    href: "/service/web/",
  },
  {
    fig: "system" as const,
    id: "system",
    ja: "システム開発",
    en: "Software Development",
    lead: "業務に合わせて、仕組みをつくります。既製品に業務を合わせません。",
    /* 2026-12-05 末尾を書き換えた。前は「つくるところと動かすところをひとつで持つので」
       で終わっていて、**単発で頼みたい相手に「運用込みが前提」と読めた**（pricing.md の指摘）。
       単発も受けると書き、選べることをはっきりさせる。 */
    body:
      "既製のサービスに業務を合わせると、使わない機能の分だけ手順が増えます。" +
      "業務の流れを先に整理して、手で持つところと機械に渡すところを分けます。" +
      "イベントの受付も、来場者の声を集めるボードも、自分たちで作って自分たちで現場に持ち込んだものです。" +
      "つくったあとも現場に入っているので、使ってみて見つかった不便をそのまま直せます。" +
      "つくるところまで、という引き受け方もします。公開したあとを月額で持つかどうかは、お選びいただけます。",
    does: ["業務の流れの整理", "仕組みの設計と開発", "公開したあとの改修", "自社プロダクトの開発・提供"],
    time: "料金はこのページの下に出しています",
    href: "#price",
    linkLabel: "システム開発の料金を見る",
  },
  {
    fig: "event" as const,
    ja: "イベント受付代行",
    en: "Event Operations",
    lead: "受付の流れを設計して、当日は現地に立ちます。",
    body:
      "前もって名簿の作り方、当日の導線、必要な人数と道具を決めてお渡しします。" +
      "当日は人が現地に入り、受付から撤収まで。終わったあと、来場者数と集まった声と写真をまとめた1枚をお送りします。",
    does: ["受付の流れの設計", "当日の受付と案内", "写真の記録", "事後の1枚"],
    time: "毎月の契約ではなく、日程が決まった日だけ",
    href: "/service/event/",
  },
  {
    fig: "board" as const,
    ja: "イベントアンケートボード",
    en: "Tarareba Board",
    lead: "来場者の声を、その場で集めます。道具の名前は「たらればボード」です。",
    body:
      "会場にQRコードを置くだけ。アプリは要りません。届いた声が会場のモニターに流れるので、" +
      "読まれているのが見えて、次の人がまた書きます。終わったあとは、集まった声と投票結果が1枚で残ります。",
    does: ["来場者の声", "ファン投票", "出展者や協賛先に渡せる結果", "荒れたときに止める手段"],
    time: "次の企画を決めるときの材料になる",
    href: "/service/tarareba-board/",
  },
];

/* システム開発の段。2026-12-05 今井が確定した。
   **金額の正本は maimai_os/ligula/pricing.md。**ここを直すときは、先に向こうを直す。
   片方だけ直すと、営業資料で言った額と画面に出る額がずれる。

   **段に番号を振らない。**このページには「私たちの事業」の 01〜03 が既にある。
   ここにも番号を足すと、02 が「業務支援事業」「実装まで」で二重になる。

   計算機（components/estimate/Estimate.tsx）には載せない。案件ごとの見積もりのため。 */
type Step = {
  name: string;
  /** 折れてよい場所。1要素が1かたまりで、かたまりの中では折らない。 */
  price: readonly string[];
  body: string;
  /** 手元に何が残るか。書けるものだけ書く（書いた時点で約束になる）。 */
  gives?: readonly string[];
};
const STEPS: readonly Step[] = [
  {
    name: "業務を調べる",
    price: ["30,000円"],
    body:
      "2時間ほどお話をうかがって、1枚にまとめてお渡しします。実装はしません。" +
      "つくらないほうがよいと判断したときは、そう書きます。",
    /* 2026-12-05 今井の指摘「アウトプットが見えない」で足した。
       お金を払って何が手元に残るのかを、本文ではなく並べて見せる。 */
    gives: ["いまの業務の流れ", "手で持つところと機械に渡すところの線引き", "つくる場合の費用と期間の見込み"],
  },
  {
    name: "実装まで",
    price: ["450,000円〜"],
    body: "入力の形、データの流れ、通知まで。実際に業務で使える状態にしてお渡しします。",
  },
  {
    name: "管理まで",
    price: ["750,000円〜"],
    body:
      "一覧・編集・権限の管理ページを足します。中身の追加や修正を、" +
      "社内の方だけで進められる状態にします。",
  },
  {
    name: "運用まで",
    /* 右の列は狭いので、折れてよい場所を自分で決める。配列の1要素が1かたまりで、
       かたまりの中では折れない。`word-break:keep-all` では「10,000〜」で割れた。 */
    price: ["＋ 月額", "10,000〜25,000円"],
    body:
      "サーバーとドメイン、公開したあとの改修を月額で持ちます。上の段に足す形です。" +
      "つくって納めて終わりにしません。",
  },
];

export default function ServicePage() {
  return (
    <>
      <SiteCube turnBase={0.9} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="svc-h">
        <p className="mono svc__label">Business</p>
        <h1 id="svc-h" className="sec__h lede__h">
          技術をつくる。<br />事業を、共につくる。
        </h1>
        <p className="sec__lead">
          事業は3つです。どれも、つくって納めて終わりにしません。
          現場に入って、実際に業務を担って、そこで見つけた課題を技術で直すところまでを仕事にしています。
        </p>
      </section>

      {/* 3つの事業。2026-12-05 追加（情報設計の指示書 §4）。
          トップとフッターの「開発事業について」などがここの錨を指している。
          **id を変えない。**build / operate / create の3つ。
          下の「引き受けている仕事」は、この3事業の中身にあたる。 */}
      <section className="sec on-navy biz-sec" data-scene="12" aria-labelledby="svc-biz-h">
        <h2 id="svc-biz-h" className="sec__h">私たちの事業</h2>
        <ol className="biz biz--page">
          {BUSINESS.map((b) => (
            <li key={b.en} id={b.en.toLowerCase()} className="biz__i">
              <div className="biz__head">
                <span className="mono biz__no">{b.no}</span>
                <span className="mono biz__en">{b.en}</span>
                <h3 className="biz__h">{b.ja}</h3>
              </div>
              <p className="biz__body">{b.body}</p>
              <ul className="biz__does">
                {b.does.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec on-paper svc" data-scene="13" aria-labelledby="svc-list-h">
        <h2 id="svc-list-h" className="sec__h">引き受けている仕事</h2>
        <ol className="svc__rows">
          {WORK.map((w) => (
            <li key={w.en} id={w.id} className="svc__row">
              <div className="svc__say">
                <h3 className="svc__name">{w.ja}</h3>
                <p className="mono mono--asis svc__en">{w.en}</p>
                <p className="svc__lead">{w.lead}</p>
                <p className="svc__body">{w.body}</p>
                <p className="svc__time">{w.time}</p>
                {w.href ? (
                  <a className="svc__link" href={w.href}>
                    {w.linkLabel ?? `${w.ja}のくわしい話`}<span aria-hidden="true"> →</span>
                  </a>
                ) : null}
              </div>
              <div className="svc__side">
                <ServiceFigure of={w.fig} />
                <ul className="svc__does">
                  {w.does.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 料金 ───────────────────────────────
          2026-12-05 追加。金額は上の STEPS、正本は maimai_os/ligula/pricing.md。

          無料の「サイトを見る」は**システム開発の段の外**に置く。
          これは会社全体の入口で、システムの話がまだ無い相手にも出せるもの。
          段の中に入れると「開発を頼む人向け」に読めるので、罫ではなく枠で分ける。 */}
      <section id="price" className="sec on-dark prc" data-scene="12" aria-labelledby="prc-h">
        <div className="prc__say">
          <p className="mono">Pricing</p>
          <h2 id="prc-h" className="sec__h">料金</h2>
          <p className="sec__lead">
            まず、無料でお出しできるものがあります。そのあとは、
            どこまでを引き受けるかで段に分かれます。金額はすべて税別です。
          </p>
        </div>
        <p className="prc__other">
          ホームページの運営の月額、イベント受付代行、イベントアンケートボードの料金は、
          それぞれのページに出しています。
        </p>

        <div className="prc__free">
          <p className="mono prc__tag">無料</p>
          <h3 className="prc__free-h">サイトを見る</h3>
          <p className="prc__free-body">
            いまお使いのホームページを拝見して、直したほうがよい点だけを1〜2枚にまとめてお渡しします。
            つくり直したものをお見せすることはしません。読んで、そのまま社内で使っていただけます。
          </p>
          <ul className="prc__rules">
            <li>1社につき1回</li>
            <li>お伝えするのは3つまで</li>
            <li>前に手がけた会社の批判はしません</li>
          </ul>
          <a className="btn" href="#say">サイトを見てもらう</a>
        </div>

        <h3 className="prc__steps-h">システム開発</h3>
        <p className="prc__steps-lead">
          下から順に上げていけます。はじめから上の段で始めることもできます。
        </p>
        <ol className="prc__steps">
          {STEPS.map((s) => (
            <li key={s.name} className="prc__i">
              <h4 className="prc__name">{s.name}</h4>
              <div className="prc__body">
                <p>{s.body}</p>
                {s.gives ? (
                  <>
                    <p className="prc__gives-h">お渡しするもの</p>
                    <ul className="prc__gives">
                      {s.gives.map((g) => <li key={g}>{g}</li>)}
                    </ul>
                  </>
                ) : null}
              </div>
              <p className="prc__price">
                {s.price.map((t) => <span key={t}>{t}</span>)}
              </p>
            </li>
          ))}
        </ol>
        <ul className="prc__fine">
          <li>「実装まで」と「管理まで」の「〜」は、引き受ける範囲が案件ごとに違うためです。お見積もりで確定します。</li>
          <li>「業務を調べる」の 30,000円 は、そのまま「実装まで」に進まれる場合に差し引きます。</li>
          <li>「サイトを見る」は、いまホームページをお持ちの方にお出ししています。お持ちでない場合は「業務を調べる」から始めます。</li>
          <li>金額はすべて税別です。現地までの交通費は実費で別途いただきます。</li>
        </ul>
      </section>

      <section className="sec on-navy sec--open svc__why" data-scene="12" aria-labelledby="svc-why-h">
        <div className="svc__why-say">
          <p className="mono">Engineering-Powered Operations</p>
          <h2 id="svc-why-h" className="sec__h">
            業務代行で、<br />終わらせない。
          </h2>
        </div>
        <div className="svc__why-body">
          <p className="sec__lead">
            イベントの受付なら、人を手配するだけでは終わりません。業務の流れを設計し、
            必要なら受付の仕組みそのものをつくり、当日は現地に立ち、終わってから直します。
            分けずに一体で持つから、現場でしか見つからない課題が見つかります。
          </p>
          <p className="svc__note">
            システム開発の料金は上に、そのほかの料金は各ページに出しています。
            範囲が目安を超えるときは、その月だけ上の段に上げるか、単発でお見積もりします。
            金額はすべて税別です。
          </p>
        </div>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
