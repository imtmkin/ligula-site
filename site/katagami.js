/* 型紙のシーン。
 *
 * 一枚の薄い紙に麻の葉を彫り抜き、奥の壁(#606f8c)を照らして
 * 穴から光を抜かせる。型紙は光にかざして見るものなので、そこが要。
 *
 * 置き方の約束:
 *   - 文章・料金・導線は HTML が持つ。ここは意味を補助する画。
 *   - canvas は aria-hidden。読み上げには出さない。
 *   - 動きを減らす設定のときは、動かさず1枚だけ描く。
 *   - WebGL が無いときは何も描かない。ページはそのまま読める。
 */

import * as THREE from '/assets/three.module.min.js';

export const BLUE = 0x606f8c;   /* コーポレートカラー。地の色として使う */
export const BONE = 0xC7C3B9;   /* 紙。青に対して温かい側に置く */

/* ---------------- 文様を描く(麻の葉)
   伊勢型紙の小紋は「線が彫り抜かれている」。
   線を黒(=穴)、地を白(=残る紙)で描き、alphaMap にする。 */
export function asanoha(px, repeats, lw, margin) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, px, px);

  const m = px * (margin === undefined ? 0.030 : margin);  /* 彫らずに残す縁 */
  g.save();
  g.beginPath(); g.rect(m, m, px - m * 2, px - m * 2); g.clip();

  const c = px / repeats;
  const h = c * Math.sqrt(3) / 2;
  g.strokeStyle = '#000';
  g.lineWidth = lw;
  g.lineCap = 'round';

  const P = (i, j) => [i * c + (j & 1 ? c / 2 : 0), j * h];

  function tri(a, b, cc) {
    g.beginPath();
    g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(cc[0], cc[1]); g.closePath();
    g.stroke();
    const gx = (a[0] + b[0] + cc[0]) / 3, gy = (a[1] + b[1] + cc[1]) / 3;
    g.beginPath();
    for (const v of [a, b, cc]) { g.moveTo(gx, gy); g.lineTo(v[0], v[1]); }
    g.stroke();
  }

  const rows = Math.ceil(px / h) + 2, cols = repeats + 2;
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      if (j % 2 === 0) {
        tri(P(i, j), P(i + 1, j), P(i, j + 1));
        tri(P(i, j + 1), P(i + 1, j + 1), P(i + 1, j));
      } else {
        tri(P(i, j), P(i + 1, j), P(i + 1, j + 1));
        tri(P(i, j + 1), P(i + 1, j + 1), P(i, j));
      }
    }
  }
  g.restore();
  return cv;
}

/* 紙と壁の繊維。ざらつきが無いと樹脂板に見える */
export function fibre(px) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d');
  g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, px, px);
  for (let n = 0; n < px * 9; n++) {
    const x = Math.random() * px, y = Math.random() * px;
    const len = 6 + Math.random() * 54;
    const a = (Math.random() - 0.5) * 0.5;
    g.strokeStyle = 'rgba(' + (Math.random() < 0.5 ? '255,255,255' : '40,40,40') + ','
      + (0.02 + Math.random() * 0.07) + ')';
    g.lineWidth = 0.6 + Math.random() * 1.6;
    g.beginPath(); g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  return cv;
}

export function build(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090b0f);
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 80);

  /* 奥の壁。この面がコーポレートカラーの地になる */
  const wallTex = new THREE.CanvasTexture(fibre(1024));
  wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
  wallTex.repeat.set(7, 7);
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 26),
    new THREE.MeshStandardMaterial({
      color: BLUE, roughness: 0.99, metalness: 0, roughnessMap: wallTex,
      /* 地の色を画面に出す。灯りだけに任せると右半分が黒くなる */
      emissive: BLUE, emissiveIntensity: 0.20,
    })
  );
  wall.position.z = -4.0;
  scene.add(wall);

  /* 型紙。正面から撮らない。斜めに置いて奥へ圧縮させる */
  const SW = 4.0, SH = 2.7;
  const geo = new THREE.PlaneGeometry(SW, SH, 240, 164);
  {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, Math.sin(x * 0.9 + 0.4) * 0.055
             + Math.cos(y * 1.5 - 0.8) * 0.026
             + Math.sin(x * 2.6 + y * 2.1) * 0.008);
    }
    geo.computeVertexNormals();
  }

  const cut = new THREE.CanvasTexture(asanoha(2048, 26, 8));
  cut.anisotropy = renderer.capabilities.getMaxAnisotropy();
  cut.colorSpace = THREE.NoColorSpace;

  const paperTex = new THREE.CanvasTexture(fibre(1024));
  paperTex.wrapS = paperTex.wrapT = THREE.RepeatWrapping;
  paperTex.repeat.set(5, 4);

  const paper = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    color: BONE, roughness: 0.95, metalness: 0,
    roughnessMap: paperTex, alphaMap: cut, alphaTest: 0.5,
    side: THREE.DoubleSide,
  }));
  paper.rotation.set(-0.02, 0.98, -0.015);
  paper.position.set(-0.85, -0.60, -1.10);
  scene.add(paper);

  /* 光は二灯。芯は型紙の裏に隠す。壁に円が出るとスポットライトに見える */
  const back = new THREE.SpotLight(0xAFC4E8, 40, 0, 0.80, 1.0, 2);
  back.position.set(-1.45, 0.05, -2.20);
  back.target.position.set(-0.85, -0.70, -4.00);
  scene.add(back, back.target);

  const rake = new THREE.SpotLight(0xF4F3F0, 86, 0, 0.76, 0.95, 2);
  rake.position.set(-0.80, 3.60, 3.00);
  rake.target.position.set(-0.95, -0.70, -1.30);
  scene.add(rake, rake.target);

  scene.add(new THREE.AmbientLight(0x1A2435, 0.62));

  return { renderer, scene, camera, paper, wall, back, rake };
}
