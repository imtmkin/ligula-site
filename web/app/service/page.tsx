import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import ServiceFigure from "@/components/figures/ServiceFigure";
import { BUSINESS } from "@/content/copy/cube";

export const metadata: Metadata = {
  title: "事業紹介",
  description:
    "株式会社Ligulaの事業と、引き受けている仕事の料金。Ligula Business Solutions では、ホームページの開設・改修・運営、経営課題の支援、システム開発、イベント受付代行、来場者の声を集めるたらればボードを引き受けます。つくって終わらせず、現場に入って直し続けます。",
};

/* いま実際に引き受けている4つ。現行サイトの詳細ページに書いてある内容だけを使う。
   3列のカードにはしない（要件 §7）。1本の罫の上に並べる。

   2026-12-04 今井の指示で4つに組み替えた。「システム開発もできる」→ 独立した行。

   2026-12-05、**イベントアンケートボードをここから外した。**
   今井さんの「今はクライアントワークしか書いてないけど、たらればボードとか、
   具体部分も欲しいよね。プロダクトとして。」による。
   ここは**お客さまから引き受ける仕事**だけにして、自社でつくって自社で動かしている
   ものは下の「自社プロダクト」に移した。買う形が違うので、同じ並びに置かない。
   URL（/service/tarareba-board/）は変えない（既存URLを壊さない）。

   ── 2026-12-05 番号をやめた ───────────────────────
   前はこの4つに 01〜04 を振っていた。上の「私たちの事業」も 01〜03 を持つので、
   **同じページに「02」が2つ出ていた**（02 業務支援事業 と 02 システム開発）。
   事業の番号は情報設計の指示書 §4 が決めたもので動かせないため、こちらを外す。
   行の区切りは罫がしている。番号が無くても並びは読める。 */

type Work = {
  /* 右の列に置く図。4つとも components/figures/ServiceFigure.tsx にある。 */
  fig: "web" | "system" | "event" | "board";
  /** ページ内リンクの行き先。詳細ページが無い行を他のページから指すために使う。 */
  id?: string;
  ja: string;
  en: string;
  lead: string;
  body: string;
  does: readonly string[];
  time: string;
  href?: string;
  /** 行き先が詳細ページでないときの札。既定は「〜のくわしい話」。 */
  linkLabel?: string;
};
const WORK: ReadonlyArray<Work> = [
  {
    fig: "web" as const,
    ja: "ホームページの開設・改修・運営",
    en: "Web Build & Operations",
    lead: "つくるところから、毎月動かすところまで。必要な仕組みは自分たちでつくります。",
    /* 2026-12-05 今井さんの指示で末尾を落とした。
       「翌月5日に、何をして、どの数字がどう動いたかだけを書いた1枚が届きます。」
       → 「これはだるい。やめて。」報告そのものは残すが、下の箇条書きで1行にする。 */
    body:
      "追う数字を最初にひとつ決めて、そこから逆算してひと月の打ち手を組みます。" +
      "効いていなければやめます。",
    /* 2026-12-05 今井さんの「もっとシャープに」。
       前は7行で、1行ずつが説明文の長さだった（例「保守・表示とリンクの点検」）。
       見出しが「ホームページの」と言っているので、各行から繰り返しを落とす。 */
    does: ["開設・改修", "仕組みの開発", "数字を読む／やめる判断", "保守・点検", "SNS・ライティング", "月次の報告"],
    time: "経営者に使っていただくのは、ひと月に50分",
    href: "/service/web/",
    linkLabel: "ホームページの診断と制作料金を見る",
  },
  {
    fig: "system" as const,
    id: "system",
    ja: "システム開発",
    en: "Software Development",
    lead: "業務に合わせて、仕組みをつくります。既製品に業務を合わせません。",
    /* 2026-12-05 今井さんの「シャープに。本質だけで」で6文→3文にした。
       落としたもの: 既製サービスの説明（lead が同じことを言っている）、
       自作プロダクトの例（下の「自社プロダクト」の節が実物で見せている）。
       残したもの: やり方（流れを分ける）、続き方（現場に入る）、買い方（選べる）。
       **最後の1文は外さない。**前に「運用込みが前提」と読まれた経緯がある
       （pricing.md）。単発も受けることが、ここで分かるようにしておく。 */
    body:
      "業務の流れを整理して、手で持つところと機械に渡すところを分けます。" +
      "つくったあとも現場に入るので、使って見つかった不便をそのまま直せます。" +
      "つくるところまでか、公開したあとを月額で持つかは、お選びいただけます。",
    does: ["業務の流れの整理", "仕組みの設計と開発", "公開したあとの改修"],
    time: "料金は、お話を伺ってからご相談します",
    href: "#price",
    linkLabel: "システム開発の頼み方を見る",
  },
  {
    fig: "event" as const,
    ja: "イベント受付代行",
    en: "Event Operations",
    lead: "会場までの移動と当日の人員を確認し、対応できるかをお伝えします。",
    body:
      "開催地・日時・必要人数をお知らせください。移動手段やスタッフの確保状況によっては、お引き受けできない場合があります。" +
      "お引き受けした場合は、受付の流れを設計し、当日のご案内から開催後の報告まで担当します。",
    does: ["受付の流れの設計", "当日の受付と案内", "写真の記録", "事後の1枚"],
    time: "イベントごとに対応可否を確認",
    href: "/service/event/",
  },
];

/* システム開発の段。2026-12-05 今井が確定した。
   **2026-12-19 金額を外し、すべて「料金相談」にした。**ここに金額を戻さない。

   **段に番号を振らない。**このページには「私たちの事業」の 01〜03 が既にある。
   ここにも番号を足すと、02 が「業務支援事業」「つくる」で二重になる。

   **2026-12-05 に段を3つから2つに減らした（今井）。**理由は3つ。
   (1) 「実装まで」「管理まで」「運用まで」は全部こちら側の作業名で、
       お客さんが何を得るかになっていなかった。
   (2) 12-04 にたらればボードの中間プランを廃したときの原則
       「何を買ったのかが曖昧になる。買うのは『ソフト』か『人』かのどちらか」に反していた。
       「実装まで」で止めると未完成に見える。
   (3) 「調べるだけで3万」が、無料のサイト診断と並ぶと
       「相談に金を取るのか」に読める。入口は残すが、段は2つにする。
   **管理ページの有無は「〜」の幅で吸収する。**社内の目安は +300,000円 だが、表には出さない。

   計算機（components/estimate/Estimate.tsx）には載せない。案件ごとの見積もりのため。 */
type Step = {
  name: string;
  /** 折れてよい場所。1要素が1かたまりで、かたまりの中では折らない。 */
  price: readonly string[];
  body: string;
  /** 手元に何が残るか。書けるものだけ書く（書いた時点で約束になる）。 */
  gives?: readonly string[];
};
const STEPS: readonly Step[] = [
  {
    name: "業務を調べる",
    price: ["料金相談"],
    body:
      "2時間ほどお話をうかがって、1枚にまとめてお渡しします。実装はしません。" +
      "つくらないほうがよいと判断したときは、そう書きます。",
    /* 2026-12-05 今井の指摘「アウトプットが見えない」で足した。
       お金を払って何が手元に残るのかを、本文ではなく並べて見せる。 */
    gives: ["いまの業務の流れ", "手で持つところと機械に渡すところの線引き", "つくる場合の費用と期間の見込み"],
  },
  {
    name: "つくる",
    price: ["料金相談"],
    body:
      "業務に合わせた仕組みを作って納めます。" +
      "自分で中身を変えられる管理ページが要るかどうかも、ここで決めます。",
  },
  {
    name: "つくって、持つ",
    price: ["料金相談"],
    body:
      "上記に加えて、サーバーとドメイン、公開したあとの改修までこちらで持ちます。" +
      "つくって納めて終わりにしません。",
  },
];

export default function ServicePage() {
  return (
    <>
      <SiteCube turnBase={0.9} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="svc-h">
        <p className="mono svc__label">Business</p>
        <h1 id="svc-h" className="sec__h lede__h">
          技術をつくる。<br />事業を、共につくる。
        </h1>
        <p className="sec__lead">
          まずは、いつもの仕事で手が回らないことや、街で始めてみたいことを聞かせてください。現場で手を動かしながら、一緒に方法を探します。
        </p>
      </section>

      {/* 3つの事業。2026-12-05 追加（情報設計の指示書 §4）。
          トップとフッターの「〜について」がここの錨を指している。
          2026-12-24 に lbs / entertainment へ組み替えた（Places は始まるまで出さない）。前の錨（build / operate / create）は
          aliases として空の印を残し、古いリンクでも同じ事業の位置に着地させる。
          下の「引き受けている仕事」は、この3事業の中身にあたる。 */}
      <section className="sec on-navy biz-sec" data-scene="12" aria-labelledby="svc-biz-h">
        <nav className="needs" id="needs" aria-labelledby="needs-h">
          <h2 className="sec__h" id="needs-h">お困りごとから探す</h2>
          <ul>
            {[
              ["お店の情報を更新する時間がない", "ホームページの制作・運営", "/service/web/"],
              ["予約の転記や集計に手間がかかる", "業務システム開発・自動化", "#system"],
              ["大学生にイベントを知ってほしい", "大学生への告知のご相談", "/service/event/"],
              ["イベント当日の人手が足りない", "受付代行の対応条件", "/service/event/"],
              ["来場者の声を次の企画に活かしたい", "たらればボード", "/service/tarareba-board/"],
              ["経営の課題を一緒に整理したい", "ホームページ診断から", "/service/web/"],
            ].map(([need, offer, href]) => (
              <li key={need}><a href={href}><span>{need}</span><span>{offer} <span aria-hidden="true">→</span></span></a></li>
            ))}
          </ul>
        </nav>
        <h2 id="svc-biz-h" className="sec__h">私たちの事業</h2>
        <ol className="biz biz--page">
          {BUSINESS.map((b) => (
            <li key={b.id} id={b.id} className="biz__i">
              {b.aliases?.map((a) => <span key={a} id={a} aria-hidden="true" />)}
              <div className="biz__head">
                <span className="mono biz__no">{b.no}</span>
                <h3 className="biz__h">{b.ja}</h3>
                <span className="mono mono--asis biz__en">{b.en}</span>
              </div>
              <p className="biz__body">{b.body}</p>
              <ul className="biz__does">
                {b.does.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec on-paper svc" data-scene="13" aria-labelledby="svc-list-h">
        <h2 id="svc-list-h" className="sec__h">引き受けている仕事</h2>
        <ol className="svc__rows">
          {WORK.map((w) => (
            <li key={w.en} id={w.id} className="svc__row">
              <div className="svc__say">
                <h3 className="svc__name">{w.ja}</h3>
                <p className="mono mono--asis svc__en">{w.en}</p>
                {/* 2026-12-05 図を右の列から見出しの下へ移した（今井さんの指示）。
                    右に置くと「やること」の上に載った飾りに見えて、どの行の図なのかが
                    一拍遅れて分かる。見出しのすぐ下なら、読む前に何を納めるかが見える。 */}
                <ServiceFigure of={w.fig} />
                <p className="svc__lead">{w.lead}</p>
                <p className="svc__body">{w.body}</p>
                <p className="svc__time">{w.time}</p>
                {w.href ? (
                  <a className="svc__link" href={w.href}>
                    {w.linkLabel ?? `${w.ja}のくわしい話`}<span aria-hidden="true"> →</span>
                  </a>
                ) : null}
              </div>
              <div className="svc__side">
                <ul className="svc__does">
                  {w.does.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 自社プロダクト ───────────────────────
          2026-12-05 追加。引き受ける仕事と、自分たちの持ち物を分ける。

          ── 書いてよい範囲（公開台帳）─────────────────────
          **プロダクト名と機能は可。共創先（H3O）の社名・ロゴ・共同開発関係は不可。**
          提供形態（SaaS と断定してよいか、カード決済での発行）はまだ要確認なので書かない。
          金額の正本は maimai_os/ligula/pricing.md（2026-12-04 今井さん確定の2段）。
          **ボードの金額は置き場が多い。**ここを直すときは必ず向こうから直す。

          画面は1枚だけにして、残りは詳細ページに任せる。
          数字が写っているので「見本」と断る（詳細ページと同じ決まり）。 */}
      <section id="product" className="sec on-paper prod" data-scene="16" aria-labelledby="prod-h">
        <div className="prod__say">
          <p className="mono">Our Product</p>
          {/* 2026-12-05 前置きを落とした（今井さん「こんなのいらない」）。
              「引き受けた仕事だけではありません。自分たちでつくって…」の3行。
              見出しが「自社プロダクト」と言っていて、すぐ下に実物の画面が出るので、
              同じことを文章で先に言う必要がない。 */}
          <h2 id="prod-h" className="sec__h">イベントで使えるツール</h2>
        </div>

        <article className="prod__i">
          {/* 2026-12-05 名前を画面の上に出した（今井さん「たらればボード画像も、
              自社プロダクトタイトルの下じゃなくて、たらればボードタイトルの下だね」）。
              前は画面が左、名前が右の列の頭にあったので、**画面が「自社プロダクト」の
              下に出ていた。**画面はこの商品のものなので、この商品の名前の下に置く。 */}
          <div className="prod__head">
            <p className="mono mono--asis prod__en">Tarareba Board</p>
            <h3 className="prod__h">たらればボード</h3>
            <p className="prod__lead">来場者の声を、その場で集める。</p>
          </div>

          <figure className="prod__shot">
            <img src="/img/works/board-monitor.webp" width={1400} height={787}
                 alt="" loading="lazy" decoding="async" />
            <figcaption>
              会場のモニター。届いた声と、用意した選択肢への投票がそのまま流れます。
              画面の中身は見本で、実在のイベントのものではありません。
            </figcaption>
          </figure>

          <div className="prod__body">
            <p className="prod__say2">
              会場にQRコードを置くだけ。アプリは要りません。届いた声が会場のモニターに流れるので、
              読まれているのが見えて、次の人がまた書きます。
              終わったあとは、集まった声と投票結果が1枚で残ります。
            </p>

            <ul className="prod__plans">
              <li>
                <p className="prod__plan-h">
                  <span className="prod__plan-n">セルフ</span>
                  <span className="prod__plan-p">9,800円<span className="prod__plan-u">（税込）／開催1日</span></span>
                </p>
                <p className="prod__plan-b">
                  ソフトだけをお渡しします。問いかけの作成も当日の運用も主催者さまご自身で。
                  たられば・ファン投票・スナップ写真の全機能、結果レポートとCSVが付きます。
                </p>
              </li>
              <li>
                <p className="prod__plan-h">
                  <span className="prod__plan-n">おまかせ</span>
                  <span className="prod__plan-p">ご相談ください</span>
                </p>
                <p className="prod__plan-b">
                  問いかけとカテゴリの設計、設定の代行、QRポップのデザイン、事後の結果レポート。
                  当日の会場でのお手伝いは、日程と場所をうかがってからご相談します。
                </p>
              </li>
            </ul>

            <a className="svc__link" href="/service/tarareba-board/">
              たらればボードのくわしい話<span aria-hidden="true"> →</span>
            </a>
          </div>
        </article>
      </section>

      {/* ── ブランド（Liguee）─────────────────────
          Ligula Entertainment の中身のひとつ。音楽事業と同じ深さで、その前に置く。
          組み方は自社プロダクトの `.prod__i`（名前 → 画面と文章の2列）を借りる。
          文言は content/projects.ts の liguee と揃える。
          画面は liguee.net のトップ。共創先と期間は書かない。 */}
      <section id="liguee" className="sec on-dark prod" data-scene="17" aria-labelledby="lig-h">
        <div className="prod__say">
          <p className="mono">Brand</p>
          <h2 id="lig-h" className="sec__h">ブランド事業</h2>
          <p className="sec__lead">
            Ligula Entertainment のひとつとして続けている、自社のアパレルブランドです。
          </p>
        </div>

        <article className="prod__i">
          <div className="prod__head">
            <h3 className="prod__h">Liguee（リグイー）</h3>
            <p className="prod__lead">一歩踏み出したい人のためのブースター。</p>
          </div>

          <figure className="prod__shot">
            <img src="/img/works/liguee-site.webp" width={1400} height={891}
                 alt="Liguee の公式サイト。ブランドの服を着た人たちの写真が並ぶトップ画面"
                 loading="lazy" decoding="async" />
          </figure>

          <div className="prod__body">
            <p className="prod__say2">
              {"殻を破ってチャレンジすることを、私たちは「リグる」と呼んでいます。" +
               "それを服で体現するために始めたのがLigueeです。トレードマークは、羽ばたく糸の鳥。"}
            </p>
            <p className="prod__say2">
              {"服は受注生産で、公式ショップからお届けしています。" +
               "月に一度、やりたいことや将来を語り合う「夢を語る会」も開いています。"}
            </p>
            <a className="svc__link" href="https://liguee.net/"
               target="_blank" rel="noopener noreferrer">
              Liguee を見る<span aria-hidden="true"> →</span>
            </a>
            <a className="svc__link" href="https://shop.liguee.net/"
               target="_blank" rel="noopener noreferrer">
              公式ショップ<span aria-hidden="true"> →</span>
            </a>
          </div>
        </article>
      </section>

      {/* ── 音楽事業 ─────────────────────────────
          2026-12-08 追加。音楽事業の入口 music.ligula.jp を 2026-12-08 に公開したので、
          会社サイトからも辿れるようにする。

          **「事業は3つです」と矛盾させない。**このページの頭と「私たちの事業」は
          LBS / Entertainment の2つで、音楽事業は Ligula Entertainment の中身にあたる。
          （2026-12-24 までは BUILD / OPERATE / CREATE の3つ目「新規事業開発」に入れていた。）
          だから独立した4つ目の事業として並べず、見出しの下でそう断っている。

          ── 書いてよい範囲 ────────────────────────
          **ここに mion. の状態を書かない（2026-12-09 今井）。**
          「開発中。まだ公開していません」→「2026年12月に公開しました」→ **何も書かない**、と動いた。
          未公開のあいだは断りが要ったが、**公開した以上、状態は書くことが無い。**
          「mion. を見る →」が開くことが、出来ていることの証明になっている。
          やることの列に「（公開中）」の札も付けていたが、**そこは事業の中身を並べる場所**で、
          ほかの3つ（楽曲の提供・店舗や映像のBGM・イベントの音まわり）は状態を持たない。
          1つだけ札が付くと、そこだけお知らせになる。
          表記は `mion.`（小文字＋末尾のピリオド）。
          法務7ページはまだ草案なので、**規約や料金の中身をここで約束しない。**

          **4my7 をここに書かない（2026-12-08 夜に書き直した）。**
          最初の版は「自社のアーティスト名義 4my7」と書いていたが、これは誤り。
          定款の事業目的に原盤の保有・配信を読める号が無く
          （`maimai_os/ligula/articles-purpose.md`）、**4my7 の楽曲の権利は今井個人が持つ**と
          決まっている。music.ligula.jp 側も「会社の事業として数えていないものを、
          会社の実績のように見せないために」とわざわざ断っている。
          **会社としてやるのは mion. と音楽の受注の2つ。**ここにはその2つだけを書く。
          4my7 のことはリンク先（music.ligula.jp）に書いてある。

          組み方は上の「引き受けている仕事」と同じ1行（`.svc__row`）を借りる。
          新しい型を足さない。画面写真は置かない（出せる画面が music.ligula.jp そのものなので、
          写しを貼るよりリンクで見てもらうほうが早い）。 */}
      <section id="music" className="sec on-navy svc" data-scene="17" aria-labelledby="mus-h">
        {/* 見出しと前置きは `.prod__say`（1/span 7）を借りる。`.sec` は12列の格子なので、
            grid-column を持たない段落を直に置くと1列ぶんに押し込まれて縦書きになる。 */}
        <div className="prod__say">
          <p className="mono">Music</p>
          <h2 id="mus-h" className="sec__h">音楽事業</h2>
          <p className="sec__lead">
            Ligula Entertainment のひとつとして、2026年に始めた自社の事業です。
          </p>
        </div>
        <ol className="svc__rows">
          <li className="svc__row">
            <div className="svc__say">
              <h3 className="svc__name">Ligula Music</h3>
              <p className="svc__lead">音楽が、誰かの世界を広げる側に回れるように。</p>
              {/* **文を行で折らない。**JSX は行の切れ目を半角スペース1つに変えるので、
                  地の文に空きができる（2026-12-08 実測）。文字列をつないで1本で渡す。 */}
              <p className="svc__body">
                {"会社としてやるのは2つです。まだ知られていない楽曲を紹介する発掘メディア「mion.」と、" +
                 "楽曲の提供、店舗や映像のBGM、イベントの音まわりを引き受ける音楽の受注。"}
              </p>
              <a className="svc__link" href="https://music.ligula.jp/mion"
                 target="_blank" rel="noopener noreferrer">
                mion. を見る<span aria-hidden="true"> →</span>
              </a>
              <a className="svc__link" href="https://music.ligula.jp/"
                 target="_blank" rel="noopener noreferrer">
                Ligula Music を見る<span aria-hidden="true"> →</span>
              </a>
            </div>
            <div className="svc__side">
              <ul className="svc__does">
                <li>mion.</li>
                <li>楽曲の提供</li>
                <li>店舗・映像のBGM</li>
                <li>イベントの音まわり</li>
              </ul>
            </div>
          </li>
        </ol>
      </section>

      {/* ── 料金 ───────────────────────────────
          2026-12-05 追加。金額は上の STEPS、正本は maimai_os/ligula/pricing.md。

          無料の「サイトを見る」は**システム開発の段の外**に置く。
          これは会社全体の入口で、システムの話がまだ無い相手にも出せるもの。
          段の中に入れると「開発を頼む人向け」に読めるので、罫ではなく枠で分ける。 */}
      <section id="price" className="sec on-dark prc" data-scene="12" aria-labelledby="prc-h">
        <div className="prc__say">
          <p className="mono">Pricing</p>
          <h2 id="prc-h" className="sec__h">料金</h2>
          <p className="sec__lead">
            まず、無料でお出しできるものがあります。システム開発の料金は、
            引き受ける範囲を伺ってからご相談します。
          </p>
        </div>
        <p className="prc__other">
          たらればボードの料金は上に出しています。
          ホームページの診断・制作とイベント受付代行は、それぞれのページに。
        </p>

        <div className="prc__free">
          <p className="mono prc__tag">無料</p>
          <h3 className="prc__free-h">サイトを見る</h3>
          <p className="prc__free-body">
            いまお使いのホームページを拝見して、直したほうがよい点だけを1〜2枚にまとめてお渡しします。
            つくり直したものをお見せすることはしません。読んで、そのまま社内で使っていただけます。
          </p>
          <ul className="prc__rules">
            <li>1社につき1回</li>
            <li>お伝えするのは3つまで</li>
            <li>前に手がけた会社の批判はしません</li>
          </ul>
          <a className="btn" href="#say">サイトを見てもらう</a>
          {/* 2026-12-19 有料の診断への入口。無料との違い（PDF と修正案）もここで伝える。 */}
          <p className="prc__free-body">
            改善の優先順位と、デザインの修正案3つまで必要な方には、
            <a href="/service/web/" style={{ color: "var(--ink-strong)", textDecoration: "underline", textUnderlineOffset: ".35em" }}>ホームページ診断（税込19,800円）</a>
            があります。LP制作とホームページ全体改修の料金も、そちらに載せています。
          </p>
        </div>

        <h3 className="prc__steps-h">システム開発</h3>
        <p className="prc__steps-lead">
          下から順に上げていけます。はじめから上の段で始めることもできます。
        </p>
        <ol className="prc__steps">
          {STEPS.map((s) => (
            <li key={s.name} className="prc__i">
              <h4 className="prc__name">{s.name}</h4>
              <div className="prc__body">
                <p>{s.body}</p>
                {s.gives ? (
                  <>
                    <p className="prc__gives-h">お渡しするもの</p>
                    <ul className="prc__gives">
                      {s.gives.map((g) => <li key={g}>{g}</li>)}
                    </ul>
                  </>
                ) : null}
              </div>
              <p className="prc__price">
                {s.price.map((t) => <span key={t}>{t}</span>)}
              </p>
            </li>
          ))}
        </ol>
        <ul className="prc__fine">
          <li>引き受ける範囲が案件ごとに違うため、お話を伺ってからお見積もりします。</li>
          <li>「サイトを見る」は、いまホームページをお持ちの方にお出ししています。お持ちでない場合は「業務を調べる」から始めます。</li>
          <li>現地までの交通費は実費で別途いただきます。</li>
        </ul>
      </section>

      <section className="sec on-navy sec--open svc__why" data-scene="12" aria-labelledby="svc-why-h">
        <div className="svc__why-say">
          <p className="mono">Engineering-Powered Operations</p>
          <h2 id="svc-why-h" className="sec__h">
            業務代行で、<br />終わらせない。
          </h2>
        </div>
        <div className="svc__why-body">
          <p className="sec__lead">
            受付代行を担当する際は、来場者の列がどこで止まるか、案内が分かりにくい場所はどこかを見ます。
            そこで気づいたことを主催者と共有し、次回の受付方法を一緒に考えます。
          </p>
          <p className="svc__note">
            システム開発は、お話を伺ってからお見積もりします。
            そのほかの料金は各ページに出しています。
          </p>
        </div>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
