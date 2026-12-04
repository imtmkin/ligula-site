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

   生成画像は使っていない。要件 v2.0 §7 で「実績と誤認させる生成画像」が禁止なので、
   現場や画面の写真に見えるものは作れない。ここにあるのは全部、図である。

   02 の穴の列は、会社概要の「紋紙（織る順番を穴で記した紙）」と同じ考えから来ている。
   ただし 2026-12-03 に型紙・穿孔機・紋紙の写真は全廃したので、写真には戻していないし、
   公開ページの本文にも「紋紙」とは書かない。図の中の形としてだけ残している。

   色の指定は globals.css の「事業の図」の節にある。ここでは形だけを決める。 */

type Kind = "web" | "system" | "event" | "board";
type Props = { of: Kind; className?: string };

const BOX = { viewBox: "0 0 400 240", xmlns: "http://www.w3.org/2000/svg" } as const;

/* 01 ホームページの開設・改修・運営
   本文の順番どおりに描く。**追う数字をひとつ決める → そこから打ち手を組む →
   効かなければやめる。**
   左＝測れるものはたくさんあるが、決めるのはひとつ（差し色＝その1マス）。
   右＝そこから組んだ打ち手。下の1本は薄くして斜線を引いた＝やめたもの。

   2026-12-05、2度描き直した。
   1度目は「月ごとに伸びる棒グラフ」。本文が「効いていなければやめます」と
   言っているのに、図は**毎月かならず伸びると言っていた**
   （今井さんの「書いてある文章と乖離している」）。
   2度目は折れ線に替えたが、288px の枠では線だけが目に入り、
   結局ただの右肩上がりのグラフに見えた（実測）。
   **伸びを描くのをやめた。**この事業で他と違うのは、伸ばすことではなく
   「ひとつに絞る」と「やめる」の2つなので、その2つだけを描く。 */
function Web() {
  const cells = [0, 1, 2];
  /* 打ち手。true = 続けた、false = やめた。 */
  const plans = [true, true, false];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {/* 測れるもの一覧 */}
        <rect x={18} y={66} width={104} height={108} />
        {cells.map((r) =>
          cells.map((c) => (
            <rect key={`${r}-${c}`} x={26 + c * 32} y={74 + r * 32} width={24} height={24} />
          )),
        )}
        {/* 決めたひとつから、打ち手を組む */}
        {[62, 118, 174].map((y) => <path key={y} d={`M122 118 L236 ${y}`} />)}
        {plans.map((kept, i) =>
          kept ? <rect key={`p${i}`} x={236} y={48 + i * 56} width={146} height={28} /> : null,
        )}
        {/* やめたものには斜線 */}
        {plans.map((kept, i) =>
          kept ? null : (
            <path key={`x${i}`} d={`M236 ${76 + i * 56} L382 ${48 + i * 56}`} />
          ),
        )}
      </g>
      <g className="fig__row">
        {plans.map((kept, i) =>
          kept ? null : (
            <rect key={`q${i}`} x={236} y={48 + i * 56} width={146} height={28} />
          ),
        )}
      </g>
      <g className="fig__accent">
        <rect x={58} y={106} width={24} height={24} />
      </g>
    </svg>
  );
}

/* 02 システム開発
   業務の流れを、手で持つところと機械に渡すところに分ける。
   上の枝は等間隔の穴（機械が読む順番）、下の枝は不揃いな短い棒（人がやること）。
   最後にまた1本に戻る。差し色＝機械に渡した最初のひと手。 */
function System() {
  const holes = [0, 1, 2, 3, 4, 5, 6];
  const hands = [0, 22, 54, 70];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        <path d="M18 120 H102" />
        <path d="M102 120 C140 120 140 54 178 54 H250" />
        <path d="M102 120 C140 120 140 186 178 186 H250" />
        <path d="M250 54 C288 54 288 120 326 120 H382" />
        <path d="M250 186 C288 186 288 120 326 120" />
        {hands.map((d) => (
          <path key={d} d={`M${188 + d} 186 V216`} />
        ))}
      </g>
      <g className="fig__punch">
        {holes.map((i) => (
          <circle key={i} cx={188 + i * 13} cy={54} r={5} />
        ))}
      </g>
      <g className="fig__accent">
        <circle cx={188} cy={54} r={5} />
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
