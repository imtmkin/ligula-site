import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";

export const metadata: Metadata = {
  title: "ワークス",
  description:
    "株式会社Ligulaがつくってきたもの。自社で立ち上げて運用し、終えてきた事業と、引き受けているホームページの開設・改修・運営、システム開発、イベント受付代行、イベントアンケートボード。",
};

/* お客さまの案件は、掲載の許可をいただいたものから載せる。
   名前・写真・画面・導入した事実は、許可の前にここへ書かない。
   いま書けるのは「どういう仕事を引き受けているか」と「自社でつくったもの」だけ。

   2026-12-04 今井の指示で年表から一覧（格子）に変えた。
   「kayac.com/service/client や uds-net.co.jp/project/ のように一覧で見たい」。
   あの2つはタグで絞る大きな格子だが、成立しているのは実績の数と写真の量で、
   カヤックは数百件ある。こちらは顧客の案件を載せないと決めている（plan.md:55、2026-11-03）ので、
   格子に入るのは自社の8件だけ。絞り込みは付けない（8件に絞り込みは要らない）。

   画面があるのは動いている3件だけ。終えた5件には無い。
   そこで段を2つに分けた。画面の有無で分かれるのは都合ではなく、
   このページの言いたいことそのもの（動いているものには画面があり、終えたものには無い）。 */

/* 引き受けている仕事。2026-12-04 にサービスが4つになったので、ここも4つにそろえた。
   以前は3つで、名前も古いまま（「イベントの受付と記録」「来場者の声を集める仕組み」）だった。 */
const KINDS = [
  {
    ja: "ホームページの開設・改修・運営",
    body: "開設と改修から、公開したあとの運営とSNSまで。つくって終わりにしません。",
    href: "/service/web/",
  },
  {
    ja: "システム開発",
    body: "業務に合わせて仕組みをつくります。既製品に業務を合わせません。",
    href: "/service/#system",
  },
  {
    ja: "イベント受付代行",
    body: "受付の流れを設計して、当日は現地に立ちます。終わったあとの報告まで。",
    href: "/service/event/",
  },
  {
    ja: "イベントアンケートボード",
    body: "会場にQRコードを置いて、集まった声を会場のモニターに出します。",
    href: "/service/tarareba-board/",
  },
];

/* 自社でつくって運用してきたもの。現行サイトの「これまでの事業」に出ている事実だけ。 */
type Own = {
  /* 期間。終わった時期が記録に無いものは出さない。
     「〜更新終了」のように状態と同じ語を二度置くと、札が二枚並んで読めない。 */
  when?: string;
  name: string;
  state: string;
  body: string;
  /* 行き先。自社で運用しているものは、その現物へ。
     終えたものは、当時出したお知らせへ（旧サイトのページが同じ場所に残っている）。 */
  href?: string;
  /* いま動いているサイトだけが持つ。終えた事業には画面がない */
  shot?: { src: string; w: number; h: number };
};

/* お客さまから引き受けた案件。掲載の許可をいただいたものだけを置く。

   2026-12-05 今井の指示で ほった眼科 を追加した。
   **要確認: 掲載の許可を取れているか。**`publication-control.md` の決まりでは、
   会社名・施設名・画面・写真を出すには先方の許可が要る。許可が未確認のあいだは本番に出さない。
   改修の時期と範囲、画面を載せてよいかも記録が無いので、ここには書いていない。 */
const CLIENT: ReadonlyArray<Own> = [
  {
    name: "ほった眼科",
    state: "ホームページ改修",
    body: "京都府長岡京市の眼科。ホームページの改修を引き受けました。",
    href: "https://www.hottaganka.com/",
    /* 2026-12-05 今井の指示でトップの画面を入れた。掲載許可は取れている（2026-12-05 本人確認）。
       公開中のサイトをそのまま写したもので、加工していない。 */
    shot: { src: "/img/works/hotta-top.webp", w: 800, h: 537 },
  },
];

const LIVE: ReadonlyArray<Own> = [
  {
    when: "2022〜",
    name: "Liguee（リグイー）",
    state: "続いている",
    body: "「一歩踏み出したい人のためのブースター」を掲げたアパレル。糸の鳥がトレードマークです。受注生産で公式ショップを続けています。",
    href: "https://liguee.net/",
    shot: { src: "/img/works/liguee-top.webp", w: 784, h: 499 },
  },
  {
    when: "2022〜",
    name: "夢を語る会",
    state: "続いている",
    body: "月に一度、自分のやりたいことや将来を語り合う集まり。2026年8月に、申し込みから当日の受付までをまとめた専用のツールを公開しました。",
    href: "https://yume.liguee.net/",
    shot: { src: "/img/works/yume-top.webp", w: 784, h: 499 },
  },
  /* 2026-12-05 今井の指示で追加。
     **要確認: 自社の事業として置いてよいか**（学生寮の側から引き受けた案件なら、
     ここではなく上の「引き受けた案件」に移す）。始めた時期と公開先も記録が無い。 */
  {
    name: "N-Match",
    state: "続いている",
    body: "学生寮の中を活性化するためのアプリ。開発を担当しています。",
    /* 2026-12-05 今井から受け取った画面。入居者の一覧と、手元で見たときの画面。
       切り抜かない（object-fit:contain）。
       **出す前に確認が要る。**映っている名前と部屋番号が本物の入居者なら、
       CLAUDE.md の「住人の情報は置かない」に当たる。見本の中身なら問題ない。 */
    shot: { src: "/img/works/n-match.webp", w: 1600, h: 1114 },
  },
  {
    when: "2026〜",
    name: "たらればボード",
    state: "続いている",
    body: "イベント当日に来場者の声を集めて、会場のモニターに出す仕組み。自社でつくって、自分たちで現地に持ち込んでいます。",
    href: "/service/tarareba-board/",
    shot: { src: "/img/works/board-monitor.webp", w: 1400, h: 787 },
  },
];

const ENDED: ReadonlyArray<Own> = [
  {
    when: "2026-02〜2026-08",
    name: "Ligula広告 20_20",
    state: "提供終了",
    body: "月額300円から看板を掲載できる広告プラットフォーム。事業方針の見直しにともない、2026年8月13日に提供を終了しました。",
    href: "/20_20_se/",
    /* 当時の案内資料の表紙。資料の中では「Ligula型広告」と書いてあるが、
       提供終了のお知らせに合わせて、ここでの名前は「Ligula広告 20_20」にそろえる。 */
    shot: { src: "/img/works/ad2020-cover.webp", w: 1440, h: 810 },
  },
  {
    when: "〜2025-12",
    name: "Spalie（スペイリー）",
    state: "事業譲渡",
    body: "「地球と自分の未来を考える」を掲げたアパレルブランド。株式会社WASABI のほうが前に進められると判断し、2025年12月16日に事業を譲渡しました。",
    href: "/spalie_ma/",
    /* ブランドの絵。元の画像は Spalie と Liguee を左右に並べたもので、
       右半分には人物の顔が写っている。**左半分だけを使う。**
       本人の許可が確認できていない写真は出さない。
       そのうえで横長に切った。縦長のまま枠（16:10）に収めると左右が大きく空き、
       となりの9枚と並んだときに1枚だけ小さく見えるため。絵なので切っても別物に見えない。 */
    shot: { src: "/img/works/spalie-art.webp", w: 960, h: 600 },
  },
  {
    when: "〜2026",
    name: "Ligula ID / Ligula Portal",
    state: "開発終了",
    body: "各サービスをひとつのアカウントでつなぐ共通IDとポータル。受託に軸を移したため、新しい機能の開発は行っていません。",
    href: "/ligula_id_pr/",
    /* **仮の画像。**ポータルそのもののトップ画面が手元に残っていなかったので、
       ポータルで提供していたアプリの1つ（やりたいことメーカー）の画面を当てている。
       ポータルの画面が出てきたら差し替える。 */
    shot: { src: "/img/works/ligula-app.webp", w: 1440, h: 900 },
  },
  {
    name: "LiguRadio / シン・LiguRadio",
    state: "更新終了",
    body: "気になるトピックをゲストと話し合うポッドキャスト。高校生起業家3人で始め、のちに代表がひとりで発信する形に変えて続けました。",
    shot: { src: "/img/works/liguradio-top.webp", w: 960, h: 540 },
  },
  {
    name: "Ligula創研",
    state: "終了",
    body: "現場の課題を聞き出すインタビュー記事を発信していたWebメディア。LiguRadio のサイト内で運営していました。",
    /* LiguRadio のサイト内の記事一覧。本文にあるとおり、独立したサイトではない。 */
    shot: { src: "/img/works/soken-top.webp", w: 960, h: 540 },
  },
];

/* タイル1枚。名前のリンクが面いっぱいに広がるので、タイルのどこを押しても行ける。
   リンクの無いものは名前がそのまま見出しになる。

   2026-12-05 今井の指示で、実績はすべて新しいタブで開く。
   一覧を見ている途中でこのページを失わないようにするため。
   rel に noopener を付ける。これが無いと、開いた先の画面から
   こちらのタブを別のページに差し替えられる（window.opener 経由）。 */
function Tile({ o }: { o: Own }) {
  const name = o.href
    ? <a href={o.href} target="_blank" rel="noopener noreferrer">{o.name}</a>
    : o.name;
  /* 錨。トップのキューブのピースを押すと、その実績の位置まで降りてくる。
     名前は画像のファイル名からそのまま作る。キューブ側（content/copy/cube.ts）が
     同じ画像を指しているので、片方を替えてももう片方とずれない。 */
  const anchor = o.shot
    ? "w-" + (o.shot.src.split("/").pop() ?? "").replace(".webp", "")
    : undefined;
  return (
    <li id={anchor} className={o.href ? "wkc wkc--hit" : "wkc"}>
      {o.shot ? (
        <div className="wkc__shot">
          {/* 切り抜かない。画面を切ると別の画面に見えるので、枠の中に丸ごと収める。
              横長と4:3が混ざるが、ずれるのは上下の余白だけで、文字の行はそろう。 */}
          <img src={o.shot.src} alt={`${o.name}の画面`}
               width={o.shot.w} height={o.shot.h}
               loading="lazy" decoding="async" />
        </div>
      ) : null}
      <p className="mono wkc__meta">
        {o.when ? <span>{o.when}</span> : null}
        <span className="wkc__state">{o.state}</span>
      </p>
      <h3 className="wkc__h">{name}</h3>
      <p className="wkc__body">{o.body}</p>
    </li>
  );
}

export default function WorksPage() {
  return (
    <>
      <SiteCube turnBase={2.1} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="wk-h">
        <p className="mono wk__label">Works</p>
        {/* 2026-12-05 今井さんの指示で「つくったもの、直したもの。」から替えた。
            トップの CTA も「実績を見る」、キューブの注記も「その実績に移ります」なので、
            サイトの中で使っている言葉に合わせる。 */}
        <h1 id="wk-h" className="sec__h lede__h">実績</h1>
        <p className="sec__lead">
          お客さまから引き受けた開発と改修。自社で立ち上げて運用してきた事業。
          続いているものだけでなく、終えたものも同じ場所に置いています。
        </p>
      </section>

      <section className="sec on-navy sec--open wk" data-scene="12" aria-labelledby="wk-kind-h">
        <div className="wk__say">
          <p className="mono">Commissioned</p>
          <h2 id="wk-kind-h" className="sec__h">引き受けている仕事</h2>
          <p className="sec__lead">
            掲載の許可をいただいたものから順に載せています。
            許可をいただく前に、会社名も、施設名も、画面も、写真も出しません。
          </p>
        </div>
        <ul className="wk__kinds">
          {KINDS.map((k) => (
            <li key={k.ja} className="wk__kind">
              <h3 className="wk__kind-h">{k.ja}</h3>
              <p>{k.body}</p>
              <a href={k.href}>くわしい話<span aria-hidden="true"> →</span></a>
            </li>
          ))}
        </ul>

        <h3 className="wkg__band">
          引き受けた案件<span className="mono wkg__count">{CLIENT.length}</span>
        </h3>
        <ul className="wkg">
          {CLIENT.map((o) => <Tile key={o.name} o={o} />)}
        </ul>
      </section>

      <section className="sec on-paper wk__own" data-scene="13" aria-labelledby="wk-own-h">
        <div className="wk__own-say">
          <p className="mono">In-house</p>
          <h2 id="wk-own-h" className="sec__h">自社でつくったもの</h2>
          <p className="sec__lead">
            2022年の創業から、いくつも始めて、いくつも終えてきました。
            何をやめたかが分かるほうが、いま何をやっている会社なのかも伝わると考えています。
          </p>
        </div>

        <h3 className="wkg__band">いま動いているもの<span className="mono wkg__count">3</span></h3>
        <ul className="wkg">
          {LIVE.map((o) => <Tile key={o.name} o={o} />)}
        </ul>

        <h3 className="wkg__band">終えたもの、譲ったもの<span className="mono wkg__count">5</span></h3>
        <ul className="wkg wkg--past">
          {ENDED.map((o) => <Tile key={o.name} o={o} />)}
        </ul>

        <p className="wk__more">
          終えた事業のくわしい経緯は <a href="/past-projects/">これまでの事業</a> に残しています。
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
