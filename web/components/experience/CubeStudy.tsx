"use client";

/* 素材スタディ。文字もレイアウトも無い。
   キューブというモノが、光の中で美しいかどうかだけを見る。
   設定そのものは lib/cubeScene.ts にある（ヒーローと共通）。 */

import { useEffect, useRef } from "react";
import { buildCubeScene } from "@/lib/cubeScene";

export default function CubeStudy() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const s = buildCubeScene(canvas);
    if (!s) return;
    s.resize();
    addEventListener("resize", s.resize, { passive: true });
    return () => {
      removeEventListener("resize", s.resize);
      s.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ width: "100vw", height: "100dvh", display: "block", background: "#171d29" }}
    />
  );
}
