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

/* 区分を持たない。2026-12-05 に外した。

   事業区分（開発／業務支援／新規事業／沿革）→「いま動いている／これまで」と
   引き直したが、どちらも合わなかった（今井さん「開発実績はまた全然別」）。
   **このページに並ぶのは、自社で立ち上げたものと共同で動かしているものだけ。**
   終えた事業は `/past-projects/`（これまでの事業）が経緯つきで持っていて、
   ここに短い版を置くと同じ話が2ページに出る。だから終えたものはここに入れない。

   **お客さまから引き受けた開発実績は、ここではない。**別の軸なので、
   掲載の許可が取れた案件がそろってから、別のページとして立てる。
   いまは出せるものが無い（ほった眼科は 2026-12-05 に取り下げ）。 */

export type Project = {
  /** 変えない識別子。URL の錨とキューブの行き先がこれを見る */
  id: string;
  title: string;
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

  /* Ligula Music。2026-12-08 追加。音楽事業の入口 music.ligula.jp を同日に公開した。

     ── 書いてよい範囲 ────────────────────────────
     **mion. は未公開。**`https://music.ligula.jp/mion` は 404 なので、ここも
     入口（music.ligula.jp のトップ）だけを指す。**mion. 個別へリンクしない。**
     掲載は 4my7 の1曲だけ。曲数・再生数・実績は書かない。
     表記は `mion.`（小文字＋末尾のピリオド）と `4my7`。
     キューブには乗せない（`featured: false`）。乗せる枚数を増やす判断は別にする。 */
  {
    id: "music",
    title: "Ligula Music",
    tags: ["自社事業", "音楽"],
    status: "続いている",
    when: "2026〜",
    summary:
      "株式会社Ligula の音楽事業。まだ知られていない楽曲を紹介する発掘メディア「mion.」と、" +
      "自社のアーティスト名義「4my7」の2つで動いています。mion. はいま開発中です。",
    href: "https://music.ligula.jp/",
    featured: false,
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
    tags: ["共同事業", "構想"],
    status: "準備中",
    summary:
      "地域の企業に入り、課題の発見から実装までを担う人材を育てる共同事業の構想です。" +
      "いま準備を進めています。",
    href: "/thoughts/",
    featured: false,
    approved: true,
  },

  /* 終えた事業（20_20・Spalie・Ligula ID・LiguRadio・Ligula創研）はここに置かない。
     `app/past-projects/page.tsx` が経緯つきで持っている。**二重に持たない。** */

  /* N-Match は 2026-12-05 に外した。今井さんの「許可前なので下げて」による。
     許可が下りたら `approved` を真にする。画像は docs/pending-assets/n-match.webp。
     区分は要確認（自社の事業か、寮から引き受けた案件か）。 */
  {
    id: "n-match",
    title: "N-Match",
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
