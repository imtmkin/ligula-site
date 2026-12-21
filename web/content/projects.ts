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
  /** トップのキューブの1面に載せる正方形の画面。見せる1件だけが持つ */
  face?: string;
  /** 行き先。現物、または当時のお知らせ */
  href?: string;
  instagram?: string;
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
     戻すなら `approved: true` に。画像は maimai_os/ligula/web/site-docs/pending-assets/hotta-top.webp(社内)。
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
    title: "夢を語る会 by Liguee",
    tags: ["自主企画", "Liguee"],
    status: "続いている",
    when: "2022〜",
    summary:
      "Ligueeの活動として、月に一度、自分のやりたいことや将来を語り合う集まり。2026年8月に、申し込みから当日の受付までをまとめた専用のツールを公開しました。",
    thumbnail: { src: "/img/works/yume-top.webp", w: 784, h: 499 },
    face: "/img/works/face/yume.webp",
    href: "https://yume.liguee.net/",
    featured: true,
    approved: true,
  },
  {
    id: "board",
    title: "たらればボード",
    tags: ["アンケート", "イベント"],
    status: "続いている",
    when: "2026〜",
    summary:
      "イベント当日に来場者の声を集めて、会場のモニターに出す仕組み。スマートフォンから参加でき、集まった声や投票結果を次の企画に活かせます。",
    thumbnail: { src: "/img/works/board-monitor.webp", w: 1400, h: 787 },
    face: "/img/works/face/board.webp",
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
      "「一歩踏み出したい人のためのブースター」を掲げたアパレル。糸の鳥がトレードマークです。受注生産の公式ショップと、月に一度の「夢を語る会」を運営しています。",
    thumbnail: { src: "/img/works/liguee-top.webp", w: 784, h: 499 },
    face: "/img/works/face/liguee.webp",
    href: "https://liguee.net/",
    featured: true,
    approved: true,
  },

  /* Ligula Music。2026-12-08 追加。音楽事業の入口 music.ligula.jp を同日に公開した。

     ── 書いてよい範囲 ────────────────────────────
     **mion. は 2026-12-08 に公開した。**それまで「開発中」と書いていたが、
     出来上がっているものを「無い」と言っていたので同日夜に直した。
     ここは works の1枚なので、行き先は入口（music.ligula.jp のトップ）のままにする。
     mion. 個別への行き先は `/service#music` に置いた。
     表記は `mion.`（小文字＋末尾のピリオド）。
     キューブには乗せない（`featured: false`）。乗せる枚数を増やす判断は別にする。

     **2026-12-08 夜に書き直した。4my7 を会社の事業として書かない。**
     定款の事業目的に原盤の保有・配信を読める号が無く
     （`maimai_os/ligula/articles-purpose.md`）、**4my7 の楽曲の権利は今井個人が持つ**と
     決まっている。music.ligula.jp 側も「会社の事業として数えていないものを、
     会社の実績のように見せないために」と明記している。会社サイトで「自社のアーティスト名義」と
     書くと、その断りと正面から食い違う。**会社としてやるのは mion. と音楽の受注の2つ。** */
  {
    id: "music",
    title: "Ligula Music",
    tags: ["自社事業", "音楽"],
    status: "続いている",
    when: "2026〜",
    summary:
      "株式会社Ligula の音楽事業。まだ知られていない楽曲を紹介する発掘メディア「mion.」の開発と、" +
      "楽曲の提供・BGM・イベントの音まわりの受注。",
    thumbnail: { src: "/img/works/music-top.webp", w: 784, h: 499 },
    face: "/img/works/face/music.webp",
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
    title: "山口大学畑の恵みプロジェクト【はためぐ】",
    tags: ["共創", "農地再生"],
    status: "続いている",
    when: "2026〜",
    summary: "山口大学の有志で畑を管理し、農業などを中心に、畑でできることを自由に楽しみ、農業と人との関わりを確かめる活動を行っています。",
    instagram: "hatakeno_megumi",
    /* 2026-12-08 画面写真を足した。サイトは 2026-11-16 から公開されている。 */
    thumbnail: { src: "/img/works/hatake-top.webp", w: 784, h: 499 },
    face: "/img/works/face/hatake.webp",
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
    /* 2026-12-19 画面写真を足した。隣のはためぐと同じ 784×499。
       元の画面が横長なので、左右を切らず、下に同じ黒を足して比率を合わせてある。 */
    thumbnail: { src: "/img/works/hatchup-top.webp", w: 784, h: 499 },
    face: "/img/works/face/hatchup.webp",
    href: "/thoughts/",
    featured: false,
    approved: true,
  },

  /* 終えた事業（20_20・Spalie・Ligula ID・LiguRadio・Ligula創研）はここに置かない。
     `app/past-projects/page.tsx` が経緯つきで持っている。**二重に持たない。** */

  /* N-Match は 2026-12-05 に外した。今井さんの「許可前なので下げて」による。
     許可が下りたら `approved` を真にする。画像は maimai_os/ligula/web/site-docs/pending-assets/n-match.webp(社内)。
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

/* 並び順。2026-12-08 に「書いた順そのまま」をやめて、**始めた年の新しい順**にした。

   それまでは手で並べていて、画面には 2022 → 2026 → 2022 → 2026 と行ったり来たりして出ていた
   （今井さんの指摘）。行が揃って見えていたのは、たまたま画面写真のあるものが先に並んでいたため。

   **年を外に出していないものは最後。**`when` が無いのは、まだ始まっていないもの
   （hatch up は「準備中」）なので、動いているものの後ろでよい。
   同じ年のものは、ここに書いた順のまま（`sort` は安定なので入れ替わらない）。

   **画面写真の無いものを増やすと行がガタつく。**`.wkc` は上揃えなので、写真のある札と
   無い札が同じ行に並ぶと、名前の高さがずれる。新しく足すものには写真を付ける。 */
const startYear = (p: Project) => (p.when ? Number(p.when.slice(0, 4)) : 0);

/** 公開してよいものだけ。画面に出すものは必ずこれを通す。 */
export const PROJECTS: readonly Project[] = ALL
  .filter((p) => p.approved)
  .slice()
  .sort((a, b) => startYear(b) - startYear(a));

/** トップのキューブに乗るもの。 */
export const FEATURED: readonly Project[] = PROJECTS.filter((p) => p.featured);

/** 実績ページの錨。キューブのピースを押すと、この名前の位置まで降りる。 */
export const anchorOf = (p: Project) => `w-${p.id}`;

/** トップのキューブの6面。**この順が面の番号になる**（lib/photoFaces.ts の SIDES）。
    最初の1件が正面、次の2件が最初から横と上に見える。面は6つなので6件まで。 */
export const FACES = ["board", "hatameg", "yume", "liguee", "music", "hatchup"].flatMap((id) => {
  const p = PROJECTS.find((x) => x.id === id);
  return p?.face ? [{ ...p, face: p.face }] : [];
});

/** どの1件を正面にするかの合図。名前のボタンとキューブが、互いにこれで知らせ合う。 */
export const FACE_EVENT = "works-face";
