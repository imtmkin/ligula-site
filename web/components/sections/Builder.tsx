/* SCENE 05 — EVERYONE IS A BUILDER（第25章で増えたシーン）
   ENTER → DISCOVER → BUILD → OPERATE → PRODUCTIZE → EXPAND は
   一方向のフローではなく「繰り返される循環」。だから矢印の列ではなく環として描く。
   SVG で描く（Canvas はページに1つだけ＝ヒーローのキューブのみ）。

   全メンバーが現在高度な開発能力を持つとは書かない。文化と目標像として書く（要件 §25.1）。

   2026-12-05、指示書 v3.0 の SCENE 05 OPERATIONS に当たる節として文言を差し替えた。
   見出しは指定コピーと元から一致していた。本文と引き受けている業務の一覧を足し、
   「Everyone is a Builder.」に指定の和文「すべてのメンバーが、価値の創造者。」を添えた。
   文は content/copy/home.ts が正本。ここで文を書かない。 */

import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { operations } from "@/content/copy/home";

const STEPS = [
  { en: "ENTER", ja: "現場に入る" },
  { en: "DISCOVER", ja: "課題を見つける" },
  { en: "BUILD", ja: "つくる" },
  { en: "OPERATE", ja: "現場で使い、直す" },
  { en: "PRODUCTIZE", ja: "プロダクトにする" },
  { en: "EXPAND", ja: "次の産業へ" },
];

/* 環の上に6点を置く。12時から時計回り。
   点だけでは図にならないので、環の上に欧文のラベルを置き、
   弧と矢で「回る向き」を示す。並びではなく循環だと分かるようにする。 */
const R = 122;
const CX = 220;
const CY = 200;
const at = (i: number, r: number) => {
  const a = (Math.PI * 2 * i) / STEPS.length - Math.PI / 2;
  return { x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r };
};
/* ラベルの置き方。真上と真下は中央寄せ、左右は外向きに逃がす */
const ANCHOR = ["middle", "start", "start", "middle", "end", "end"] as const;
const DY = [-18, 4, 14, 26, 14, 4];

/* 矢じり。接線の向きから作る。手で座標を置くと環の大きさを変えたとき壊れる */
function head(i: number) {
  const a = (Math.PI * 2 * i) / STEPS.length - Math.PI / 2;
  const p = at(i, R);
  const t = { x: -Math.sin(a), y: Math.cos(a) };   /* 時計回りの接線 */
  const n = { x: Math.cos(a), y: Math.sin(a) };    /* 外向きの法線 */
  const tip = { x: p.x + t.x * 9, y: p.y + t.y * 9 };
  const b1 = { x: p.x - t.x * 4 + n.x * 5, y: p.y - t.y * 4 + n.y * 5 };
  const b2 = { x: p.x - t.x * 4 - n.x * 5, y: p.y - t.y * 4 - n.y * 5 };
  return `M ${tip.x} ${tip.y} L ${b1.x} ${b1.y} L ${b2.x} ${b2.y} Z`;
}

/* 弧は環のほとんどを覆う。短いと「次へ進む」に見えて、循環に見えない */
const ARC_FROM = 0.34;
const ARC_TO = 5.62;

export default function Builder() {
  return (
    <section className="sec on-navy bld sec--open" data-scene="05" aria-labelledby="bld-h">
      <figure className="bld__fig">
        <svg viewBox="0 0 440 400" role="img" aria-label="現場に入る、課題を見つける、つくる、現場で使い直す、プロダクトにする、次の産業へ、という6つの段階が環になってつながり、繰り返される図">
          <circle cx={CX} cy={CY} r={R} fill="none"
            stroke="var(--rule)" strokeWidth="1" />

          {/* 回る向き。環のほとんどを弧でなぞり、先に矢を置く。
              180度を超えるので large-arc-flag は 1。 */}
          <path
            d={`M ${at(ARC_FROM, R).x} ${at(ARC_FROM, R).y} A ${R} ${R} 0 1 1 ${at(ARC_TO, R).x} ${at(ARC_TO, R).y}`}
            className="bld__arc" pathLength={1}
            fill="none" stroke="var(--accent-ink)" strokeWidth="1.5" opacity=".85" />
          <path d={head(ARC_TO)} fill="var(--accent-ink)" />

          {STEPS.map((step, i) => {
            const p = at(i, R);
            const l = at(i, R + 10);
            return (
              <g key={step.en}>
                <circle cx={p.x} cy={p.y} r="5" fill="var(--accent-ink)" />
                <circle cx={p.x} cy={p.y} r="11" fill="none"
                  stroke="var(--accent-ink)" strokeWidth="1" opacity=".4" />
                <text
                  x={l.x} y={l.y + DY[i]}
                  textAnchor={ANCHOR[i]}
                  className="bld__svg-label"
                >
                  {step.en}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="sr">
          6つの段階がひと回りして、また最初に戻ります。
        </figcaption>
      </figure>

      <div className="bld__say">
        <p className="mono">{operations.label}</p>
        <JapaneseHeading
          as="h2" id="bld-h" className="sec__h"
          segments={operations.headlineSegments}
        />

        {operations.body?.map((t) => (
          <p key={t} className="sec__lead">{t}</p>
        ))}

        {/* 引き受けている業務。人手を出すだけの話に見えないよう、
            この下の6段階の環と並べて置く（要件 §25.3 の BPO の再定義）。 */}
        <ul className="sec__items">
          {operations.items?.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <p className="bld__aside">
          <span className="mono mono--asis">{operations.aside?.[0]}</span>
          <span className="bld__aside-ja">{operations.aside?.[1]}</span>
        </p>

        <ol className="bld__steps">
          {STEPS.map((s, i) => (
            <li key={s.en} className="bld__step">
              <span className="mono bld__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="bld__ja">{s.ja}</span>
            </li>
          ))}
        </ol>

        {/* BPO の再定義（要件 §25.3）。「業務代行」で終わらせない。
            2026-12-05 に SCENE 06 から移した。指示書が同じ中身をこの節に置いているため。
            主催者名・イベント名・当日の記録は書かない。引き受ける範囲の話としてだけ書く。 */}
        <p className="bld__case">
          たとえばイベントの受付なら、人の手配だけではありません。
          受付の流れの設計、受付の仕組みの開発、当日の運用、終わったあとの改善まで、
          ひと続きで引き受けます。
        </p>

        <p className="bld__honest">
          全員がコードを書ける会社、という意味ではありません。
          現場で起きていることを言葉にして、技術に渡せる人を増やしていきます。
        </p>
      </div>
    </section>
  );
}
