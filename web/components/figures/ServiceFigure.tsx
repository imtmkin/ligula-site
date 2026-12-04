/* 事業の図。2026-12-05 今井の指示。
   「事業内容のところも、全部カッコ良いイラストを入れて欲しい。文字だけだと味気ない。
     トンマナは合わせて」。作り方は本人が「コードで描く図」を選んだ。

   ── トンマナ（これが全部の決まり）──────────────────────
   1. 枠は 400×240 でそろえる。どの図も同じ大きさ・同じ余白。
   2. 線は1本の太さだけ（1.5）。vector-effect で、どの大きさに置いても太さが変わらない。
   3. 角丸なし、影なし、グラデーションなし、斜めの立体なし。
      背景の3Dキューブが斜めの立体なので、図は平らな正面図にして役割を分ける。
   4. 色は2つだけ。構造の線は地に応じた文字色、差し色は
      「その図がいちばん言いたい1つのこと」にだけ当てる。塗りを広く敷かない。
   5. 構図は左から右へ流れる。入口が左、出口が右。
   6. アイコンにしない。その事業の仕組みを描く。
      何が入って、途中で何が起きて、何が出るか。

   ── 5 と 6 の例外（2026-12-05 今井さんの指示）────────────────
   01 と 02 は**納品物そのもの（画面）を描く。**仕組みの図を何度か描き直したが、
   「何を納めるのか」が見えなかった。ホームページは LP の版面、
   システム開発は左にメニューのある管理画面。03 は仕組みの図のまま。
   生成画像は使わない方針は変えない。どちらもコードで描いた線画である。

   生成画像は使っていない。要件 v2.0 §7 で「実績と誤認させる生成画像」が禁止なので、
   現場や画面の写真に見えるものは作れない。ここにあるのは全部、図である。

   02 の穴の列は、会社概要の「紋紙（織る順番を穴で記した紙）」と同じ考えから来ている。
   ただし 2026-12-03 に型紙・穿孔機・紋紙の写真は全廃したので、写真には戻していないし、
   公開ページの本文にも「紋紙」とは書かない。図の中の形としてだけ残している。

   色の指定は globals.css の「事業の図」の節にある。ここでは形だけを決める。 */

type Kind = "web" | "system" | "event" | "board";
type Props = { of: Kind; className?: string };

const BOX = { viewBox: "0 0 400 240", xmlns: "http://www.w3.org/2000/svg" } as const;

/* 01 ホームページの開設・改修・運営 — LP の版面
   2026-12-05、今井さんの指示「ホームページはUIなので、LPみたいなイラスト図」。
   仕組みの図を3度描いたが（伸びる棒グラフ → 折れ線 → 絞り込みと打ち切り）、
   どれも**この事業が何を納めるのかが見えなかった**。納めるのは画面なので、画面を描く。

   同日、「もうちょっと細かく作っても良い」で密度を上げた。
   右端の縦棒＝スクロールの位置。1画面で終わらない長さの版面だと分かるようにする。
   下の3つは、見出しの下に続く節。

   差し色＝釦。本文が「追う数字を最初にひとつ決めて」と言っている、その数字が
   立つ場所。版面の中でここだけ色が付いているので、何を見ているかが分かる。 */
function Web() {
  const cards = [34, 148, 262];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__fill">
        <rect x={34} y={54} width={150} height={14} />
        <rect x={34} y={73} width={112} height={14} />
        <rect x={206} y={54} width={152} height={88} />
        <rect x={370} y={46} width={6} height={74} />
        {cards.map((x) => <rect key={x} x={x + 8} y={174} width={88} height={18} />)}
      </g>
      <g className="fig__line">
        <rect x={18} y={14} width={364} height={212} />
        <path d="M18 40 H382" />
        {[32, 45, 58].map((x) => <circle key={x} cx={x} cy={27} r={4} />)}
        <rect x={76} y={20} width={160} height={14} />
        <path d="M34 99 H180" />
        <path d="M34 110 H156" />
        <path d="M18 156 H366" />
        {cards.map((x) => (
          <g key={x}>
            <rect x={x} y={166} width={104} height={46} />
            <path d={`M${x + 8} 202 H${x + 76}`} />
          </g>
        ))}
      </g>
      <g className="fig__accent">
        <rect x={34} y={120} width={66} height={20} />
      </g>
    </svg>
  );
}

/* 02 システム開発 — 管理画面
   2026-12-05、今井さんの指示「システムはSaaSみたいに左にメニューがあるダッシュボード風」。
   前は業務の流れを分ける図だった。本文とは合っていたが、**納品物が見えなかった。**
   同日「もうちょっと細かく」で、検索欄・図表・一覧を足した。

   数字は書かない（要件 §7「架空の数値」）。数のあるところは帯と棒で置く。
   差し色＝いま開いている項目。業務ごとに画面を作るので、項目が増える前提の形にする。 */
function System() {
  const menu = [58, 78, 138, 158, 178];
  const tiles = [
    [120, 74],
    [204, 74],
    [288, 80],
  ] as const;
  const bars = [30, 48, 24, 56, 40];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__fill">
        <rect x={30} y={28} width={48} height={12} />
        <rect x={120} y={24} width={74} height={12} />
        {tiles.map(([x]) => <rect key={x} x={x + 10} y={86} width={30} height={12} />)}
        {bars.map((h, i) => (
          <rect key={i} x={130 + i * 22} y={206 - h} width={14} height={h} />
        ))}
      </g>
      <g className="fig__line">
        <rect x={18} y={14} width={364} height={212} />
        <path d="M106 14 V226" />
        <path d="M106 48 H382" />
        {menu.map((y) => <path key={y} d={`M30 ${y} H92`} />)}
        <rect x={250} y={22} width={118} height={16} />
        {tiles.map(([x, w]) => <rect key={x} x={x} y={62} width={w} height={44} />)}
        <rect x={120} y={118} width={128} height={96} />
        <rect x={258} y={118} width={110} height={96} />
        <path d="M258 142 H368" />
        <path d="M258 166 H368" />
        <path d="M258 190 H368" />
      </g>
      <g className="fig__accent">
        <rect x={24} y={89} width={82} height={18} />
      </g>
    </svg>
  );
}

/* 03 イベント受付代行 — 会場の導線図
   2026-12-05 描き直した（今井さん「イベント受付代行はもっと直したい」）。
   前はばらばらの点が門を通って整列する図で、**どこの話か分からなかった。**

   01 と 02 が画面の図なのに対し、こちらは画面を納めない仕事なので、
   **現場の平面図**にする。本文の「前もって名簿の作り方、当日の導線、
   必要な人数と道具を決めてお渡しします」の、その導線そのもの。
   左の外＝ばらばらに来る人、壁の切れ目＝入口、中＝会場。
   差し色＝受付の台。当日、人が立つのはここ。 */
function Event() {
  const queue: ReadonlyArray<readonly [number, number]> = [
    [28, 104], [44, 86], [44, 124], [60, 100], [60, 140], [74, 118],
  ];
  /* 会場の中。3×3 は区画の例で、数に意味はない。 */
  const hall: ReadonlyArray<readonly [number, number]> = [
    [256, 48], [298, 48], [340, 48],
    [256, 104], [298, 104], [340, 104],
    [256, 160], [298, 160], [340, 160],
  ];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {queue.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={5} />)}
        {/* 会場の壁。左の 92〜148 が開いている＝入口 */}
        <path d="M86 20 H382" />
        <path d="M382 20 V220" />
        <path d="M86 220 H382" />
        <path d="M86 20 V92" />
        <path d="M86 148 V220" />
        {/* 導線。入口 → 受付 → 会場の中へ */}
        <path d="M86 120 H132" />
        <path d="M192 120 H230" />
        <path d="M230 66 V178" />
        {[66, 122, 178].map((y) => <path key={y} d={`M230 ${y} H256`} />)}
        {hall.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={36} height={36} />)}
      </g>
      <g className="fig__accent">
        <rect x={132} y={100} width={60} height={40} />
      </g>
    </svg>
  );
}

/* 04 イベントアンケートボード
   会場に置いた小さな印から声が集まって、会場のモニターに積もる。
   左の格子はQRコードそのものではなく、印を表す図。
   差し色＝たったいま届いて、いちばん上に乗った2本。 */
function Board() {
  const mark: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if ((r + c) % 2 === 0) mark.push([32 + c * 20, 150 + r * 20]);
    }
  }
  const voices = [0, 1, 2, 3, 4];
  const stack = [0, 1, 2, 3];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        <rect x={26} y={144} width={66} height={66} />
        {voices.map((i) => (
          <path
            key={i}
            d={`M98 ${178 - i * 7} C160 ${152 - i * 18} 184 ${124 - i * 14} 234 ${146 - i * 22}`}
          />
        ))}
        <rect x={234} y={30} width={144} height={148} />
        <path d="M276 178 V206 H336 V178" />
      </g>
      <g className="fig__punch">
        {mark.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={20} height={20} />)}
      </g>
      <g className="fig__row">
        {stack.map((i) => (
          <path key={i} d={`M250 ${162 - i * 20} H${362 - (i % 2) * 28}`} />
        ))}
      </g>
      <g className="fig__accent">
        <rect x={250} y={78} width={86} height={5} />
        <rect x={250} y={58} width={112} height={5} />
      </g>
    </svg>
  );
}

const FIGS: Record<Kind, () => React.JSX.Element> = {
  web: Web, system: System, event: Event, board: Board,
};

export default function ServiceFigure({ of, className }: Props) {
  const F = FIGS[of];
  return (
    <div className={className ? `figbox ${className}` : "figbox"}>
      <F />
    </div>
  );
}
