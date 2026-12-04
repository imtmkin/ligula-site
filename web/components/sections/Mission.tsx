/* SCENE 03 — MISSION
   トップに置くのはミッション1枚。創業の経緯は /company/ のごあいさつにある。

   ここには Our DNA（2段組の文章＋2022/いま/これからの年表）を置いていたが、
   2026-12-04 に今井の指示で落とした。「Our DNA はトップページじゃなくて良いんじゃない？
   トップページは、型を破り、世界を広げる。というミッションぐらいはあって良い」。
   実際、高校2年生で始めた話を、あの節は左の文章と右の年表で2回、
   さらに /company/ のごあいさつでもう1回、合わせて3回していた。

   ミッションは credo.md の四層の最上段で、出す先に「サイト」と書いてある確定語。
   それまでトップの本文には1回も出ておらず、フッターに小さくあるだけだった。

   地は on-paper のまま。02 navy → 03 paper → 04 dark の並びを崩さない。
   組みは下層ページと同じ .pg__say / .pg__body を使う。右半分を空けない。 */

export default function Mission() {
  return (
    <section className="sec on-paper" data-scene="03" aria-labelledby="mis-h">
      <div className="pg__say">
        <p className="mono">Mission</p>
        <h2 id="mis-h" className="sec__h">
          型を破り、<br />世界を広げる。
        </h2>
      </div>
      <div className="pg__body prose">
        <p>
          社名の Ligula は、ラテン語で「型破り」という意味です。
          会社の名前が、そのまま目指していることになっています。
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
