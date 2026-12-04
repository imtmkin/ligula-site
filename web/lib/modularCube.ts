/* 3×3×3 のモジュラーキューブ。2026-12-05 作成。
   指示書（緊急修正版）§2「Webサイトそのものをキューブにする」の中身。

   ── ここが前のキューブと違うところ ──────────────────────
   前の `cubeScene.ts` は、26個の箱を散らして漂わせる「背景の絵」だった。
   こちらは**立体パズルとして成立している**。
   27個のピースが格子の座席を持ち、層ごとに90度回り、回ったあと座席が入れ替わる。
   だから回し続けても形が崩れないし、スクロールを戻せば元に戻る。

   ── 座席と向きの持ち方 ────────────────────────────
   ピースは (x, y, z) の整数（-1, 0, 1）で「いまどの座席にいるか」を持つ。
   見た目の位置と向きは、その座席から作った `basePos` / `baseQuat` が正。
   回転の途中だけ、base に「軸まわりの部分回転」を掛けたものを描く。
   90度まで回りきったら base 自体を書き換えて座席を更新する（commit）。
   戻すときは逆向きに commit する。これで行き来しても状態が壊れない。

   ── 面の札（実績の画像）─────────────────────────────
   箱の材質は6面ぶんの配列で持つ。順番は Three.js の決まりで
   [+X, -X, +Y, -Y, +Z, -Z]。
   ピースが回れば札もいっしょに回る。本物のキューブの貼り紙と同じ。
   どの面が外を向いているかは、そのときのピースの向きから計算する。 */

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Axis = "x" | "y" | "z";
export type Move = { axis: Axis; layer: -1 | 0 | 1; dir: 1 | -1 };

export type Piece = {
  mesh: THREE.Mesh;
  /** いまの座席 */
  c: THREE.Vector3;
  basePos: THREE.Vector3;
  baseQuat: THREE.Quaternion;
  /** 6面の材質。札を貼るときに差し替える */
  mats: THREE.MeshPhysicalMaterial[];
};

export type CubeScene = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  group: THREE.Group;
  pieces: Piece[];
  dispose: () => void;
};

/* ピースの大きさ。隙間は 0.06。隙間が無いと1つの塊に見えて、
   層が回ったことが分からない。空けすぎると工業製品に見えなくなる。 */
const SIZE = 0.94;
const STEP = 1.0;

const AX: Record<Axis, THREE.Vector3> = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};

/* ── 4つの質感（指示書 §9）──────────────────────────
   本物の透過（transmission）は使っていない。
   27個のうち何個かを透かすと、重なりの前後関係が毎フレーム入れ替わって
   ちらつく。透かす代わりに、明るい青白・粗い面・弱い clearcoat で
   「磨りガラスの表面」を作っている。遠目には同じに見える。 */
type Finish = "ceramic" | "frosted" | "aluminium" | "white";

function makeMaterial(f: Finish): THREE.MeshPhysicalMaterial {
  switch (f) {
    case "ceramic":
      return new THREE.MeshPhysicalMaterial({
        color: 0x606f8c, roughness: 0.38, metalness: 0.08,
        clearcoat: 0.5, clearcoatRoughness: 0.35,
      });
    case "frosted":
      return new THREE.MeshPhysicalMaterial({
        color: 0xc9d2e0, roughness: 0.86, metalness: 0.0,
        clearcoat: 0.22, clearcoatRoughness: 0.75,
      });
    case "aluminium":
      return new THREE.MeshPhysicalMaterial({
        color: 0xc2c7ce, roughness: 0.28, metalness: 1.0,
      });
    case "white":
      return new THREE.MeshPhysicalMaterial({
        color: 0xefeee9, roughness: 0.95, metalness: 0.0,
      });
  }
}

/* どの座席にどの質感を置くか。
   **市松に混ぜない。**白と青を交互に置くと、おもちゃのパズルに見える。
   地はスレートの陶器で統一し、そこに少しだけ別の素材を差す。
   建築の模型と同じ考え方で、素材は3割以下に抑える。

     角（8個）     … アルミ。立体の稜線が光って、形が分かる
     面の中心（6個）… 磨りガラス。面の真ん中に明るい点が1つずつ入る
     上の面の辺2つ … 白。光が当たる側だけ明るくする
     残り           … スレートの陶器 */
function finishFor(x: number, y: number, z: number): Finish {
  const n = Math.abs(x) + Math.abs(y) + Math.abs(z);
  if (n === 3) return "aluminium";                 /* 角 */
  if (n === 1) return "frosted";                   /* 各面の中心 */
  if (y === 1 && (x === 1 || z === 1)) return "white";
  return "ceramic";
}

/* 映り込みの素。金属と陶器は、映すものが無いと平らな色になる。
   画像を読みに行かずに、空と床だけの簡単な環境を作って映す。 */
function makeEnv(renderer: THREE.WebGLRenderer): THREE.Texture | null {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 256;
  const g = c.getContext("2d");
  if (!g) return null;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.00, "#f4f6fa");   /* 真上。白い天井 */
  grad.addColorStop(0.34, "#cdd6e4");
  grad.addColorStop(0.50, "#8c9ab2");   /* 地平 */
  grad.addColorStop(0.62, "#39404f");
  grad.addColorStop(1.00, "#171d29");   /* 真下。暗い床 */
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 256);
  /* 天井の光の帯。これがあると金属に細い白線が走って、磨いた面に見える */
  g.fillStyle = "#ffffff";
  g.fillRect(0, 18, 64, 26);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose();
  tex.dispose();
  return env;
}

export function buildModularCube(canvas: HTMLCanvasElement): CubeScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, antialias: true, alpha: true, powerPreference: "high-performance",
    });
  } catch {
    return null;            /* WebGL が無い端末。文章だけで成立させる */
  }
  if (!renderer.getContext()) return null;

  renderer.setClearAlpha(0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const env = makeEnv(renderer);
  if (env) { scene.environment = env; scene.environmentIntensity = 0.9; }
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  /* 明かり。環境マップを読み込むと最初の1枚が出るまで待たされるので、
     光源だけで作る。斜め上の主光、反対側の弱い補助、床からの返し。 */
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(4.2, 6.5, 5.4);
  const fill = new THREE.DirectionalLight(0xbfd0e8, 0.85);
  fill.position.set(-5.5, 1.2, 3.0);
  const rim = new THREE.DirectionalLight(0x8fa5c8, 1.15);
  rim.position.set(-2.0, -3.4, -5.0);
  const hemi = new THREE.HemisphereLight(0xdfe7f2, 0x2a3040, 0.35);
  scene.add(key, fill, rim, hemi);

  const group = new THREE.Group();
  scene.add(group);

  /* 角を丸めた箱。角が立っていると安い CG に見える。
     分割は 3 で足りる。上げるとピース27個ぶん効いてくる。 */
  const geo = new RoundedBoxGeometry(SIZE, SIZE, SIZE, 3, 0.085);

  const pieces: Piece[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const base = makeMaterial(finishFor(x, y, z));
        /* 6面ぶん。札を貼る面だけ差し替えられるよう、最初から配列で持つ。
           同じ材質を6回使い回すと1面だけ差し替えられないので、複製する。 */
        const mats = [0, 1, 2, 3, 4, 5].map((i) =>
          i === 0 ? base : (base.clone() as THREE.MeshPhysicalMaterial)
        );
        const mesh = new THREE.Mesh(geo, mats);
        mesh.position.set(x * STEP, y * STEP, z * STEP);
        group.add(mesh);
        pieces.push({
          mesh,
          c: new THREE.Vector3(x, y, z),
          basePos: mesh.position.clone(),
          baseQuat: mesh.quaternion.clone(),
          mats,
        });
      }
    }
  }

  const dispose = () => {
    geo.dispose();
    env?.dispose();
    pieces.forEach((p) => p.mats.forEach((m) => {
      m.map?.dispose();
      m.dispose();
    }));
    renderer.dispose();
  };

  return { renderer, scene, camera, group, pieces, dispose };
}

/* ── 層の回転 ─────────────────────────────────── */

export function layerOf(p: Piece, axis: Axis): number {
  return Math.round(p.c[axis]);
}

/** 回っている途中。base に部分回転を掛けたものを mesh に書く。 */
export function applyPartial(pieces: Piece[], move: Move | null, angle: number) {
  const q = new THREE.Quaternion();
  if (move) q.setFromAxisAngle(AX[move.axis], angle * move.dir);

  for (const p of pieces) {
    if (move && layerOf(p, move.axis) === move.layer) {
      p.mesh.position.copy(p.basePos).applyQuaternion(q);
      p.mesh.quaternion.copy(q).multiply(p.baseQuat);
    } else {
      p.mesh.position.copy(p.basePos);
      p.mesh.quaternion.copy(p.baseQuat);
    }
  }
}

/** 90度まで回りきった。座席と base を書き換える。 */
export function commit(pieces: Piece[], move: Move, back = false) {
  const dir = back ? -move.dir : move.dir;
  const q = new THREE.Quaternion().setFromAxisAngle(AX[move.axis], (Math.PI / 2) * dir);

  for (const p of pieces) {
    if (layerOf(p, move.axis) !== move.layer) continue;
    p.basePos.applyQuaternion(q);
    /* 浮動小数の誤差が積もると座席がずれる。毎回まるめて整数に戻す。 */
    p.basePos.set(
      Math.round(p.basePos.x), Math.round(p.basePos.y), Math.round(p.basePos.z)
    );
    p.c.copy(p.basePos);
    p.baseQuat.premultiply(q);
    p.baseQuat.normalize();
  }
}

/* ── 札を貼る ─────────────────────────────────── */

const FACE_SLOT: ReadonlyArray<{ n: THREE.Vector3; slot: number }> = [
  { n: new THREE.Vector3(1, 0, 0), slot: 0 },
  { n: new THREE.Vector3(-1, 0, 0), slot: 1 },
  { n: new THREE.Vector3(0, 1, 0), slot: 2 },
  { n: new THREE.Vector3(0, -1, 0), slot: 3 },
  { n: new THREE.Vector3(0, 0, 1), slot: 4 },
  { n: new THREE.Vector3(0, 0, -1), slot: 5 },
];

/* 面の「上」。箱の UV の決まりで、札の上がどちらを向くかは面ごとに違う。
   ±Y の面だけ Z 方向、ほかの4面は +Y 方向。
   これを知らずに貼ると、9枚のうち何枚かが90度寝る。 */
const FACE_UP: ReadonlyArray<THREE.Vector3> = [
  new THREE.Vector3(0, 1, 0),   /* +X */
  new THREE.Vector3(0, 1, 0),   /* -X */
  new THREE.Vector3(0, 0, -1),  /* +Y */
  new THREE.Vector3(0, 0, 1),   /* -Y */
  new THREE.Vector3(0, 1, 0),   /* +Z */
  new THREE.Vector3(0, 1, 0),   /* -Z */
];

/** その面の札を立てて見せるのに要る直角の数。`view` は見るときの全体の向き。 */
export function uprightTurns(p: Piece, slot: number, view: THREE.Quaternion): number {
  const up = FACE_UP[slot].clone()
    .applyQuaternion(p.baseQuat)
    .applyQuaternion(view);
  /* 画面の上（+Y）からどれだけ傾いているか。すべて直角なので丸めて整数にする。 */
  const a = Math.atan2(up.x, up.y);
  return ((Math.round(a / (Math.PI / 2)) % 4) + 4) % 4;
}

/** そのピースで、いま world の `dir` を向いている面の番号を返す。 */
export function outwardSlot(p: Piece, dir: THREE.Vector3): number {
  let best = 0;
  let bestDot = -Infinity;
  const v = new THREE.Vector3();
  for (const f of FACE_SLOT) {
    v.copy(f.n).applyQuaternion(p.baseQuat);
    const d = v.dot(dir);
    if (d > bestDot) { bestDot = d; best = f.slot; }
  }
  return best;
}
