/* キューブがばらけ、渦を描いて回り、最後に噛み合う動き。2026-12-22 作成。

   0〜0.26   外へはじける
   〜0.74    層ごとに逆向きに回りながら、ピース自身も1回転する
   0.74〜    回転が先に止まり、向きの揃ったピースが少し浮いて並ぶ
   〜0.97    下の層から順に、すっと差し込まれて閉じる

   回る量は必ず360度の整数倍にする。だから計算の誤差に頼らず、元の座席に戻る。 */

import * as THREE from "three";
import type { Piece } from "./modularCube";

/* 狭い画面は短く、広がりも抑える。キューブのすぐ下に文字があるので、重ねない。 */
export const BURST = {
  wide: { ms: 2300, spread: 1 },
  narrow: { ms: 1700, spread: 0.68 },
} as const;
/** ここまでなら、途中で行き先の面を変えても動きが破れない */
export const TURN_END = 0.72;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const part = (u: number, from: number, to: number) => smooth(clamp01((u - from) / (to - from)));

const UP = new THREE.Vector3(0, 1, 0);
const orbit = new THREE.Quaternion();
const spin = new THREE.Quaternion();
const axis = new THREE.Vector3();
const TAU = Math.PI * 2;

/** 全体の縮み。広がった分だけ引き、閉じる瞬間にわずかに締まる。 */
export const burstScale = (u: number, w: number) => {
  const open = part(u, 0, 0.26) * (1 - part(u, 0.62, 0.9));
  const click = Math.sin(clamp01((u - 0.93) / 0.07) * Math.PI) * 0.022;
  return 1 - (open * 0.3 + click) * w;
};

/** applyPartial のあとに重ねる。`w` は効き具合（節を離れるときに 0 へ）。 */
export function applyBurst(pieces: Piece[], u: number, w: number, spread: number) {
  pieces.forEach((p, i) => {
    const { mesh, c } = p;
    if (u <= 0 || u >= 1 || w <= 0) { mesh.scale.setScalar(1); return; }

    /* ピースごとに少しずつずらす。揃いすぎると一枚の板に見える。 */
    const late = ((i * 7) % 27) / 27;
    const out = part(u, late * 0.05, 0.26);
    const near = part(u, 0.5, 0.75);
    const shut = part(u, 0.77 + (c.y + 1) * 0.04, 0.89 + (c.y + 1) * 0.04);
    const gap = (out * (1 - near) * (0.66 + late * 0.36) * spread + near * 0.26) * (1 - shut) * w;

    const turn = part(u, 0.04, 0.74) * w;
    const dir = c.y === 0 ? -1 : 1;
    orbit.setFromAxisAngle(UP, turn * TAU * dir * (c.y === 1 ? 2 : 1));
    axis.set(((i * 5) % 7) - 3, ((i * 3) % 5) - 2, ((i * 11) % 9) - 4.5).normalize();
    spin.setFromAxisAngle(axis, part(u, 0.06, 0.73) * w * TAU * (i % 2 ? 1 : -1));

    mesh.position.multiplyScalar(1 + gap).applyQuaternion(orbit);
    mesh.quaternion.premultiply(spin).premultiply(orbit);
    mesh.scale.setScalar(1 - out * (1 - near) * 0.16 * w);
  });
}
