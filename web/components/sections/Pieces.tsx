"use client";

/* SCENE 02 — PIECES
   要件 §2 の「ピースが象徴するもの」がちょうど9つ。
   アイコンのカードにはしない。3×3 の格子に大きな文字で組むと、それ自体がキューブになる。

   格子の9マスは、キューブの手前の面（z = 1）の9個と1対1で対応している。
   マスを指し示すと、キューブのそのピースが明るくなる。
   どの言葉がどのピースなのかを、言葉で説明せずに示すための仕掛け。 */

import { useState } from "react";
import { MEANINGS } from "@/lib/cube";

function show(id: string | null) {
  dispatchEvent(new CustomEvent("ligula:piece", { detail: id }));
}

export default function Pieces() {
  const [held, setHeld] = useState<string | null>(null);

  return (
    <section className="sec on-navy pieces sec--open" data-scene="02" aria-labelledby="pieces-h">
      <div className="pieces__say">
        <p className="mono">Pieces</p>
        <h2 id="pieces-h" className="sec__h">
          世界には、まだ出会っていない<br />可能性がある。
        </h2>
        <p className="sec__lead">
          ひとつのピースは、ひとつの可能性です。人も、技術も、会社も、地域も、
          まだ出会っていないだけで、組み合わされるのを待っています。
        </p>
      </div>

      <ul className="pieces__grid">
        {MEANINGS.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className="pieces__cell"
              aria-pressed={held === p.id}
              onPointerEnter={() => show(p.id)}
              onPointerLeave={() => show(held)}
              onFocus={() => show(p.id)}
              onBlur={() => show(held)}
              onClick={() => {
                const next = held === p.id ? null : p.id;
                setHeld(next);
                show(next);
              }}
            >
              <span className="pieces__ja">{p.ja}</span>
              <span className="mono pieces__en">{p.en}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
