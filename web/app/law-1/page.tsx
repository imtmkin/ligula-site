import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description:
    "株式会社Ligula の特定商取引法に基づく表記です。月額のサービスをお申し込みいただく際の、販売条件・支払い方法・提供時期を表示しています。",
};

/* 法定表記。現行サイトの /law-1/ の文言をそのまま運ぶ。
   法律で表示が決まっている文書なので、言い回しを直さない。要約もしない。
   所在地は法定表記として必要なので載せる（本文でブランドの売りにはしない）。
   電話番号は出さない。現行サイトと同じく「請求があれば遅滞なく開示」とする。

   キューブは読ませるページ用の場面（23〜26）で出す。show は 0.10〜0.18 と薄く、
   shiftX 0.50 以上で画面の右端から半分外に出る。本文が乗る on-paper の面は
   地を敷くので、条文の上にキューブが重なることはない。
   見出しに .lede__h を使わないのは、あれが text-wrap:nowrap で、
   長い見出しが画面からはみ出すため。 */

const FACTS: ReadonlyArray<readonly [string, React.ReactNode]> = [
  ["法人名", "株式会社Ligula"],
  ["代表責任者", "今井 智紀"],
  ["所在地", "〒257-0001　神奈川県秦野市鶴巻北二丁目5番20号"],
  [
    "電話番号",
    <>
      請求があった場合は遅滞なく開示します。
      <a href="mailto:info@ligula.jp" className="en">info@ligula.jp</a>
      {" "}までご連絡ください。
    </>,
  ],
  ["メールアドレス", <a key="m" href="mailto:info@ligula.jp" className="en">info@ligula.jp</a>],
  ["受付時間", "平日 10:00〜18:00"],
  ["サイトURL", <a key="u" href="https://ligula.jp" className="en">https://ligula.jp</a>],
  ["販売価格", "各サービスページに記載の金額"],
  ["追加手数料等", "インターネット接続に必要な通信回線費等の諸費用"],
  [
    "支払い方法と支払い期限",
    "クレジットカードまたは国内の銀行振込。クレジットカード決済の場合はただちに処理されます。国内の銀行振込の場合は、注文から3日以内にお振り込みいただく必要があります。",
  ],
  ["役務の提供時期", "月額のサービスは、契約成立後、当社が定める開始日から提供します。"],
  ["交換および返品（返金ポリシー）", "お申し込み後の返品またはキャンセルはできません。"],
];

export default function LawPage() {
  return (
    <>
      <SiteCube turnBase={5.0} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="23" aria-labelledby="law-h">
        <p className="mono">Legal</p>
        <h1 id="law-h" className="sec__h">特定商取引法に基づく表記</h1>
        <p className="sec__lead">
          月額のサービスをお申し込みいただく際の、販売条件・支払い方法・提供時期の表示です。
          <br />
          ホームページ診断（19,800円）のお申し込みには、返金条件も含めて<a href="/diagnosis/legal/" style={{ textDecoration: "underline" }}>ホームページ診断の表記</a>が適用されます。
        </p>
      </section>

      <section className="sec on-paper" aria-labelledby="law-facts">
        <div className="pg__full">
          <h2 id="law-facts" className="sec__h">表示事項</h2>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Contact scene="24" />
      <Footer />
    </>
  );
}
