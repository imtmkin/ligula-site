/* SCENE 03 — MISSION
   指示書 v3.0 の9場面にこの節は無い。それでも残す理由が2つある。

   1. 2026-12-04 に今井の指示で置いた節である。「トップページは、型を破り、世界を広げる。
      というミッションぐらいはあって良い」。
   2. 指示書 §14 が「現行サイトの理念を無断で変更しない」と言っている。
      ミッションは credo.md の四層の最上段で、出す先に「サイト」と書いてある確定語。

   指示書が消せと言っているのは §1 に挙がった旧コピーで、この文はそこに入っていない。

   ここには以前 Our DNA（2段組の文章＋年表）を置いていたが、同じ創業の話を
   3回していたので 2026-12-04 に落とした。指示書の OUR DNA は創業の経緯ではなく
   共創そのものの話なので、重ならない。SCENE 02 に置いてある。

   地は on-paper のまま。02 navy → 03 paper → 04 dark の並びを崩さない。 */

import JapaneseHeading from "@/components/typography/JapaneseHeading";

export default function Mission() {
  return (
    <section className="sec on-paper" data-scene="03" aria-labelledby="mis-h">
      <div className="pg__say">
        <p className="mono">Mission</p>
        <JapaneseHeading
          as="h2" id="mis-h" className="sec__h"
          segments={["型を破り、", "世界を広げる。"]}
        />
      </div>
      <div className="pg__body prose">
        <p>
          社名の Ligula は、ラテン語で「型破り」という意味です。
          社名が、そのまま目指すところです。
        </p>
        <p>
          当たり前になっている型をひとつ外す。それだけで、
          見えていなかった組み合わせが出てきます。
          そのきっかけになる機会と環境を用意することが、私たちの仕事です。
        </p>
      </div>
    </section>
  );
}
