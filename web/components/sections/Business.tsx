import ServiceFigure from "@/components/figures/ServiceFigure";

/* SCENE 07 — BUILD / OPERATE / EVOLVE
   価値創造の連続したプロセスとして見せる。独立したサービスの羅列にしない（要件 §4）。
   カードの箱にはしない。1本の罫の上に段階を置き、文字だけで読ませる。

   イベント受付の例は、主催者名・イベント名・当日の記録を一切書かずに、
   引き受ける範囲の話としてだけ書く。 */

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
        <p className="mono mono--asis">Build. Operate. Evolve.</p>
        <h2 id="biz-h" className="sec__h">共創から、事業が生まれる。</h2>
        <p className="sec__lead">
          つくる。動かす。進化させる。
          ばらばらのサービスではなく、ひとつづきの流れとして引き受けています。
        </p>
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

      {/* BPO の再定義（要件 第25.3章）。「業務代行」で終わらせない。 */}
      <div className="biz__bpo">
        <div className="biz__bpo-say">
          <p className="mono">Engineering-Powered Operations</p>
          <h3 className="biz__bpo-h">業務代行で、終わらせない。</h3>
        </div>
        <div className="biz__bpo-body">
          <p>
            人手を出すだけなら、課題は現場に残ったままです。
            私たちは現場に入って実際に業務を担い、そこで見つけた無駄を技術で解決します。
          </p>
          <p>
            たとえばイベントの受付なら、人の手配だけではありません。
            受付の流れの設計、受付の仕組みの開発、当日の運用、終わったあとの改善まで、
            ひと続きで引き受けます。
          </p>
        </div>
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
