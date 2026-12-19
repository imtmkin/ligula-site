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

const groups = [
  { label: "地域の人や企業と進める事業", ids: ["hatameg", "hatchup"] },
  { label: "イベントで使えるツール", ids: ["board"] },
  { label: "Ligulaの事業と自主企画", ids: ["music", "liguee", "yume"] },
];
const groupedIds = new Set(groups.flatMap((group) => group.ids));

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
      {p.instagram && (
        <p className="wkc__body">
          ご興味ある方はDMまで！<br />
          <a href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener noreferrer"
             style={{ position: "relative", zIndex: 1, color: "var(--accent-ink)", textDecoration: "underline" }}>
            Instagram @{p.instagram} ↗
          </a>
        </p>
      )}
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
          地域の仲間と取り組む事業、イベントで使えるツール、Ligulaが運営する事業と自主企画を紹介します。終えた事業は
          <a href="/past-projects/">これまでの事業</a> にまとめています。
        </p>
      </section>

      <section className="sec on-paper wkbox" data-scene="13" aria-labelledby="wk-list-h">
        <h2 id="wk-list-h" className="sr">プロジェクト一覧</h2>
        {[...groups, { label: "その他の取り組み", ids: PROJECTS.filter(p => !groupedIds.has(p.id)).map(p => p.id) }].map(({ label, ids }) => {
          const items = ids.flatMap(id => PROJECTS.filter(p => p.id === id));
          return items.length ? (
            <div className="project-group" key={label}>
              <h2 className="wkg__band">{label}</h2>
              <ul className="wkg">
                {items.map(p => <Tile key={p.id} p={p} />)}
              </ul>
            </div>
          ) : null;
        })}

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
