import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { ArticleLede, ArticleFoot } from "@/components/sections/NewsArticle";

export const metadata: Metadata = {
  title: "Ligula広告 20_20、提供終了のお知らせ",
  description:
    "月額300円から看板を掲載できる広告プラットフォーム「Ligula広告 20_20」の提供を終了しました。残っていた枠は日割りで返金しています。",
};

const CARE = [
  { h: "定期課金の停止", body: "終了に合わせて、すべての自動更新決済を解約処理いたします。お客さまによる個別の解約手続きは不要です。" },
  { h: "契約期間が残っている場合", body: "日割り計算で返金いたします。対象のお客さまには、順次ご登録のメールアドレスへご案内をお送りします。" },
];

export default function Page() {
  return (
    <>
      <SiteCube turnBase={3.5} />
      <Header />
      <ArticleLede id="ar-h" slug="20_20_se" head={<>Ligula広告 20_20<br />を終了します</>} />

      <section className="sec on-paper" data-scene="17" aria-labelledby="ar-body">
        <div className="pg__say">
          <p className="mono">Service End</p>
          <h2 id="ar-body" className="sec__h">提供を終了しました。</h2>
        </div>
        <div className="pg__body prose">
          <p>
            株式会社Ligula（本社：神奈川県秦野市、代表取締役：今井 智紀）は、
            月額300円（税込）から看板を掲載できる広告プラットフォーム「Ligula広告 20_20」の
            提供を終了することをお知らせいたします。
            ご愛顧いただいた出稿者ならびに関係者の皆様に、心より感謝申し上げます。
          </p>
          <h3>終了の背景</h3>
          <p>
            「おにぎり2個分やコーヒー1杯分の予算で、面白い挑戦をしている人がつながれる場所を作りたい」という想いのもと、
            売上の最大30%をWeb広告費へ再投資する集客共創型のモデルとして運営してまいりました。
          </p>
          <p>
            しかしながら、今後の事業方針の見直しとリソースの最適化にともない、
            サービスの継続が難しいと判断し、提供を終了することといたしました。
          </p>
          <h3>代表取締役 今井 智紀のコメント</h3>
          <p>
            「『Ligula広告 20_20』を通じて、アフィリエイターやクリエイター、起業家をはじめとする
            多くの挑戦者の方々とつながれたことは、私たちにとって大きな財産になりました。
            400マスという小さな枠から生まれた熱量とコミュニティに、心より感謝申し上げます。
            プラットフォームとしての形は一度幕を閉じますが、
            今後も形を変えて挑戦者を応援する取り組みを続けてまいります。」
          </p>
          <p>
            公開時のお知らせは <a href="/20_20_pr/">こちら</a>。
            本件に関するお問い合わせは{" "}
            <a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a> までお願いいたします。
          </p>
        </div>

        <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
          出稿中のお客さまへ
        </h3>
        <ul className="cards pg__full" style={{ "--cards": 2 } as React.CSSProperties}>
          {CARE.map((c) => (
            <li key={c.h} className="card">
              <h4 className="card__h">{c.h}</h4>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ArticleFoot slug="20_20_se" />
      <Contact scene="18" />
      <Footer />
    </>
  );
}
