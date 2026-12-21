"use client";

/* 共創プロジェクトの名前の一覧。選ぶとキューブが回り、その画面が正面に来る。
   キューブの面を押したときも、こちらの選択が追いかける。
   3D が無くても、名前・説明・行き先はここだけで読める。 */

import { useEffect, useState } from "react";
import { FACES, FACE_EVENT, anchorOf } from "@/content/projects";

/* ボタンに出す短い名前。正式名称は下の説明に出す。 */
const SHORT: Record<string, string> = {
  hatameg: "はためぐ", yume: "夢を語る会", liguee: "Liguee",
};

export default function WorksPicker() {
  const [id, setId] = useState(FACES[0].id);

  useEffect(() => {
    const on = (e: Event) => setId((e as CustomEvent<string>).detail);
    addEventListener(FACE_EVENT, on);
    return () => removeEventListener(FACE_EVENT, on);
  }, []);

  const now = FACES.find((f) => f.id === id) ?? FACES[0];
  return (
    <>
      <fieldset className="wpick">
        <legend className="sr-only">正面に出すプロジェクト</legend>
        {FACES.map((f) => (
          <label key={f.id} className="wpick__i">
            <input
              /* 戻ってきたときにブラウザが前の選択だけを復元し、キューブとずれるのを防ぐ */
              autoComplete="off"
              type="radio" name="works-face" value={f.id} checked={f.id === id}
              onChange={() => dispatchEvent(new CustomEvent(FACE_EVENT, { detail: f.id }))}
            />
            {SHORT[f.id] ?? f.title}
          </label>
        ))}
      </fieldset>
      <div className="wpick__now" aria-live="polite">
        <p className="wpick__name">{now.title}</p>
        <p>{now.summary}</p>
        <a className="lnk" href={`/works/#${anchorOf(now)}`}>このプロジェクトの紹介へ</a>
      </div>
    </>
  );
}
