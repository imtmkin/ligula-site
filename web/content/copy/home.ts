/* トップページの掲載コピー。指示書 v3.0 §7 の指定文言をそのまま写したもの。
   2026-12-05 作成。

   ── 触り方の決まり（指示書 §0・§15）────────────────────
   - **ここの文を、実装の都合で書き換えない。**
     画面幅で収まらないときは、文字サイズ・字間・コンテナ幅・レイアウトを直す。
   - 変更が必要だと思ったら、`maimai_os/ligula/web/site-docs/COPY_REVIEW.md`(社内・非公開)に案と理由を書く。
     今井さんの承認が出るまで、変えた文をここへ入れない。
   - 見出しは「意味のまとまり」の配列で持つ。どこで改行するかを、
     ブラウザではなくここで決めるため（指示書 §8）。
   - コピーを各コンポーネントに散らさない。文を直すときに 3D のコードを触らずに済むようにする。

   ── 公開制御 ───────────────────────────────
   SCENE 04 の hatch up は、公開台帳が「人材育成の社会的意義と思想のみ、
   開始時期・提供内容・実績は不可」としている。
   指示書はサービス名称と説明を出せと言っているが、それは台帳の範囲を超える。
   **COPY_REVIEW.md の案A で進めている**（見出しと本文は出す／名称と説明は出さない）。
   承認が出たら `serviceName` と `serviceBody` を埋める。 */

export type Scene = {
  /** 画面に出る英語ラベル */
  label: string;
  /** 見出し。1要素が広い画面での1行 */
  headlineSegments: readonly string[];
  /** 狭い画面で切り方を変えるときだけ */
  headlineNarrow?: readonly string[];
  /** 本文。1要素が1段落 */
  body?: readonly string[];
  /** 補助コピー */
  aside?: readonly string[];
  /** 事業・サービスの項目 */
  items?: readonly string[];
  /** 行き先つきのボタン */
  cta?: ReadonlyArray<{ label: string; href: string }>;
};

/* SCENE 01 — HERO */
export const hero = {
  en: "Possibilities are endless.",
  headlineSegments: ["組み合わせは、", "無限だ。"],
  body: ["人と技術。企業とアイデア。異なる可能性を組み合わせ、新しい価値を生み出す。"],
  cta: [
    { label: "Ligulaについて", href: "/about/" },
    { label: "事業について", href: "/business/" },
  ],
} as const;

/* SCENE 02 — OUR DNA */
export const ourDna: Scene = {
  label: "OUR DNA",
  headlineSegments: ["共創は、私たちの原点。"],
  headlineNarrow: ["共創は、", "私たちの原点。"],
  body: [
    "私たちは創業以来、さまざまな企業や人と出会い、異なる強みを掛け合わせながら事業をつくってきました。",
    "一社では実現できないことも、互いの可能性を組み合わせることで、形にできる。",
    "共創は、Ligulaの事業を貫く原点です。",
  ],
};

/* SCENE 03 — CO-CREATION DEVELOPMENT */
export const development: Scene = {
  label: "DEVELOPMENT",
  headlineSegments: ["技術をつくる。", "事業を、共につくる。"],
  body: [
    "Ligulaは、Webサイトやシステムを開発するだけの会社ではありません。",
    "お客さまと対話を重ね、事業への理解を深め、何をつくるべきかという段階から一緒に考えます。",
    "Webサイト、業務システム、AIなどの技術を通じて、事業の課題やアイデアを具体的な形にしていきます。",
  ],
  /* 指示書「現在の提供能力に応じて掲載する」。
     いま実際に引き受けている範囲に合わせた。要件 §25.1 により、
     全メンバーが高度な開発能力を持つとは書かない。 */
  items: [
    "Webサイト開発",
    "Webアプリケーション開発",
    "業務システム開発",
    "AI活用・業務自動化",
  ],
  aside: ["発注先ではなく、共創相手へ。"],
  cta: [{ label: "共創型開発について", href: "/business/development/" }],
};

/* SCENE 04 — LOCAL FDE / HATCH UP
   serviceName と serviceBody は、公開台帳の承認が出るまで出さない。
   COPY_REVIEW.md の 1 を参照。 */
export const localFde: Scene & {
  serviceName: string | null;
  serviceBody: string | null;
} = {
  label: "LOCAL FDE",
  headlineSegments: ["技術と対話力を、", "地域の力に。"],
  body: [
    "技術を知っているだけでは、現場の課題を十分に理解することはできません。",
    "直接会って話し、事業の背景を知り、一緒に課題を見つけていく。",
    "Ligulaは、技術力とコミュニケーション能力を兼ね備えたローカルFDE人材の育成を通じて、地域企業との新しい共創の形を目指しています。",
  ],
  serviceName: null,
  serviceBody: null,
};

/* SCENE 05 — OPERATIONS */
export const operations: Scene = {
  label: "OPERATIONS",
  headlineSegments: ["現場にいるから、", "つくれるものがある。"],
  body: [
    "実際に業務を担うからこそ、見えてくる課題があります。",
    "Ligulaは、Web運営やイベント受付などの業務を支援するとともに、現場で発見した課題をテクノロジーによって改善していきます。",
    "業務をこなすだけではなく、より良い仕組みをつくることを目指します。",
  ],
  items: [
    "Webサイト運営",
    "メディア運用",
    "イベント受付・運営支援",
    "業務フロー改善",
    "業務自動化",
  ],
  aside: ["Everyone is a Builder.", "すべてのメンバーが、価値の創造者。"],
  cta: [{ label: "BPO・業務運用について", href: "/business/bpo/" }],
};

/* SCENE 06 — PRODUCTS */
export const products: Scene = {
  label: "PRODUCTS & NEW VENTURES",
  headlineSegments: ["一つの共創から、", "次の可能性へ。"],
  body: [
    "現場で得られた経験や技術は、新しい事業の種になります。",
    "Ligulaは、共創型開発や業務運用を通じて得られた知見を活かし、新たなプロダクトやサービスの開発に取り組んでいます。",
  ],
  cta: [{ label: "プロダクトを見る", href: "/business/products/" }],
};

/* 自社プロダクト。指示書「実際の機能や利用方法は、既存サービスの仕様に合わせること」。
   SaaS とは書かない（提供形態が未確定。指示書 §7 SCENE 06 の注意事項）。 */
export const ownProducts = [
  {
    name: "たらればボード",
    body: "イベントの参加者からアイデアや投票を集め、その場で共有できる参加型Webサービス。",
    href: "/products/tarareba-board/",
  },
] as const;

/* SCENE 07 — PROJECTS */
export const projects: Scene = {
  label: "CO-CREATION STORIES",
  headlineSegments: ["共に生み出してきたもの。"],
  headlineNarrow: ["共に", "生み出してきたもの。"],
  body: [
    "異なる領域の企業や人と出会い、互いの強みを活かしながら、さまざまなプロジェクトに取り組んできました。",
    "その一つひとつが、Ligulaの次の可能性につながっています。",
  ],
  cta: [{ label: "プロジェクトを見る", href: "/works/" }],
};

/* SCENE 08 — VISION */
export const vision: Scene = {
  label: "BEYOND",
  headlineSegments: ["共創の単位を、", "広げていく。"],
  body: [
    "人と人から、人と企業へ。企業と企業から、産業と産業へ。",
    "私たちは、技術の領域にとどまらず、異なる事業や産業の可能性を組み合わせることで、人々の暮らしをより豊かにする未来を目指します。",
  ],
  aside: ["テクノロジーで、時間を。", "事業で、幸福を。", "資本で、未来を。"],
  cta: [{ label: "私たちが目指す未来", href: "/vision/" }],
};

/* SCENE 09 — CONTACT */
export const contact: Scene = {
  label: "LET'S CREATE TOGETHER.",
  /* 読点で2つに割る。まとめて1つのまとまりにすると、
     1024px では 65px × 11字 = 715px になり、器に入らず勝手に折れる。
     どこで折るかをブラウザに決めさせない（指示書 §8.1）。
     割った先はどちらも意味のまとまりなので、文そのものは指定のまま。 */
  headlineSegments: ["次の可能性を、", "一緒に。"],
  body: [
    "まだ具体的な計画が決まっていなくても構いません。",
    "事業の課題や、新しく取り組みたいことなど、まずはあなたのお話を聞かせてください。",
  ],
  cta: [{ label: "お問い合わせ", href: "/contact/" }],
};

export const SCENES = {
  ourDna, development, localFde, operations, products, projects, vision, contact,
} as const;
