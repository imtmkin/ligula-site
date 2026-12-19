"use client";

import { useState } from "react";
import s from "./compare.module.css";

const directions = [
  { style: s.modern, name: "Modern", title: "洗練されたモダン", detail: "海を望む客室を画面いっぱいに。白い文字と陰影で、窓の外へ視線を誘います。" },
  { style: s.soft, name: "Natural", title: "やわらかな親しみ", detail: "木の色を拾った配色と、丸い窓のような写真。肩の力を抜いて過ごせる宿を表現します。" },
  { style: s.formal, name: "Classic", title: "端正な信頼感", detail: "濃紺の帯と明朝体で、静かな品格を。情報を整然と並べ、予約への道筋を示します。" },
];

export default function DesignCompare() {
  const [index, setIndex] = useState(0);
  const active = directions[index];
  return <div className={s.compare}>
    <div className={s.controls} role="group" aria-label="宿のデザインを切り替える">
      {directions.map(({ name, title, style }, i) =>
        <button key={name} type="button" onClick={() => setIndex(i)} aria-pressed={index === i}
          aria-label={name + " " + title} className={style}>
          <span>0{i+1}</span><strong>{name}</strong>
          <i aria-hidden="true" /><span>{title}</span>
        </button>)}
    </div>
    <figure aria-live="polite" aria-atomic="true">
      <div key={active.name} className={`${s.screen} ${active.style}`} aria-hidden="true">
        <div className={s.bar}>
          <svg viewBox="0 0 44 32" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M9 16a13 13 0 0 1 26 0M1 18q10-5 21 0t21 0M1 23q10-5 21 0t21 0M1 28q10-5 21 0t21 0"/>
          </svg>
          SHONAN STAY<span>客室　　 お食事　　 アクセス</span>
        </div>
        <div className={s.photo} />
        <div className={s.copy}>
          <div>SHONAN, JAPAN</div>
          海と、<br />暮らすように。
          <b>宿泊予約 <span>⟶</span></b>
        </div>
      </div>
      <figcaption><strong>{active.title}</strong>{active.detail}</figcaption>
    </figure>
  </div>;
}
