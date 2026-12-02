/* SCENE 03 — OUR DNA
   はじめてペーパー調に切り替わるところ。地が反転するので、章が変わったことが分かる。
   中身は現行サイト（site/company/, site/past-projects/）ですでに公開されている事実だけ。
   過去・現在・将来構想を混ぜない（要件 §1）。 */

const ERAS = [
  {
    when: "2022",
    label: "創業",
    body: "代表が高校2年生のときに設立。相談できる大人が親と先生しかいなかった時期に、同い年で起業していた人と出会い、世界が広がった。その経験がそのまま事業になっている。",
  },
  {
    when: "いま",
    label: "現在",
    body: "小さな会社や個人のお店の「決める」を引き受けている。手を動かすところは仕組みに任せ、人は間違えると困るところだけを見る。現場に入り、必要な技術は自分たちでつくる。",
  },
  {
    when: "これから",
    label: "将来構想",
    body: "共創から生まれた技術と事業を、次の産業へ広げていく。ここに書いてあるのは、いま運営している事業ではなく、目指している形。",
  },
];

export default function OurDna() {
  return (
    <section className="sec on-paper dna" data-scene="03" aria-labelledby="dna-h">
      <div className="dna__say">
        <p className="mono">Our DNA</p>
        <h2 id="dna-h" className="sec__h">
          共創は、<br />私たちの原点だった。
        </h2>
        <div className="dna__body">
          <p>
            2022年、代表が高校2年生のときにこの会社を始めました。きっかけは、
            同い年で学校を辞めて起業していた人との出会いです。
            ひとりでは見えなかった世界が、人と出会った瞬間に広がりました。
          </p>
          <p>
            共創は、あとから掲げた方針ではありません。創業の理由そのものです。
          </p>
          <p>
            社名の Ligula はラテン語で「型破り」。派手なことをするという意味ではなく、
            当たり前になっている型をひとつ外して、もっと軽くて、もっと続く形を探すという意味です。
            創業から変わっていないのは、そこだけです。
          </p>
        </div>
      </div>

      <ol className="dna__eras">
        {ERAS.map((e) => (
          <li key={e.when} className="dna__era">
            <p className="dna__when en">{e.when}</p>
            <p className="mono dna__label">{e.label}</p>
            <p className="dna__era-body">{e.body}</p>
          </li>
        ))}
      </ol>

      {/* 型紙そのもの。社名の由来を字で説明したすぐ下に置く。
          出どころはメトロポリタン美術館ほか（CC0・パブリックドメイン）。
          表記はフッターにまとめてある。 */}
      <figure className="fig">
        <img src="/img/ise-katagami-2.webp" alt="伊勢型紙。細かな文様が彫り抜かれた一枚の和紙"
             width={1600} height={1387} loading="lazy" decoding="async" />
        <figcaption className="fig__cap">
          伊勢型紙。彫り抜いた穴の組み合わせが、染め上がりの模様を決める。
        </figcaption>
      </figure>
    </section>
  );
}
