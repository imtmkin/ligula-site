import ServiceFigure from "@/components/figures/ServiceFigure";
import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { products, ownProducts } from "@/content/copy/home";

/* SCENE 06（指示書 v3.0）— PRODUCTS & NEW VENTURES
   data-scene は "07" のまま（番号はキューブの姿勢表の鍵。Phase 4 でまとめて並べ替える）。

   2026-12-05 に文言を差し替えた。見出しは「共創から、事業が生まれる。」から
   指定コピーの「一つの共創から、次の可能性へ。」へ。

   ── BPO の節をここから外した理由 ───────────────────────
   「業務代行で、終わらせない。」の節をここに置いていたが、指示書は同じ中身を
   SCENE 05 OPERATIONS に置いている。両方に置くと同じ話を2回することになるので、
   こちらから外し、現場の例（イベント受付）は SCENE 05 に移した。

   4段階（CO-CREATE / BUILD / OPERATE / EVOLVE）は残す。
   指示書の 03 → 05 → 06 がまさにこの流れで、1枚にまとめた図が要るため。
   独立したサービスの羅列にしない（要件 §4）。カードの箱にはしない。

   SaaS とは書かない（提供形態が未確定。指示書 §7 SCENE 06 の注意事項）。 */

const STAGES = [
  {
    en: "CO-CREATE",
    ja: "共創",
    body: "対話から課題を見つけ、何をつくるかを一緒に決めます。",
  },
  {
    en: "BUILD",
    ja: "開発",
    body: "技術をつくる。事業を、共につくる。決めたものを、自分たちの手で形にします。",
  },
  {
    en: "OPERATE",
    ja: "運用",
    body: "つくって終わりにしません。現場で実際に使い、動かしながら直しつづけます。",
  },
  {
    en: "EVOLVE",
    ja: "展開",
    body: "一つの共創から、次の可能性へ。現場で見つけたものを、自社プロダクトや新しい事業にします。",
  },
];

/* 2026-12-05 今井の指示で、文字だけだった4つの行に図を足した。
   図はサービスページと同じ部品を使う。同じ事業に別の絵を描くと、
   どちらが本物か分からなくなるため。 */
const LINKS = [
  { label: "ホームページの開設・改修・運営", href: "/service/web/", note: "つくるところから、毎月動かすところまで", fig: "web" as const },
  { label: "システム開発", href: "/service/#system", note: "業務に合わせて仕組みをつくる", fig: "system" as const },
  { label: "イベント受付代行", href: "/service/event/", note: "受付の設計から当日、報告まで", fig: "event" as const },
  { label: "イベントアンケートボード", href: "/service/tarareba-board/", note: "来場者の声をその場で集める", fig: "board" as const },
];

export default function Business() {
  return (
    <section id="business" className="sec on-dark biz sec--open" data-scene="07" aria-labelledby="biz-h">
      <div className="biz__say">
        <p className="mono mono--asis">{products.label}</p>
        <JapaneseHeading
          as="h2" id="biz-h" className="sec__h"
          segments={products.headlineSegments}
        />
        {products.body?.map((t) => (
          <p key={t} className="sec__lead">{t}</p>
        ))}
      </div>

      <ol className="biz__stages">
        {STAGES.map((s, i) => (
          <li key={s.en} className="biz__stage">
            <span className="mono biz__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="en biz__en">{s.en}</h3>
            <p className="biz__ja">{s.ja}</p>
            <p className="biz__body">{s.body}</p>
          </li>
        ))}
      </ol>

      <p className="biz__note">
        すべての案件がこの順に進むわけではありません。私たちの考え方のモデルです。
      </p>

      {/* そうして生まれた自社プロダクト。架空の実績を足さない。
          いま名前を出せるのは1つだけなので、1つだけ置く（要件 v2.0 §7）。 */}
      <div className="biz__own">
        <h3 className="biz__own-h">現場から生まれたもの</h3>
        <ul className="biz__own-list">
          {ownProducts.map((o) => (
            <li key={o.name}>
              <h4 className="biz__own-name">
                <a href="/service/tarareba-board/">{o.name}</a>
              </h4>
              <p className="biz__own-body">{o.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <ul className="biz__links">
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <ServiceFigure of={l.fig} className="biz__fig" />
              <span className="biz__link-label">{l.label}</span>
              <span className="biz__link-note">{l.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
