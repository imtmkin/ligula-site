import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { PROJECTS, anchorOf, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "共創プロジェクト",
  description:
    "株式会社Ligulaがいま動かしているプロジェクト。自社で立ち上げた事業と、山口大学の学生や企業と一緒に進めている共創の取り組み。終えた事業は「これまでの事業」にまとめています。",
};

/* プロジェクト一覧。2026-12-05、情報設計の指示書 §7.04 に沿って組み直した。

   ── 前の形から変えたところ ──────────────────────────
   前は「引き受けた案件」「いま動いているもの」「終えたもの、譲ったもの」の
   3つの段に分かれていて、段ごとに件数を手で書いていた。増えるたびに手が要る。
   いまは**1つの格子**にして、区分で絞り込む。件数も数えて出す。

   ── 区分をやめた（2026-12-05）───────────────────────
   事業区分（開発／業務支援／新規事業／沿革）→「いま動いている／これまで」と
   引き直したが、どちらも合わなかった（今井さん「開発実績はまた全然別」）。
   **終えた事業をここから外したので、分ける相手がいなくなった。**絞り込みごと消した。
   いま並ぶのは**いま動いている共創だけ。**終えたものは `/past-projects/`。
   受託の開発実績は別の軸なので、許可が取れた案件がそろってから別に立てる。

   ── 中身の正本 ─────────────────────────────────
   プロジェクトの文章と画像は content/projects.ts にある。
   トップのキューブも同じファイルを読んでいるので、片方だけずれることがない。
   掲載の許可が下りていないものは、そちらで公開データから外している。 */

/* タイル1枚。名前のリンクが面いっぱいに広がるので、タイルのどこを押しても行ける。
   リンクの無いものは名前がそのまま見出しになる。

   外部のサイトは新しいタブで開く（2026-12-05 今井さんの指示）。
   一覧を見ている途中でこのページを失わないようにするため。
   rel に noopener を付ける。これが無いと、開いた先の画面から
   こちらのタブを別のページに差し替えられる（window.opener 経由）。
   サイト内のリンクは同じタブのままにする。 */
function Tile({ p }: { p: Project }) {
  const external = !!p.href && p.href.startsWith("http");
  const name = p.href
    ? (
      <a href={p.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {p.title}
      </a>
    )
    : p.title;
  return (
    <li id={anchorOf(p)} className={p.href ? "wkc wkc--hit" : "wkc"}>
      {p.thumbnail ? (
        <div className="wkc__shot">
          {/* 切り抜かない。画面を切ると別の画面に見えるので、枠の中に丸ごと収める。 */}
          <img src={p.thumbnail.src} alt={`${p.title}の画面`}
               width={p.thumbnail.w} height={p.thumbnail.h}
               loading="lazy" decoding="async" />
        </div>
      ) : null}
      {/* 区分の札はここに出さない。絞り込みが「いま動いている／これまで」の2つで、
          その右に「続いている」「提供終了」と並ぶと同じことを2回言うことになる。
          どちらか濃いほうを残す＝状態のほう（やめ方まで分かる）。 */}
      <p className="mono wkc__meta">
        {p.when ? <span>{p.when}</span> : null}
        <span className="wkc__state">{p.status}</span>
      </p>
      <h3 className="wkc__h">{name}</h3>
      <p className="wkc__body">{p.summary}</p>
    </li>
  );
}

export default function WorksPage() {
  return (
    <>
      <SiteCube turnBase={2.1} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="wk-h">
        <p className="mono wk__label">Projects</p>
        <h1 id="wk-h" className="sec__h lede__h">共創プロジェクト</h1>
        <p className="sec__lead">
          いま動いているものだけを置いています。自社で立ち上げたもの、
          誰かと一緒に動かしているもの。終えた事業は
          <a href="/past-projects/">これまでの事業</a> にまとめています。
        </p>
      </section>

      <section className="sec on-paper wkbox" data-scene="13" aria-labelledby="wk-list-h">
        <h2 id="wk-list-h" className="sr">プロジェクト一覧</h2>

        <ul className="wkg">
          {PROJECTS.map((p) => <Tile key={p.id} p={p} />)}
        </ul>

        <p className="wk__more">
          終えた事業のくわしい経緯は <a href="/past-projects/">これまでの事業</a> に残しています。
          お客さまから引き受けた開発は、掲載の許可をいただいたものから順に載せます。
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
