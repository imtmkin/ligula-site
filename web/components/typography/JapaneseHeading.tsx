/* 日本語の見出し。指示書 v3.0 §8 の要件を満たすための部品。
   2026-12-05 作成。

   ── 何を解こうとしているか ────────────────────────
   日本語は単語の間に空白が無いので、ブラウザに任せると意味の切れ目でない場所で折れる。

     悪い: 技術をつ / くる。事業を、共に / つくる。
     良い: 技術をつくる。 / 事業を、共につくる。

   そこで、見出しを「意味のまとまり（セグメント）」の配列として受け取る。
   どこで切るかを書く側が決める。ブラウザに推測させない。

   ── どう動くか ──────────────────────────────
   広い画面: セグメント1つが1行。書いた人が決めた切り方がそのまま出る。
   狭い画面: セグメントが横に流れ、入りきらないところで**セグメントとセグメントの間**で折れる。
             セグメントの中では折れない。

   最後の逃げ道として、1つのセグメントが画面より長い場合だけ、中で折れる。
   `white-space:nowrap` を使っていないので、文字が画面からはみ出すことはない
   （指示書 §8.2 の禁止事項）。

   ── なぜ display:inline-block なのか ────────────────
   inline-block の箱は、入りきらなければ次の行へ丸ごと移る。
   中身が箱より長いときだけ、箱の中で折り返す。
   これがちょうど「まとまりは保つ。どうしても無理なときだけ中で折る」になる。

   `<br>` を固定で入れる方法は採らない。指示書 §8.3 が禁じている
   （PC版の改行をそのままスマートフォンへ適用しない）。
   切り方を画面幅ごとに変えたいときは `narrow` を渡す。

   ── 使い方 ─────────────────────────────────
     <JapaneseHeading as="h1" segments={["技術をつくる。", "事業を、共につくる。"]} />

   狭い画面だけ切り方を変える場合:
     <JapaneseHeading
       as="h2"
       segments={["現場にいるから、", "つくれるものがある。"]}
       narrow={["現場にいるから、", "つくれる", "ものがある。"]}
     />

   `narrow` を渡すと同じ文が2回 DOM に出る。読み上げと検索に二重に拾われるので、
   **本当に切り方を変えないと読めない見出しにだけ使う。**既定は渡さない。 */

import type { JSX } from "react";

type Tag = "h1" | "h2" | "h3" | "h4" | "p";

type Props = {
  /** 意味のまとまり。1つが広い画面での1行になる。 */
  segments: readonly string[];
  /** 狭い画面だけ切り方を変えるとき。省略すると segments をそのまま使う。 */
  narrow?: readonly string[];
  as?: Tag;
  className?: string;
  id?: string;
};

function Segments({ list }: { list: readonly string[] }) {
  return (
    <>
      {list.map((seg, i) => (
        <span className="jh__seg" key={`${i}-${seg}`}>
          {/* 内側の1枚。行ごとに下から出す動きは、外で切り取って中を動かす。
              動きを使わない見出しでは、ただの入れ子として無視してよい。 */}
          <span className="jh__in">{seg}</span>
        </span>
      ))}
    </>
  );
}

export default function JapaneseHeading({
  segments, narrow, as = "h2", className, id,
}: Props) {
  const Tag = as as keyof JSX.IntrinsicElements;
  const cls = className ? `jh ${className}` : "jh";

  if (!narrow) {
    return (
      <Tag className={cls} id={id}>
        <Segments list={segments} />
      </Tag>
    );
  }

  /* 切り方が2通りあるとき。読み上げには広い画面用の1つだけを渡し、
     狭い画面用は aria-hidden で隠す。両方読まれると同じ文が二度聞こえる。 */
  return (
    <Tag className={cls} id={id}>
      <span className="jh__wide">
        <Segments list={segments} />
      </span>
      <span className="jh__narrow" aria-hidden="true">
        <Segments list={narrow} />
      </span>
    </Tag>
  );
}
