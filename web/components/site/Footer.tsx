/* フッター。現行サイトに実在する URL だけを指す。
   個別LPと規約類は残す方針なので、規約類はここから必ず辿れるようにする。 */

/* 見出しは英語、リンクの名前は和文。2026-12-05。
   見出しはヘッダーの帯と同じ役目なので英語にそろえる。
   リンクのほうはページの名前そのもので、
   「ホームページの開設・改修・運営」や「特定商取引法に基づく表記」を
   英語にすると何のページか分からなくなるので和文のまま。 */
/* 2026-12-05、情報設計の指示書に合わせて並べ直した。
   事業名と個別プロジェクト名を同列に並べない（§8）。
   BUSINESS には3つの事業だけを置き、個別のサービスページはその下に続ける。 */
const GROUPS = [
  {
    title: "BUSINESS",
    links: [
      { label: "事業紹介", href: "/service/" },
      { label: "Ligula Business Solutions", href: "/service/#lbs" },
      { label: "Ligula Places", href: "/service/#places" },
      { label: "Ligula Entertainment", href: "/service/#entertainment" },
    ],
  },
  {
    title: "SERVICE",
    links: [
      { label: "ホームページの開設・改修・運営", href: "/service/web/" },
      { label: "イベント受付代行", href: "/service/event/" },
      { label: "イベントアンケートボード", href: "/service/tarareba-board/" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "私たちについて", href: "/thoughts/" },
      { label: "長期ビジョン", href: "/vision/" },
      { label: "会社概要", href: "/company/" },
      { label: "お知らせ", href: "/news/" },
    ],
  },
  {
    title: "PROJECTS",
    links: [
      { label: "共創プロジェクト", href: "/works/" },
      { label: "これまでの事業", href: "/past-projects/" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "利用規約", href: "/terms-of-service/" },
      { label: "プライバシーポリシー", href: "/privacy-policy/" },
      { label: "特定商取引法に基づく表記", href: "/law-1/" },
    ],
  },
];


export default function Footer() {
  return (
    <footer className="ftr on-dark">
      <div className="ftr__top">
        <img className="ftr__mark" src="/logo-light.png" alt="株式会社Ligula"
             width={492} height={146} />
        <p className="ftr__say">型を破り、世界を広げる。</p>
      </div>

      <nav className="ftr__nav" aria-label="サイト内のページ">
        {GROUPS.map((g) => (
          <div key={g.title} className="ftr__group">
            <h2 className="mono ftr__group-h">{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="ftr__group">
          <h2 className="mono ftr__group-h">CONTACT</h2>
          <ul>
            <li><a href="/inquiry/">相談する</a></li>
            <li><a className="en" href="mailto:info@ligula.jp">info@ligula.jp</a></li>
          </ul>
        </div>
      </nav>


      <p className="ftr__copy mono mono--asis">© 株式会社Ligula</p>
    </footer>
  );
}
