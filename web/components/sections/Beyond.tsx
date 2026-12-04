/* SCENE 08（指示書 v3.0）— VISION / BEYOND
   data-scene は "09" のまま（番号はキューブの姿勢表の鍵。Phase 4 でまとめて並べ替える）。

   2026-12-05、指定コピーに合わせて見出しを「可能性は、ここで終わらない。」から
   「共創の単位を、広げていく。」に差し替え、本文を足した。
   3つの言葉（テクノロジーで、時間を。／事業で、幸福を。／資本で、未来を。）は
   指定コピーと元から一致している。

   いま運営している事業ではないことを、文字の上で明示する（要件 §1）。
   文字だけのポスター。前後の章と組み方を変える。 */

import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { vision } from "@/content/copy/home";

export default function Beyond() {
  /* 「テクノロジーで、時間を。」を読点で2つに割る。
     左を小さく静かに、右を大きく。行を組むための分け方なので、
     文そのものは指定コピーのまま。 */
  const lines = (vision.aside ?? []).map((t) => {
    const at = t.indexOf("、");
    return { lead: t.slice(0, at + 1), tail: t.slice(at + 1) };
  });

  return (
    <section className="sec on-dark bey sec--open" data-scene="09" aria-labelledby="bey-h">
      <div className="bey__say">
        <p className="mono">{vision.label}</p>
        <JapaneseHeading
          as="h2" id="bey-h" className="sec__h bey__h"
          segments={vision.headlineSegments}
        />
        {vision.body?.map((t) => (
          <p key={t} className="sec__lead">{t}</p>
        ))}
      </div>

      <p className="mono bey__tag">長期構想</p>

      <ul className="bey__lines" aria-label="長期構想の3つの言葉">
        {lines.map((l) => (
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
