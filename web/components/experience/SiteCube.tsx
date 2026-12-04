"use client";

/* 下層ページのキューブ。2026-12-05 に中身を入れ替えた。
   今井さんの「下層も新しい形に」という指示による。

   ── 何が変わったか ────────────────────────────────
   前は `cubeScene.ts` の26個を散らして漂わせる「背景の絵」だった。
   いまはトップと**同じエンジン**（`modularCube.ts`）を使う。
   27個のピースが座席を持ち、層ごとに90度回る本物のパズル。
   トップと下層で別のキューブが出ている状態を解消するためのもの。

   ── トップとの違い ────────────────────────────────
   1. **札（実績の画像）を貼らない。**今井さんの指示で、画像を載せるのは
      トップの実績の面だけ。ここは向きと質感だけをそろえる。
   2. **小さく、右に逃がす。**下層は文章を読むページなので、キューブは地に回る。
   3. **濃さを場面ごとに変える。**規約や法定表記のページでは 0.16 まで引く。
      前のシーン表（SCENES の show）が持っていた判断をそのまま引き継いでいる。

   ── 自分からは回らない ────────────────────────────
   前は読んでいる間もゆっくり回り続け、止めるために「スクロールが止まったら
   減速する」仕掛けを持っていた（WCAG 2.2.2 の5秒の制限のため）。
   いまはスクロールでしか動かないので、その仕掛けごと要らなくなった。

   ── 場面番号 ───────────────────────────────────
   下層は `data-scene` が 11〜24。番号は**並び順と濃さにしか使っていない**。
   前のようにポーズの表を引くのをやめたので、番号を振り直しても壊れない。
   `turnBase`（ページごとに 0.9〜5.0）は、そのページの最初の向きを決める。 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  buildModularCube, applyPartial, commit,
  type Move, type CubeScene,
} from "@/lib/modularCube";

/* 停留所ごとの手。トップと同じ並び。全部ちがう層を回す。 */
const MOVES: Move[] = [
  { axis: "y", layer: 1, dir: 1 },
  { axis: "x", layer: -1, dir: -1 },
  { axis: "z", layer: 1, dir: 1 },
  { axis: "y", layer: -1, dir: -1 },
  { axis: "x", layer: 1, dir: 1 },
  { axis: "z", layer: -1, dir: -1 },
  { axis: "y", layer: 0, dir: 1 },
  { axis: "x", layer: 0, dir: -1 },
];

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

/* 傾き。トップの `CubeStage` と同じ値。ここを変えると別のキューブに見える。 */
const TILT = new THREE.Euler(-0.2, 0.28, 0.02);

/** どの面をこちらに向けるか。`base` はページごとのずらし（turnBase）。 */
function facing(yq: number, xq: number, roll: number, base: number) {
  const q = new THREE.Quaternion().setFromAxisAngle(Y, (yq * Math.PI) / 2 + base);
  if (xq) q.premultiply(new THREE.Quaternion().setFromAxisAngle(X, (xq * Math.PI) / 2));
  q.premultiply(new THREE.Quaternion().setFromEuler(TILT));
  if (roll) q.premultiply(new THREE.Quaternion().setFromAxisAngle(Z, (roll * Math.PI) / 2));
  return q;
}

/* 節ごとの向き。8つで一周する。節が8を超えるページは無い。 */
const POSES: ReadonlyArray<[number, number, number]> = [
  [0, 0, 0], [-1, 0, 0], [2, 0, 0], [1, 0, 0],
  [0, 1, 0], [-1, 0, 1], [0, -1, 0], [1, 0, 1],
];

/** 場面番号から、どれだけ画面に出すか。読ませるページでは引く。 */
function showFor(scene: string): number {
  const n = Number(scene);
  if (!Number.isFinite(n)) return 0.45;
  if (n >= 23) return 0.16;   /* 規約・特定商取引法・個人情報 */
  if (n >= 15) return 0.45;   /* 節の多いページ */
  return 0.55;                /* 11〜14 */
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => t * t * (3 - 2 * t);

export default function SiteCube(
  { turnBase = 0 }: { scenes?: string[]; turnBase?: number }
) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const sc: CubeScene | null = buildModularCube(canvas);
    const layer = canvas.parentElement as HTMLElement | null;
    if (!sc) {
      /* WebGL が無い端末。層ごと消す。文章は HTML 側に全部ある。 */
      layer?.setAttribute("data-no-webgl", "");
      return;
    }

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const { renderer, scene, camera, group, pieces } = sc;

    /* ── 節の位置と、節ごとの濃さ・地の色 ─────────────── */
    let anchors: number[] = [];
    let shows: number[] = [];
    let grounds: string[] = [];
    let quats: THREE.Quaternion[] = [];

    const measure = () => {
      /* 紙面の上から順に並べ替える。`data-scene` の番号順ではない
         （`/service/` は DOM の並びが 11・13・12・14）。
         番号は濃さにしか使っていないので、並びは位置で決める。 */
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"))
        .sort((a, b) =>
          (a.getBoundingClientRect().top) - (b.getBoundingClientRect().top));
      anchors = els.map((el) => el.getBoundingClientRect().top + scrollY);
      shows = els.map((el) => showFor(el.dataset.scene ?? ""));
      grounds = els.map((el) =>
        el.classList.contains("on-navy") ? "var(--navy)" : "var(--dark)");
      quats = els.map((_, i) => {
        const [yq, xq, roll] = POSES[i % POSES.length];
        return facing(yq, xq, roll, turnBase);
      });
      if (!anchors.length) {
        anchors = [0]; shows = [0.45]; grounds = ["var(--dark)"];
        quats = [facing(0, 0, 0, turnBase)];
      }
    };

    /* ── 地の色と濃さ ────────────────────────────
       3D の毎フレーム処理から外してある。タブが裏にあると
       requestAnimationFrame は止まるが、スクロールは進む。
       地の色は文章の読みやすさに直結するので、置いていかれると困る。 */
    let ground = "";
    let shown = -1;
    const paint = () => {
      if (!anchors.length) return;
      const mid = scrollY + innerHeight / 2;
      let i = 0;
      while (i < anchors.length - 1 && mid >= anchors[i + 1]) i++;
      if (grounds[i] !== ground) {
        ground = grounds[i];
        document.documentElement.style.setProperty("--page-ground", ground);
      }
      if (shows[i] !== shown) {
        shown = shows[i];
        layer?.style.setProperty("--cube-show", String(shown));
      }
    };

    /* ── 寄り方 ──────────────────────────────
       下層は文章が主役。キューブは右に逃がして、小さく置く。
       縦画面では文章の後ろに回るので、さらに小さく、真ん中寄りにする。 */
    const fit = () => {
      const w = innerWidth, h = innerHeight;
      const narrow = w < 900;
      camera.aspect = w / h;
      camera.fov = narrow ? 38 : 34;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const want = narrow ? 0.34 : 0.46;
      const dH = 3.2 / (2 * half * want);
      const dW = 3.2 / (2 * half * camera.aspect * (narrow ? 0.62 : 0.34));
      camera.position.set(0, 0, Math.max(dH, dW));
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    };

    const visibleWidth = () =>
      2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;

    /* ── 毎フレーム ────────────────────────────── */
    const q = new THREE.Quaternion();
    let done = 0;
    let raf = 0;

    const place = () => {
      const y = scrollY;
      let idx = 0;
      while (idx < anchors.length - 1 && y >= anchors[idx + 1]) idx++;
      const next = anchors[idx + 1] ?? anchors[idx] + innerHeight;
      const span = next - anchors[idx] || 1;
      const p = clamp01((y - anchors[idx]) / span);

      while (done < idx && done < MOVES.length) { commit(pieces, MOVES[done % MOVES.length]); done++; }
      while (done > idx) { done--; commit(pieces, MOVES[done % MOVES.length], true); }

      const move = idx < anchors.length - 1 ? MOVES[idx % MOVES.length] : null;
      applyPartial(pieces, still.matches ? null : move, (p * Math.PI) / 2);

      const a = quats[Math.min(idx, quats.length - 1)];
      const b = quats[Math.min(idx + 1, quats.length - 1)];
      const f = still.matches ? 0 : ease(p);
      q.copy(a).slerp(b, f);
      group.quaternion.copy(q);
      /* 右へ逃がす。ただし**切れない範囲まで**。
         寄せる量を決め打ちにすると、ページごとに向きが違うぶん、
         横に広い姿勢のページ（`/law-1/` は turnBase 5.0）だけ端で切れた。
         いまの姿勢での横幅を測って、画面に収まるところで止める。 */
      const m = new THREE.Matrix4().makeRotationFromQuaternion(group.quaternion).elements;
      const halfW = 1.47 * (Math.abs(m[0]) + Math.abs(m[4]) + Math.abs(m[8]));
      const vw = visibleWidth();
      const want = (innerWidth < 900 ? 0.05 : 0.24) * vw;
      group.position.x = Math.min(want, vw / 2 - halfW - vw * 0.02);
      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      place();
    };

    const onResize = () => { fit(); measure(); paint(); };

    measure();
    fit();
    paint();
    if (still.matches) place(); else tick();

    addEventListener("scroll", paint, { passive: true });
    addEventListener("resize", onResize, { passive: true });

    /* 節の位置は組版が決まってからでないと取れない。
       和文のWebフォントは重く、仮の字で組まれてから差し替わる。
       遅れて来る画像もある。紙面の高さが動いたら測り直す。 */
    const ro = new ResizeObserver(() => { measure(); paint(); });
    ro.observe(document.body);
    document.fonts?.ready.then(() => { measure(); paint(); });

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", paint);
      removeEventListener("resize", onResize);
      ro.disconnect();
      sc.dispose();
    };
  }, [turnBase]);

  return (
    <div className="cube-layer" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
