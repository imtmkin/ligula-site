import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CubeStage from "@/components/experience/CubeStage";
import GroundWatch from "@/components/experience/GroundWatch";
import JapaneseHeading from "@/components/typography/JapaneseHeading";
import AskLine from "@/components/sections/AskLine";
import { hero, FACES, contact } from "@/content/copy/cube";

/* トップページ。2026-12-05、指示書（緊急修正版）に沿ってゼロから組み直した。

   ── 前の形から引き継いでいないもの ────────────────────
   節の構成、余白の設計、イラスト、コピー、動き。全部入れ替えた。
   前のトップは git に残っている（main の bad6552）。

   ── この形 ──────────────────────────────────
   画面いっぱいの Canvas を1枚、ページの後ろに固定で敷く（`.stage`）。
   その上に、停留所（`[data-stop]`）を縦に並べる。
   スクロールすると、キューブの層が回って別の面が出てくる。
   面が変われば、見出しも、本文も、地の色も、CTA も変わる。

   節ごとに別の絵を置かない。1つのキューブが形を変えながらページ全体を移動する。

   ── 3D を操作しなくても使える（§10）─────────────────
   ヘッダーの普通のリンクで全ページへ行ける。
   Canvas が作れない端末では、この HTML だけが残る。文章は全部ここにある。

   ── 文字の組み（§8）───────────────────────────
   指定文章の改行は HTML に入れていない。本文は1段落。
   見出しだけ、意味のまとまりで切っている（`JapaneseHeading`）。 */

/* 文字の置き場所。キューブが右に寄る面では文字は左、という組み合わせ。
   キューブの寄り方は CubeStage の STOPS が持っている。
   ここを変えるときは、あちらの offX も一緒に変える。 */
const SIDE = ["left", "right", "left", "right", "left", "left", "right"] as const;

export default function Home() {
  return (
    <>
      <div className="stage" aria-hidden="true">
        <CubeStage />
      </div>

      <GroundWatch />
      <Header />

      <main className="cubepage">
        {/* ── ファーストビュー ──────────────────────
            キューブは画面の中央。文字は上下に分けて、真ん中を空ける。
            指定の見出しと本文だけを置く。独自のキャッチコピーは足さない。 */}
        <section
          className="st st--hero" data-stop data-ground={hero.ground}
          aria-labelledby="hero-h"
        >
          <div className="st__top">
            <p className="en st__en">{hero.en}</p>
            <JapaneseHeading
              as="h1" id="hero-h" className="st__h st__h--hero"
              segments={hero.headline}
            />
          </div>
          <div className="st__bottom">
            <p className="st__body">{hero.body}</p>
            <p className="st__hint mono" aria-hidden="true">Scroll</p>
          </div>
        </section>

        {/* ── 6つの面 ───────────────────────────── */}
        {FACES.map((f, i) => (
          <section
            key={f.id}
            id={f.id}
            className={`st st--face st--${SIDE[i]} on-${f.ground}`}
            data-stop data-ground={f.ground}
            aria-labelledby={`${f.id}-h`}
          >
            <div className="st__say">
              <p className="en st__en">{f.label}</p>
              <JapaneseHeading
                as="h2" id={`${f.id}-h`} className="st__h"
                segments={f.headline}
                narrow={f.headlineNarrow}
              />
              <p className="st__body">{f.body}</p>
              {f.note ? <p className="st__note">{f.note}</p> : null}
              {f.cta ? (
                <p className="st__act">
                  <a className="btn" href={f.cta.href}>{f.cta.label}</a>
                </p>
              ) : null}
            </div>
          </section>
        ))}

        {/* ── 問い合わせ ─────────────────────────
            id="say" を外さない。ヘッダーの「お問い合わせ」と、
            現行サイトから続いている /inquiry/ がここを指している。 */}
        <section
          id="say" className="st st--contact on-brand"
          data-stop data-ground={contact.ground}
          aria-labelledby="contact-h"
        >
          <div className="st__say">
            <p className="en st__en">{contact.label}</p>
            <JapaneseHeading
              as="h2" id="contact-h" className="st__h"
              segments={contact.headline}
            />
            <p className="st__body">{contact.body}</p>
            <AskLine />
            <p className="st__act">
              <a className="en st__mail" href={`mailto:${contact.mail}`}>{contact.mail}</a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
