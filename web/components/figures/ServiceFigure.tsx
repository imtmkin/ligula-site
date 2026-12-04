/* 事業の図。2026-12-05 今井の指示。
   「事業内容のところも、全部カッコ良いイラストを入れて欲しい。文字だけだと味気ない。
     トンマナは合わせて」。作り方は本人が「コードで描く図」を選んだ。

   ── トンマナ（これが全部の決まり）──────────────────────
   1. 枠は 400×240 でそろえる。どの図も同じ大きさ・同じ余白。
   2. 線は1本の太さだけ（1.5）。vector-effect で拡大しても太さが変わらない。
   3. 角丸なし、影なし、グラデーションなし、斜めの立体なし。
      背景の3Dキューブが斜めの立体なので、図は平らな正面図にして役割を分ける。
   4. 色は2つだけ。構造の線は currentColor（地に応じて変わる文字色）、
      差し色は var(--accent-ink) を1か所にだけ置く。ブランド色をベタで広く塗らない。
   5. 構図は左から右へ流れる。入口が左、出口が右。
   6. アイコンにしない。その事業の「仕組み」を描く。
      何が入って、途中で何が起きて、何が出るか。

   生成画像は使っていない。要件 v2.0 §7 で「実績と誤認させる生成画像」が禁止なので、
   現場や画面の写真に見えるものは作れない。ここにあるのは全部、図である。

   02 の穴の列は、会社概要の「紋紙（織る順番を穴で記した紙）」と同じ考えから来ている。
   ただし 2026-12-03 に型紙・穿孔機・紋紙の写真は全廃したので、写真には戻していないし、
   公開ページの本文にも「紋紙」とは書かない。図の中の形としてだけ残している。 */

type Props = { of: "web" | "system" | "event" | "board"; className?: string };

const BOX = { viewBox: "0 0 400 240", xmlns: "http://www.w3.org/2000/svg" } as const;

/* 01 ホームページの開設・改修・運営
   毎月、同じ面が差し替わる。追う数字はひとつだけで、それが伸びていく。 */
function Web() {
  const months = [0, 1, 2, 3];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {months.map((m) => (
          <rect key={m} x={28 + m * 92} y={34} width={68} height={150} />
        ))}
        {/* 版面の下の地面。4か月が同じ土台に乗っていることを示す */}
        <path d="M20 200 H380" />
      </g>
      <g className="fig__fill">
        {/* 追う数字。ひと月にひとつだけ、だんだん伸びる */}
        {months.map((m) => {
          const h = 26 + m * 34;
          return <rect key={m} x={46} y={0} width={32} height={h}
                       transform={`translate(${m * 92} ${184 - h})`} />;
        })}
      </g>
    </svg>
  );
}

/* 02 システム開発
   業務の流れを、手で持つところと機械に渡すところに分ける。
   上は等間隔の穴（機械が読む）、下は不揃いな短い棒（人がやる）。最後にまた1本に戻る。 */
function System() {
  const holes = [0, 1, 2, 3, 4, 5, 6];
  const hands = [0, 18, 46, 60];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {/* 入口の1本 */}
        <path d="M18 120 H110" />
        {/* 分岐 */}
        <path d="M110 120 C140 120 140 74 170 74 H250" />
        <path d="M110 120 C140 120 140 166 170 166 H250" />
        {/* 合流して出口の1本 */}
        <path d="M250 74 C280 74 280 120 310 120 H382" />
        <path d="M250 166 C280 166 280 120 310 120" />
        {/* 下の枝＝人の手。不揃いな間隔の短い棒 */}
        {hands.map((d) => (
          <path key={d} d={`M${182 + d} 154 V178`} />
        ))}
      </g>
      <g className="fig__line fig__hole">
        {/* 上の枝＝機械が読む穴。等間隔 */}
        {holes.map((i) => (
          <circle key={i} cx={182 + i * 11} cy={74} r={3.5} />
        ))}
      </g>
      <g className="fig__fill">
        {/* 1か所だけ差し色。ここが「機械に渡した」最初の1手 */}
        <circle cx={182} cy={74} r={3.5} />
      </g>
    </svg>
  );
}

/* 03 イベント受付代行
   ばらばらに来た人が、ひとつの受付を通って、並んだ状態で出ていく。
   設計するのは、この真ん中の1本。 */
function Event() {
  const loose: Array<[number, number]> = [
    [26, 52], [58, 96], [22, 140], [66, 176], [44, 28],
    [86, 58], [92, 134], [60, 198], [104, 96],
  ];
  const tidy: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) tidy.push([282 + c * 34, 74 + r * 44]);
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        {loose.map(([x, y]) => <circle key={`l${x}-${y}`} cx={x} cy={y} r={5} />)}
        {tidy.map(([x, y]) => <circle key={`t${x}-${y}`} cx={x} cy={y} r={5} />)}
        {/* 受付。縦の2本が導線の壁 */}
        <path d="M168 18 V222" />
        <path d="M208 18 V222" />
        {/* 通り抜ける1本 */}
        <path d="M120 120 H168" />
        <path d="M208 120 H262" />
      </g>
      <g className="fig__fill">
        {/* 受付の台。ここに人が立つ */}
        <rect x={168} y={108} width={40} height={24} />
      </g>
    </svg>
  );
}

/* 04 イベントアンケートボード
   会場に置いた小さな印から声が集まって、1枚の面に積もる。
   左の格子はQRコードそのものではなく、印を表す図。 */
function Board() {
  const mark: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    if ((r + c) % 2 === 0) mark.push([30 + c * 20, 150 + r * 20]);
  }
  const voices = [0, 1, 2, 3, 4];
  const stack = [0, 1, 2, 3, 4, 5];
  return (
    <svg {...BOX} className="fig" aria-hidden="true">
      <g className="fig__line">
        <rect x={24} y={144} width={66} height={66} />
        {/* 集まっていく声。細い線が右上の面へ向かう */}
        {voices.map((i) => (
          <path key={i} d={`M96 ${176 - i * 6} C160 ${150 - i * 20} 180 ${120 - i * 16} 232 ${150 - i * 24}`} />
        ))}
        {/* 会場のモニター */}
        <rect x={232} y={30} width={146} height={148} />
        <path d="M274 178 V206 H336 V178" />
      </g>
      <g className="fig__line fig__row">
        {/* 積もった声。下から溜まっていく */}
        {stack.map((i) => (
          <path key={i} d={`M248 ${164 - i * 20} H${362 - (i % 2) * 26}`} />
        ))}
      </g>
      <g className="fig__fill">
        {/* 届いたばかりの2本だけ差し色 */}
        <rect x={248} y={42} width={88} height={5} />
        <rect x={248} y={62} width={114} height={5} />
        {mark.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={20} height={20} />)}
      </g>
    </svg>
  );
}

const FIGS = { web: Web, system: System, event: Event, board: Board } as const;

export default function ServiceFigure({ of, className }: Props) {
  const F = FIGS[of];
  return (
    <div className={className ? `figbox ${className}` : "figbox"}>
      <F />
    </div>
  );
}
