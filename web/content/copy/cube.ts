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
   理念だけを出して終わらせない。本文の下に具体的な相談例を添える。 */
export const hero = {
  en: "Possibilities are endless.",
  headline: ["組み合わせは、", "無限だ。"],
  body:
    "地域にある強みをつなぎ、まだない事業を共につくる。",
  detail: "お店のホームページの更新から、イベントの告知、予約の仕組みづくりまで。地域の事業者と一緒に、日々の仕事から始めます。",
  ctas: [
    { label: "事業紹介", href: "#business" },
    { label: "お困りごとから探す", href: "/service/#needs" },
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
      "電話やメールで届く予約を一か所で管理したい。そんな相談から、仕事の流れに合うWebサイトやシステムをつくります。",
    does: ["Webサイト制作", "Webアプリケーション開発", "業務システム開発", "AI活用・業務自動化"],
    cta: { label: "開発事業について", href: "/service/#build" },
  },
  {
    no: "02",
    face: "x",
    en: "OPERATE",
    ja: "業務支援事業",
    body:
      "お店のお知らせが更新できない。イベント当日の人手が足りない。Web運営を支え、イベントの受付代行は開催地や日程、必要な人数を伺って対応可否をお伝えします。",
    does: ["Webサイト運営", "メディア運用", "イベント告知の支援", "イベント受付代行", "業務改善・自動化"],
    cta: { label: "業務支援事業について", href: "/service/#operate" },
  },
  {
    no: "03",
    face: "y",
    en: "CREATE",
    ja: "新規事業開発",
    body:
      "お店の得意なことを、新しい商品やサービスにしたい。地域の事業者と一緒に企画を練り、小さく試して、お客さまの声をもとに育てます。",
    does: ["自社サービス開発", "共同事業開発", "プロダクト開発", "新規事業の企画・実装"],
    cta: { label: "新規事業開発について", href: "/service/#create" },
  },
];

export const business: Section = {
  id: "business",
  label: "BUSINESS",
  headline: ["私たちの事業"],
  body: "実際に仕事を手伝うと、手間のかかる作業や、新しい商いのヒントが見えてきます。",
  ground: "navy",
};

/* ── 03 ABOUT ─────────────────────────────────
   共創は独立した事業ではなく、すべての事業に共通する考え方。
   ここでは短く置き、文化・理念・沿革は下層で紹介する。 */
export const about: Section = {
  id: "about",
  label: "ABOUT",
  headline: ["型を破り、", "世界を広げる。"],
  body: "代表の今井が高校生の頃、同い年で起業した人に出会い、将来の選択肢が広がりました。今度は私たちが、街で新しいことを始める人と、力を貸せる人をつなぐ。これがLigulaの考える共創です。",
  ctas: [{ label: "創業のきっかけを読む", href: "/company/#co-hello" }],
  ground: "paper",
};

/* ── 04 WORKS ─────────────────────────────────
   現在のプロジェクトと過去の事業を合わせて紹介する。 */
export const works: Section = {
  id: "works",
  label: "WORKS",
  headline: ["共創プロジェクト"],
  body: "地域の人と進める共同事業、イベントの現場で使うツール、Ligulaから生まれた活動を紹介します。",
  note: "キューブの9つの絵から、現在のプロジェクトと過去の事業をご覧いただけます。",
  ctas: [{ label: "現在のプロジェクト", href: "/works/" }, { label: "これまでの事業", href: "/past-projects/" }],
  ground: "dark",
};

/* ── 05 VISION ────────────────────────────────
   **将来構想を現在の事業一覧に混ぜない。**
   ここは入口だけ。中身は長期ビジョンのページに置く。 */
export const vision: Section = {
  id: "vision",
  label: "VISION",
  headline: ["共創の、", "その先へ。"],
  body: "街で長く続いてきた仕事と、自分の力で何かを始めたい人が出会う。そんな出会いから、地域の仕事が次の世代へつながる未来を目指します。",
  ctas: [{ label: "私たちの長期ビジョン", href: "/vision/" }],
  ground: "navy",
};

/* ── 06 CONTACT ───────────────────────────────
   id="say" を外さない。現行サイトから続いている /inquiry/ がここを指している。 */
export const contact = {
  id: "say",
  label: "CONTACT",
  headline: ["お仕事のこと、", "聞かせてください。"],
  body: "「お店の情報が古いまま」「大学生にイベントを知ってほしい」。何を頼むか決まっていなくても、気になることを一つ、お聞かせください。",
  mail: "info@ligula.jp",
  ground: "brand" as Ground,
};

/** 停留所の並び。キューブの動きとページの節が同じ順を見る。 */
export const SECTIONS: readonly Section[] = [business, about, works, vision];
