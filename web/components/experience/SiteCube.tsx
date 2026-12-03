"use client";

/* サイトを通して1つだけ置くキューブ。
 *
 * 要件 §2「完成させない」と §5 のシーン表に従い、章ごとに状態を変える。
 * 回転＝試行錯誤、分解＝枠を破る、接近＝出会い、増殖＝成長。
 * Canvas はページに1つだけ（要件 §6）。文章は HTML 側にあるので、
 * WebGL が無くても、動きを切っても、ページは成り立つ。
 *
 * スクロールの位置から「いまどの章か」を連続した小数で出し、
 * 前後の章の状態を混ぜる。だから逆スクロールでも破綻しない。 */

import { useEffect, useRef } from "react";
import { buildCubeScene } from "@/lib/cubeScene";

/** 章ごとのキューブの状態。data-scene の値と対応させる。 */
export interface CubeState {
  /** 0=組み上がり 1=ばらばら */
  spread: number;
  scale: number;
  /** 画面にどれだけ出すか。本文の邪魔をさせない章では下げる */
  show: number;
  /** ここまでに何回転したか（累積・ラジアン）。単調に増やす */
  turn: number;
  tilt: number;
  /** ピースが自分で回る量（シーン05） */
  self: number;
  /** 画面のどこに寄せるか。-1 で左、1 で右 */
  shiftX: number;
  shiftY: number;
}

const base: CubeState = {
  spread: 0, scale: 1, show: 1, turn: 0, tilt: -0.26, self: 0, shiftX: 0, shiftY: 0,
};
const s = (o: Partial<CubeState>): CubeState => ({ ...base, ...o });

/* シーン表（要件 §5）。順番は data-scene の昇順。 */
export const SCENES: Record<string, CubeState> = {
  /* 01 浮遊。各層が独立して回る手前の静けさ */
  "01": s({ spread: 0, scale: 1, show: 1, turn: 0, tilt: -0.26 }),
  /* 02 分解。ピースの間をカメラが通る */
  "02": s({ spread: 1, scale: 1.14, show: 0.62, turn: 1.1, tilt: -0.1, shiftX: 0.34 }),
  /* 03 別々の方向から接近し、小さな構造体に */
  "03": s({ spread: 0.08, scale: 0.72, show: 0.3, turn: 2.3, tilt: -0.42, shiftX: 0.42 }),
  /* 04 2つの構造が絡まり、ピースが入れ替わる */
  "04": s({ spread: 0.46, scale: 1.0, show: 0.68, turn: 3.6, tilt: 0.1, shiftX: 0.44 }),
  /* 05 ピースが自ら回り、隣を動かす */
  "05": s({ spread: 0.3, scale: 0.9, show: 0.42, turn: 4.4, tilt: -0.2, self: 1, shiftX: 0.52 }),
  /* 06 つながって網が空間に広がる */
  "06": s({ spread: 0.78, scale: 1.1, show: 0.26, turn: 5.4, tilt: -0.34, shiftX: 0.45 }),
  /* 07 組み上がって稼働する */
  "07": s({ spread: 0.04, scale: 1.0, show: 0.8, turn: 6.9, tilt: -0.22, shiftX: 0.44 }),
  /* 08 エディトリアル。退く */
  "08": s({ spread: 0.2, scale: 0.8, show: 0.22, turn: 7.6, tilt: -0.3, shiftX: 0.48 }),
  /* 09 増殖し、都市のような大きな構造へ */
  "09": s({ spread: 1.5, scale: 1.3, show: 0.7, turn: 8.8, tilt: -0.12, shiftX: 0.32 }),
  /* 10 1つに収束し、また動き出す */
  "10": s({ spread: 0.05, scale: 0.92, show: 0.5, turn: 9.9, tilt: -0.28, shiftX: 0.42 }),

  /* 11–13 は下層ページ用。物語を背負わないので、振れ幅を小さくする。
     ページごとの向きの違いは turnBase で付ける。 */
  "11": s({ spread: 0.12, scale: 0.92, show: 0.9, turn: 0, tilt: -0.3, shiftX: 0.22 }),
  "12": s({ spread: 0.55, scale: 1.02, show: 0.55, turn: 1.3, tilt: -0.12, shiftX: 0.3 }),
  "13": s({ spread: 0.1, scale: 0.8, show: 0.25, turn: 2.4, tilt: -0.36, shiftX: 0.45 }),
  /* 14 下層ページの終わり。収束させるが、回しすぎない */
  "14": s({ spread: 0.04, scale: 0.9, show: 0.4, turn: 3.2, tilt: -0.28, shiftX: 0.36 }),

  /* --- 15〜22 節の多い下層ページ用のひと続き ---------------------------
     11〜14 は4つしかなく、5節を超えるページだと一周して巻き戻る。
     turn を 0 から 0.7 ずつ上げた8段。ページの節の数だけ頭から使い、
     最後の1つを <Contact scene="…" /> に渡すと、終わりまで巻き戻らない。
     例: 6節のページ → 15・16・17・18・19 を節に、20 を Contact に。
     隣どうしで spread と scale と tilt を入れ替えて、同じ見え方を続けない。
     shiftX はどれも 0.24 以上。本文の後ろにキューブを置かず、右へ逃がす。 */
  "15": s({ spread: 0.10, scale: 0.94, show: 0.85, turn: 0.0, tilt: -0.30, shiftX: 0.24 }),
  "16": s({ spread: 0.42, scale: 1.02, show: 0.52, turn: 0.7, tilt: -0.14, shiftX: 0.34 }),
  "17": s({ spread: 0.06, scale: 0.84, show: 0.30, turn: 1.4, tilt: -0.38, shiftX: 0.46 }),
  "18": s({ spread: 0.60, scale: 1.06, show: 0.60, turn: 2.1, tilt: -0.10, shiftX: 0.30 }),
  "19": s({ spread: 0.14, scale: 0.90, show: 0.36, turn: 2.8, tilt: -0.32, shiftX: 0.42 }),
  "20": s({ spread: 0.34, scale: 0.98, show: 0.66, turn: 3.5, tilt: -0.20, shiftX: 0.28 }),
  "21": s({ spread: 0.08, scale: 0.82, show: 0.28, turn: 4.2, tilt: -0.40, shiftX: 0.48 }),
  "22": s({ spread: 0.48, scale: 1.00, show: 0.46, turn: 4.9, tilt: -0.16, shiftX: 0.33 }),

  /* --- 23〜26 読ませるページ用（規約・法定表記・長い本文）---------------
     読む邪魔をしない。show は 0.10〜0.18 で、動いていると気づく手前。
     scale も小さく、shiftX は 0.50 以上で画面の右端から半分外に出す。
     turn は 0.6 刻み。短いページ（2〜3節）を想定している。 */
  "23": s({ spread: 0.05, scale: 0.78, show: 0.18, turn: 0.0, tilt: -0.34, shiftX: 0.50 }),
  "24": s({ spread: 0.12, scale: 0.80, show: 0.12, turn: 0.6, tilt: -0.26, shiftX: 0.52 }),
  "25": s({ spread: 0.03, scale: 0.74, show: 0.15, turn: 1.2, tilt: -0.38, shiftX: 0.54 }),
  "26": s({ spread: 0.09, scale: 0.76, show: 0.10, turn: 1.8, tilt: -0.30, shiftX: 0.50 }),
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

function mix(a: CubeState, b: CubeState, t: number): CubeState {
  return {
    spread: lerp(a.spread, b.spread, t),
    scale: lerp(a.scale, b.scale, t),
    show: lerp(a.show, b.show, t),
    turn: lerp(a.turn, b.turn, t),
    tilt: lerp(a.tilt, b.tilt, t),
    self: lerp(a.self, b.self, t),
    shiftX: lerp(a.shiftX, b.shiftX, t),
    shiftY: lerp(a.shiftY, b.shiftY, t),
  };
}

export default function SiteCube(
  { scenes, turnBase = 0 }: { scenes?: string[]; turnBase?: number }
) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const sc = buildCubeScene(canvas);
    if (!sc) return;

    const layer = canvas.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    /* 章の中心の位置を測る。並べ替えや画面幅の変化で変わるので測り直す */
    let marks: { y: number; st: CubeState; ground: string }[] = [];
    const measure = () => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scene]")
      ).sort((a, b) => a.offsetTop - b.offsetTop);
      marks = els.map((el) => ({
        y: el.offsetTop + el.offsetHeight / 2,
        st: SCENES[el.dataset.scene ?? "01"] ?? SCENES["01"],
        /* 地はページ全体で1色持つ。章が地を透かす側（.sec--open）のときだけ見える */
        ground: el.classList.contains("on-navy") ? "var(--navy)" : "var(--dark)",
      }));
      if (!marks.length) {
        marks = [{
          y: 0,
          st: SCENES[(scenes ?? ["01"])[0]] ?? SCENES["01"],
          ground: "var(--dark)",
        }];
      }
    };

    let ground = "";
    const setGround = (g: string) => {
      if (g === ground) return;
      ground = g;
      document.documentElement.style.setProperty("--page-ground", g);
    };

    const stateNow = (): CubeState => {
      const y = scrollY + innerHeight / 2;
      if (marks.length === 1 || y <= marks[0].y) {
        setGround(marks[0].ground);
        return marks[0].st;
      }
      const last = marks[marks.length - 1];
      if (y >= last.y) {
        setGround(last.ground);
        return last.st;
      }
      let i = 0;
      while (i < marks.length - 2 && y > marks[i + 1].y) i++;
      const span = marks[i + 1].y - marks[i].y || 1;
      const f = (y - marks[i].y) / span;
      setGround(marks[f < 0.5 ? i : i + 1].ground);
      return mix(marks[i].st, marks[i + 1].st, smooth(f));
    };

    /* 寄り方。縦長では文字が主役なので、下に小さく置く（静止版と同じ判断） */
    const frame = (st: CubeState) => {
      const narrow = matchMedia("(max-width: 900px)").matches;
      const dist = (narrow ? 10.6 : 11.6) / st.scale;
      sc.camera.fov = narrow ? 36 : 34;
      sc.camera.position.set(1.9 - st.shiftX * 2.6, (narrow ? 1.5 : 1.15) + st.shiftY, dist);
      sc.camera.lookAt(-0.18 - st.shiftX * 2.6, (narrow ? 0.72 : -0.1) + st.shiftY, 0);
      sc.camera.updateProjectionMatrix();
    };

    let intro = still.matches ? 0 : 1;       /* 組み上がる演出の残り */
    let t0 = 0;
    let prev = 0;
    let raf = 0;

    /* 自分から回り続ける分。スクロールの手が止まったら止める。
       自動で始まって5秒を超えて動き続けるものには止める手段が要る（WCAG 2.2.2）。
       画面に操作を足したくないので、スクロールを「動かす操作」として扱い、
       手が止まれば静かに止まる。触ればまた回り出す。

       止まるまでは HOLD + FADE = 4.0 秒。5.0 秒にすると、
       最後の一拍がフレームの刻みの分だけ後ろにずれて 5 秒を超える（実測 5,055ms）。
       境目ぴったりに合わせず、1秒の余裕を取る。 */
    const SPIN_HOLD = 2.5;     /* この間はそのままの速さで回る（秒） */
    const SPIN_FADE = 1.5;     /* ここから減速して止まる（秒） */
    let idle = 0;              /* 累積の自転（ラジアン）。巻き戻さない */
    /* ピース個々の自転（SCENE 05）。こちらにも同じ減衰をかける。
       経過時間 t をそのまま使うと、その章を開いたまま読んでいるあいだ
       26個が永久に回り続ける。live を角度に直接掛けると止まるとき巻き戻るので、
       全体の自転と同じく「進んだ分を足す」形で持つ。 */
    let selfSpin = 0;
    /* 読み込み直後も少しは回す。0 のままだと「ずっと前に止めた」扱いになる */
    let lastMove = performance.now() / 1000;
    const onMove = () => { lastMove = performance.now() / 1000; };

    const draw = (ms: number) => {
      if (!t0) t0 = ms;
      const t = (ms - t0) / 1000;
      const st = stateNow();

      /* 開いた瞬間。ばらばらの状態から1.25秒で組み上がる。一度だけ */
      if (intro > 0) intro = Math.max(0, 1 - t / 1.25);
      const e = intro * intro;                     /* 終わりをなめらかに */

      /* 最後に動かしてから SPIN_HOLD 秒は回り、SPIN_FADE 秒かけて止まる。
         入りの演出の間（1.25秒）は、組み上がりと一緒に回していたいので常に全速。 */
      const dt = Math.min(0.05, prev ? (ms - prev) / 1000 : 0);
      prev = ms;
      const since = performance.now() / 1000 - lastMove;
      const live = intro > 0
        ? 1
        : Math.max(0, Math.min(1, (SPIN_HOLD + SPIN_FADE - since) / SPIN_FADE));
      idle += dt * 0.035 * live;
      /* その章にいる間だけ進める。離れている間に溜めると、戻ったとき飛ぶ */
      selfSpin += dt * 0.5 * live * st.self;

      sc.setSpread(Math.min(1.6, st.spread + e * 1.5));
      /* 止めない（要件 §2「完成させない」）。ゆっくり回り続ける */
      sc.cube.rotation.set(st.tilt, 0.68 + turnBase + st.turn + idle - e * 0.9, 0.04);
      const k = 1 - e * 0.12;
      sc.cube.scale.setScalar(k);

      if (st.self > 0.01) {
        sc.pieces.forEach((p, i) => {
          const d = ((i * 29) % 13) / 13;
          p.mesh.rotation.y = st.self * (selfSpin + d * 6.283) * (d > 0.5 ? 1 : -1);
        });
      } else {
        sc.pieces.forEach((p) => { p.mesh.rotation.y = 0; });
      }

      layer.style.setProperty("--cube-show", String(st.show * (1 - e * 0.5)));
      frame(st);
      sc.render();
      raf = requestAnimationFrame(draw);
    };

    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    const start = () => { if (!raf && !still.matches) raf = requestAnimationFrame(draw); };

    const onResize = () => { measure(); sc.resize(); };
    /* canvas の寸法は CSS が決める。寸法が変わったら画素と画角を合わせ直す。
       これを怠ると aspect が初期値のままで、キューブが横に伸びる。 */
    const ro = new ResizeObserver(() => sc.resize());
    ro.observe(canvas);
    const onVisible = () => (document.hidden ? stop() : start());

    measure();
    sc.resize();

    /* 章の位置は、組版が確定してからでないと正しく取れない。
       次の2つは読み込みのあとで版面を動かすので、動いたら測り直す。
       resize でしか測り直さないと、ずれた位置のまま最後まで動く。
       ・Webフォント（和文は重く、仮の字で先に組まれてから差し替わる）
       ・遅れて読み込む画像（幅と高さの指定があれば場所は取るが、無いものが混ざると動く） */
    let settled = 0;
    const remeasure = () => {
      const h = document.body.scrollHeight;
      if (h === settled) return;
      settled = h;
      measure();
    };
    document.fonts?.ready.then(remeasure);
    const docRo = new ResizeObserver(remeasure);
    docRo.observe(document.body);

    if (still.matches) {
      /* 動きを減らす設定。組み上がった姿を1枚だけ描く */
      const st = marks[0].st;
      sc.setSpread(st.spread);
      sc.cube.rotation.set(st.tilt, 0.68 + turnBase + st.turn, 0.04);
      layer.style.setProperty("--cube-show", String(st.show));
      frame(st);
      sc.render();
    } else {
      start();
    }

    /* 格子の言葉を指し示したら、対応するピースを明るくする */
    const onPiece = (ev: Event) => {
      const id = (ev as CustomEvent<string | null>).detail;
      sc.setHighlight(id ?? null);
    };

    addEventListener("scroll", onMove, { passive: true });
    addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisible);
    addEventListener("ligula:piece", onPiece as EventListener);
    still.addEventListener("change", onVisible);

    return () => {
      stop();
      ro.disconnect();
      docRo.disconnect();
      removeEventListener("scroll", onMove);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisible);
      removeEventListener("ligula:piece", onPiece as EventListener);
      still.removeEventListener("change", onVisible);
      sc.dispose();
    };
  }, [scenes, turnBase]);

  return (
    <div className="cube-layer" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
