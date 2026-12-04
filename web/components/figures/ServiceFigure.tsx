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

   差し色＝釦。本文が「追う数字を最初にひとつ決めて」と言っている、その数字が
   立つ場所。版面の中でここだけ色が付いているので、何を見ているかが分かる。 */
function Web() {
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__fill">
        <rect x={40} y={62} width={170} height={16} />
        <rect x={40} y={84} width={130} height={16} />
        <rect x={240} y={62} width={124} height={98} />
      </g>
      <g className="fig__line">
        <rect x={18} y={20} width={364} height={200} />
        <path d="M18 46 H382" />
        {[34, 48, 62].map((x) => <circle key={x} cx={x} cy={33} r={4} />)}
        <rect x={82} y={26} width={148} height={14} />
        <path d="M40 112 H206" />
        <path d="M40 126 H178" />
        {[40, 152, 264].map((x) => (
          <rect key={x} x={x} y={176} width={x === 264 ? 100 : 96} height={32} />
        ))}
      </g>
      <g className="fig__accent">
        <rect x={40} y={140} width={78} height={22} />
      </g>
    </svg>
  );
}

/* 02 システム開発 — 管理画面
   2026-12-05、今井さんの指示「システムはSaaSみたいに左にメニューがあるダッシュボード風」。
   前は業務の流れを分ける図だった。本文とは合っていたが、**納品物が見えなかった。**

   数字は書かない（要件 §7「架空の数値」）。数のあるところは帯と行で置く。
   差し色＝いま開いている項目。業務ごとに画面を作るので、項目が増える前提の形にする。 */
function System() {
  const menu = [58, 82, 130, 154, 178];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__fill">
        <rect x={130} y={28} width={86} height={14} />
        {[138, 218, 298].map((x) => (
          <rect key={x} x={x} y={92} width={34} height={14} />
        ))}
      </g>
      <g className="fig__line">
        <rect x={18} y={20} width={364} height={200} />
        <path d="M114 20 V220" />
        <path d="M114 54 H382" />
        {menu.map((y) => <path key={y} d={`M32 ${y} H98`} />)}
        {[130, 210, 290].map((x) => (
          <rect key={x} x={x} y={70} width={x === 290 ? 74 : 70} height={48} />
        ))}
        <rect x={130} y={132} width={234} height={74} />
        <path d="M130 156 H364" />
        <path d="M130 180 H364" />
      </g>
      <g className="fig__accent">
        <rect x={26} y={98} width={78} height={18} />
      </g>
    </svg>
  );
}

/* 03 イベント受付代行
   ばらばらに来た人が、ひとつの受付を通って、並んだ状態で出ていく。
   設計して当日立つのは、この真ん中の1本。差し色＝受付の台。 */
function Event() {
  const loose: ReadonlyArray<readonly [number, number]> = [
    [28, 54], [62, 98], [24, 142], [70, 178], [46, 26],
    [92, 60], [98, 136], [64, 206], [112, 98],
  ];
  const tidy: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) tidy.push([288 + c * 34, 76 + r * 44]);
  }
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {loose.map(([x, y]) => <circle key={`l${x}-${y}`} cx={x} cy={y} r={5} />)}
        {tidy.map(([x, y]) => <circle key={`t${x}-${y}`} cx={x} cy={y} r={5} />)}
        <path d="M168 20 V220" />
        <path d="M212 20 V220" />
        <path d="M128 120 H168" />
        <path d="M212 120 H258" />
      </g>
      <g className="fig__accent">
        <rect x={168} y={108} width={44} height={24} />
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
