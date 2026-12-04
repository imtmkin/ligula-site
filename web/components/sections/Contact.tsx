/* SCENE 10 — CONTACT
   最後にブランド色の面で閉じる。地が変わるので、ここで終わりだと分かる。
   問い合わせ先は info@ligula.jp のみ。電話番号は出さない。

   id="say" を外さない。ヘッダーの「お問い合わせ」はこの id を指している。
   /inquiry/（現行サイトから続いている URL）の飛び先もここ。
   id が無いと、飛んだ先でページの先頭に落ちて問い合わせ先が見えない。 */

import AskLine from "./AskLine";
import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { contact as copy } from "@/content/copy/home";

export default function Contact({ scene = "10" }: { scene?: string }) {
  return (
    <section id="say" className="sec contact on-brand" data-scene={scene} aria-labelledby="contact-h">
      <div className="contact__say">
        <p className="mono mono--asis contact__label">{copy.label}</p>
        <JapaneseHeading
          as="h2" id="contact-h" className="contact__h"
          segments={copy.headlineSegments}
        />
        {copy.body?.map((t) => (
          <p key={t} className="contact__lead">{t}</p>
        ))}
        <p className="contact__lead">
          いま困っていることを、一行だけ書いて送ってください。
        </p>
        {/* 一行の入力欄。現行サイトの #say にあったもの。
            上のリードが「一行だけ書いて送ってください」と言っているので、
            書く場所がここに要る。押すとメールソフトが開くだけで、送信はしない。 */}
        <AskLine />
        <div className="contact__acts">
          {/* 住所はそのまま出しておく。メールソフトを使っていない人は
              上の釦を押しても何も起きないので、控えて自分で書けるようにする。
              「共創の相談をする」の釦はここにあったが、上の → と同じことをする
              二つ目の釦になったので外した（現行サイトにも無い）。 */}
          <a className="contact__mail en" href="mailto:info@ligula.jp">info@ligula.jp</a>
        </div>
      </div>
    </section>
  );
}
