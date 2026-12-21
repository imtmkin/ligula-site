/* キューブの6面に、1面1枚ずつ実物の画面を載せる。2026-12-22 作成。

   1枚の画像を9つに切り分け、面の9個のピースに1切れずつ貼る。
   切れ端はピースの子にするので、層が回れば画面もいっしょに割れて動く。
   画像は明かりで色が変わらないよう、ほぼ自分の色で光らせる。 */

import * as THREE from "three";
import type { Piece } from "./modularCube";

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/* 面の向き・画像の右・画像の上。番号は content/projects.ts の FACES の順。
   最初の3つを、となり合って同時に見える面に置く。 */
const SIDES: ReadonlyArray<readonly [THREE.Vector3, THREE.Vector3, THREE.Vector3]> = [
  [v(0, 0, 1), v(1, 0, 0), v(0, 1, 0)],
  [v(1, 0, 0), v(0, 0, -1), v(0, 1, 0)],
  [v(0, 1, 0), v(1, 0, 0), v(0, 0, -1)],
  [v(0, 0, -1), v(-1, 0, 0), v(0, 1, 0)],
  [v(-1, 0, 0), v(0, 0, 1), v(0, 1, 0)],
  [v(0, -1, 0), v(1, 0, 0), v(0, 0, 1)],
];

const basis = (i: number) => {
  const [n, right, up] = SIDES[i];
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, n));
};

/* 正面を主役にしつつ、横と上の面も見える傾き。 */
const TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.34, -0.58, 0));
const POSES = SIDES.map((_, i) => TILT.clone().multiply(basis(i).invert()));

/** i 番の面を正面に向ける、キューブ全体の向き。返り値は書き換えないこと。 */
export const facePose = (i: number): THREE.Quaternion => POSES[i].clone();

/** キューブの表面の1点が、何番の面にあるか。 */
export function faceAt(point: THREE.Vector3): number {
  const depth = SIDES.map(([n]) => n.dot(point));
  return depth.indexOf(Math.max(...depth));
}

/* 1切れの形。ピースの平らな部分に収まる角丸の正方形。 */
const HALF = 0.437;
function tileShape() {
  const s = HALF, r = 0.06;
  const p = new THREE.Shape();
  p.moveTo(-s + r, -s);
  p.lineTo(s - r, -s); p.quadraticCurveTo(s, -s, s, -s + r);
  p.lineTo(s, s - r); p.quadraticCurveTo(s, s, s - r, s);
  p.lineTo(-s + r, s); p.quadraticCurveTo(-s, s, -s, s - r);
  p.lineTo(-s, -s + r); p.quadraticCurveTo(-s, -s, -s + r, -s);
  return p;
}

/** いまのピースの並びに、画像を貼る。`textures` は面の番号順。 */
export function buildPhotoFaces(pieces: Piece[], textures: THREE.Texture[]) {
  const shape = tileShape();
  const tiles: THREE.Mesh[] = [];
  const mats = textures.map((map) => new THREE.MeshPhysicalMaterial({
    color: 0x2c2c2c, map, roughness: 0.42, metalness: 0,
    emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.86,
    transparent: true, opacity: 0, toneMapped: false,
  }));

  for (const p of pieces) {
    const inv = p.baseQuat.clone().invert();
    mats.forEach((mat, i) => {
      const [n, right, up] = SIDES[i];
      if (Math.round(p.c.dot(n)) !== 1) return;
      const geo = new THREE.ShapeGeometry(shape, 5);
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      for (let k = 0; k < pos.count; k++) {
        /* 隙間のぶんを捨てず、ちょうど3分の1ずつ載せる。捨てると画面の文字が欠ける。 */
        const cut = (d: THREE.Vector3, at: number) => (p.c.dot(d) + 1.5 + at / (HALF * 2)) / 3;
        uv.setXY(k, cut(right, pos.getX(k)), cut(up, pos.getY(k)));
      }
      const tile = new THREE.Mesh(geo, mat);
      /* 面の向きはキューブ全体で決まり、ピースは回った分だけ向きが違う。その分を戻す。 */
      tile.quaternion.copy(inv).multiply(basis(i));
      tile.position.copy(n).multiplyScalar(0.474).applyQuaternion(inv);
      tile.visible = false;
      p.mesh.add(tile);
      tiles.push(tile);
    });
  }

  return {
    show(k: number) {
      for (const m of mats) m.opacity = k;
      for (const t of tiles) t.visible = k > 0;
    },
    dispose() {
      for (const t of tiles) { t.removeFromParent(); t.geometry.dispose(); }
      for (const m of mats) m.dispose();
    },
  };
}
