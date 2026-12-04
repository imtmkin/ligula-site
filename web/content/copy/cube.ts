/* トップページの掲載コピー。2026-12-05、情報設計の指示書に沿って組み直した。

   ── 前の形から変えたところ ──────────────────────────
   前は7つの面（ABOUT / DEVELOPMENT / LOCAL FDE / OPERATIONS / PRODUCTS /
   PROJECTS / VISION）を同じ大きさで並べていた。事業も、文化も、人材の話も、
   将来構想も、同じ見出しの大きさで出ていたので、何をしている会社か分からなかった。

   いまは6節。**事業を1つの節にまとめ、思想と将来構想は下層へ送った。**
     01 HERO     何をしている会社か
     02 BUSINESS 3つの事業
     03 ABOUT    共創という考え方（詳しくは下層）
     04 WORKS    代表的なプロジェクト
     05 VISION   長期ビジョンの入口
     06 CONTACT  問い合わせ

   Local FDE、Everyone is a Builder.、hatch up は**事業ではない**ので、
   トップの事業一覧に並べない。下層（私たちについて／新規事業開発）で紹介する。

   ── 触り方の決まり ─────────────────────────────
   - 指定文章を言い換えない。独自の比喩も説明も足さない。
   - 自社を卑下しない。他社や従来の開発会社を否定しない。
   - 終えた事業をトップで強調しない。
   - 未承認の企業名や実績は出さない。
   - 同じ理念を複数の節で繰り返さない。

   ── 改行の決まり ──────────────────────────────
   指定文章の改行は **そのまま HTML に入れない。**
   本文は1つの段落につなぐ。見出しだけ、意味のまとまりで切る。
   切り方は `headline` の配列で持つ。1要素が広い画面での1行。 */

export type Ground = "dark" | "navy" | "paper" | "brand";

export type Cta = { label: string; href: string };

export type Section = {
  /** URL と data 属性で使う名前。既存の錨を壊さない */
  id: string;
  /** 画面に出る英語の札 */
  label: string;
  headline: readonly string[];
  headlineNarrow?: readonly string[];
  body: string;
  note?: string;
  ctas?: readonly Cta[];
  ground: Ground;
};

/* ── 01 HERO ──────────────────────────────────
   ファーストビューだけで事業領域が分かるようにする。
   理念だけを出して終わらせない。本文で3事業を名指しする。 */
export const hero = {
  en: "Possibilities are endless.",
  headline: ["組み合わせは、", "無限だ。"],
  body:
    "株式会社Ligulaは、Web・システム開発、業務運用、新規事業開発を手がける共創型の事業開発会社です。",
  ctas: [
    { label: "事業紹介", href: "#business" },
    { label: "私たちについて", href: "/thoughts/" },
  ] as const,
  ground: "dark" as Ground,
};

/* ── 02 BUSINESS ──────────────────────────────
   3つの事業。キューブの3面がそれぞれに対応する。
   面を押さなくても読めるよう、ここに文章とリンクを全部置く。 */
export type Business = {
  no: string;
  /** キューブのどの面か。+X / +Y / +Z の角から3面が同時に見える */
  face: "x" | "y" | "z";
  en: string;
  ja: string;
  body: string;
  /** 引き受ける仕事。事業の中身が一目で分かるように並べる */
  does: readonly string[];
  cta: Cta;
};

export const BUSINESS: readonly Business[] = [
  {
    no: "01",
    face: "z",
    en: "BUILD",
    ja: "開発事業",
    body:
      "Webサイトや業務システムの開発を通じて、事業の課題やアイデアを形にします。企画から設計、開発まで一貫して支援します。",
    does: ["Webサイト制作", "Webアプリケーション開発", "業務システム開発", "AI活用・業務自動化"],
    cta: { label: "開発事業について", href: "/service/#build" },
  },
  {
    no: "02",
    face: "x",
    en: "OPERATE",
    ja: "業務支援事業",
    body:
      "Web運営やイベント受付などの業務を支援します。現場で得られた知見を活かし、業務の効率化と継続的な改善に取り組みます。",
    does: ["Webサイト運営", "メディア運用", "BPO", "イベント受付・運営支援", "業務改善・自動化"],
    cta: { label: "業務支援事業について", href: "/service/#operate" },
  },
  {
    no: "03",
    face: "y",
    en: "CREATE",
    ja: "新規事業開発",
    body:
      "企業や人の強みを掛け合わせ、新しいサービスや事業を生み出します。自社プロダクトの開発や、パートナーとの共同事業に取り組んでいます。",
    does: ["自社サービス開発", "共同事業開発", "プロダクト開発", "新規事業の企画・実装"],
    cta: { label: "新規事業開発について", href: "/service/#create" },
  },
];

export const business: Section = {
  id: "business",
  label: "BUSINESS",
  headline: ["私たちの事業"],
  body: "企画から開発、運用まで。企業の事業づくりを、3つの形で支援します。",
  ground: "navy",
};

/* ── 03 ABOUT ─────────────────────────────────
   共創は独立した事業ではなく、すべての事業に共通する考え方。
   ここでは短く置き、文化・理念・沿革は下層で紹介する。 */
export const about: Section = {
  id: "about",
  label: "ABOUT",
  headline: ["型を破り、", "世界を広げる。"],
  body: "企業や人の強みを掛け合わせ、新しい価値を生み出す。共創は、私たちの事業の原点です。",
  ctas: [{ label: "私たちについて", href: "/thoughts/" }],
  ground: "paper",
};

/* ── 04 WORKS ─────────────────────────────────
   代表的なものだけ。全部はプロジェクト一覧に置く。
   キューブに乗る枚数は content/projects.ts の `featured` が決める。 */
export const works: Section = {
  id: "works",
  label: "WORKS",
  headline: ["共創プロジェクト"],
  body: "私たちが手がけてきたプロジェクトをご紹介します。",
  note: "キューブのピースを押すと、そのプロジェクトに移ります。",
  ctas: [{ label: "すべてのプロジェクトを見る", href: "/works/" }],
  ground: "dark",
};

/* ── 05 VISION ────────────────────────────────
   **将来構想を現在の事業一覧に混ぜない。**
   ここは入口だけ。中身は長期ビジョンのページに置く。 */
export const vision: Section = {
  id: "vision",
  label: "VISION",
  headline: ["共創の、", "その先へ。"],
  body: "テクノロジーで、時間を。事業で、幸福を。資本で、未来を。",
  ctas: [{ label: "私たちの長期ビジョン", href: "/vision/" }],
  ground: "navy",
};

/* ── 06 CONTACT ───────────────────────────────
   id="say" を外さない。現行サイトから続いている /inquiry/ がここを指している。 */
export const contact = {
  id: "say",
  label: "CONTACT",
  headline: ["次の可能性を、", "一緒に。"],
  body: "開発・業務支援・共同事業に関するご相談をお待ちしています。",
  mail: "info@ligula.jp",
  ground: "brand" as Ground,
};

/** 停留所の並び。キューブの動きとページの節が同じ順を見る。 */
export const SECTIONS: readonly Section[] = [business, about, works, vision];
