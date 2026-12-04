/* プロジェクトの正本。2026-12-05 作成。

   ── なぜ1か所にまとめたか ──────────────────────────
   同じプロジェクトが、トップのキューブと実績ページの2か所に出る。
   これまでは2つのファイルに別々に書いていたので、片方を直すともう片方とずれた。
   実際、画像のファイル名を錨（`#w-…`）の名前に使うことで辻褄を合わせていた。
   ここを正本にして、両方がここを読む。

   ── 増えることを前提にする（指示書 §10）────────────────
   将来100件を超えても、トップページが長くならない作りにする。
   トップに出るのは `featured` が真のものだけ。残りは実績ページの一覧に入る。
   件数が増えても、トップのキューブに乗る枚数は変わらない。

   ── 公開の決まり ────────────────────────────────
   `approved` が偽のものは**公開データに入れない**。
   出す前に `maimai_os/ligula/web/publication-control.md` を見る。
   お客さまの案件は、名前・画面・導入した事実のどれも、許可の前に出さない。 */

/* 区分の軸。2026-12-05 に引き直した。

   前は事業区分（開発／業務支援／新規事業／沿革）で分けていた。
   **これが合っていなかった**（2026-12-05 今井さん「開発・新規事業・沿革のタグもなんか違う」）。
   このページは「共創プロジェクト」で、受託の開発実績の一覧ではない。
   自社で立ち上げたもの、共同で動かしているものが混ざるので、事業区分では割れない。

   **見る人が知りたいのは「いま動いているのか、終わったのか」。**その1本で分ける。
   何の事業かは、カードの `tags`（自社事業・アパレルなど）が持っている。 */
export type Category = "now" | "past";

export const CATEGORY_JA: Record<Category, string> = {
  now: "いま動いている",
  past: "これまで",
};

export type Project = {
  /** 変えない識別子。URL の錨とキューブの行き先がこれを見る */
  id: string;
  title: string;
  category: Category;
  /** 一覧の札。区分と重ねない */
  tags: readonly string[];
  /** いまどうなっているか。「続いている」「提供終了」など */
  status: string;
  /** 期間。記録に無いものは置かない。相対表現は書かない */
  when?: string;
  /** 一覧とキューブで使う短い説明 */
  summary: string;
  /** 画面。終えたものに無いこともある */
  thumbnail?: { src: string; w: number; h: number };
  /** 行き先。現物、または当時のお知らせ */
  href?: string;
  /** トップのキューブに乗せるか（指示書 §7.04 の目安は3〜6件） */
  featured: boolean;
  /** 公開してよいか。**許可が無いものと、今井さんが出さないと決めたものは偽。**
      偽のものは公開データから外す（CSS で隠さない。要件 §9.7） */
  approved: boolean;
};

/* 並び順がそのまま一覧の順になる。動いているものから先に置く。 */
const ALL: readonly Project[] = [
  /* ほった眼科は 2026-12-05 に公開データから外した。
     **理由は許可ではなく今井さんの判断。**「結構前の案件で、クオリティもそこそこだから
     出さなくてよい」。先に画面の写しだけを下げたが、そのあと案件ごと取り下げになった。
     行は消さない。戻すときの材料（社名・リンク・区分）がここにしか無いため。
     戻すなら `approved: true` に。画像は docs/pending-assets/hotta-top.webp。
     そのときは maimai_os/ligula/web/publication-control.md の行も直す。 */
  {
    id: "hotta",
    title: "ほった眼科",
    category: "now",
    tags: ["ホームページ改修"],
    status: "続いている",
    summary: "京都府長岡京市の眼科。ホームページの改修を引き受けました。",
    href: "https://www.hottaganka.com/",
    featured: true,
    approved: false,
  },
  {
    id: "yume",
    title: "夢を語る会",
    category: "now",
    tags: ["専用ツール", "受付"],
    status: "続いている",
    when: "2022〜",
    summary:
      "月に一度、自分のやりたいことや将来を語り合う集まり。2026年8月に、申し込みから当日の受付までをまとめた専用のツールを公開しました。",
    thumbnail: { src: "/img/works/yume-top.webp", w: 784, h: 499 },
    href: "https://yume.liguee.net/",
    featured: true,
    approved: true,
  },
  {
    id: "board",
    title: "たらればボード",
    category: "now",
    tags: ["自社プロダクト", "イベント"],
    status: "続いている",
    when: "2026〜",
    summary:
      "イベント当日に来場者の声を集めて、会場のモニターに出す仕組み。自社でつくって、自分たちで現地に持ち込んでいます。",
    thumbnail: { src: "/img/works/board-monitor.webp", w: 1400, h: 787 },
    href: "/service/tarareba-board/",
    featured: true,
    approved: true,
  },
  {
    /* 2026-12-05 「これまで」から「いま動いている」へ移した。
       今井さんが現行のプロジェクトとして挙げたもの。台帳も `published`（名前・事業内容・
       liguee.net のトップ画面まで可）。**共創先と期間は未確認なので書かない。** */
    id: "liguee",
    title: "Liguee（リグイー）",
    category: "now",
    tags: ["自社事業", "アパレル"],
    status: "続いている",
    when: "2022〜",
    summary:
      "「一歩踏み出したい人のためのブースター」を掲げたアパレル。糸の鳥がトレードマークです。受注生産で公式ショップを続けています。",
    thumbnail: { src: "/img/works/liguee-top.webp", w: 784, h: 499 },
    href: "https://liguee.net/",
    featured: true,
    approved: true,
  },

  /* 畑の恵み（はためぐ）。2026-12-05 追加。今井さんが現行のプロジェクトとして挙げたもの。
     台帳では「山口県の農地プロジェクト」の行。前は `draft`（公開してよいもの無し）だったが、
     **サイトはすでに公開されている**（2026-11-16、https://hatake.ligula.jp/）。

     ── 書いてよい範囲 ──────────────────────────────
     **正式名称は「山口大学畑の恵みプロジェクト【はためぐ】」**（2026-11-09 今井さんに確認済み）。
     大学名はその名称の一部で、はためぐのサイトのフッターと `<title>` にすでに出ている。
     ニンニク約300片と収穫 2027年5〜6月も、あちらのトップに出ている数字。

     **畑の場所は書かない。**住所・地番・場所が分かる言い方はしない（ligula/CLAUDE.md）。
     収穫物の売り先（ハレバの件）も書かない。試算の段階で、しかもハレバは断念している。 */
  {
    id: "hatameg",
    title: "畑の恵みプロジェクト（はためぐ）",
    category: "now",
    tags: ["共創", "農地再生"],
    status: "続いている",
    when: "2026〜",
    summary:
      "山口大学の学生と、使われなくなった畑を起こして農地に戻している取り組み。" +
      "2026年11月にニンニク約300片を植えました。収穫は2027年5〜6月の見込みです。",
    href: "https://hatake.ligula.jp/",
    featured: false,
    approved: true,
  },

  /* hatch up。2026-12-05 追加。今井さんの「hatch upも出してOK」による。

     ── 書いてよい範囲（台帳の行はまだ `pending_approval`）────────
     出せるのは**人材育成の社会的意義と思想まで。**
     **開始時期・提供内容・実績は書かない。共創先の社名も書かない**
     （相手の会社の名前なので、相手の確認が要る。台帳の「次に確認すること」4番）。
     `/thoughts/` にすでにある「共同事業構想『hatch up』として準備しています。」と
     同じ線で止める。事業の一覧には並べない（指示書 §3）。個別のプロジェクトとして置く。 */
  {
    id: "hatchup",
    title: "hatch up",
    category: "now",
    tags: ["共同事業", "構想"],
    status: "準備中",
    summary:
      "地域の企業に入り、課題の発見から実装までを担う人材を育てる共同事業の構想です。" +
      "いま準備を進めています。",
    href: "/thoughts/",
    featured: false,
    approved: true,
  },

  /* ここから下は終えたもの。指示書 §7 により、トップでは強調しない（featured: false）。
     どれも `category: "past"`。やめた日・譲った日が本文に入っているものはそのまま残す。 */
  {
    id: "ad2020",
    title: "Ligula広告 20_20",
    category: "past",
    tags: ["自社事業", "広告"],
    status: "提供終了",
    when: "2026-02〜2026-08",
    summary:
      "月額300円から看板を掲載できる広告プラットフォーム。事業方針の見直しにともない、2026年8月13日に提供を終了しました。",
    thumbnail: { src: "/img/works/ad2020-cover.webp", w: 1440, h: 810 },
    href: "/20_20_se/",
    featured: false,
    approved: true,
  },
  {
    id: "spalie",
    title: "Spalie（スペイリー）",
    category: "past",
    tags: ["自社事業", "アパレル"],
    status: "事業譲渡",
    when: "〜2025-12",
    summary:
      "「地球と自分の未来を考える」を掲げたアパレルブランド。株式会社WASABI のほうが前に進められると判断し、2025年12月16日に事業を譲渡しました。",
    thumbnail: { src: "/img/works/spalie-art.webp", w: 960, h: 600 },
    href: "/spalie_ma/",
    featured: false,
    approved: true,
  },
  {
    id: "ligula-id",
    title: "Ligula ID / Ligula Portal",
    category: "past",
    tags: ["自社事業", "共通ID"],
    status: "開発終了",
    when: "〜2026",
    summary:
      "各サービスをひとつのアカウントでつなぐ共通IDとポータル。受託に軸を移したため、新しい機能の開発は行っていません。",
    thumbnail: { src: "/img/works/ligula-app.webp", w: 1440, h: 900 },
    href: "/ligula_id_pr/",
    featured: false,
    approved: true,
  },
  {
    id: "liguradio",
    title: "LiguRadio / シン・LiguRadio",
    category: "past",
    tags: ["自社メディア", "ポッドキャスト"],
    status: "更新終了",
    summary:
      "気になるトピックをゲストと話し合うポッドキャスト。高校生起業家3人で始め、のちに代表がひとりで発信する形に変えて続けました。",
    thumbnail: { src: "/img/works/liguradio-top.webp", w: 960, h: 540 },
    featured: false,
    approved: true,
  },
  {
    id: "soken",
    title: "Ligula創研",
    category: "past",
    tags: ["自社メディア"],
    status: "終了",
    summary:
      "現場の課題を聞き出すインタビュー記事を発信していたWebメディア。LiguRadio のサイト内で運営していました。",
    thumbnail: { src: "/img/works/soken-top.webp", w: 960, h: 540 },
    featured: false,
    approved: true,
  },

  /* N-Match は 2026-12-05 に外した。今井さんの「許可前なので下げて」による。
     許可が下りたら `approved` を真にする。画像は docs/pending-assets/n-match.webp。
     区分は要確認（自社の事業か、寮から引き受けた案件か）。 */
  {
    id: "n-match",
    title: "N-Match",
    category: "now",
    tags: ["要確認"],
    status: "続いている",
    summary: "学生寮の中を活性化するためのアプリ。開発を担当しています。",
    featured: false,
    approved: false,
  },
];

/** 公開してよいものだけ。画面に出すものは必ずこれを通す。 */
export const PROJECTS: readonly Project[] = ALL.filter((p) => p.approved);

/** トップのキューブに乗るもの。 */
export const FEATURED: readonly Project[] = PROJECTS.filter((p) => p.featured);

/** 実績ページの錨。キューブのピースを押すと、この名前の位置まで降りる。 */
export const anchorOf = (p: Project) => `w-${p.id}`;

/** 一覧の絞り込み。件数が 0 の区分は出さない。 */
export const FILTERS: ReadonlyArray<{ key: Category | "all"; ja: string }> = [
  { key: "all", ja: "すべて" },
  { key: "now", ja: "いま動いている" },
  { key: "past", ja: "これまで" },
];
