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
  buildModularCube, applyPartial, commit, outwardSlot, uprightTurns,
  type Move, type CubeScene, type Piece,
} from "@/lib/modularCube";
import { PROJECTS, anchorOf } from "@/content/projects";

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

  /* 04 WORKS — 実績の面。+Y にプロジェクトの画像が乗る。文字は左 */
  { quat: facing(0, 1), offX: 0.2, scale: 0.9 },

  /* 05 VISION — 文字は右、キューブは左。ABOUT と同じ置き方にそろえる。 */
  { quat: facing(0, -1), offX: -0.22, scale: 0.76 },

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

/* 立体の面にだけ貼る正方形の線画。一覧の画面写真とは分けておく。 */
function illustration(art: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 160 160">
    <rect width="160" height="160" fill="#F4F3EF"/>
    <g fill="none" stroke="#202735" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      ${art}
    </g>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const ART: Record<string, string> = {
  // スマートフォンから会場のスクリーンへ届く声
  board: illustration(`
    <path d="M38 30H137V103H38ZM85 104V121M65 122H107M39 89H136"/>
    <path fill="#606F8C" stroke="none" d="M61 44H119V69H91L77 81V69H61Z"/>
    <path stroke="#F4F3EF" d="M74 56H75M89 56H90M104 56H105"/>
    <rect x="19" y="64" width="37" height="68" rx="5" fill="#F4F3EF"/>
    <path d="M20 117H55M34 124H41"/>
    <path stroke="#606F8C" d="M29 83H45M29 94H39"/>`),
  // ふたりの対話と、吹き出しの中の星
  yume: illustration(`
    <path d="M35 25H125V75H106L117 89L86 75H74L43 89L54 75H35Z"/>
    <path fill="#606F8C" stroke="none" d="M80 31Q83 48 100 50Q83 53 80 69Q77 53 60 50Q77 48 80 31"/>
    <circle cx="40" cy="105" r="10"/><circle cx="120" cy="105" r="10"/>
    <path d="M20 134Q24 111 52 122L66 132H94L108 122Q136 111 140 134M71 111H89L85 122H75Z"/>`),
  // 糸の鳥を胸にあしらったシャツと、裾から伸びる糸
  liguee: illustration(`
    <path d="M62 28L40 35L17 66L39 80L48 68V125H112V68L121 80L143 66L120 35L98 28Q80 41 62 28Z"/>
    <path d="M60 30Q80 67 100 30M48 115H112M23 59L43 72M117 72L137 59"/>
    <path stroke="#606F8C" d="M62 66Q82 69 84 85Q86 66 102 63Q92 71 92 82Q91 95 78 90Q66 86 62 66ZM79 91C52 115 150 101 130 128Q123 137 93 136"/>`),
  music: illustration(`
    <circle cx="73" cy="82" r="51"/><path d="M36 78Q39 54 62 47M42 88Q46 104 59 110"/>
    <circle cx="73" cy="82" r="15" fill="#606F8C"/><circle cx="73" cy="82" r="3" fill="#F4F3EF"/>
    <path d="M129 33V94L110 109" stroke-width="7"/><rect x="119" y="24" width="20" height="20" fill="#F4F3EF"/>`),
  hatameg: illustration(`
    <path d="M80 91V59M80 77Q39 78 33 38Q79 37 80 77Z"/>
    <path fill="#606F8C" d="M80 60Q81 22 126 24Q121 59 80 60Z"/>
    <path d="M21 98Q80 79 139 98M32 125L62 94M80 134V105M128 125L98 94"/>`),
  hatchup: illustration(`
    <path d="M19 101H50V75H80V50H111V24H140M20 132H140"/>
    <circle cx="41" cy="45" r="10"/><path d="M21 78Q21 62 41 62H52L65 48"/>
    <path stroke="#606F8C" stroke-width="6" d="M77 115L129 63M100 63H129V92"/>`),
  ad2020: illustration(`
    <path d="M21 36H139V108H21ZM55 109V132M105 109V132M40 132H120M21 96H139"/>
    <path fill="#606F8C" d="M50 60H67L96 47V85L67 73H50Z"/>
    <path d="M59 74L63 85H72L68 74M108 66H119M106 54L115 48M106 78L115 84"/>`),
  spalie: illustration(`
    <path d="M80 67V54C102 39 84 17 69 30Q64 34 64 41M80 67L24 100Q15 110 30 110H130Q145 110 136 100Z"/>
    <path fill="#F4F3EF" d="M54 89H106V134H54Z"/>
    <path stroke="#606F8C" d="M69 122Q67 102 94 100Q91 124 69 122L84 110"/>`),
  radio: illustration(`
    <rect x="61" y="23" width="38" height="69" rx="19" fill="#606F8C"/>
    <path d="M47 65V74A33 33 0 0 0 113 74V65M80 108V135M57 135H103M31 50Q19 66 31 82M129 50Q141 66 129 82"/>
    <path stroke="#F4F3EF" d="M62 46H73M62 59H73M87 46H98M87 59H98"/>`),
};

const SHOTS = [
  ...["board", "yume", "liguee", "music", "hatameg", "hatchup"].flatMap(id => {
    const project = PROJECTS.find(p => p.id === id);
    return project ? [{ src: ART[id], name: project.title, href: `/works/#${anchorOf(project)}` }] : [];
  }),
  { src: ART.ad2020, name: "Ligula広告 20_20", href: "/past-projects/#ad2020" },
  { src: ART.spalie, name: "Spalie", href: "/past-projects/#spalie" },
  { src: ART.radio, name: "LiguRadio", href: "/past-projects/#radio" },
];

/* 上の面の席順。四隅 → 真ん中 → 辺。 */
function seatRank(p: Piece): number {
  const x = Math.abs(Math.round(p.c.x));
  const z = Math.abs(Math.round(p.c.z));
  if (x === 1 && z === 1) return 0;   /* 四隅 */
  if (x === 0 && z === 0) return 1;   /* 真ん中 */
  return 2;                            /* 辺 */
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => t * t * (3 - 2 * t);

/** 節のうち、キューブを止めておく割合。残りで次の停留所まで動かす。
    0 にすると節いっぱいで回り、真ん中で層が 45°ねじれる（＝崩れて見える）。 */
const HOLD = 0.5;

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
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
      /* offsetTop は offsetParent からの距離。`.cubepage` が position:relative
         なので、そこからの距離になる。scrollY と比べるために文書の先頭からに直す。 */
      anchors = els.map((el) => el.getBoundingClientRect().top + scrollY);
      if (!anchors.length) anchors = [0];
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

    /* ── 札（実績の画像）を貼る ─────────────────────
       **PROJECTS の面にいる間だけ貼る。**
       一度貼ったら貼りっぱなしにしていたので、下まで読んで戻ってくると
       ほかの面にも実績の画像が付いたままになっていた（今井さんの指摘）。

       層が1つ回るたびに、上にいるピースの顔ぶれが変わる。
       そのたびに貼り直す。読み込んだ画像は取っておくので、
       2回目からは待ち時間が無い。 */
    const loader = new THREE.TextureLoader();
    const cache = new Map<string, THREE.Texture>();

    /* 札は**じわっと出す**。差し替えた瞬間に画像が現れると、
       スクロールの途中でパッと絵が切り替わって見える（今井さんの指摘）。
       地の色から画像へ混ぜていく。混ざり具合が `k`、行き先が `want`。 */
    const FADE_MS = 420;
    const WHITE = new THREE.Color(0xffffff);
    const tmpC = new THREE.Color();

    type Stuck = {
      mesh: THREE.Mesh;
      m: THREE.MeshPhysicalMaterial;
      piece: Piece;
      slot: number;
      src: string;
      tex: THREE.Texture | null;        /* まだ届いていなければ null */
      want: 0 | 1;
      k: number;
      base: { color: number; rough: number; metal: number };
    };
    let stuck: Stuck[] = [];
    let stuckAt = -1;                   /* そのとき何手ぶん回っていたか */

    const paint = (r: Stuck) => {
      const m = r.m;
      if (!r.tex) return;               /* 画像が無いうちは地のまま */
      if (r.k <= 0) {
        m.map = null;
        m.color.setHex(r.base.color);
        m.roughness = r.base.rough;
        m.metalness = r.base.metal;
        m.needsUpdate = true;
        return;
      }
      if (m.map !== r.tex) { m.map = r.tex; m.needsUpdate = true; }
      tmpC.setHex(r.base.color).lerp(WHITE, r.k);
      m.color.copy(tmpC);
      m.roughness = r.base.rough + (0.5 - r.base.rough) * r.k;
      m.metalness = r.base.metal * (1 - r.k);
    };

    /* 毎フレーム、混ざり具合を行き先へ寄せる。
       消え切ったものは材質を元に戻して捨てる。 */
    /* 札を立て直す。**毎フレーム測る。**
       貼った時点の向きを覚えておくと、そのあと層が回ったぶんだけずれる。
       ピースは commit のたびに向きが入れ替わるので、覚えた値はすぐ古くなる。
       直角単位に丸めるので、回っている間も札がくるくる回ることはない。 */
    const upright = (view: THREE.Quaternion) => {
      for (const r of stuck) {
        if (!r.tex || r.k <= 0) continue;
        const t = (uprightTurns(r.piece, r.slot, view) * Math.PI) / 2;
        if (r.tex.rotation !== t) r.tex.rotation = t;
      }
    };

    const fade = (dt: number) => {
      if (!stuck.length) return;
      const step = still.matches ? 1 : dt / FADE_MS;
      let drop = false;
      for (const r of stuck) {
        const to = r.tex ? r.want : 0;
        if (r.k !== to) {
          r.k = to > r.k ? Math.min(to, r.k + step) : Math.max(to, r.k - step);
          paint(r);
        }
        if (r.want === 0 && r.k <= 0) drop = true;
      }
      if (!drop) return;
      stuck = stuck.filter((r) => {
        if (r.want === 1 || r.k > 0) return true;
        delete r.mesh.userData.work;
        delete r.mesh.userData.href;
        return false;
      });
    };

    const unstick = () => {
      for (const r of stuck) r.want = 0;
      stuckAt = -1;
    };

    /* 画像は近づいた時点で先に取りに行く。WORKS に着いてから
       読み始めると、ばらばらの順で遅れて現れる。 */
    let warmed = false;
    const warm = () => {
      if (warmed) return;
      warmed = true;
      for (const w of SHOTS) {
        if (cache.has(w.src)) continue;
        loader.load(w.src, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          cache.set(w.src, tex);
          for (const r of stuck) if (r.src === w.src && !r.tex) r.tex = tex;
        });
      }
    };

    const stick = (at: number) => {
      if (stuckAt === at) return;
      stuckAt = at;
      for (const r of stuck) r.want = 0;  /* 前の顔ぶれは消えていく */

      /* WORKS の面は +Y。いま上にいる9個のうち、**角から順に**貼る。
         ピースが回れば札もいっしょに回る。本物の貼り紙と同じ。 */
      const top = pieces
        .filter((p) => Math.round(p.c.y) === 1)
        .sort((a, b) => seatRank(a) - seatRank(b));
      top.forEach((p, i) => {
        const w = SHOTS[i];
        if (!w) return;                   /* 残りは地のまま */
        const slot = outwardSlot(p, Y);
        const m = p.mats[slot];

        /* 同じ面がまた選ばれたら、消しかけを呼び戻す。
           1つの材質に2つの札が乗らないよう、記録は材質ごとに1つに保つ。 */
        const again = stuck.find((r) => r.m === m);
        const rec: Stuck = again ?? {
          mesh: p.mesh, m, piece: p, slot, src: w.src, tex: null, want: 1, k: 0,
          base: { color: m.color.getHex(), rough: m.roughness, metal: m.metalness },
        };
        rec.want = 1;
        if (rec.src !== w.src) { rec.src = w.src; rec.tex = null; }
        if (!again) stuck.push(rec);

        /* 立てて貼る。ピースは commit を重ねて向きが入れ替わっているので、
           そのまま貼ると9枚のうち何枚かが90度寝る（実測で確認した）。
           PROJECTS の面を見るときの全体の向きで測って、直角の数だけ回す。 */
        const ready = (tex: THREE.Texture) => {
          tex.center.set(0.5, 0.5);
          /* **真ん中を正方形に切り出す。**ピースの面は正方形だが、元の画像は
             横長も縦長もある（比 1.44〜1.78）。そのまま貼ると、画像ごとに
             違う潰れ方をして縦横がばらばらに見える（今井さんの指摘）。
             `repeat` は回す前の画像の軸にかかるので、回転の向きによらず
             同じ式でよい。面が正方形だから、切り出す形も回転で変わらない。 */
          const img = tex.image as { width?: number; height?: number } | undefined;
          if (img?.width && img.height) {
            const a = img.width / img.height;
            tex.repeat.set(a > 1 ? 1 / a : 1, a < 1 ? a : 1);
          }
          rec.tex = tex;
          p.mesh.userData.work = w.name;  /* 押したときに使う */
          /* 行き先。プロジェクトごとの単独ページは無いので、一覧の中のその1枚まで降りる。
             錨の名前は content/projects.ts が持っている。両方が同じ正本を見ている。 */
          p.mesh.userData.href = w.href;
        };

        const had = cache.get(w.src);
        if (had) { ready(had); return; }
        loader.load(w.src, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          cache.set(w.src, tex);
          if (rec.src === w.src) ready(tex);
        });
      });
    };

    /* ── 押すと飛び出して実績へ（§5）──────────────── */
    const ray = new THREE.Raycaster();
    const pt = new THREE.Vector2();
    /* 飛び出しは**時計で測る**。フレーム数で数えると、描画が遅い端末や
       裏に回ったタブでいつまでも着かない（実測で8秒たっても着かなかった）。 */
    const FLY_MS = 620;
    let flying: { href: string; mesh: THREE.Mesh; t0: number; from: THREE.Vector3 } | null = null;

    // 履歴から復元されても、飛び出したピースや遷移予約を残さない。
    const resetFlight = () => {
      if (!flying) return;
      flying.mesh.scale.setScalar(1);
      flying.mesh.position.copy(flying.from);
      flying = null;
    };

    const meshes = pieces.map(p => p.mesh);
    const pick = (e: MouseEvent) => {
      if (stuckAt < 0 || flying) return;
      pt.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
      ray.setFromCamera(pt, camera);
      const mesh = ray.intersectObjects(meshes, false)[0]?.object as THREE.Mesh | undefined;
      return mesh?.userData.work && stuck.some(r => r.mesh === mesh && r.want && r.tex) ? mesh : undefined;
    };
    const label = labelRef.current;
    let hovered: THREE.Mesh | undefined;
    let lift = 0;
    const clearHover = () => {
      hovered = undefined;
      lift = 0;
      canvas.style.cursor = "";
      if (label) label.hidden = true;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const mesh = pick(e);
      if (!mesh || !label) { clearHover(); return; }
      if (mesh !== hovered) {
        lift = 0;
        hovered = mesh;
        canvas.style.cursor = "pointer";
        label.textContent = mesh.userData.work;
        label.hidden = false;
      }
      label.style.left = Math.min(e.clientX + 16, innerWidth - label.offsetWidth - 10) + "px";
      label.style.top = Math.max(8, e.clientY - label.offsetHeight - 14) + "px";
    };
    const onClick = (e: MouseEvent) => {
      const mesh = pick(e);
      clearHover();
      if (!mesh) return;
      if (still.matches) { location.href = mesh.userData.href || "/works/"; return; }
      flying = { mesh, href: mesh.userData.href || "/works/", t0: performance.now(), from: mesh.position.clone() };
    };
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", clearHover);
    window.addEventListener("scroll", clearHover, { passive: true });
    window.addEventListener("blur", clearHover);

    /* ── 毎フレーム ────────────────────────────── */
    const q = new THREE.Quaternion();
    let done = 0;              /* commit 済みの手数 */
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
      const t = ease(clamp01((p - HOLD) / (1 - HOLD)));

      /* いま回っている層 */
      const move = MOVES[idx] ?? null;
      applyPartial(pieces, still.matches ? null : move, (t * Math.PI) / 2);

      /* 全体の向き・位置・大きさ。層と同じ t で動かす。
         別々の進み方にすると、層が揃ったあとも全体が回り続けて落ち着かない。 */
      const a = STOPS[Math.min(idx, STOPS.length - 1)];
      const b = STOPS[Math.min(idx + 1, STOPS.length - 1)];
      const f = still.matches ? (p > 0.5 ? 1 : 0) : t;
      q.copy(a.quat).slerp(b.quat, f);
      group.quaternion.copy(q);
      const s = a.scale + (b.scale - a.scale) * f;
      group.scale.setScalar(s);
      /* 横のずれ。**狭い画面では弱める。**
         offX は広い画面の構図（文字が片側、キューブが反対側）で決めてある。
         900px 未満では文字が幅いっぱいになり、キューブは後ろに回るので、
         同じだけ寄せると画面の外に半分出て、切れた塊に見える
         （2026-12-05、問い合わせの面で確認した）。 */
      const lean = innerWidth < 900 ? 0.4 : 1;
      const want = (a.offX + (b.offX - a.offX) * f) * visibleWidth() * lean;
      /* **寄せ幅はここで必ず丸める。**STOPS の offX は広い画面（1440）で測って
         決めた値で、狭い画面ではそのままだと端で切れる。
         0.07 は「見える幅の半分」に対する割合なので、画面の両端に 3.5% ずつ残る
         （1024px で 36px、1440px で 50px）。3% だと 1024px で 15px しか残らず、
         切れてはいないが端に貼り付いて見えた。 */
      group.position.x = clampX(want, 0.07);

      /* 実績の面に近づいている間だけ札を貼る。離れたら剥がす。
         貼る相手は「いま上にいる9個」なので、層が回るたびに貼り直す。 */
      /* いま見た目がどの停留所にいるか。層の回りきり具合 `t` を足して小数で持つ。 */
      const at = idx + t;
      if (at >= WORKS_AT - 1) warm();
      /* **貼るのは実績の面が正面を向いている間だけ。**
         前は手前の節（03 ABOUT）からも貼っていたが、ABOUT の向き
         （facing(0,0) ＋ 上から見下ろす傾き）では**上の面が少し見える**ので、
         共創の考え方を読んでいる横で実績の画像が覗いていた
         （2026-12-08 今井さんの指摘）。
         画像の読み込みは `warm()` が1節前から先にやっているので、
         1節前から貼らなくても待ち時間は出ない。 */
      if (at >= WORKS_AT && at < WORKS_AT + 1) stick(done); else unstick();
      // applyPartial が毎フレーム復元する座標に、外向きの変位だけを加える。
      if (hovered && !still.matches) {
        lift = Math.min(1, lift + (now - last) / 155);
        hovered.position.y += 0.23 * ease(lift);
      }
      fade(now - last);
      upright(group.quaternion);
      last = now;

      /* 押されたピースが手前へ出て、画面いっぱいになったら移る */
      if (flying) {
        const raw = Math.min(1, (performance.now() - flying.t0) / FLY_MS);
        const t = ease(raw);
        const target = group.worldToLocal(camera.position.clone().setZ(camera.position.z - 1.6));
        flying.mesh.position.lerpVectors(flying.from, target, t);
        flying.mesh.scale.setScalar(1 + t * 5);
        if (raw >= 1) {
          const href = flying.href;
          resetFlight();
          location.assign(href);
        }
      }

      renderer.render(scene, camera);
    };

    const onResize = () => { clearHover(); fit(); measure(); };
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      resetFlight();
      onResize();
      last = performance.now();
      cancelAnimationFrame(raf);
      tick();
    };
    window.addEventListener("pagehide", resetFlight);
    window.addEventListener("pageshow", onPageShow);
    measure();
    fit();
    tick();

    addEventListener("resize", onResize, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pagehide", resetFlight);
      window.removeEventListener("pageshow", onPageShow);
      removeEventListener("resize", onResize);
      ro.disconnect();
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", clearHover);
      window.removeEventListener("scroll", clearHover);
      window.removeEventListener("blur", clearHover);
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
