/* SCENE 04 — CO-CREATION
   「発注先」と「共創相手」の対比。3列カードにしない（要件 §7 の禁止事項）。
   左を小さく静かに、右を大きく強く。重さの差そのものが主張になる。 */

export default function CoCreation() {
  return (
    <section id="co-creation" className="sec on-dark cc sec--open" data-scene="04" aria-labelledby="cc-h">
      <div className="cc__say">
        <p className="mono">Co-creation</p>
        <h2 id="cc-h" className="sec__h">
          発注先ではなく、共創相手へ。
        </h2>
      </div>

      <div className="cc__was">
        <p className="mono cc__tag">発注先として</p>
        <ul className="cc__list cc__list--quiet">
          <li>言われたものを、言われたとおりに。</li>
          <li>納めたら、終わり。</li>
          <li>現場のことは、発注した側が知っている前提。</li>
        </ul>
      </div>

      <div className="cc__is">
        <p className="mono cc__tag">共創相手として</p>
        <ul className="cc__list">
          <li>何をつくるかを決めるところから、一緒に入る。</li>
          <li>つくったあとも、現場で一緒に動かす。</li>
          <li>そこで見つけたことを、次の事業にする。</li>
        </ul>
        <p className="cc__lead">
          私たちが引き受けているのは、仕様ではなく事業です。
          だから、つくる前の対話にも、つくったあとの運用にも立ち会います。
        </p>
      </div>
    </section>
  );
}
