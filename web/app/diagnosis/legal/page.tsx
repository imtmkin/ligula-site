import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "ホームページ診断｜特定商取引法に基づく表記",
  description: "株式会社Ligulaのホームページ診断（単発購入）の販売条件・納期・返金について。",
  alternates: { canonical: "https://ligula.jp/diagnosis/legal/" },
};

const FACTS = [
  [
    "役務提供事業者・代表者",
    "株式会社Ligula　代表取締役 今井 智紀"
  ],
  [
    "所在地",
    "〒257-0001 神奈川県秦野市鶴巻北二丁目5番20号"
  ],
  [
    "お問い合わせ",
    "info@ligula.jp　平日10時〜18時（日本時間、祝日・12月29日〜1月3日を除く）"
  ],
  [
    "電話番号",
    "お申し込み前に上記メールアドレスへご請求いただければ、遅滞なくメールで開示します。"
  ],
  [
    "サイト",
    "https://ligula.jp/"
  ],
  [
    "サイトURL",
    "https://ligula.jp/"
  ],
  [
    "サービス内容",
    "1回につき公開サイト1件。現状の課題と改善の優先順位をまとめた診断PDF 1点と、トップページの最初に見える範囲のデザイン案3点（静止画）をお届けします。"
  ],
  [
    "対象外",
    "下層ページのデザイン、編集用データ、追加案、好みによる修正、実装、保守・運用。追加のご依頼は別途お見積もりし、ご承諾後に実施します。検索順位や売上の向上を保証するものではありません。"
  ],
  [
    "販売価格・追加費用",
    "税込19,800円（本体18,000円、消費税1,800円）。通信費はお客様負担。送料・カードの決済手数料のご負担はありません。請求書払いの場合、振込手数料はお客様負担です。"
  ],
  [
    "支払方法・時期",
    "Stripe経由のクレジットカード一括払い。決済完了時に契約成立。自動更新はありません。口座からの引落日はカード会社の規定によります。請求書払い（銀行振込）をご希望の場合は、お申し込み前に info@ligula.jp へご相談ください。お支払い期日、契約成立の時期、納期の起算日をメールでお知らせし、ご承諾いただいたうえで承ります。"
  ],
  [
    "申込期限",
    "期限なし。受付停止中はお申し込みいただけません。"
  ],
  [
    "提供方法・時期",
    "決済が完了し、氏名、連絡用メールアドレス、閲覧可能な対象URLがすべて揃った日の翌営業日を1日目として、5営業日目の18時までにメールで納品します。営業日は土日祝日と12月29日〜1月3日を除く平日（日本時間）です。"
  ],
  [
    "情報不足・診断不能",
    "不備があれば決済の翌営業日までにメールでご連絡します。当社からの連絡後7日以内に必要情報が揃わない場合、または診断できない場合は、注文を取り消し全額返金します。"
  ],
  [
    "キャンセル",
    "納品メール送信前までに当社へ届いたお申し出は、着手後も全額返金します。決済時またはお申し込み時のメールアドレスから、氏名と対象URLを添えて info@ligula.jp へご連絡ください。営業時間外もメール到着時刻で判定します。納品後のお客様都合によるキャンセル・返金は承りません。"
  ],
  [
    "不備・遅延",
    "ファイル破損、案数不足、対象サイトの取り違え等は無償で再送・修正します。当社の責任で納期を過ぎた場合は、納品前に延長へのご同意をいただけなければ全額返金します。提供内容の不備を合理的な期間内に解消できない場合も全額返金します。法令上認められる権利を制限しません。"
  ],
  [
    "返金方法",
    "重複決済は重複分を返金します。返金確定から5営業日以内に元のカードへ返金手続きを行います。請求書払いの場合は、同じ期間内にご指定の銀行口座へ振り込みます。明細への反映時期はカード会社により異なります。"
  ],
  [
    "事例掲載",
    "お客様の事前の承諾なく、診断結果やデザイン案を制作実績として公開しません。"
  ]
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
          ホームページ診断PDF＋UIデザイン3案の単発購入に適用されます。
        </p>
      </section>

      <section className="sec on-paper" aria-labelledby="law-facts">
        <div className="pg__full">
          <h2 id="law-facts" className="sec__h">表示事項</h2>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v.split("info@ligula.jp").map((part,i) => <span key={i}>{i > 0 && <a href="mailto:info@ligula.jp">info@ligula.jp</a>}{part}</span>)}</dd>
              </div>
            ))}
          </dl>
          <p><a href="/service/web/#order">← ホームページ診断の申込内容に戻る</a></p>
        </div>
      </section>

      <Contact scene="24" />
      <Footer />
    </>
  );
}
