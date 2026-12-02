/* Ligula Cube の骨組み。
 *
 * 3×3×3 の27個。中央の1つは見えないので描かない（要件 §11.2）。
 * ピースは「独立した可能性」なので、素材を一様にしない。
 * 位置は整数のグリッドで持ち、見た目の間隔は SPACING で開ける。 */

export type Grid = readonly [number, number, number];

/** 素材。それぞれ違う存在を象徴する（人材・技術・企業・地域・アイデア…） */
export type Finish = "ceramic" | "metal" | "light";

export interface Piece {
  id: string;
  grid: Grid;
  finish: Finish;
  /** 自分のグリッド方向へどれだけ押し出すか。0 で面一。
   *  これが無いと、線を彫った一個の塊に見えて「組み合わせ」にならない */
  out: number;
}

/** ピースの間隔。1.0 だと一枚岩に見える。隙間が精密さを出す */
export const SPACING = 1.082;

/** 面取りの半径。小さいと稜線に光が乗らず、大きいと丸い玩具になる */
export const CHAMFER = 0.036;

const key = (g: Grid) => g.join(",");

/* 素材の散らし方。無作為ではなく、決めて置く。
   多くはセラミック（コーポレートカラー）で、全体の色を決める。 */
const METAL: Grid[] = [
  [1, 1, -1], [-1, 0, 1], [0, -1, -1], [1, -1, 0], [-1, 1, 0],
];
const LIGHT: Grid[] = [
  [0, 1, 1], [1, -1, 0],
];

/* 押し出すピース。少数にする。全部ずらすとただの散らかった塊になる。
   ここで決めているのは「まだ動いている途中」という状態そのもの。 */
const OUT = new Map<string, number>([
  ["0,1,1", 0.26],    /* 手前上。いちばん目につく位置の1個だけ大きく出す */
  ["1,-1,0", 0.12],
  ["-1,1,0", 0.07],
]);

const inList = (list: Grid[], g: Grid) => list.some((m) => key(m) === key(g));

export function buildPieces(): Piece[] {
  const out: Piece[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const g: Grid = [x, y, z];
        if (x === 0 && y === 0 && z === 0) continue;   /* 中央は見えない */
        const id = key(g);
        out.push({
          id,
          grid: g,
          finish: inList(METAL, g) ? "metal" : inList(LIGHT, g) ? "light" : "ceramic",
          out: OUT.get(id) ?? 0,
        });
      }
    }
  }
  return out;
}

/* ピースが象徴するもの（要件 §2）。ちょうど9つなので、
   手前の面（z = 1）の3×3にそのまま割り当てる。
   画面の格子とキューブの面が1対1で対応するので、
   どの言葉がどのピースなのかを指し示せる。 */
export interface Meaning { id: string; ja: string; en: string }

export const MEANINGS: readonly Meaning[] = [
  { id: "-1,1,1",  ja: "人材",      en: "People" },
  { id: "0,1,1",   ja: "技術",      en: "Technology" },
  { id: "1,1,1",   ja: "企業・事業", en: "Business" },
  { id: "-1,0,1",  ja: "地域",      en: "Region" },
  { id: "0,0,1",   ja: "アイデア",   en: "Ideas" },
  { id: "1,0,1",   ja: "経験",      en: "Experience" },
  { id: "-1,-1,1", ja: "資本",      en: "Capital" },
  { id: "0,-1,1",  ja: "文化",      en: "Culture" },
  { id: "1,-1,1",  ja: "可能性",    en: "Possibility" },
];
