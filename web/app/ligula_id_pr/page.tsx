import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { ArticleLede, ArticleFoot } from "@/components/sections/NewsArticle";

export const metadata: Metadata = {
  title: "Ligula ID と Ligula Portal を公開しました",
  description:
    "当社のサービスをひとつのアカウントで使えるようにする共通ID「Ligula ID」と、各サービスへアクセスできる「Ligula Portal」を公開しました。",
};

const CAN = [
  { h: "ひとつのIDで、すべてのサービスへ", body: "当社が提供するWebアプリケーションへのログインが、ひとつのアカウントで行えます。" },
  { h: "サポーター機能", body: "当社の活動や特定のプロジェクト（「夢を語る会」など）を直接応援できます。マイページでサポートの履歴が見られ、バッジが付きます。" },
  { h: "記録とランキング", body: "Ligula ID でログインして各アプリを使うとスコアが記録され、ランキングに参加できます。" },
];

export default function Page() {
  return (
    <>
      <SiteCube turnBase={3.7} />
      <Header />
      <ArticleLede id="ar-h" slug="ligula_id_pr" head={<>Ligula ID を<br />公開しました</>}
        notice={<>このサービスは、受託に軸を移したため新しい機能の開発を終えています。いまの事業は <a href="/">トップページ</a> をご覧ください。</>} />

      <section className="sec on-paper" data-scene="17" aria-labelledby="ar-body">
        <div className="pg__say">
          <p className="mono">Launch</p>
          <h2 id="ar-body" className="sec__h">
            ひとつのIDで、<br />すべてをつなぐ。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            株式会社Ligula（本社：神奈川県秦野市、代表取締役：今井 智紀）は、
            当社が展開するアパレルブランドやWebサービスをひとつのアカウントで使えるようにする
            共通ID「Ligula ID」と、各サービスへアクセスできる「Ligula Portal」を公開しました。
          </p>
          <h3>公開の背景</h3>
          <p>
            私たちは「型を破り、世界を広げる」を掲げて活動しています。
            これまで独立していた各種WebサービスをひとつのIDでつなぐことで、
            より快適な体験を届けたいという想いから、開発に至りました。
          </p>
          <h3>今後の展望</h3>
          <p>
            Ligula ID を土台に、アパレルの購入とWebサービスの利用が連携する
            ポイントプログラムやコミュニティ機能の拡充を予定しています。
          </p>
        </div>

        <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
          Ligula ID でできること
        </h3>
        <ul className="cards pg__full">
          {CAN.map((c) => (
            <li key={c.h} className="card">
              <h4 className="card__h">{c.h}</h4>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ArticleFoot slug="ligula_id_pr" />
      <Contact scene="18" />
      <Footer />
    </>
  );
}
