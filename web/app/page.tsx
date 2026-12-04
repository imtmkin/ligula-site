import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SiteCube from "@/components/experience/SiteCube";
import Pieces from "@/components/sections/Pieces";
import Mission from "@/components/sections/Mission";
import CoCreation from "@/components/sections/CoCreation";
import Builder from "@/components/sections/Builder";
import LocalFde from "@/components/sections/LocalFde";
import Business from "@/components/sections/Business";
import Stories from "@/components/sections/Stories";
import Beyond from "@/components/sections/Beyond";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <SiteCube />
      <Header />

      {/* ── SCENE 01 POSSIBILITIES ──────────────────
          キューブは右で切れる。文字は左。地は #171D29。
          Canvas が落ちても、この節の文章と導線は残る。 */}
      <section className="hero on-dark" data-scene="01" aria-labelledby="hero-h">
        <div className="hero__say">
          <h1 id="hero-h" className="hero__h">
            {/* 行ごとに出す。文字は不透明なまま、自分の行の下から現れる */}
            <span className="line"><span>組み合わせは、</span></span>
            <span className="line"><span>無限だ。</span></span>
          </h1>

          <p className="en hero__en">Possibilities are endless.</p>

          <p className="hero__lead">
            異なる可能性を組み合わせ、新しい価値と事業を生み出す。<br />
            技術をつくり、事業を、共につくる会社です。
          </p>

          <div className="hero__acts">
            <a className="btn" href="/inquiry/">共創の相談をする</a>
            <a className="btn btn--quiet" href="#business">事業を見る</a>
          </div>
        </div>

        <p className="mono mono--asis hero__model">Build. Operate. Evolve.</p>
      </section>

      {/* 02–10。地はダークとペーパーを物語で切り替える。
          隣り合う章で組み方を変える（要件 §7 の「全セクション同じレイアウト」禁止）。 */}
      <Pieces />      {/* 02 navy  — 3×3 の格子       */}
      <Mission />     {/* 03 paper — ミッション1枚      */}
      <CoCreation />  {/* 04 dark  — 対比の2枚        */}
      <Builder />     {/* 05 navy  — 図が左、文字が右 */}
      <LocalFde />    {/* 06 paper — 1段組の広い版面  */}
      <Business />    {/* 07 dark  — 罫の上の4段階    */}
      <Stories />     {/* 08 paper — 台帳のような一覧 */}
      <Beyond />      {/* 09 dark  — 文字だけの面     */}
      <Contact />     {/* 10 ブランド色の面           */}
      <Footer />
    </>
  );
}
