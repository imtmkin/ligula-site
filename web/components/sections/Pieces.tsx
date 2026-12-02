/* SCENE 02 — PIECES
   要件 §2 の「ピースが象徴するもの」がちょうど9つ。
   アイコンのカードにはしない。3×3 の格子に大きな文字で組むと、それ自体がキューブになる。 */

const PIECES = [
  { ja: "人材", en: "People" },
  { ja: "技術", en: "Technology" },
  { ja: "企業・事業", en: "Business" },
  { ja: "地域", en: "Region" },
  { ja: "アイデア", en: "Ideas" },
  { ja: "経験", en: "Experience" },
  { ja: "資本", en: "Capital" },
  { ja: "文化", en: "Culture" },
  { ja: "可能性", en: "Possibility" },
];

export default function Pieces() {
  return (
    <section className="sec on-navy pieces" aria-labelledby="pieces-h">
      <div className="pieces__say">
        <p className="mono">Pieces</p>
        <h2 id="pieces-h" className="sec__h">
          世界には、まだ出会っていない<br />可能性がある。
        </h2>
        <p className="sec__lead">
          ひとつのピースは、ひとつの可能性です。人も、技術も、会社も、地域も、
          まだ出会っていないだけで、組み合わされるのを待っています。
        </p>
      </div>

      <ul className="pieces__grid">
        {PIECES.map((p) => (
          <li key={p.ja} className="pieces__cell">
            <span className="pieces__ja">{p.ja}</span>
            <span className="mono pieces__en">{p.en}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
