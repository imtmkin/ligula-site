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
    "株式会社Ligulaが引き受けている仕事。ホームページの開設・改修・運営、システム開発、イベント受付代行、来場者の声を集めるイベントアンケートボード。つくって終わらせず、現場に入って直し続けます。",
};

/* いま実際に引き受けている4つ。現行サイトの詳細ページに書いてある内容だけを使う。
   3列のカードにはしない（要件 §7）。番号を大きく振った行で、1本の罫の上に並べる。

   2026-12-04 今井の指示で4つに組み替えた。「システム開発もできる」→ 02 として独立。
   以降は 03 イベント受付代行、04 イベントアンケートボード。
   **02 には詳細ページがまだ無い。**値段が案件ごとなので、料金の考え方の整理（`pricing.md`）が
   済むまで作らない。リンクは href のある行だけ出す。
   04 の名前は事業の名前。道具の名前「たらればボード」はリードの中に残している。
   URL（/service/tarareba-board/）は変えない（既存URLを壊さない）。 */

type Work = {
  no: string;
  /* 右の列に置く図。4つとも components/figures/ServiceFigure.tsx にある。 */
  fig: "web" | "system" | "event" | "board";
  /** ページ内リンクの行き先。詳細ページが無い行をトップとフッターから指すために使う。 */
  id?: string;
  ja: string;
  en: string;
  lead: string;
  body: string;
  does: readonly string[];
  time: string;
  href?: string;
};
const WORK: ReadonlyArray<Work> = [
  {
    no: "01",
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
    no: "02",
    fig: "system" as const,
    id: "system",
    ja: "システム開発",
    en: "Software Development",
    lead: "業務に合わせて、仕組みをつくります。既製品に業務を合わせません。",
    body:
      "既製のサービスに業務を合わせると、使わない機能の分だけ手順が増えます。" +
      "業務の流れを先に整理して、手で持つところと機械に渡すところを分けます。" +
      "イベントの受付も、来場者の声を集めるボードも、自分たちで作って自分たちで現場に持ち込んだものです。" +
      "つくるところと動かすところをひとつで持つので、現場で見つかった不便をそのまま直せます。",
    does: ["業務の流れの整理", "仕組みの設計と開発", "公開したあとの改修", "自社プロダクトの開発・提供"],
    time: "範囲が案件ごとに違うので、まずお見積もりします",
  },
  {
    no: "03",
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
    no: "04",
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
            <li key={w.no} id={w.id} className="svc__row">
              <p className="mono svc__no">{w.no}</p>
              <div className="svc__say">
                <h3 className="svc__name">{w.ja}</h3>
                <p className="mono mono--asis svc__en">{w.en}</p>
                <p className="svc__lead">{w.lead}</p>
                <p className="svc__body">{w.body}</p>
                <p className="svc__time">{w.time}</p>
                {w.href ? (
                  <a className="svc__link" href={w.href}>
                    {w.ja}のくわしい話<span aria-hidden="true"> →</span>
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
            料金は各ページに出しています。範囲が目安を超えるときは、その月だけ上の段に上げるか、
            単発でお見積もりします。金額はすべて税別です。
          </p>
        </div>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
