/* SCENE 09 — BEYOND
   Holdings の長期構想。いま運営している事業ではないことを、文字の上で明示する（要件 §1）。
   文字だけのポスター。前後の章と組み方を変える。 */

const LINES = [
  { lead: "テクノロジーで、", tail: "時間を。" },
  { lead: "事業で、", tail: "幸福を。" },
  { lead: "資本で、", tail: "未来を。" },
];

export default function Beyond() {
  return (
    <section className="sec on-dark bey sec--open" data-scene="09" aria-labelledby="bey-h">
      <div className="bey__say">
        <p className="mono">Beyond</p>
        <h2 id="bey-h" className="sec__h bey__h">可能性は、<br />ここで終わらない。</h2>
      </div>

      <p className="mono bey__tag">長期構想</p>

      <ul className="bey__lines" aria-label="長期構想の3つの言葉">
        {LINES.map((l) => (
          <li key={l.tail} className="bey__line">
            <span className="bey__lead">{l.lead}</span>
            <span className="bey__tail">{l.tail}</span>
          </li>
        ))}
      </ul>

      <p className="bey__note">
        ここに書いてあるのは、いま運営している事業ではありません。
        共創を続けた先に目指している形です。
      </p>
    </section>
  );
}
