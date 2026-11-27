/* 型紙のシーン — 「彫り抜いた先に、残るもの。」
 *
 * 一枚の板があり、スクロールすると彫り抜かれる部分が外れていき、
 * 残った構造だけが見える。切断面だけが金で光る。
 *
 * 置き方の約束:
 *   - 文章・料金・導線は HTML 側が持つ。ここは意味を補助する飾り。
 *   - canvas は aria-hidden。読み上げには出さない。
 *   - 動きを減らす設定のときは、動かさず1枚だけ描く。
 *   - WebGL が使えないときは何も描かない。ページはそのまま読める。
 *   - 画面に入っていないとき、タブが裏のときは描画を止める。
 */

import * as THREE from '/assets/three.module.min.js';

const stage = document.getElementById('stage');
const canvas = document.getElementById('katagami');
const range = document.getElementById('story-range');
const first = document.getElementById('top');
const last = document.getElementById('creed');
if (!stage || !canvas || !range || !first || !last) throw new Error('story: 置き場所がない');

const reduce = matchMedia('(prefers-reduced-motion: reduce)');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
} catch (e) {
  stage.remove();
  throw e;
}
renderer.setClearAlpha(0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

/* ---------------------------------------------- 型紙の形

   板は「残る構造」。穴を埋めていた部品は別のメッシュにして、
   あとで外れていく。実行時に重い演算はしない。 */

const COLS = 9;
const ROWS = 6;
const CELL = 0.30;      // 升目の間隔
const MOTIF = 0.175;    // 彫り抜く文様の大きさ
const BOARD_W = COLS * CELL + CELL;
const BOARD_H = ROWS * CELL + CELL;
const DEPTH = 0.045;

/* 角を丸めた菱形。伊勢型紙の小紋を思わせる、素直な形 */
function motifPath(cx, cy, r) {
  const p = new THREE.Path();
  const k = r * 0.42;
  p.moveTo(cx, cy + r);
  p.bezierCurveTo(cx + k, cy + r, cx + r, cy + k, cx + r, cy);
  p.bezierCurveTo(cx + r, cy - k, cx + k, cy - r, cx, cy - r);
  p.bezierCurveTo(cx - k, cy - r, cx - r, cy - k, cx - r, cy);
  p.bezierCurveTo(cx - r, cy + k, cx - k, cy + r, cx, cy + r);
  return p;
}

const cells = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const x = (c - (COLS - 1) / 2) * CELL;
    const y = (r - (ROWS - 1) / 2) * CELL;
    /* 一列ごとに半分ずらす。機械の繰り返しに見えるように */
    cells.push({ x: x + (r % 2 ? CELL / 2 : 0), y: y, col: c, row: r });
  }
}

const boardShape = new THREE.Shape();
boardShape.moveTo(-BOARD_W / 2, -BOARD_H / 2);
boardShape.lineTo(BOARD_W / 2, -BOARD_H / 2);
boardShape.lineTo(BOARD_W / 2, BOARD_H / 2);
boardShape.lineTo(-BOARD_W / 2, BOARD_H / 2);
boardShape.closePath();
for (const cell of cells) boardShape.holes.push(motifPath(cell.x, cell.y, MOTIF));

const extrude = { depth: DEPTH, bevelEnabled: false, curveSegments: 10 };

const PAPER = new THREE.MeshStandardMaterial({
  color: 0x20252F, roughness: 0.92, metalness: 0.04,
});
/* 彫り抜かれる側は、わずかに沈めて色も落とす。そうしないと一枚板に見える */
const PLUG = new THREE.MeshStandardMaterial({
  color: 0x12161D, roughness: 0.95, metalness: 0.02,
});
const CUT = new THREE.MeshStandardMaterial({
  color: 0xD9B45B, roughness: 0.38, metalness: 0.55,
  emissive: 0xD9B45B, emissiveIntensity: 0.12,
});

/* ExtrudeGeometry は 0=おもて／うら、1=切断面。金は切断面だけに使う */
const board = new THREE.Mesh(new THREE.ExtrudeGeometry(boardShape, extrude), [PAPER, CUT]);
board.position.z = -DEPTH / 2;

/* 彫り抜かれる部品。全部同じ形なので1つの形を並べる */
const plugShape = new THREE.Shape();
plugShape.curves = motifPath(0, 0, MOTIF).curves;
const plugs = new THREE.InstancedMesh(
  new THREE.ExtrudeGeometry(plugShape, extrude), PLUG, cells.length
);
plugs.position.z = -DEPTH / 2;
plugs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

const sheet = new THREE.Group();
sheet.add(board, plugs);
scene.add(sheet);

scene.add(new THREE.AmbientLight(0xC9D4E8, 0.55));
const key = new THREE.DirectionalLight(0xFFF4DA, 2.1);
key.position.set(2.4, 3.0, 3.2);
scene.add(key);
const rim = new THREE.DirectionalLight(0x8E9CB8, 0.9);
rim.position.set(-3.0, -1.4, -2.0);
scene.add(rim);

/* ---------------------------------------------- 章ごとの状態

   仕様書 3d-spec.md のストーリーボードに合わせてある。
     0.00–0.12 原点        一枚の型紙
     0.12–0.25 機械化      近づいて、同じ形の繰り返しを見せる
     0.25–0.38 彫る        彫り抜かれる部品が外れる
     0.38–0.52 記録        外れた部品は消えず、脇に留まる（終えた事業）
     0.52–0.76 三つ        残った構造を横に辿る
     0.76–0.88 全体        引いて、残った文様の全体を見せる
     0.88–1.00 静止        止めて、相談の導線へ渡す */

const m4 = new THREE.Matrix4();
const q = new THREE.Quaternion();
const v3 = new THREE.Vector3();
const one = new THREE.Vector3(1, 1, 1);
const axis = new THREE.Vector3(0.3, 1, 0.2).normalize();

function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
function span(p, a, b) { return ease((p - a) / (b - a)); }
function mix(a, b, t) { return a + (b - a) * t; }

/* 外れた部品の置き場。左下に、記録として積む */
const REC_COLS = 9;
for (let i = 0; i < cells.length; i++) {
  cells[i].rx = -BOARD_W * 0.58 + (i % REC_COLS) * 0.075;
  cells[i].ry = -BOARD_H * 0.52 + Math.floor(i / REC_COLS) * 0.075;
  cells[i].rz = 0.75;
}

function apply(p) {
  const origin = span(p, 0.00, 0.12);
  const near = span(p, 0.12, 0.25);
  const cut = span(p, 0.25, 0.38);
  const rec = span(p, 0.38, 0.52);
  const three = span(p, 0.52, 0.76);
  const whole = span(p, 0.76, 0.88);

  const z = mix(7.0, 6.2, origin) - near * 3.0 + cut * 0.5 + rec * 0.4 + whole * 3.6;
  /* 「三つ」の章だけ、残った構造を左から右へ辿る */
  const panX = Math.sin(three * Math.PI - Math.PI / 2) * 0.95 * (1 - whole);
  camera.position.set(panX + mix(0.35, 0.0, near), mix(-0.2, 0.06, near), z);
  camera.lookAt(panX * 0.45, 0, 0);

  sheet.rotation.x = mix(-0.38, -0.10, near) + whole * 0.10;
  sheet.rotation.y = mix(0.46, 0.14, near) - three * 0.10 + whole * 0.06;
  sheet.rotation.z = mix(0.06, 0.0, origin);

  CUT.emissiveIntensity = 0.10 + cut * 0.45 + three * 0.25;

  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    /* 外側の列から順に外れる。ばらばらに飛ばさず、順番に外す */
    const order = (cell.col / (COLS - 1)) * 0.55 + (cell.row % 2) * 0.1;
    const t = ease((cut - order * 0.45) / 0.55);
    const x = mix(cell.x, cell.rx, rec);
    const y = mix(cell.y, cell.ry, rec);
    const zz = mix(mix(-0.014, -1.3 - cell.row * 0.10, t), cell.rz, rec);
    m4.compose(v3.set(x, y, zz), q.setFromAxisAngle(axis, t * 1.4 - rec * 1.1), one);
    plugs.setMatrixAt(i, m4);
  }
  plugs.instanceMatrix.needsUpdate = true;
}

/* ---------------------------------------------- 画面に合わせる */

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.25 : 1.5));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  /* 狭い画面では板が切れるので引く */
  camera.fov = innerWidth < 760 ? 52 : 38;
  camera.updateProjectionMatrix();
}

function progress() {
  const top = first.getBoundingClientRect().top + scrollY;
  const bottom = last.getBoundingClientRect().bottom + scrollY;
  const total = bottom - top - innerHeight;
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, (scrollY + innerHeight * 0.1 - top) / total));
}

/* ---------------------------------------------- 描くかどうか */

let onScreen = false, running = false, raf = 0;

function frame() {
  raf = 0;
  apply(progress());
  renderer.render(scene, camera);
  if (running) raf = requestAnimationFrame(frame);
}

function start() {
  if (running || reduce.matches) return;
  running = true;
  if (!raf) raf = requestAnimationFrame(frame);
}
function stop() {
  running = false;
  if (raf) { cancelAnimationFrame(raf); raf = 0; }
}
function once() {           /* 動かさずに1枚だけ */
  resize();
  apply(reduce.matches ? 0.5 : progress());
  renderer.render(scene, camera);
}

new IntersectionObserver(function (entries) {
  onScreen = entries[0].isIntersecting;
  stage.classList.toggle('is-on', onScreen);
  if (onScreen && !document.hidden) start(); else stop();
}, { rootMargin: '140px' }).observe(range);

document.addEventListener('visibilitychange', function () {
  if (document.hidden || !onScreen) stop(); else start();
});

addEventListener('resize', function () { resize(); if (!running) once(); }, { passive: true });

reduce.addEventListener('change', function () {
  if (reduce.matches) { stop(); once(); } else if (onScreen) start();
});

resize();
once();
