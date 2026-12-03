import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { ArticleLede, ArticleFoot } from "@/components/sections/NewsArticle";

export const metadata: Metadata = {
  title: "Ligula広告 20_20 を公開しました",
  description:
    "月額300円（税込）から自分の看板を掲載できる広告プラットフォーム「Ligula広告 20_20」を公開しました。2026年8月13日に提供を終了しています。",
};

const POINTS = [
  { h: "低い価格", body: "20×20マスの小さな看板枠を月額300円で提供します。個人のクリエイターや駆け出しの起業家でも、負担なく続けられます。" },
  { h: "集客力の共創", body: "広告売上の最大30%を、このページ自体へのアクセスを増やすためのWeb広告費として再投資します。枠を買う人が増えるほどページ全体の認知が上がり、出稿者全員の露出が増える仕組みです。" },
  { h: "コミュニティ", body: "契約者限定の交流イベントを定期開催します。広告を出して終わりではなく、そこから新しい仕事やコラボレーションが生まれる場を目指します。" },
];

export default function Page() {
  return (
    <>
      <SiteCube turnBase={3.6} />
      <Header />
      <ArticleLede id="ar-h" slug="20_20_pr" head={<>Ligula広告 20_20<br />を公開しました</>}
        notice={<>このサービスは 2026年8月13日に提供を終了しました。以下は公開当時の記事です。終了のお知らせは <a href="/20_20_se/">こちら</a>。</>} />

      <section className="sec on-paper" data-scene="17" aria-labelledby="ar-body">
        <div className="pg__say">
          <p className="mono">Launch</p>
          <h2 id="ar-body" className="sec__h">
            コーヒー1杯分の予算で、<br />自分の看板を出す。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            株式会社Ligula（本社：神奈川県秦野市、代表取締役：今井 智紀）は、2026年2月3日、
            月額300円（税込）から自分の看板を掲載できる広告プラットフォーム
            「Ligula広告 20_20」を公開しました。
          </p>
          <h3>開発の背景</h3>
          <p>
            個人がWeb上で自分を知ってもらうための広告枠は、多額の予算が必要だったり、
            運用の専門知識が求められたりするのが一般的です。
            「もっと気軽に、おにぎり2個分やコーヒー1杯分の予算で、
            面白い挑戦をしている人がつながれる場所を作りたい」という想いから、このサービスは生まれました。
          </p>
          <h3>代表取締役 今井 智紀のコメント</h3>
          <p>
            「アフィリエイター、クリエイター、起業家など、何かを企んでいる面白い人たちが
            集まる場所にしたいと考えています。400マスという物理的な制限があるからこそ、
            そこに並ぶ看板ひとつひとつに物語が宿るはずです。
            まずは枠を確保して、一緒にこのプラットフォームを育てていきましょう。」
          </p>
        </div>

        <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
          サービスの特徴
        </h3>
        <ul className="cards pg__full">
          {POINTS.map((c) => (
            <li key={c.h} className="card">
              <h4 className="card__h">{c.h}</h4>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ArticleFoot slug="20_20_pr" />
      <Contact scene="18" />
      <Footer />
    </>
  );
}
