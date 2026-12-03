import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { ArticleLede, ArticleFoot } from "@/components/sections/NewsArticle";

export const metadata: Metadata = {
  title: "夢を語る会の専用ツールを公開",
  description:
    "予約、内省シートの作成、当日の進行、イベント主催までをひとつで。専用Webツール「夢を語る会 by Liguee」を公開しました。",
};

const JOIN = [
  { h: "やりたいことメーカー", body: "1年後や将来に叶えたい夢を、カード形式で言語化します。" },
  { h: "アクションシート", body: "夢を現実にするための最初の一歩と、具体的な期日をセットで計画し、提出します。" },
  { h: "夢データの蓄積", body: "過去のシートと参加履歴がマイページに残り、いつでも見返せます。" },
  { h: "Ligula ID 連携", body: "共通IDと連携し、当社のサービスへそのままアクセスできます。" },
];

const HOST = [
  { h: "画面共有のプレゼンテーションモード", body: "参加者のシートを画面の中央に投影できます。" },
  { h: "プレゼンタイマー", body: "3分 / 5分 / 10分などを、ワンクリックでカウントダウンします。" },
  { h: "管理ダッシュボード", body: "イベントの作成と複製、参加者一覧、課題の提出状況、一括メール配信までを一元管理します。" },
];

const STEPS = [
  "やりたいことを言語化する",
  "夢を語る会に参加し、想いを共有する",
  "専用コミュニティで仲間を作る",
  "Liguee のアパレルを着て、日常に落とし込む",
  "当社と協働する共創プロジェクトへ提案する",
];

export default function Page() {
  return (
    <>
      <SiteCube turnBase={3.4} />
      <Header />
      <ArticleLede id="ar-h" slug="yume_liguee_net_pr"
        head={<>夢を語る会の<br />ツールを公開</>} />

      <section className="sec on-paper" data-scene="17" aria-labelledby="ar-body">
        <div className="pg__say">
          <p className="mono">Release</p>
          <h2 id="ar-body" className="sec__h">
            予約から当日の進行までを、<br />ひとつに。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            予約、内省シートの作成、当日の進行、イベント主催までをひとつで。
            株式会社Ligula（本社：神奈川県秦野市、代表取締役：今井 智紀）は、
            夢を言語化し現実にするための専用Webツール「夢を語る会 by Liguee」を公開しました。
          </p>
          <p>
            本ツールは、イベントの参加予約から「やりたいことシート・アクションシート」の作成と提出、
            当日の画面共有やタイマーを備えたイベント進行、主催者向けの運営管理までを、
            ひとつのプラットフォームで行えるものです。
          </p>
          <h3>開発の背景</h3>
          <p>
            「夢を語る会」を開催・運営するなかで、参加者の事前課題（夢の言語化）の共有や、
            当日の進行とタイマーの管理、次回への案内など、複数のツールをまたぐことが体験を損ねていました。
          </p>
          <p>
            そこで「夢を語り、叶えるためだけに特化した場所を作りたい」という想いから、
            参加者と主催者の双方にとって良い体験になるよう、ひとつにまとめたプラットフォームを作りました。
          </p>
          <h3>夢を叶える5つの段</h3>
          <ol>{STEPS.map((s) => <li key={s}>{s}</li>)}</ol>
          <h3>代表取締役 今井 智紀のコメント</h3>
          <p>
            「夢を語るということは、自分の内面と向き合い、未来の可能性を言葉にするプロセスです。
            今回のツールは、夢を発信する側はもちろん、それを受け止めてイベントを支える主催者の体験も、
            できるかぎり簡単にすることを目指しました。
            過去の夢やアクションプランが資産として溜まり、
            ここから新しい共創プロジェクトや仲間が生まれていく未来を楽しみにしています。」
          </p>
          <p>
            サービスURL：{" "}
            <a className="en" href="https://yume.liguee.net/">https://yume.liguee.net/</a>
          </p>
        </div>

        <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
          参加者向けの機能
        </h3>
        <ul className="cards pg__full" style={{ "--cards": 4 } as React.CSSProperties}>
          {JOIN.map((c) => (
            <li key={c.h} className="card">
              <h4 className="card__h">{c.h}</h4>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>

        <h3 className="sec__h pg__full" style={{ fontSize: "var(--t-1)", marginTop: "3.2rem" }}>
          主催者向けの機能
        </h3>
        <ul className="cards pg__full">
          {HOST.map((c) => (
            <li key={c.h} className="card">
              <h4 className="card__h">{c.h}</h4>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ArticleFoot slug="yume_liguee_net_pr" />
      <Contact scene="18" />
      <Footer />
    </>
  );
}
