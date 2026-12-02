/* SCENE 06 — ローカルFDE
 *
 * 公開可否の台帳（maimai_os/ligula/web/publication-control.md）では
 * この取り組みは承認待ちで、公開してよいのは
 * 「人材育成の社会的意義と思想のみ。開始時期・提供内容・実績は不可」。
 * 共同発表の範囲（社名・ロゴ・サービス内容）も未合意なので、
 * **構想の名称も相手の社名も書かない。**思想だけを書く。
 *
 * 単独の事業のようにも書かない（要件 §4）。
 * 1段組の広い版面。前後の章と組み方を変える。 */

export default function LocalFde() {
  return (
    <section className="sec on-paper fde" data-scene="06" aria-labelledby="fde-h">
      <div className="fde__say">
        <p className="mono">Local FDE</p>
        <h2 id="fde-h" className="sec__h fde__h">
          技術と対話力を、地域の力に。
        </h2>

        <p className="fde__open">
          地域の事業者が困っているのは、技術が無いことではありません。
          技術の話を一緒にできる相手が、近くにいないことです。
        </p>

        <blockquote className="fde__quote">
          いちばん大事なのは、技術に詳しくない経営者と、対等に話せること。
        </blockquote>

        <div className="fde__body">
          <p>
            ローカル FDE（Forward Deployed Engineer）は、地方在住のエンジニアという意味ではありません。
            現場に入り、経営者や従業員との対話から課題と可能性を理解して、
            必要な技術を自分で実装できる人のことです。
          </p>
          <p>
            要件を受け取って書くのではなく、何をつくるべきかを一緒に決められること。
            そのために必要なのは、技術力と同じだけの対話力です。
          </p>
          <p className="fde__plan">
            こうした人を育てる取り組みを、共同事業構想として準備しています。
            提供する内容も、始める時期も、これから決めます。
          </p>
        </div>
      </div>

      {/* 機械に向かって、手でカードに穴を開けている人。
          「現場に入る」の章に置く。公開のアーカイブ（パブリックドメイン）。 */}
      <figure className="fig">
        <img src="/img/a-woman-with-a-hollerith-pantograph-punch.webp"
             alt="穿孔機に向かい、手作業でカードに穴を開けている人"
             width={1600} height={1260} loading="lazy" decoding="async" />
        <figcaption className="fig__cap">
          穿孔機に向かう人。機械が数えるようになる前は、どの穴を開けるかを
          現場の人が一枚ずつ決めていた。
        </figcaption>
      </figure>
    </section>
  );
}
