"use client";

import { useState } from "react";

/* 概算見積り。現行サイトの /estimate.js を React に移したもの。
   単価はすべて RATE に集めてある。正本は maimai_os/ligula/pricing.md。
   2026-12-03 に突き合わせて一致を確認した。片方だけ直すとずれる。

   仮発注はメールソフトを開くだけ。送信は本人の操作で行われる。
   ここから勝手に送らない（現行サイトと同じ）。 */

const RATE = {
  board: {
    base: 20000,
    guests: [
      { upto: 300, add: 0, label: "来場300人まで" },
      { upto: 1000, add: 20000, label: "来場1,000人まで" },
      { upto: 3000, add: 50000, label: "来場3,000人まで" },
      { upto: 1e9, add: 100000, label: "来場3,001人以上" },
    ],
    day: 15000,
    monitor: 8000,
    onsite: 25000,
    copy: 15000,
    report: 20000,
    exhibitor: 15000,
  },
  event: {
    design: 40000,
    staff: 20000,
    over: 2500,
    photo: 25000,
    report: 20000,
    board: 20000,
    gear: 15000,
  },
} as const;

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

export type Kind = "board" | "event";
type Row = { name: string; qty: string; amount: number };
type Num = Record<string, number>;
type Opt = Record<string, boolean>;

/* 画面に出す数の欄と、選ぶ欄。ページごとに違う */
const FIELDS: Record<Kind, ReadonlyArray<{ name: string; label: string; min: number; max: number; init: number; unit: string }>> = {
  event: [
    { name: "guests", label: "来場者数の見込み", min: 0, max: 100000, init: 300, unit: "人" },
    { name: "days", label: "開催日数", min: 1, max: 30, init: 1, unit: "日" },
    { name: "people", label: "受付に立つ人数", min: 1, max: 20, init: 2, unit: "人" },
    { name: "hours", label: "1日の拘束時間", min: 1, max: 24, init: 8, unit: "時間" },
  ],
  board: [
    { name: "guests", label: "来場者数の見込み", min: 0, max: 100000, init: 300, unit: "人" },
    { name: "days", label: "開催日数", min: 1, max: 30, init: 1, unit: "日" },
    { name: "monitors", label: "会場モニターの台数（主催者ご用意）", min: 1, max: 20, init: 1, unit: "台" },
  ],
};

const OPTIONS: Record<Kind, ReadonlyArray<{ name: string; label: string; note: string }>> = {
  event: [
    { name: "design", label: "受付の流れを設計する", note: "名簿、導線、必要な人数と道具を先に決めます" },
    { name: "photo", label: "写真を記録する", note: "使ってよい範囲を先に決めてから撮ります" },
    { name: "gear", label: "受付机まわりを手配する", note: "机・筆記具・案内の紙もの。画面はご用意ください" },
    { name: "board", label: "たらればボードを付ける", note: "来場者の声をその場で集めます" },
    { name: "report", label: "事後レポート", note: "来場者数、集まった声、写真を1枚にまとめます" },
  ],
  board: [
    { name: "onsite", label: "当日の設置と運用を任せる", note: "人が現地に入り、設置から撤収までを持ちます" },
    { name: "copy", label: "文言と選択肢を作る", note: "何を聞くかから一緒に決めます" },
    { name: "report", label: "事後レポート", note: "集まった声と投票を1枚にまとめます" },
    { name: "exhibitor", label: "出展者に渡す結果ページ", note: "出展者や協賛先にそのまま渡せる形にします" },
  ],
};

function buildBoard(v: Num, o: Opt) {
  const r = RATE.board;
  const rows: Row[] = [{ name: "基本料", qty: "1日・表示1画面", amount: r.base }];
  const step = r.guests.find((g) => v.guests <= g.upto);
  if (step && step.add > 0) rows.push({ name: "規模の加算", qty: step.label, amount: step.add });
  if (v.days > 1) rows.push({ name: "開催日の追加", qty: `${v.days - 1}日`, amount: r.day * (v.days - 1) });
  if (v.monitors > 1) rows.push({ name: "表示を増やす設定", qty: `${v.monitors - 1}画面`, amount: r.monitor * (v.monitors - 1) });
  if (o.onsite) rows.push({ name: "当日の設置と運用", qty: `${v.days}日`, amount: r.onsite * v.days });
  if (o.copy) rows.push({ name: "文言と選択肢の作成", qty: "一式", amount: r.copy });
  if (o.report) rows.push({ name: "事後レポート", qty: "1本", amount: r.report });
  if (o.exhibitor) rows.push({ name: "出展者に渡す結果ページ", qty: "1本", amount: r.exhibitor });

  const notes = [
    "モニターは主催者のご用意が前提です。機材の貸し出しも手配の代行もしていませんが、何をどこで借りればよいかのご相談には、費用をいただかずにお答えします。",
  ];
  if (o.onsite) notes.push("現地までの交通費は実費で別途いただきます。");
  return { rows, notes };
}

function buildEvent(v: Num, o: Opt) {
  const r = RATE.event;
  const rows: Row[] = [];
  if (o.design) rows.push({ name: "受付の流れの設計", qty: "一式", amount: r.design });
  rows.push({
    name: "当日のスタッフ",
    qty: `${v.people}人 × ${v.days}日`,
    amount: r.staff * v.people * v.days,
  });
  if (v.hours > 8) {
    rows.push({
      name: "8時間を超える分",
      qty: `${v.people}人 × ${v.days}日 × ${v.hours - 8}時間`,
      amount: r.over * v.people * v.days * (v.hours - 8),
    });
  }
  if (o.photo) rows.push({ name: "写真の記録", qty: `${v.days}日`, amount: r.photo * v.days });
  if (o.gear) rows.push({ name: "受付机まわりの手配", qty: `${v.days}日`, amount: r.gear * v.days });
  if (o.board) rows.push({ name: "たらればボードを付ける", qty: "一式", amount: r.board });
  if (o.report) rows.push({ name: "事後レポート", qty: "1本", amount: r.report });

  const notes = ["現地までの交通費は実費で別途いただきます。"];
  if (v.guests > 0 && v.people * 200 < v.guests) {
    notes.push(
      `来場${v.guests.toLocaleString("ja-JP")}人なら、${Math.ceil(v.guests / 200)}人ほどが目安です。人数を増やすと列が短くなります。`
    );
  }
  return { rows, notes };
}

export default function Estimate({ kind, subject }: { kind: Kind; subject: string }) {
  const fields = FIELDS[kind];
  const options = OPTIONS[kind];

  const [nums, setNums] = useState<Num>(
    () => Object.fromEntries(fields.map((f) => [f.name, f.init]))
  );
  const [opts, setOpts] = useState<Opt>(
    () => Object.fromEntries(options.map((o) => [o.name, false]))
  );

  const out = kind === "board" ? buildBoard(nums, opts) : buildEvent(nums, opts);
  const total = out.rows.reduce((s, r) => s + r.amount, 0);

  /* 仮発注。明細を書いた状態でメールソフトを開くだけ。送信は本人の操作 */
  const body = [
    `${subject}の仮発注です。`,
    "",
    ...fields.map((f) => `${f.label}: ${nums[f.name]}${f.unit}`),
    "",
    ...out.rows.map((r) => `${r.name}（${r.qty}）: ${yen(r.amount)}`),
    `合計（税別）: ${yen(total)}`,
  ].join("\n");
  const href =
    `mailto:info@ligula.jp?subject=${encodeURIComponent(`【仮発注】${subject}`)}` +
    `&body=${encodeURIComponent(body)}`;

  return (
    <div className="est">
      <div className="est__form">
        {fields.map((f) => (
          <label className="est__field" key={f.name}>
            <span>{f.label}</span>
            <input
              type="number"
              inputMode="numeric"
              min={f.min}
              max={f.max}
              value={nums[f.name]}
              onChange={(e) => {
                let n = parseInt(e.target.value, 10);
                if (isNaN(n) || n < f.min) n = f.min;
                if (n > f.max) n = f.max;
                setNums((s) => ({ ...s, [f.name]: n }));
              }}
            />
            <i>{f.unit}</i>
          </label>
        ))}

        <ul className="est__opts">
          {options.map((o) => (
            <li className="est__opt" key={o.name}>
              <label>
                <input
                  type="checkbox"
                  checked={opts[o.name]}
                  onChange={(e) => setOpts((s) => ({ ...s, [o.name]: e.target.checked }))}
                />
                <span>{o.label}</span>
              </label>
              <p>{o.note}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="slip">
        <h3 className="slip__h">概算見積書</h3>
        {out.rows.map((r) => (
          <div key={r.name}>
            <div className="slip__row">
              <span>{r.name}</span>
              <i aria-hidden="true">…………………………</i>
              <span>{yen(r.amount)}</span>
            </div>
            <div className="slip__qty">{r.qty}</div>
          </div>
        ))}
        <p className="slip__total">
          <span>合計（税別）</span>
          <span>{yen(total)}</span>
        </p>
        <ul className="slip__notes">
          {out.notes.map((n) => <li key={n}>{n}</li>)}
        </ul>
        <a className="btn" href={href}>保存して仮発注する</a>
        <p className="slip__fine">
          押すと、明細を書いた状態でメールソフトが開きます。送信はご自身の操作で行われます。
          仮発注の時点では費用は発生しません。
        </p>
      </div>
    </div>
  );
}
