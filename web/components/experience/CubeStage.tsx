"use client";

/* キューブの舞台。2026-12-05 作成。
   指示書（緊急修正版）の P0 をここで満たす。

   ── 何をしているか ────────────────────────────────
   画面いっぱいの Canvas を1枚だけ固定で置き、ページのスクロールを
   「キューブを回す手」として読み替える。

     スクロール位置 → いまどの停留所にいるか（idx）と、次までの進み（p）
     idx            → ここまでに回し終えた層の数（commit 済みの手数）
     p              → いま回っている最中の層の角度（0 → 90度）

   停留所は DOM の `[data-stop]` から測る。章の並びを変えても、
   画面幅で高さが変わっても、測り直せば合う。

   スクロールを戻すと、commit を逆向きに掛けて元の形に戻る。
   だから何度行き来しても形が崩れない。

   ── Canvas は1枚だけ（§10）──────────────────────
   このページに Canvas は他に置かない。面ごとに別の絵を置かない。
   1つのキューブが形を変えながらページ全体を移動する。

   ── 3D が無くても読める（§10）────────────────────
   WebGL が作れなければ、この部品は何も描かずに黙って消える。
   文章・見出し・リンクは全部 HTML 側にあるので、ページはそのまま読める。
   キューブは aria-hidden。読み上げには出さない。 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  buildModularCube, applyPartial, commit,
  type Move, type CubeScene,
} from "@/lib/modularCube";
import { buildPhotoFaces, faceAt, facePose } from "@/lib/photoFaces";
import { applyBurst, burstScale, BURST, TURN_END } from "@/lib/burst";
import { FACES, FACE_EVENT, anchorOf } from "@/content/projects";

/* 停留所ごとの手。全部ちがう層にする。同じ層を続けて回すと
   「さっきと同じ動き」に見えて、パズルが動いている感じが出ない。 */
const MOVES: Move[] = [
  { axis: "y", layer: 1, dir: 1 },    /* hero → business */
  { axis: "x", layer: -1, dir: -1 },  /* business → about */
  { axis: "z", layer: 1, dir: 1 },    /* about → works */
  { axis: "y", layer: -1, dir: -1 },  /* works → vision */
  { axis: "x", layer: 1, dir: 1 },    /* vision → contact */
];

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

/* どの面をこちらに向けるか。1 = 90度。
   +Z が ABOUT、+X が DEVELOPMENT、-Z が OPERATIONS、-X が PRODUCTS、
   +Y が PROJECTS、-Y が VISION。 */
function facing(yq: number, xq: number, roll = 0) {
  const q = new THREE.Quaternion().setFromAxisAngle(Y, (yq * Math.PI) / 2);
  if (xq) q.premultiply(new THREE.Quaternion().setFromAxisAngle(X, (xq * Math.PI) / 2));
  /* 真正面から見ると図面に見える。少し傾けて立体に見せる。 */
  q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.2, 0.28, 0.02)));
  if (roll) q.premultiply(new THREE.Quaternion().setFromAxisAngle(Z, (roll * Math.PI) / 2));
  return q;
}

type Stop = {
  quat: THREE.Quaternion;
  /** 見える幅に対する横のずれ。+ が右 */
  offX: number;
  scale: number;
  /** 900px 未満での縦の位置。画面の上からの割合。書いた節だけ、キューブが
      文字の後ろではなく上に立つ。その節にいる間は上に留まり、文字はその手前を通る */
  narrowY?: number;
};

const STOPS: Stop[] = [
  /* 01 HERO — 真ん中。画面の高さの 6 割ほどを占める大きさ。
     はじめは「手前の面が大きく写るぶん右に寄って見える」と考えて 5% 左へ
     戻していたが、1440 で測ると輪郭そのものが左に 4% ずれていた。
     目の錯覚ではなく、ただ左に寄っていた。2026-12-05、今井さんの指摘で
     真ん中（offX: 0）に戻した。ここを動かすときは、本番で輪郭を測ること。 */
  { quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.32, 0.62, 0.05)), offX: 0, scale: 1 },

  /* 02 BUSINESS — 角から見る。3つの面が同時に見える位置。
     3つの事業が3面に対応していることが、回さなくても伝わるようにする。
     文章の量が多い節なので、キューブは右に逃がして小さくする。 */
  { quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.46, 0.78, 0.02)), offX: 0.3, scale: 0.6 },

  /* 03 ABOUT — 文字は右、キューブは左。
     offX は -0.17 だった。1440 で測ると、左の余白が 193px あるのに
     キューブと文字のあいだが 28px しかなく、文字に寄りかかって見えた
     （2026-12-05 今井さんの指摘）。左右の空きが同じになる位置まで
     83px＝見える幅の 0.058 ぶん左へ送った。 */
  { quat: facing(0, 0), offX: -0.22, scale: 0.76 },

  /* 04 WORKS — 6面に1件ずつ、実物の画面が乗る。文字は左。
     向きは選んでいる面で変わる（facePose）。ここの quat は最初の1件のもの。 */
  { quat: facePose(0), offX: 0.24, scale: 0.92, narrowY: 0.3 },

  /* 05 VISION — 文字は右、キューブは左。ABOUT と同じ置き方にそろえる。 */
  { quat: facing(0, -1), offX: -0.22, scale: 0.76, narrowY: 0.3 },

  /* 06 CONTACT — **最後に角から見せて閉じる。**
     前は真ん中で 0.62 に引いていた。文字が左半分にあるので、
     小さいキューブが見出しに覆いかぶさり、ブランド色の地と明るさも近くて、
     平たい9枚のタイルにしか見えなかった（2026-12-05 今井さんの指摘）。

     いまは**空いている右半分に出す。**文字は 1〜7 列なので、
     残りの 5 列の真ん中が offX +0.255。角から見る向きは HERO と左右が逆
     （HERO は yaw +0.62、ここは -0.70）。**開いたときと逆の角で閉じる。**
     地のグラデーション（.st--contact::before）は左から 78% で切れるので、
     この位置ならキューブが地に埋もれない。

     大きさは 1440 で測って決めた。文字の欄は 72〜816px、右の余白は
     816〜1368px の 552px。角から見たキューブは正面より広がる（3.2 ではなく
     4.3 ほど）ので、0.74 だと 621px になって右端で切れた。0.66 で 554px。 */
  { quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.30, -0.70, 0.04)), offX: 0.255, scale: 0.66 },
];


/* WORKS の停留所。STOPS の並びと同じ番号。ここを動かすと札を貼る場所も動く。 */
const WORKS_AT = 3;

const FADE_MS = 420;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => t * t * (3 - 2 * t);

/** 節のうち、キューブを止めておく割合。残りで次の停留所まで動かす。
    0 にすると節いっぱいで回り、真ん中で層が 45°ねじれる（＝崩れて見える）。 */
const HOLD = 0.5;
/** WORKS の支度を、どれだけ手前で終えるか（画面の高さに対する割合） */
const LEAD = 0.42;

/* 地の色はここでは触らない。GroundWatch が持っている。
   WebGL が無い端末やタブが裏にあるときも色が変わるようにするため。 */

export default function CubeStage() {
  const ref = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const sc: CubeScene | null = buildModularCube(canvas);
    if (!sc) {
      /* WebGL が無い。文章だけで成立させる。 */
      canvas.closest(".stage")?.setAttribute("data-no-webgl", "");
      return;
    }

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const { renderer, scene, camera, group, pieces } = sc;

    /* ── 停留所の位置を測る ───────────────────────── */
    let anchors: number[] = [];
    let tops: number[] = [];            /* 節の本当の先頭。文字との位置合わせに使う */
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
      /* offsetTop は offsetParent からの距離。`.cubepage` が position:relative
         なので、そこからの距離になる。scrollY と比べるために文書の先頭からに直す。 */
      tops = els.map((el) => el.getBoundingClientRect().top + scrollY);
      if (!tops.length) tops = [0];
      /* **WORKS だけは、文字が届く前にキューブの支度を終える。**
         節の先頭に着いてから変えると、上がってきた見出しがキューブに
         重なったあとで動き出し、順番が逆に見える。 */
      anchors = [...tops];
      if (tops.length > WORKS_AT) {
        const before = tops[WORKS_AT] - tops[WORKS_AT - 1];
        anchors[WORKS_AT] -= Math.min(innerHeight * LEAD, before * 0.5);
      }
    };

    /* ── 寄り方 ──────────────────────────────
       キューブの高さは約 3.2。これが画面の高さの 58% を占めるようにする。
       縦長の画面では横がつかえるので、横幅でも測って遠いほうを採る。 */
    const fit = () => {
      const w = innerWidth, h = innerHeight;
      camera.aspect = w / h;
      camera.fov = w < 900 ? 38 : 34;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const want = w < 900 ? 0.46 : 0.58;   /* 画面の高さに対する占有 */
      const dH = 3.2 / (2 * half * want);
      /* 横。回っている最中のキューブは、正面から見た 3.2 より広がる
         （角が手前に来るぶん、最大で 4.3 ほどになる）。
         縦長の画面では横がつかえるので、ここを狭く見積もらないと左右が切れる。
         実測（390px / 320px）で 0.8 だと両端が画面の外に出た。 */
      const dW = 3.2 / (2 * half * camera.aspect * (w < 900 ? 0.62 : 0.42));
      camera.position.set(0, 0, Math.max(dH, dW));
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    };

    /* 見える幅（ワールド単位）。横のずれをここから出す。 */
    const visibleWidth = () =>
      2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;

    /* ── 画面からはみ出させない ──────────────────────
       2026-12-08 追加。実績の節（STOPS[3]）はキューブが一番大きく（scale 0.9）、
       右に 0.2 寄せている。**1024px で測ると右端が画面の端から 15px のところまで
       来ていた**（今井さんの指摘）。もう少し狭い画面や拡大表示だと切れる。

       目分量の数字では直せない。「3.2 の 0.42 倍」のような見積もりは、
       **手前に来たピースが遠近で大きく写るぶんを数えていない。**
       奥行きごとに倍率が違うので、8隅を**実際に投影して**許される範囲を解く。

       透視投影では ndc.x = (x + cx) * (f / aspect) / (camZ - cz) で、
       ワールドの x について1次式。だから各隅について x の上限・下限が出て、
       その共通部分が「はみ出さない範囲」になる。 */
    const HALF = 1.47;            /* 中心から隅まで（1.0 の座席 + 0.94 の箱の半分） */
    const CORNERS: THREE.Vector3[] = [];
    for (const sx of [-HALF, HALF]) for (const sy of [-HALF, HALF]) for (const sz of [-HALF, HALF]) {
      CORNERS.push(new THREE.Vector3(sx, sy, sz));
    }
    const tmpV = new THREE.Vector3();

    /** `want` を、キューブが画面に収まる範囲に丸める。`margin` は端に残す余白（画面幅の割合）。 */
    const clampX = (want: number, margin: number) => {
      const pf = 1 / Math.tan((camera.fov * Math.PI) / 360);
      const camZ = camera.position.z;
      let lo = -Infinity;
      let hi = Infinity;
      for (const c of CORNERS) {
        /* 大きさは一様なので、回してから掛けても同じ */
        tmpV.copy(c).applyQuaternion(group.quaternion).multiplyScalar(group.scale.x);
        const w = camZ - tmpV.z;
        if (w <= 0.001) continue;          /* カメラの裏。数えない */
        const edge = ((1 - margin) * w * camera.aspect) / pf;
        hi = Math.min(hi, edge - tmpV.x);
        lo = Math.max(lo, -edge - tmpV.x);
      }
      /* そもそも画面に収まらない大きさなら、せめて真ん中に置く */
      if (!(lo <= hi)) return 0;
      return want < lo ? lo : want > hi ? hi : want;
    };

    /* ── 実物の画面を6面に貼る ─────────────────────
       **WORKS にいる間だけ見せる。**手前の節（ABOUT）では上の面が少し見えるので、
       そこで出すと考え方を読んでいる横から画像が覗く。
       貼る相手は「WORKS に着いたときの並び」で決まる。並びは何度行き来しても
       同じなので、最初に着いたときに一度だけ作る。 */
    let photos: ReturnType<typeof buildPhotoFaces> | null = null;
    let shown = 0;                      /* 0 = 出ていない、1 = 出きった */

    /* 画像は1節前から取りに行く。着いてから読み始めると遅れて現れる。 */
    const loader = new THREE.TextureLoader();
    let textures: THREE.Texture[] | null = null;
    let ready = 0;
    const warm = () => {
      if (textures) return;
      textures = FACES.map((f) => {
        const tex = loader.load(f.face, () => { ready++; });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return tex;
      });
    };

    /* ── 選んだ1件を正面へ回す ─────────────────────
       名前のボタン（WorksPicker）とキューブの、どちらから選んでも同じ合図で動く。 */
    let front = 0;
    const pose = facePose(0);
    const poseFrom = pose.clone();
    let poseU = 0;                      /* 向きを変え始めた時点の u */
    let u = 1;                          /* ばらけて噛み合うまでの進み。1 = 揃っている */
    let hold = 1;                       /* その動きの効き具合。節を離れたら 0 へ */
    let fresh = true;                   /* 写真が消えた状態で入ってきた。組み上げから始める */
    let next: number | null = null;

    const aim = (i: number) => {
      front = i;
      poseFrom.copy(pose);
      poseU = u;
    };
    const burst = () => { u = 0; hold = 1; poseFrom.copy(pose); poseU = 0; };
    const onFace = (e: Event) => {
      const i = FACES.findIndex((f) => f.id === (e as CustomEvent<string>).detail);
      if (i < 0) return;
      clearHover();
      /* 続けて押されたとき。回っている間は行き先だけ差し替え、
         噛み合い始めていたら、閉じきってから次を始める。 */
      if (u < TURN_END * 0.6) { next = null; if (i !== front) aim(i); return; }
      if (u < 1) { next = i; return; }
      if (i === front) return;
      burst();
      aim(i);
    };

    /* ── キューブを押す ──────────────────────────
       正面の画面を押すと一覧のその1件へ。横に見えている画面を押すと正面へ回る。 */
    const ray = new THREE.Raycaster();
    const pt = new THREE.Vector2();
    /* 当たりはピースごとではなく、1つの箱として取る。
       ピースごとだと、隙間を押したときに奥の面を拾う。 */
    const hull = new THREE.Box3(new THREE.Vector3().setScalar(-HALF), new THREE.Vector3().setScalar(HALF));
    const hit = new THREE.Vector3();
    const pick = (e: MouseEvent) => {
      if (!photos || shown < 0.5 || u < 1) return;
      pt.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
      ray.setFromCamera(pt, camera);
      ray.ray.applyMatrix4(group.matrixWorld.clone().invert());
      return ray.ray.intersectBox(hull, hit) ? faceAt(hit) : undefined;
    };
    const label = labelRef.current;
    const clearHover = () => {
      canvas.style.cursor = "";
      if (label) label.hidden = true;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const i = pick(e);
      if (i === undefined || !label) { clearHover(); return; }
      canvas.style.cursor = "pointer";
      label.textContent = i === front ? `${FACES[i].title}の紹介へ` : `${FACES[i].title}を正面に`;
      label.hidden = false;
      label.style.left = Math.min(e.clientX + 16, innerWidth - label.offsetWidth - 10) + "px";
      label.style.top = Math.max(8, e.clientY - label.offsetHeight - 14) + "px";
    };
    const onClick = (e: MouseEvent) => {
      const i = pick(e);
      if (i === undefined) return;
      if (i === front) { location.assign(`/works/#${anchorOf(FACES[i])}`); return; }
      dispatchEvent(new CustomEvent(FACE_EVENT, { detail: FACES[i].id }));
    };
    window.addEventListener(FACE_EVENT, onFace);
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", clearHover);
    window.addEventListener("scroll", clearHover, { passive: true });
    window.addEventListener("blur", clearHover);

    /* ── 毎フレーム ────────────────────────────── */
    const q = new THREE.Quaternion();
    let done = 0;              /* commit 済みの手数 */
    /* 狭い画面で、キューブを上に留める節の文字。通り過ぎるまでの長さを測るのに使う。 */
    const says = new Map(["works", "vision"].map((id, k) =>
      [WORKS_AT + k, document.querySelector<HTMLElement>(`#${id} .st__say`)]));

    /* 狭い画面で、上に留める節のキューブの置き場所（画面の px）。
       ヘッダーと文字のあいだに収まる大きさにする。48svh / 25.5rem は globals.css と同じ値。
       WORKS だけは、読み進めると小さくなって上に寄り、文字の場所を空ける。 */
    const place = (i: number, y: number) => {
      const st = STOPS[i];
      if (innerWidth > 900 || st.narrowY === undefined) {
        return { scale: st.scale, mid: innerHeight / 2, rise: 0 };
      }
      const mid = Math.max(st.narrowY * innerHeight, 265);
      const perPx = 3.84 * ((innerHeight * camera.aspect) / visibleWidth());
      const full = Math.min(st.scale * perPx, 2 * (Math.max(0.48 * innerHeight, 408) - mid) - 8);
      const d = i === WORKS_AT ? ease(clamp01((y - (tops[i] ?? y)) / 220)) : 0;
      const rise = full * 0.36 * d;
      return { scale: (full - rise) / perPx, mid: mid - rise / 2, rise };
    };
    let raf = 0;
    let last = performance.now();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const now = performance.now();

      /* いまどこにいるか */
      const y = scrollY;
      let idx = 0;
      /* **1px の遊びを入れる。**`scrollY` も `getBoundingClientRect().top` も小数なので、
         節のてっぺんちょうどで `y` が停留所の値をわずかに下回り、**idx が1つ手前に
         居残る**ことがある（375px で実測: y=2834 に対し停留所が 2834.x で idx が 2 のまま）。
         そうなると、見た目は次の面に回り終えているのに、札を貼る相手が
         「回る前に上にいた9個」のままになる（＝札が違うピースに付く）。
         2026-12-08 修正。 */
      while (idx < anchors.length - 2 && y >= anchors[idx + 1] - 1) idx++;
      const span = (anchors[idx + 1] ?? anchors[idx] + innerHeight) - anchors[idx] || 1;
      const p = clamp01((y - anchors[idx]) / span);

      /* 回し終えた手を合わせる。行きも戻りも同じ式で済む。 */
      while (done < idx && done < MOVES.length) { commit(pieces, MOVES[done]); done++; }
      while (done > idx) { done--; commit(pieces, MOVES[done], true); }

      /* ── 止まっている時間をつくる ───────────────────────
         前は節いっぱい（p の 0→1）を使って層を回していた。そうすると
         **節の真ん中、ちょうど文章を読む位置で、層が 45°ねじれて止まる。**
         キューブが崩れたまま置いてあるように見えた（2026-12-05 今井さんの指摘）。

         節に入ったところで止めておき、**次の節に近づいてから動かす。**
         読んでいる間は揃ったキューブ、スクロールし始めると回る、という順になる。
         継ぎ目は合っている: p→1 で t→1（90°）になった直後に commit が
         その 90°を焼き込み、次の手が t=0 から始まる。 */
      const narrow = innerWidth <= 900;
      const posA = place(Math.min(idx, STOPS.length - 1), y);
      const posB = place(Math.min(idx + 1, STOPS.length - 1), y);
      /* 上に留める節は、文字がだいたい通り過ぎるまで止めておく。 */
      const pinned = narrow ? says.get(idx) : null;
      const early = tops[idx] - anchors[idx];
      const stay = pinned
        ? Math.min(0.85, Math.max(HOLD, (pinned.offsetHeight + posA.rise - 60 + early) / span))
        /* 広い画面では、次の見出しが下から見える前に写真を消し始める。 */
        : idx === WORKS_AT ? (early + 0.38 * (span - early)) / span
        : idx === WORKS_AT - 1 ? 0.36 : HOLD;
      const t = ease(clamp01((p - stay) / (1 - stay)));

      /* いま回っている層 */
      const move = MOVES[idx] ?? null;
      applyPartial(pieces, still.matches ? null : move, (t * Math.PI) / 2);

      const dt = Math.min(now - last, 50);     /* 裏から戻ったときに飛ばさない */
      const here = idx === WORKS_AT;
      if (u < 1) u = still.matches ? 1 : Math.min(1, u + dt / (narrow ? BURST.narrow : BURST.wide).ms);
      if (u >= 1 && next !== null) {
        const i = next;
        next = null;
        if (i !== front) { burst(); aim(i); }
      }
      hold = here && t < 0.02 ? Math.min(1, hold + dt / 250) : Math.max(0, hold - dt / 250);
      if (!here) hold = 0;
      const k = clamp01((u - poseU) / Math.max(0.01, TURN_END - poseU));
      pose.copy(poseFrom).slerp(facePose(front), still.matches ? 1 : ease(k));
      applyBurst(pieces, u, hold, (narrow ? BURST.narrow : BURST.wide).spread);

      /* 全体の向き・位置・大きさ。層と同じ t で動かす。
         別々の進み方にすると、層が揃ったあとも全体が回り続けて落ち着かない。 */
      const a = STOPS[Math.min(idx, STOPS.length - 1)];
      const b = STOPS[Math.min(idx + 1, STOPS.length - 1)];
      const f = still.matches ? (p > 0.5 ? 1 : 0) : t;
      q.copy(a === STOPS[WORKS_AT] ? pose : a.quat)
        .slerp(b === STOPS[WORKS_AT] ? pose : b.quat, f);
      group.quaternion.copy(q);
      const s = posA.scale + (posB.scale - posA.scale) * f;
      const tight = u < 1 ? burstScale(u, hold) : 1;
      group.scale.setScalar(s * tight);
      /* 横のずれ。**狭い画面では弱める。**
         offX は広い画面の構図（文字が片側、キューブが反対側）で決めてある。
         900px 未満では文字が幅いっぱいになり、キューブは後ろに回るので、
         同じだけ寄せると画面の外に半分出て、切れた塊に見える
         （2026-12-05、問い合わせの面で確認した）。 */
      const lean = innerWidth < 900 ? 0.4 : 1;
      /* 文字の上に立つ節では真ん中に置く。避ける相手が横にいない。 */
      const side = (st: Stop) => (narrow && st.narrowY !== undefined ? 0 : st.offX);
      const want = (side(a) + (side(b) - side(a)) * f) * visibleWidth() * lean;
      /* **寄せ幅はここで必ず丸める。**STOPS の offX は広い画面（1440）で測って
         決めた値で、狭い画面ではそのままだと端で切れる。
         0.07 は「見える幅の半分」に対する割合なので、画面の両端に 3.5% ずつ残る
         （1024px で 36px、1440px で 50px）。3% だと 1024px で 15px しか残らず、
         切れてはいないが端に貼り付いて見えた。 */
      group.position.x = clampX(want, 0.07);
      /* ばらけている間は、広がった分だけ画面の内側へ寄せる。 */
      if (!narrow) group.position.x -= (1 - tight) * 1.3;

      /* 縦の位置。上に留める節から次へは、置き場所から置き場所へまっすぐ移る。 */
      const dy = innerHeight / 2 - (posA.mid + (posB.mid - posA.mid) * f);
      group.position.y = (dy / innerHeight) * (visibleWidth() / camera.aspect);

      /* いま見た目がどの停留所にいるか。層の回りきり具合 `t` を足して小数で持つ。 */
      const at = idx + t;
      if (at >= WORKS_AT - 1) warm();
      if (here && !photos && textures) photos = buildPhotoFaces(pieces, textures);
      if (here && t < 0.02 && ready === FACES.length) {
        /* 着いたら一度ばらけ、写真をまとって組み上がる。 */
        if (fresh) { fresh = false; if (!still.matches) burst(); }
        if (u > 0.12) shown = still.matches ? 1 : Math.min(1, shown + dt / FADE_MS);
      } else {
        /* **消すほうは時計ではなくスクロールで決める。**時計で消すと、速く送ったときに
           次の節へ写真が残る。回り始めてすぐに消えきる。 */
        shown = here ? Math.min(shown, 1 - clamp01(t / 0.04)) : 0;
      }
      if (shown <= 0 && !(here && t < 0.02)) fresh = true;
      photos?.show(shown);
      last = now;

      renderer.render(scene, camera);
    };

    const onResize = () => { clearHover(); fit(); measure(); };
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      onResize();
      last = performance.now();
      cancelAnimationFrame(raf);
      tick();
    };
    window.addEventListener("pageshow", onPageShow);
    measure();
    fit();
    tick();

    addEventListener("resize", onResize, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(FACE_EVENT, onFace);
      window.removeEventListener("pageshow", onPageShow);
      removeEventListener("resize", onResize);
      ro.disconnect();
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", clearHover);
      window.removeEventListener("scroll", clearHover);
      window.removeEventListener("blur", clearHover);
      photos?.dispose();
      textures?.forEach((tex) => tex.dispose());
      sc.dispose();
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="stage__canvas" aria-hidden="true" />
      <span ref={labelRef} hidden aria-hidden="true" style={{
        position: "absolute", pointerEvents: "none", background: "var(--navy)",
        color: "var(--white)", padding: ".5rem .85rem", fontSize: ".875rem",
        border: "1px solid var(--steel)", maxWidth: "calc(100vw - 20px)",
      }} />
    </>
  );
}
