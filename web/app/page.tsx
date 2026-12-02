import Header from "@/components/site/Header";
import HeroCube from "@/components/experience/HeroCube";

export default function Home() {
  return (
    <>
      <Header />

      {/* ── SCENE 01 POSSIBILITIES ──────────────────
          キューブは右で切れる。文字は左。地は #171D29。
          Canvas が落ちても、この節の文章と導線は残る。 */}
      <section className="hero on-dark" aria-labelledby="hero-h">
        <div className="hero__cube">
          <HeroCube />
        </div>

        <div className="hero__say">
          <h1 id="hero-h" className="hero__h">
            組み合わせは、<br />無限だ。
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

        <p className="mono hero__model">Build. Operate. Evolve.</p>
      </section>
    </>
  );
}
