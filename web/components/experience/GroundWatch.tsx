"use client";

/* 地の色を切り替えるだけの部品。2026-12-05 作成。

   ── なぜキューブから切り離したか ──────────────────────
   はじめは地の色も CubeStage の毎フレーム処理の中で変えていた。
   それだと、次の2つの場合に色が変わらないまま取り残される。

     1. WebGL が無い端末。キューブごと動かないので、地もずっと最初の色になる。
     2. タブが裏にあるとき。requestAnimationFrame が止まるので、
        スクロールだけ進んで色が置いていかれる。

   地の色は文章の読みやすさ（文字色との明暗差）に直結するので、
   3D の都合に巻き込まない。ここではスクロールの監視だけで決める。

   `--page-ground` は body の背景が見ている変数。globals.css に
   `body{ background:var(--page-ground) }` がある。 */

import { useEffect } from "react";

const GROUND: Record<string, string> = {
  dark: "var(--dark)",
  navy: "var(--navy)",
  paper: "var(--paper)",
  brand: "var(--brand)",
};

export default function GroundWatch() {
  useEffect(() => {
    const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
    if (!stops.length) return;

    let now = "";
    const put = (g: string) => {
      if (g === now) return;
      now = g;
      document.documentElement.style.setProperty("--page-ground", g);
    };

    /* 画面の真ん中にいる停留所の色を採る。
       交差監視だけだと、停留所が画面より高いときに1つも交差しない瞬間が出る。
       真ん中の1点で決めれば、必ずどれか1つに当たる。 */
    const pick = () => {
      const mid = scrollY + innerHeight / 2;
      let hit = stops[0];
      for (const el of stops) {
        if (el.offsetTop <= mid) hit = el; else break;
      }
      put(GROUND[hit.dataset.ground ?? "dark"] ?? GROUND.dark);
    };

    pick();
    addEventListener("scroll", pick, { passive: true });
    addEventListener("resize", pick, { passive: true });
    return () => {
      removeEventListener("scroll", pick);
      removeEventListener("resize", pick);
    };
  }, []);

  return null;
}
