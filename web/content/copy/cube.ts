/* トップページの掲載コピー。指示書（緊急修正版）§6 の指定文章をそのまま写したもの。
   2026-12-05 作成。

   ── 触り方の決まり（§7）────────────────────────────
   - **指定文章を言い換えない。**独自の比喩も説明も足さない。
   - 自社を卑下しない。他社や従来の開発会社を否定しない。
   - 終えた事業をトップで強調しない。
   - 内部向けの注意書きを公開文章にしない（注意書きはこのコメントに書く）。
   - 未承認の企業名や実績は出さない。

   ── 改行の決まり（§8）────────────────────────────
   指定文章の改行は **そのまま HTML に入れない。**
   本文は1つの段落につなぐ。見出しだけ、意味のまとまりで切る。
   切り方は `headline` の配列で持つ。1要素が広い画面での1行。

   ── 面の割り当て ──────────────────────────────
   キューブは6面。指示書 §4 の6つがそれぞれ1面を持つ。
   LOCAL FDE は §4 の6面に入っていないが §6 に文章がある。
   7つ目の面は無いので、**DEVELOPMENT と同じ面を、面の中で90度回して見せる。**
   人を育てる話は、開発の話の裏側にあるものなので、別の面にしない。

   ── 面の札について ───────────────────────────
   2026-12-05、今井さんの指摘で差し替えた。指示書 §4 の面の名前をそのまま
   札にしていたが、見出しと噛み合っていなかった。
     LOCAL FDE  → LOCAL TALENT   FDE が何を指すか、札だけでは伝わらない
     OPERATIONS → ON SITE        「現場にいるから」の面。運用部門の名前に読めた
     PRODUCTS   → WHAT'S NEXT    見出しは製品ではなく次の可能性の話
     PROJECTS   → WORKS          ナビと実績ページの言い方に揃えた
   **id は変えていない。**URL の錨（#projects など）と data 属性が見ている。

   ── hatch up の名称について ───────────────────────
   公開台帳（maimai_os/ligula/web/publication-control.md）は、この取り組みを
   「人材育成の社会的意義と思想のみ。開始時期・提供内容・実績は不可」としていた。
   2026-12-05 の指示書で今井さんが「hatch up は共同事業構想として紹介します。
   人材プールや内部の事業戦略は掲載しません。共同事業先の名称は掲載承認後に追加します」
   と明記したので、**名称と「共同事業構想である」ことまでを出す。**
   相手の社名、始める時期、提供する内容、人材プールの話は出さない。 */

export type Ground = "dark" | "navy" | "paper" | "brand";

export type Face = {
  /** URL と data 属性で使う名前 */
  id: string;
  /** 画面に出る英語の札 */
  label: string;
  /** 見出し。1要素が広い画面での1行 */
  headline: readonly string[];
  /** 狭い画面で切り方を変えるときだけ */
  headlineNarrow?: readonly string[];
  /** 本文。指定文章を1段落につないだもの */
  body: string;
  /** 補助の一行。指定文章にあるものだけ */
  note?: string;
  cta?: { label: string; href: string };
  ground: Ground;
};

export const hero = {
  en: "Possibilities are endless.",
  headline: ["組み合わせは、", "無限だ。"],
  body: "人と技術、企業とアイデア。異なる可能性を組み合わせ、新しい価値を生み出す。",
  ground: "dark" as Ground,
};

export const FACES: readonly Face[] = [
  {
    id: "about",
    label: "ABOUT",
    headline: ["共創は、私たちの原点。"],
    headlineNarrow: ["共創は、", "私たちの原点。"],
    body: "Ligulaは創業以来、さまざまな企業や人と共に新しい価値や事業を生み出してきました。異なる強みを掛け合わせ、一社では実現できない可能性を形にします。",
    cta: { label: "会社について", href: "/company/" },
    ground: "navy",
  },
  {
    id: "development",
    label: "DEVELOPMENT",
    headline: ["技術をつくる。", "事業を、共につくる。"],
    body: "対話を通じて事業への理解を深め、企画から設計、開発までを共に進めます。Webサイト、業務システム、AIなど、事業に必要な技術を実装します。",
    cta: { label: "開発について", href: "/service/" },
    ground: "dark",
  },
  {
    id: "local-fde",
    label: "LOCAL TALENT",
    headline: ["技術と対話力を、", "地域の力に。"],
    body: "地域の企業と直接対話し、課題の発見から技術の実装までを担う。技術力とコミュニケーション能力を兼ね備えたローカルFDE人材の育成に取り組みます。",
    note: "共同事業構想「hatch up」として準備しています。",
    ground: "paper",
  },
  {
    id: "operations",
    label: "ON SITE",
    headline: ["現場にいるから、", "つくれるものがある。"],
    body: "Web運営やイベント受付などの業務を担い、現場で見つけた課題を技術によって改善する。業務運用と開発を一体として考えます。",
    cta: { label: "業務運用について", href: "/service/event/" },
    ground: "dark",
  },
  {
    id: "products",
    label: "WHAT'S NEXT",
    headline: ["一つの共創から、", "次の可能性へ。"],
    body: "現場で得られた知見や技術を活かし、新しいプロダクトやサービスを生み出します。",
    cta: { label: "プロダクトを見る", href: "/service/tarareba-board/" },
    ground: "navy",
  },
  {
    id: "projects",
    label: "WORKS",
    /* 広い画面でも2行で組む。1行に収めると、文字の列（最大 3.4rem × 12字 = 653px）が
       文字の置き場所（画面幅 1440 で 634px）に収まらず、「きたもの。」だけが
       次の行へ落ちる。切る場所は「共に」のあと。意味のまとまりで切っている。 */
    headline: ["共に", "生み出してきたもの。"],
    body: "異なる強みを持つパートナーとの共創プロジェクトを紹介します。",
    note: "キューブのピースを押すと、その実績に移ります。",
    cta: { label: "実績を見る", href: "/works/" },
    ground: "dark",
  },
  {
    id: "vision",
    label: "VISION",
    headline: ["共創の単位を、", "広げていく。"],
    body: "人と人から、人と企業へ。企業と企業から、産業と産業へ。",
    ground: "navy",
  },
];

export const contact = {
  label: "CONTACT",
  headline: ["次の可能性を、", "一緒に。"],
  body: "事業の課題や、新しく取り組みたいこと。まずは、お話を聞かせてください。",
  mail: "info@ligula.jp",
  ground: "brand" as Ground,
};

/* キューブのピースに貼る実績の画像。
   公開台帳で承認済みのものだけ。架空の実績もロゴも作らない（§5）。
   9枚に満たないぶんは、抽象的な地のままにする。

   2026-12-05、N-Match を外した。今井さんの「許可前なので下げて」による。
   承認が下りたら、この並びに戻す（画像は docs/pending-assets/ にある）。 */
export const PIECE_WORKS: ReadonlyArray<{ src: string; name: string }> = [
  { src: "/img/works/hotta-top.webp", name: "ほった眼科" },
  { src: "/img/works/liguee-top.webp", name: "Liguee" },
  { src: "/img/works/yume-top.webp", name: "夢を語る会" },
  { src: "/img/works/board-monitor.webp", name: "たらればボード" },
  { src: "/img/works/ad2020-cover.webp", name: "Ligula広告 20_20" },
  { src: "/img/works/spalie-art.webp", name: "Spalie" },
  { src: "/img/works/liguradio-top.webp", name: "LiguRadio" },
  { src: "/img/works/soken-top.webp", name: "Ligula創研" },
];
