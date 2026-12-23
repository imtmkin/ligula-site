import JapaneseHeading from "@/components/typography/JapaneseHeading";
import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import DesignCompare from "@/components/diagnosis/DesignCompare";
import offer from "@/components/diagnosis/offer.json";
import s from "./diagnosis.module.css";

const price = offer.amount.toLocaleString("ja-JP") + "円";
const title = "経営の視点で見るホームページ診断と改善3案";
const description = `ホームページを入口に、売上を伸ばし利益を残すところまで伴走する戦略パートナー。改善点をまとめたPDFとデザイン3案を税込${price}で。LP制作は10万円〜、全体改修は50万円〜。`;
/* /service/web/ でも同じ中身を出している（2026-12-19）。検索向けの正式な URL は向こう。 */
const url = "https://ligula.jp/service/web/";
/* 本番の決済リンク（2026-12-19発行）。公開用の URL で秘密ではない。環境変数はテスト用リンクに差し替えるときだけ使う。 */
const link = process.env.DIAGNOSIS_PAYMENT_LINK || "https://buy.stripe.com/8x2fZg1L9bjP7Np7573ks0a";
if (!/^https:\/\/buy\.stripe\.com\/(?:test_)?[A-Za-z0-9_-]+$/.test(link)) {
  throw new Error("Stripeの決済リンクを確認してください");
}
const test = link.includes("/test_");

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  ...(test ? { robots: { index: false } } : {}),
  openGraph: { title, description, url, type: "website", siteName: "株式会社Ligula", locale: "ja_JP",
    images: [{ url: "/img/og/ligula-diag.jpg", width: 1200, height: 630, alt: "そのホームページ、利益を生んでいますか。ホームページ診断 税込19,800円" }] },
};

/* 金額の正本は maimai_os/ligula/pricing.md。 */
const VALUES = [
  ["売上を伸ばす", "誰に、何を、どう届けるか。ホームページを見た人が問い合わせや予約に進むまでの道筋を、商売の全体から見直します。"],
  ["利益を残す", "売上だけを追いません。手間と費用のかかり方まで見て、力を入れることと、やめることを一緒に決めます。"],
  ["伴走する", "公開してからが始まりです。追う数字をひとつ決め、毎月の結果を見ながら次の一手を打ちます。"],
];

/* 受け取ったあとの使い方。診断だけで終わってもよいことを、はっきり書く。 */
const USES = [
  { who: "自分で作ってみたい", title: ["AIへの指示書として", "使う。"],
    body: "改善点のPDFとデザイン3案の画像をAIに渡せば、どこを、なぜ、どう直したいかを伝える土台になります。自分で、または社内で作れそうなら、そのまま作っていただいて構いません。",
    note: "お届けするのはPDFと静止画です。編集用のデータは含みません。" },
  { who: "作るところは任せたい", title: ["選んだ案の制作を、", "Ligulaに頼む。"],
    body: "気に入った案をもとに、私たちが制作します。1ページだけでも、サイト全体でも。まず自分で試してみて、難しいところから頼んでいただいても構いません。",
    note: "制作の費用は、診断とは別にお見積もりします。", href: "#price", label: "制作の料金を見る ↓" },
  { who: "作り直すかは、まだ決めていない", title: ["自社を客観的に", "見る。"],
    body: "初めて訪れた人に、自社はどう見えているのか。強みは伝わっているのか。外からの目で確かめて、社内の話し合いや、次に何へ力を入れるかを決める材料にできます。",
    note: "読んで終わりでも構いません。" },
];

const PLANS = [
  { name: "ホームページ診断＋デザイン3案", price, tax: "税込", body: "いまのサイトの改善点を優先順位つきでPDFに。最初の画面の修正案を3つお届けします。", href: "#order", ask: undefined, label: "申込内容を見る ↓" },
  { name: "LP制作", price: "10万円〜", tax: "税別", body: "商品やサービスをひとつに絞り、問い合わせや購入につなげる1ページを制作します。", href: "#say", ask: "LP制作について相談したい", label: "LP制作を相談する ↓" },
  { name: "ホームページ全体改修", price: "50万円〜", tax: "税別", body: "構成、文章、デザインから見直し、事業の伸ばし方に合わせてサイト全体をつくり直します。", href: "#say", ask: "ホームページの全体改修について相談したい", label: "全体改修を相談する ↓" },
];

const applyHref = "mailto:info@ligula.jp?subject=" + encodeURIComponent("ホームページ診断の申し込み") +
  "&body=" + encodeURIComponent([
    "お名前：",
    "診断する公開サイトのURL：",
    "お支払い方法（カード一括払い／請求書払いを相談）：",
    "請求書の宛名（請求書払いを相談する場合）：",
    "気になっていること（任意）：",
    "",
  ].join("\n"));

function Sample() {
  return <div className={s.sample} aria-hidden="true">
    <div className={s.laptop}>
      <div className={s.lid}>
        <div className={s.display}>
          <i className={s.notch} />
          <div className={s.paper}>
            <div className={s.paperHead}>Ligula　 /　 SITE REVIEW <span>01　—　03</span></div>
            <div className={s.paperBody}>
              <div>
                <b>予約ボタンの<br/>見つけやすさ</b>
                <strong>01　優先度　高</strong>
                <p>予約への入口を、ページの最初に。</p>
              </div>
              <div className={s.photo}>SHONAN STAY <i>宿泊予約　→</i></div>
            </div>
          </div>
        </div>
      </div>
      <div className={s.base} />
    </div>
    <div className={s.duo}>
      <div className={s.duoScreen}>
        <StatusBar />
        <div className={s.duoNav}>SHONAN STAY <span>客室　食事　アクセス　☰</span></div>
        <div className={s.duoBody}>
          <p>海と、<br/>暮らすように。</p>
          <span className={s.book}>宿泊予約　→</span>
        </div>
      </div>
    </div>
    <div className={s.phone}>
      <i className={s.keyAction} /><i className={s.keyVolUp} /><i className={s.keyVolDown} />
      <i className={s.keyPower} /><i className={s.keyCamera} />
      <div className={s.screen}>
        <StatusBar island />
        <div className={s.nav}>SHONAN STAY <span>☰</span></div>
        <p>海と、<br/>暮らすように。</p>
        <span className={s.book}>宿泊予約　→</span>
        <i className={s.home} />
      </div>
    </div>
  </div>;
}

/* 端末上部の表示(時刻・電波・Wi-Fi・電池)。見本の飾りなので読み上げない */
function StatusBar({ island = false }: { island?: boolean }) {
  return <div className={s.status}>
    <b>9:41</b>
    {island && <i className={s.island} />}
    <svg viewBox="0 0 62 12" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx=".8" /><rect x="4.6" y="5.6" width="3" height="6.4" rx=".8" />
      <rect x="9.2" y="3" width="3" height="9" rx=".8" /><rect x="13.8" y="0" width="3" height="12" rx=".8" />
      <path d="M28.5 3.2a9.4 9.4 0 0 1 12.4 0l-1.3 1.4a7.5 7.5 0 0 0-9.8 0zM30.6 5.6a6.2 6.2 0 0 1 8.2 0l-1.4 1.4a4.2 4.2 0 0 0-5.4 0zM32.8 8a3 3 0 0 1 3.8 0l-1.9 2z" />
      <rect x="44.5" y=".8" width="15" height="10.4" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" />
      <rect x="46.2" y="2.5" width="11.6" height="7" rx="1.7" /><path d="M60.6 4.3a1.7 1.7 0 0 1 0 3.4z" fillOpacity=".45" />
    </svg>
  </div>;
}

export default function DiagnosisPage() {
  return <>
  <Header />
  <main className={s.page}>
    {test && <div className={s.test}>テスト決済専用　／　実際の請求・診断の受付は行いません。</div>}
    <section className={`${s.hero} on-navy`} data-band>
      <div>
        <small>経営の戦略パートナー　 /　 株式会社Ligula</small>
        <JapaneseHeading as="h1" segments={["ホームページの先の、", "利益まで。"]} />
        <p className={s.lead}>私たちは、ただのWeb制作会社ではありません。<br/>経営の視点からあなたのビジネスを伸ばす、戦略パートナーです。</p>
        <p>どうすれば売上が伸びるのか。どうすれば利益が残るのか。ホームページをつくるだけで終わらず、その答えを一緒に探し、伴走します。</p>
        <p className={s.offer}>はじめの一歩に　サイト改善点のPDF＋3つの修正案</p>
        <div className={s.price}><b>{price}</b> 税込　／　1サイト・1回限り</div>
        <a className={s.cta} href="#order">診断の申込内容を確認する　↓</a>
        <a className={s.sub} href="#sample">提案例を見る ↓</a>
      </div>
      <Sample />
    </section>
    <section className={`${s.partner} on-paper`} data-band>
      <JapaneseHeading as="h2" segments={["売上が伸び、", "利益が残る", "ところまで。"]} />
      <dl>{VALUES.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
    <section className={`${s.report} on-paper`} data-band>
      <div><small>01　 /　 REPORT</small><JapaneseHeading as="h2" segments={["まず、何から直すかを", "一緒に整理します。"]} />
        <p>「スマホからの問い合わせが少ない」「自社の強みが伝わらない」。公開中のサイトを訪問者の目線で確認し、実際の画面に沿って改善策をPDFにまとめます。</p>
      </div>
      <div className={s.sheet}>
        <small>診断PDFの記載例　／　架空の宿泊施設</small>
        <h3>予約ページまでの道のり</h3>
        <dl>
          <dt>現状</dt><dd>スマホではページの一番下まで進まないと予約ボタンが見つかりません。</dd>
          <dt>改善案</dt><dd>客室の写真のすぐ下に「空室を確認する」ボタンを置き、予約画面へ直接つなぎます。</dd>
          <dt>優先順位</dt><dd>まずトップページに入口を追加し、次に客室ごとの案内を整えます。</dd>
        </dl>
      </div>
    </section>
    <section id="sample" className={`${s.demo} on-paper`} data-band>
      <small>02　 /　 DESIGN STUDY</small>
      <h2>同じ宿、3つの表情。</h2>
      <p>ファーストビューとは、ページを開いたとき最初に見える範囲です。架空の宿を例に、同じ写真と言葉が色や書体でどう変わるか、3案を切り替えてご覧ください。</p>
      <DesignCompare />
      <p>お届けするのは、お申し込みのサイトに合わせた静止画のデザイン案です。画面上の切り替えは比較用の見本です。</p>
    </section>
    <section id="use" className={`${s.use} on-navy`} data-band>
      <small>03　 /　 HOW TO USE</small>
      <JapaneseHeading as="h2" segments={["受け取ったあとの使い方は、", "3つあります。"]} narrow={["受け取ったあとの", "使い方は、", "3つあります。"]} />
      <p>どれを選ぶかは、届いた改善点と3案を見てから決められます。どの使い方でも、診断の料金は同じです。</p>
      <ul>{USES.map(u => <li key={u.who}>
        <p className={s.who}>{u.who}</p>
        <JapaneseHeading as="h3" segments={u.title} />
        <p>{u.body}</p>
        <p className={s.note}>{u.note}</p>
        {u.href && <a href={u.href}>{u.label}</a>}
      </li>)}</ul>
    </section>
    <section id="price" className={`${s.plans} on-paper`} data-band>
      <small>04　 /　 PRICE</small>
      <h2>料金</h2>
      <ul>{PLANS.map(p => <li key={p.name}>
        <h3>{p.name}</h3>
        <div className={s.price}><b>{p.price}</b> {p.tax}</div>
        <p>{p.body}</p>
        <a className="btn" href={p.href} data-ask={p.ask}>{p.label}</a>
      </li>)}</ul>
      <p>LP制作と全体改修は、内容を伺ってからお見積もりします。公開後の毎月の伴走も、<a href="#say" data-ask="公開後の毎月の伴走について相談したい">ご相談ください</a>。</p>
    </section>
    <section id="order" className={`${s.order} on-navy`} data-band>
      <div><small>05　 /　 ORDER</small><JapaneseHeading as="h2" segments={["ホームページ診断", "＋ UIデザイン3案"]} />
        <div className={s.price}><b>{price}</b> 税込</div>
        <p>カード一括払い・自動更新なし。請求書払いもご相談ください。<br/>申込期限はありません。リニューアルの契約は不要です。</p><p><strong>5営業日以内に納品　／　納品前は全額返金</strong></p>
      </div>
      <div>
        <h3>お申し込みからお届けまで</h3>
        <ol>
          {link ? <>
            <li>お名前・メールアドレス・診断対象の公開URLをStripeの決済画面で入力します。</li>
            <li>内容と金額を確認し、カードで一括払い。決済完了と同時にお申し込みを受け付けます。</li>
          </> : <>
            <li>お名前、診断対象の公開URL、ご希望のお支払い方法を、メールでお送りください。</li>
            <li>内容を確認し、カード決済（Stripe）のご案内を返信します。決済完了をもって正式なお申し込みとなります。請求書払いをご希望の場合は、お支払い期日とお届け日をご相談のうえ決めます。</li>
          </>}
          <li>{offer.delivery}</li>
        </ol>
        <p>{offer.scope}</p>
        <p>{offer.refund}</p>
        <p><a href="/diagnosis/legal/">特定商取引法に基づく表記</a>と<a href="/privacy-policy/">個人情報の取り扱い</a>をご確認ください。</p>
        {link ? <><a className={s.cta} href={link} target="_blank" rel="noopener noreferrer">{test && "テスト用 ｜ "}{price}の決済画面へ ↗</a>
          <p className={s.fallback}>請求書払いをご希望の場合は、<a href={applyHref}>メールでご相談ください</a>。</p></> :
          <><a className={s.cta} href={applyHref}>メールで申し込む ↗</a>
          <p className={s.fallback}>メールソフトが開かない場合は、お名前、公開URL、ご希望のお支払い方法を info@ligula.jp へお送りください。</p></>}
      </div>
    </section>
  </main>
  <Contact scene="21" />
  <Footer />
  </>;
}
