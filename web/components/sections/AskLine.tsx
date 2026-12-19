/* 問い合わせの一行入力。現行サイトの #say にあったものを、そのまま持ってきた
   （site/index.html の .say__form と site/site.js の ask()）。

   送信しない。入力した一行を件名と本文に差し込んで mailto: を組み立て、
   利用者のメールソフトを開くだけ。送るかどうかは本人が決める。
   送信先のサーバーが要らないので、静的な書き出し（output: "export"）のまま動く。

   mailto: はメールソフトを設定していない環境では何も起きないので、
   「押すと何が起きるか」を下に書き、住所そのものも隣に出したままにする。
   サイトで唯一の導線なので、黙って無反応になるのを避ける。 */

"use client";

import { useEffect, useId, useState } from "react";

const TO = "info@ligula.jp";

function mailtoFor(line: string) {
  const body = [
    "株式会社Ligula ご担当者さま",
    "",
    `ご相談：${line}`,
    "",
    "（事業の内容、いまのサイトやSNS、日程などを書いてください）",
    "",
    "お名前：",
    "会社・屋号：",
    "サイトのURL：",
  ].join("\n");
  const subject = line ? `相談：${line}` : "相談";
  return `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function AskLine() {
  const id = useId();
  const [line, setLine] = useState("");

  /* data-ask を持つリンクを押したら、その相談内容を欄に入れておく。
     リンク自体は #say へ飛ぶだけなので、JavaScript が無くても行き先はある。 */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const ask = (e.target as Element | null)?.closest?.<HTMLElement>("[data-ask]")?.dataset.ask;
      if (ask) setLine(ask);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="ask">
      <form
        className="ask__form"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailtoFor(line.trim());
        }}
      >
        {/* 見える名札は置かない（釦の隣に一行だけの欄なので、場所を取ると形が崩れる）。
            読み上げには aria-label で名前を渡す。placeholder は名前の代わりにならない
            ——字を打ち込んだ瞬間に消えるので、あとから「何の欄だったか」が分からなくなる。 */}
        <input
          id={id}
          className="ask__line"
          type="text"
          value={line}
          onChange={(e) => setLine(e.target.value)}
          placeholder="例：問い合わせが月1件から増えない"
          aria-label="いま困っていること"
          /* 置き字は名前の代わりではないので、狭い画面で端が切れても
             意味は失われない。ただし丸い釦の下に潜るのは見苦しいので、
             釦が下に降りる幅（CSS の 26rem）で欄の右の余白も戻している。 */
          autoComplete="off"
        />
        {/* 広い画面では欄の中に収まる丸い → 、狭い画面では欄の下に出る
            字つきの釦になる（CSS）。字は常に書いておき、広い画面のときだけ
            目から隠す。aria-label で名前を足すと、翻訳や文字の拡大が効かない
            名前になるので、見える字と読み上げる字を同じものにしておく。 */}
        <button className="ask__go" type="submit">
          <span className="ask__go-mark" aria-hidden="true">→</span>
          <span className="ask__go-text">メールを書く</span>
        </button>
      </form>
      <p className="ask__note">
        押すと、件名と本文を書いた状態でメールソフトが開きます。送信はご自身の操作で行われます。
      </p>
    </div>
  );
}
