"use client";

/* SCENE 02 — OUR DNA（指示書 v3.0 §7）
   2026-12-05 まで、この節は「世界には、まだ出会っていない可能性がある。」という
   独自のコピーで組んでいた。指示書が SCENE 02 を OUR DNA と指定したので文言を差し替えた。
   文は content/copy/home.ts が正本。ここで文を書かない。

   ── なぜ 3×3 の格子を残すのか ──────────────────────
   指定コピーは「異なる強みを掛け合わせながら事業をつくってきました」と言っている。
   その「異なる強み」を言葉で並べたものが、この9つのピースである。
   格子の9マスは、キューブの手前の面（z = 1）の9個と1対1で対応している。
   マスを指し示すと、キューブのそのピースが明るくなる。
   どの言葉がどのピースなのかを、言葉で説明せずに示すための仕掛け。

   アイコンのカードにはしない（要件 §7）。大きな文字で 3×3 に組むと、それ自体がキューブになる。 */

import { useState } from "react";
import { MEANINGS } from "@/lib/cube";
import JapaneseHeading from "@/components/typography/JapaneseHeading";
import { ourDna } from "@/content/copy/home";

function show(id: string | null) {
  dispatchEvent(new CustomEvent("ligula:piece", { detail: id }));
}

export default function Pieces() {
  const [held, setHeld] = useState<string | null>(null);

  return (
    <section className="sec on-navy pieces sec--open" data-scene="02" aria-labelledby="pieces-h">
      <div className="pieces__say">
        <p className="mono">{ourDna.label}</p>
        <JapaneseHeading
          as="h2" id="pieces-h" className="sec__h"
          segments={ourDna.headlineSegments}
          narrow={ourDna.headlineNarrow}
        />
        {ourDna.body?.map((t) => (
          <p key={t} className="sec__lead">{t}</p>
        ))}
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
