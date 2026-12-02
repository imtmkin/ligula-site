/* SCENE 08 — CO-CREATION STORIES
 *
 * ここがいちばん危ないシーン。未承認の共創先は一つも書かない。
 * 書いてあるのは、現行サイト（site/past-projects/）ですでに公開されている事実だけで、
 * どれにも相手の社名を付けていない。架空の数値も入れない。
 *
 * 台帳の都合で「実績の一覧」としては出せないので、
 * 現行サイトが持っている「始めた数より、終えた数。」という姿勢そのものを章にする。
 * 続けたものと終えたものを並べるのが、この会社のいちばん強い事実。 */

const LIVE = [
  { when: "2022—", name: "事業者向けの月額受託", body: "ホームページの制作と保守、SNS運用、ライティング。いまの中心です。" },
  { when: "2022—", name: "Liguee", body: "「一歩踏み出したい人のためのブースター」を掲げたアパレル。受注生産で続けています。" },
  { when: "2022—", name: "夢を語る会", body: "月に一度、やりたいことや将来を語り合う集まり。2026年8月に専用ツールを公開しました。" },
  { when: "2026—", name: "イベント受付と、たらればボード", body: "当日の受付に人が立ち、来場者の声をその場で集めて会場のモニターに出します。" },
];

const ENDED = [
  { when: "2026-08", name: "Ligula広告 20_20", body: "提供終了。" },
  { when: "2025-12", name: "Spalie", body: "株式会社WASABI のほうが前に進められると判断し、事業譲渡しました。" },
  { when: "—", name: "Ligula ID / Portal", body: "受託に軸を移したため、新しい機能の開発は行っていません。" },
  { when: "—", name: "LiguRadio / シン・LiguRadio", body: "気になるトピックをゲストと話し合うポッドキャスト。更新を終えました。" },
  { when: "—", name: "Ligula創研", body: "現場の課題を聞き出すインタビュー記事を発信していたWebメディア。終了。" },
];

export default function Stories() {
  return (
    <section className="sec on-paper st" data-scene="08" aria-labelledby="st-h">
      <div className="st__say">
        <p className="mono">Co-creation Stories</p>
        <h2 id="st-h" className="sec__h">
          一つひとつの共創が、<br />次の可能性になる。
        </h2>
        <p className="sec__lead">
          始めた数より、終えた数のほうが多い年もあります。
          何をやめたかが分かるほうが、いま何をやっている会社なのかも伝わると考えているので、
          続いているものと終えたものを並べています。
        </p>
      </div>

      <div className="st__cols">
        <div className="st__col">
          <h3 className="st__col-h">いま続いているもの</h3>
          <dl className="st__list">
            {LIVE.map((x) => (
              <div key={x.name} className="st__row">
                <dt>
                  <span className="mono st__when">{x.when}</span>
                  <span className="st__name">{x.name}</span>
                </dt>
                <dd>{x.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="st__col st__col--past">
          <h3 className="st__col-h">終えたもの、譲ったもの</h3>
          <dl className="st__list">
            {ENDED.map((x) => (
              <div key={x.name} className="st__row">
                <dt>
                  <span className="mono st__when">{x.when}</span>
                  <span className="st__name">{x.name}</span>
                </dt>
                <dd>{x.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="st__more">
        <a href="/past-projects/">これまでの事業をすべて見る</a>
      </p>

      {/* 紋紙。織り上がった布ではなく、何をどう織ったかが残っている束。
          「終えた数のほうが多い」章に置く。公開のアーカイブ（CC BY）。 */}
      <figure className="fig">
        <img src="/img/india-sights-culture-hand-loom-pattern-cards.webp"
             alt="織機にかける紋紙の束。穴の開いた厚紙がひも綴じで連なっている"
             width={1600} height={1200} loading="lazy" decoding="async" />
        <figcaption className="fig__cap">
          紋紙。一枚が一段ぶんの指示で、綴じた順に織られていく。
          外した枚も、綴じ直した枚も、束に残る。
        </figcaption>
      </figure>
    </section>
  );
}
