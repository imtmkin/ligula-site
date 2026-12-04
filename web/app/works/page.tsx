import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { PROJECTS, FILTERS, anchorOf, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "共創プロジェクト",
  description:
    "株式会社Ligulaが手がけてきたプロジェクト。お客さまから引き受けた開発と改修、自社で立ち上げて運用してきた事業を、区分ごとに見られます。",
};

/* プロジェクト一覧。2026-12-05、情報設計の指示書 §7.04 に沿って組み直した。

   ── 前の形から変えたところ ──────────────────────────
   前は「引き受けた案件」「いま動いているもの」「終えたもの、譲ったもの」の
   3つの段に分かれていて、段ごとに件数を手で書いていた。増えるたびに手が要る。
   いまは**1つの格子**にして、区分で絞り込む。件数も数えて出す。

   ── 区分の軸（2026-12-05 引き直し）─────────────────────
   いったん事業区分（開発／業務支援／新規事業／沿革）にしたが、合っていなかった。
   **このページは「共創プロジェクト」で、受託の開発実績の一覧ではない。**
   自社で立ち上げたものと共同で動かしているものが混ざるので、事業区分では割れない。
   軸は「いま動いている／これまで」の1本に戻した。詳しくは content/projects.ts。

   ── 絞り込みに JavaScript を使っていない ──────────────
   ラジオボタンと CSS だけで作ってある（`.wkbox:has(#f-build:checked)`）。
   静的書き出しのサイトなので、JS を足すとそのぶん読み込みが増える。
   JS が動かない環境でも、既定の「すべて」で全件が出る。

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
    <li id={anchorOf(p)} data-cat={p.category} className={p.href ? "wkc wkc--hit" : "wkc"}>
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
  const count = (key: string) =>
    key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === key).length;
  /* 件数が 0 の区分は札を出さない。押しても何も起きない札を置かない。 */
  const tabs = FILTERS.filter((f) => count(f.key) > 0);

  return (
    <>
      <SiteCube turnBase={2.1} />
      <Header />

      <section className="sec lede on-dark sec--open" data-scene="11" aria-labelledby="wk-h">
        <p className="mono wk__label">Projects</p>
        <h1 id="wk-h" className="sec__h lede__h">共創プロジェクト</h1>
        <p className="sec__lead">
          私たちが手がけてきたプロジェクトをご紹介します。
          続いているものだけでなく、終えたものも同じ場所に置いています。
        </p>
      </section>

      <section className="sec on-paper wkbox" data-scene="13" aria-labelledby="wk-list-h">
        <h2 id="wk-list-h" className="sr">プロジェクト一覧</h2>

        <fieldset className="wkf">
          <legend className="sr">区分でしぼる</legend>
          {tabs.map((f) => (
            <span key={f.key} className="wkf__i">
              <input className="sr wkf__r" type="radio" name="cat" id={`f-${f.key}`}
                     defaultChecked={f.key === "all"} />
              <label className="wkf__l" htmlFor={`f-${f.key}`}>
                {f.ja}<span className="mono wkf__n">{count(f.key)}</span>
              </label>
            </span>
          ))}
        </fieldset>

        <ul className="wkg">
          {PROJECTS.map((p) => <Tile key={p.id} p={p} />)}
        </ul>

        <p className="wk__more">
          終えた事業のくわしい経緯は <a href="/past-projects/">これまでの事業</a> に残しています。
          掲載の許可をいただいたものから順に載せています。
        </p>
      </section>

      <Contact scene="14" />
      <Footer />
    </>
  );
}
