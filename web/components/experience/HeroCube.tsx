"use client";

/* ヒーローのキューブ。素材と光は lib/cubeScene.ts と共通。
   ここで決めるのは寄り方だけ。右端で切れるように置き、箱に入った製品写真に見せない。

   いまは静止。動きは構図が決まってから足す（要件 §23「静止画の段階で
   美しくない画面にアニメーションを追加してはいけない」）。 */

import { useEffect, useRef } from "react";
import { buildCubeScene } from "@/lib/cubeScene";

export default function HeroCube() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const s = buildCubeScene(canvas);
    if (!s) return;

    /* 縦長（スマホ）では文字が主役。キューブは下に小さく置く。
       横長では右半分を占めて、右端で切れる。 */
    const frame = () => {
      /* 判断は画面の幅で行う。Canvas の縦横比は CSS 側の都合で変わるので使えない */
      const narrow = matchMedia("(max-width: 900px)").matches;
      if (narrow) {
        s.camera.fov = 36;
        s.camera.position.set(1.9, 1.5, 10.0);
        s.camera.lookAt(-0.18, 0.72, 0);
      } else {
        s.camera.fov = 34;
        s.camera.position.set(1.9, 1.15, 11.6);
        s.camera.lookAt(-0.18, -0.1, 0);
      }
      s.camera.updateProjectionMatrix();
      s.resize();
    };

    frame();
    addEventListener("resize", frame, { passive: true });
    return () => {
      removeEventListener("resize", frame);
      s.dispose();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
