import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CubeStage from "@/components/experience/CubeStage";
import GroundWatch from "@/components/experience/GroundWatch";
import JapaneseHeading from "@/components/typography/JapaneseHeading";
import AskLine from "@/components/sections/AskLine";
import { hero, BUSINESS, business, about, works, vision, contact } from "@/content/copy/cube";

/* トップページ。2026-12-05、情報設計の指示書に沿って6節に組み直した。

   ── なぜ組み直したか ───────────────────────────
   前は7つの面を同じ大きさで並べていた。事業も、組織文化も、人材育成の考え方も、
   将来構想も、同じ見出しで出ていたので、**何をしている会社か分からなかった。**
   いまは事業を1つの節にまとめ、思想と将来構想は下層へ送っている。

   ── この形 ──────────────────────────────────
   画面いっぱいの Canvas を1枚、ページの後ろに固定で敷く（`.stage`）。
   その上に、停留所（`[data-stop]`）を6つ縦に並べる。
   スクロールすると、キューブの層が回って別の面が出てくる。

   ── 3D を操作しなくても使える ───────────────────
   **キューブを回さなくても、必要な情報には全部ここから行ける。**
   3つの事業はそれぞれ文章とリンクを持っている。実績も一覧へのリンクがある。
   Canvas が作れない端末では、この HTML だけが残る。文章は全部ここにある。 */

export default function Home() {
  return (
    <>
      <div className="stage" aria-hidden="true">
        <CubeStage />
      </div>

      <GroundWatch />
      <Header />

      <main className="cubepage">
        {/* ── 01 HERO ─────────────────────────────
            ファーストビューだけで事業領域が分かるようにする。
            理念だけを出して終わらせない。身近な相談例を添える。 */}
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
            <div>
              <p className="st__body st__body--lead">{hero.body}</p>
              <p className="st__note">{hero.detail}</p>
            </div>
            <p className="st__act">
              {hero.ctas.map((c, i) => (
                <a key={c.href} className={i === 0 ? "btn" : "btn btn--quiet"} href={c.href}>
                  {c.label}
                </a>
              ))}
            </p>
            {/* 2026-12-19 診断ページへの入口。最初の画面から直接行けるようにする。 */}
            <a className="dxb on-paper" href="/service/web/">
              <img src="/img/diagnosis/suite.webp" alt="" width={1672} height={941} />
              <span className="dxb__say">
                <span className="dxb__h">経営の視点で、<br />ホームページを診断。</span>
                <span className="dxb__body">改善点のPDF＋修正案3つ</span>
                <span className="dxb__price"><b className="en">19,800円</b> 税込<span className="dxb__go" aria-hidden="true">→</span></span>
              </span>
            </a>
            <p className="st__hint mono" aria-hidden="true">Scroll</p>
          </div>
        </section>

        {/* ── 02 BUSINESS ─────────────────────────
            3つの事業。キューブの角から3面が同時に見える位置に合わせてある。
            面を押さなくても読めるよう、文章とリンクをここに全部置く。 */}
        <section
          id={business.id} className="st st--biz on-navy"
          data-stop data-ground={business.ground}
          aria-labelledby="business-h"
        >
          <div className="st__say">
            <p className="en st__en">{business.label}</p>
            <JapaneseHeading
              as="h2" id="business-h" className="st__h st__h--mid"
              segments={business.headline}
            />
            <p className="st__body">{business.body}</p>
          </div>

          <ol className="biz">
            {BUSINESS.map((b) => (
              <li key={b.en} className="biz__i">
                {/* 番号・英語・事業名・リンクを1行にまとめる。
                    縦に積むと3つ目が画面に入らず、「一目で分かる」が成立しない。 */}
                <div className="biz__head">
                  <span className="mono biz__no">{b.no}</span>
                  <span className="mono biz__en">{b.en}</span>
                  <h3 className="biz__h">{b.ja}</h3>
                  <a className="lnk biz__act" href={b.cta.href}>{b.cta.label}</a>
                </div>
                <p className="biz__body">{b.body}</p>
                <ul className="biz__does">
                  {b.does.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 03 ABOUT ────────────────────────────
            共創は独立した事業ではなく、すべての事業に共通する考え方。
            短く置いて、文化・理念・沿革は下層で紹介する。 */}
        <Face s={about} side="right" />

        {/* ── 04 WORKS ────────────────────────────
            代表的なものだけ。キューブに乗る枚数は content/projects.ts が決める。 */}
        <Face s={works} side="left" />

        {/* ── 05 VISION ───────────────────────────
            **将来構想を現在の事業一覧に混ぜない。**ここは入口だけ。 */}
        <Face s={vision} side="right" />

        {/* ── 06 CONTACT ──────────────────────────
            id="say" を外さない。現行サイトから続いている /inquiry/ がここを指している。 */}
        <section
          id={contact.id} className="st st--contact on-brand"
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

/* 文字の置き場所。キューブが右に寄る面では文字は左、という組み合わせ。
   キューブの寄り方は CubeStage の STOPS が持っている。
   ここを変えるときは、あちらの offX も一緒に変える。 */
function Face({ s, side }: { s: typeof about; side: "left" | "right" }) {
  return (
    <section
      id={s.id}
      className={`st st--face st--${side} on-${s.ground}`}
      data-stop data-ground={s.ground}
      aria-labelledby={`${s.id}-h`}
    >
      <div className="st__say">
        <p className="en st__en">{s.label}</p>
        <JapaneseHeading
          as="h2" id={`${s.id}-h`} className="st__h"
          segments={s.headline}
          narrow={s.headlineNarrow}
        />
        <p className="st__body">{s.body}</p>
        {s.note ? <p className="st__note">{s.note}</p> : null}
        {s.ctas?.length ? (
          <p className="st__act">
            {s.ctas.map((c) => (
              <a key={c.href} className="btn" href={c.href}>{c.label}</a>
            ))}
          </p>
        ) : null}
      </div>
    </section>
  );
}
