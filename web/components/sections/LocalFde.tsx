/* SCENE 04（指示書 v3.0）— LOCAL FDE
 * data-scene は "06" のまま（番号はキューブの姿勢表の鍵。Phase 4 でまとめて並べ替える）。
 *
 * ── 公開してよい範囲 ─────────────────────────────
 * 公開可否の台帳（maimai_os/ligula/web/publication-control.md）では
 * この取り組みは承認待ちで、公開してよいのは
 * 「人材育成の社会的意義と思想のみ。開始時期・提供内容・実績は不可」。
 *
 * 指示書 SCENE 04 はサービス名称と説明と専用ページを出せと言っているが、
 * それは台帳の範囲を超える。**COPY_REVIEW.md の案Aで進めている**
 * （見出しと本文は出す／名称と説明と専用ページは出さない）。
 * **構想の名称も相手の社名も書かない。**
 *
 * 単独の事業のようにも書かない（要件 §4）。
 * 1段組の広い版面。前後の章と組み方を変える。 */

import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { localFde } from "@/content/copy/home";

export default function LocalFde() {
  return (
    <section className="sec on-paper fde" data-scene="06" aria-labelledby="fde-h">
      <div className="fde__say">
        <p className="mono">{localFde.label}</p>
        <JapaneseHeading
          as="h2" id="fde-h" className="sec__h fde__h"
          segments={localFde.headlineSegments}
        />

        <p className="fde__open">{localFde.body?.[0]}</p>

        <blockquote className="fde__quote">
          いちばん大事なのは、技術に詳しくない経営者と、対等に話せること。
        </blockquote>

        <div className="fde__body">
          <p>{localFde.body?.[1]}</p>
          {/* 指定コピーに出てくる「ローカルFDE」が何なのかは、
              指定コピーの中では説明されていない。読み手が分からないままになるので、
              語の説明だけを足す。台帳の「思想のみ」の範囲に収まる。 */}
          <p>
            ローカル FDE（Forward Deployed Engineer）は、地方在住のエンジニアという意味ではありません。
            現場に入り、経営者や従業員との対話から課題と可能性を理解して、
            必要な技術を自分で実装できる人のことです。
          </p>
          <p>{localFde.body?.[2]}</p>
          <p className="fde__plan">
            こうした人を育てる取り組みを、共同事業構想として準備しています。
            提供する内容も、始める時期も、これから決めます。
          </p>
        </div>
      </div>
    </section>
  );
}
