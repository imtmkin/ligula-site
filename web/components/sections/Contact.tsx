/* SCENE 10 — CONTACT
   最後にブランド色の面で閉じる。地が変わるので、ここで終わりだと分かる。
   問い合わせ先は info@ligula.jp のみ。電話番号は出さない。

   id="say" を外さない。ヘッダーの「お問い合わせ」はこの id を指している。
   /inquiry/（現行サイトから続いている URL）の飛び先もここ。
   id が無いと、飛んだ先でページの先頭に落ちて問い合わせ先が見えない。 */

export default function Contact({ scene = "10" }: { scene?: string }) {
  return (
    <section id="say" className="sec contact" data-scene={scene} aria-labelledby="contact-h">
      <div className="contact__say">
        <p className="mono contact__label">Contact</p>
        <h2 id="contact-h" className="contact__h">
          次の可能性を、<br />一緒に組み上げよう。
        </h2>
        <p className="contact__lead">
          何をつくるかが決まっていなくても構いません。
          いま困っていることを、一行だけ書いて送ってください。
        </p>
        <div className="contact__acts">
          {/* 釦の行き先はメール。以前は /inquiry/ を指していたが、
              /inquiry/ は /#say へ飛ばすだけなので、この節の釦がこの節へ
              戻ってくるだけだった。隣の住所は控える用、釦は送る用。 */}
          <a className="btn btn--on-brand" href="mailto:info@ligula.jp">共創の相談をする</a>
          <a className="contact__mail en" href="mailto:info@ligula.jp">info@ligula.jp</a>
        </div>
      </div>
    </section>
  );
}
