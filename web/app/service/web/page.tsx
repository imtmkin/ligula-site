import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import JsonLd from "@/components/site/JsonLd";

export const metadata: Metadata = {
  title: "ホームページの開設・改修・運営",
  description:
    "ホームページの開設と改修から、毎月の運営とSNSまで。必要な仕組みは自分たちでつくります。追う数字をひとつ決め、効いていなければやめます。",
};

/* 現行サイトの /service/web/ を新しい意匠で組み直す。文は書き換えない。
   金額は ligula/pricing.md が正本。2026-12-03 に突き合わせて一致を確認した。
   片方だけ直すとずれるので、ここの数字を動かすときは必ず pricing.md も見る。

   現行サイトにある穿孔機の写真と、その説明（「穴を開けるのは人、読んで数えるのは機械」）は
   運んでいない。2026-12-03 に本人の判断で型紙・穿孔機・紋紙の写真を全廃したので、
   あとから足すものでもない。説明だけ残すと何を指すのか分からなくなるため、文も外してある。 */

const STEPS = [
  { h: "2日", body: "はじめに、数字を見て、ひと月の打ち手を組み立てます。出すもの、直すもの、やめるものを並べてお持ちします。" },
  { h: "15分", body: "つぎに、経営者が決めます。出すか、直すか、やめるか。判断の材料は毎回こちらで揃えます。" },
  { h: "ひと月", body: "あとは、仕組みが動かします。予約投稿も、更新の反映も、表示の点検も、人の手を使いません。" },
  { h: "翌月5日", body: "おわりに、1枚の経営報告が届きます。何をして、どの数字がどう動いたかだけを書きます。" },
];

const DOES = [
  { h: "数字を読む", body: "アクセス、問い合わせ、予約、来店。追う数字を最初にひとつ決めて、そこだけを見ます。" },
  { h: "やめる判断", body: "効いていない施策は止めます。続けること自体を目的にしません。" },
  { h: "保守", body: "文章と写真の差し替え、表示とリンクの点検、不具合の一次対応、サーバーと証明書の管理。" },
  { h: "SNS", body: "ひと月ぶんの計画、画像と文章の制作、予約投稿、コメントとメッセージの一次対応。" },
  { h: "ライティング", body: "聞き取り、構成、執筆、事実と表記の確認、公開までを引き受けます。" },
  { h: "経営報告", body: "翌月5日に、何をして、どの数字がどう動いたかを1枚にまとめて送ります。" },
];

const HOURS: ReadonlyArray<readonly [string, string]> = [
  ["ひと月ぶんの計画を見る", "10分"],
  ["直しを伝える", "10分"],
  ["公開前の確認", "10分"],
  ["月次の経営報告を読む", "20分"],
  ["合計", "50分"],
];

const PLANS: ReadonlyArray<readonly [string, string, string, string]> = [
  ["保守", "月1〜2時間", "10,000円／月",
   "点検、文章と写真の差し替え（月2件まで）、不具合の一次対応、サーバーと証明書の管理、月次の経営報告。サーバーとドメインの費用も、この中に入っています。"],
  ["運営", "月3時間", "25,000円／月",
   "保守のすべてに加えて、追う数字の設計、ひと月の打ち手、やめる判断。"],
  ["運営＋制作", "月6時間", "45,000円／月",
   "運営のすべてに加えて、ライティング（月1本）、撮影の手配、ページの追加（月1枚まで）。"],
];

const SNS: ReadonlyArray<readonly [string, string, string, string]> = [
  ["ライト", "月4本／月8時間", "50,000円／月",
   "ひと月の計画、画像と文章の制作、予約投稿、コメントとメッセージの一次対応。"],
  ["スタンダード", "月8本＋ストーリーズ週2／月15時間", "100,000円／月",
   "ライトのすべてに加えて、数字のレポートと、月1回の打ち合わせ。"],
  ["フル", "月12本＋動画2本／月26時間", "180,000円／月",
   "スタンダードのすべてに加えて、リールの編集と、月1日の現地撮影。"],
];

const FAQ = [
  { q: "制作会社や広告代理店と何が違いますか。", a: "作ることと出稿することを目的にしていない点です。先に追う数字をひとつ決め、そこから逆算して毎月の打ち手を組み、効いていなければやめます。私たち自身が、数字の立たない事業を自分で終わらせた会社です。" },
  { q: "いまあるホームページでも頼めますか。", a: "はい。いまの作りのまま引き取れるか、作り直したほうが早いかを先に見てからお伝えします。" },
  { q: "打ち合わせは毎月ありますか。", a: "決まった定例は置いていません。ひと月に3回、出すか・直すか・やめるかを決めていただくだけです。" },
  { q: "遠方でも頼めますか。", a: "打ち合わせも承認もオンラインで回るように組んであります。現地での撮影や受付が必要な場合だけ、回数と範囲を先に決めます。" },
  { q: "アカウントの名義はどうなりますか。", a: "お客さまの名義で作り、権限をお預かりする形にしています。契約が終わればお預かりを外すだけです。" },
  { q: "やめたいときはどうすればいいですか。", a: "その旨をお知らせください。アカウントと原稿、画像の一式をお渡しして終わります。" },
  { q: "急ぎの更新にも対応しますか。", a: "営業日であれば当日中の着手を基本にしています。日付の決まっているものは先に予定へ組み込みます。" },
  { q: "料金はいくらですか。", a: "上の「料金」に段ごとの月額を出しています。範囲が目安を超えるときは、その月だけ上の段に上げるか、単発でお見積もりします。イベント当日の現地対応は別です。" },
];

/* よくある質問を FAQPage にする。**上の FAQ 配列をそのまま使う。**
   構造化データ側に文面を書き写すと、画面を直したときに片方だけ古くなる。
   「片方だけ直すとずれる」は料金で既に起きている事故なので、ここでは配列を1つに保つ。 */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Tiers({ rows }: { rows: ReadonlyArray<readonly [string, string, string, string]> }) {
  return (
    <dl className="facts">
      {rows.map(([name, hours, price, body]) => (
        <div key={name} style={{ display: "contents" }}>
          <dt>{name}<br />{hours}</dt>
          <dd><strong>{price}</strong><br />{body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ServiceWebPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <SiteCube turnBase={1.2} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="15" aria-labelledby="sw-h">
        <p className="mono">Web Build &amp; Operations</p>
        <h1 id="sw-h" className="sec__h lede__h">
          ホームページから、<br />次の事業をつくる。
        </h1>
        <p className="sec__lead">
          ホームページの開設と改修から、毎月の運営とSNSまで。必要な仕組みは自分たちでつくります。
          追う数字をひとつ決め、効いていなければやめます。
        </p>
      </section>

      <section className="sec on-paper" data-scene="16" aria-labelledby="sw-flow">
        <div className="pg__say">
          <p className="mono">Month</p>
          <h2 id="sw-flow" className="sec__h">ひと月の通り道</h2>
        </div>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {STEPS.map((s) => (
            <li className="card" key={s.h}>
              <p className="card__h">{s.h}</p>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-navy sec--open" data-scene="17" aria-labelledby="sw-does">
        <div className="pg__say">
          <p className="mono">Scope</p>
          <h2 id="sw-does" className="sec__h">やること</h2>
        </div>
        <ul className="cards pg__full">
          {DOES.map((d) => (
            <li className="card" key={d.h}>
              <p className="card__h">{d.h}</p>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec on-paper" data-scene="18" aria-labelledby="sw-hours">
        <div className="pg__say">
          <p className="mono">50 min</p>
          <h2 id="sw-hours" className="sec__h">経営者が使う時間</h2>
        </div>
        <div className="pg__body">
          <div className="prose">
            <p>
              決めることだけを残すと、ひと月に使っていただく時間はこれだけになります。
              イベント当日がある月は、現地の時間を別にいただきます。
            </p>
          </div>
          <dl className="facts">
            {HOURS.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{v}</dt>
                <dd>{k}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec on-dark sec--open" data-scene="19" aria-labelledby="sw-price">
        <div className="pg__say">
          <p className="mono">Pricing</p>
          <h2 id="sw-price" className="sec__h">料金</h2>
        </div>
        <div className="pg__body">
          <div className="prose">
            <p>
              料金は二階建てです。毎月いただく月額と、伸びた分からいただく歩合。
              月額を低くしてあるのは、歩合があるからです。
            </p>
            <h3>月額は低く。増えた分を、分けます。</h3>
            <p>
              これが歩合です。WebやSNSを経由して生まれた売上、または一緒に立ち上げた
              新しい収益源の売上に対して、決めた割合をいただきます。仕入れの重いお仕事では、
              売上ではなく粗利から。生まれなかった月にいただくのは、月額だけです。
            </p>
            <p>
              割合と、何にかけるかは、お話を伺ってから決めます。契約の前に紙に書いて、
              お互いに確かめます。数えられないものにはかけません。歩合は契約全体で一本で、
              Web運営とSNS運用で二重にはいただきません。
            </p>
          </div>
        </div>

        <div className="pg__full">
          <h3 className="sec__h">毎月の運営</h3>
          <Tiers rows={PLANS} />

          <h3 className="sec__h">SNS運用（別立て）</h3>
          <div className="prose">
            <p>
              毎月の運営には入れていません。SNSの運用は、それだけで成り立つ仕事なので、
              混ぜると中身が薄くなります。1アカウントにつきの金額で、2つ目からは20％引きです。
            </p>
          </div>
          <Tiers rows={SNS} />

          <div className="prose">
            <p>
              サーバーとドメインは、月額に含みます。当社のサーバーに置く場合の話です。
              すでにお持ちの契約をそのまま使うとき、上位のプランやネットショップが要るときは、
              実費を別にいただきます。ドメインの名義はお客さまのままです。お支払いだけこちらで
              まとめ、契約が終わればお戻しします。
            </p>
            <p>
              入らないもの。広告の出稿費、有料ツールの利用料、撮影の交通費、イベント当日の現地対応。
              かかった額のまま別途ご請求します（上乗せはしません）。金額はすべて税別です。
            </p>
            <p>
              まずは3か月。打ち手が数字に出るまで3か月かかるので、そこまではお付き合いください。
              以降は1か月前にお知らせいただければ終われます。段は月単位で上げ下げできます。
            </p>
          </div>
        </div>
      </section>

      <section className="sec on-paper" data-scene="20" aria-labelledby="sw-faq">
        <div className="pg__say">
          <p className="mono">FAQ</p>
          <h2 id="sw-faq" className="sec__h">よくある質問</h2>
        </div>
        <div className="pg__body">
          <div className="prose">
            {FAQ.map((f) => (
              <section key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <Contact scene="21" />
      <Footer />
    </>
  );
}
