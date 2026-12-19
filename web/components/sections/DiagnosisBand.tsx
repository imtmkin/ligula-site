/* トップから診断ページ（/service/web/）へのバナー。2026-12-19。

   角の丸い横長の1枚。絵は、診断で渡す**3つの修正案**そのもの。
   同じ宿のスマホ画面を、診断ページの見本と同じ3つの方向で描き分ける。
   バナー全体が1つのリンク（上に重ねた透明なリンクだと、絵の上で押せなかった）。 */

import s from "./DiagnosisBand.module.css";

const PLANS = [s.modern, s.soft, s.formal];

export default function DiagnosisBand() {
  return (
    <aside className={s.wrap} aria-label="ホームページ診断のご案内">
      <a className={`${s.banner} on-brand`} href="/service/web/">
        <div className={s.say}>
          <h2 className={s.h}>
            <span>そのホームページ、</span><span>利益を生んでいますか。</span>
          </h2>
          <p className={s.lead}><span className={s.wide}>経営の視点で診断し、</span>改善点のPDFと3つの修正案をお届け。</p>
          <div className={s.row}>
            <p className={s.price}><b className="en">19,800</b>円<span>税込</span></p>
            <span className={s.go}>診断を見る<span aria-hidden="true">→</span></span>
          </div>
        </div>
        <div className={s.phones} aria-hidden="true">
          {PLANS.map((plan) => (
            <div key={plan} className={`${s.phone} ${plan}`}>
              <div className={s.screen}>
                <div className={s.bar}>SHONAN STAY<i /></div>
                <div className={s.photo} />
                <p className={s.copy}>海と、<br />暮らすように。</p>
                <span className={s.book}>宿泊予約</span>
              </div>
            </div>
          ))}
        </div>
      </a>
      <p className={s.note}>画面は修正案の見本です（架空の宿）</p>
    </aside>
  );
}
