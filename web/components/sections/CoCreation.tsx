/* SCENE 03（指示書 v3.0）— CO-CREATION DEVELOPMENT
   data-scene は "04" のまま。番号はキューブの姿勢表（lib の SCENES）の鍵で、
   下層ページの 11〜26 まで続いている。番号を詰めると全ページの姿勢がずれるので、
   並べ替えはキューブを作り直す段（Phase 4）でまとめてやる。

   指示書の指定コピーは「技術をつくる。事業を、共につくる。」を見出し、
   「発注先ではなく、共創相手へ。」を補助コピーに置いている。
   2026-12-05 まで後者が見出しだったので、入れ替えた。

   下の2枚の対比は、その補助コピーが何を言っているかの中身なので残す。
   3列カードにしない（要件 §7 の禁止事項）。左を小さく静かに、右を大きく強く。 */

import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { development } from "@/content/copy/home";

export default function CoCreation() {
  return (
    <section id="co-creation" className="sec on-dark cc sec--open" data-scene="04" aria-labelledby="cc-h">
      <div className="cc__say">
        <p className="mono">{development.label}</p>
        <JapaneseHeading
          as="h2" id="cc-h" className="sec__h"
          segments={development.headlineSegments}
        />
        {development.body?.map((t) => (
          <p key={t} className="sec__lead">{t}</p>
        ))}
        {/* 引き受けている範囲。いま実際に引き受けているものだけを書く。
            全メンバーが高度な開発能力を持つとは書かない（要件 §25.1）。 */}
        <ul className="sec__items">
          {development.items?.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>

      <p className="cc__aside">{development.aside?.[0]}</p>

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
