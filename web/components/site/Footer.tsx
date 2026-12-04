/* フッター。現行サイトに実在する URL だけを指す。
   個別LPと規約類は残す方針なので、規約類はここから必ず辿れるようにする。 */

const GROUPS = [
  {
    title: "事業",
    links: [
      { label: "サービス", href: "/service/" },
      { label: "ホームページの開設・改修・運営", href: "/service/web/" },
      { label: "システム開発", href: "/service/#system" },
      { label: "イベント受付代行", href: "/service/event/" },
      { label: "イベントアンケートボード", href: "/service/tarareba-board/" },
    ],
  },
  {
    title: "会社",
    links: [
      { label: "会社概要", href: "/company/" },
      { label: "フィロソフィー", href: "/thoughts/" },
      { label: "お知らせ", href: "/news/" },
    ],
  },
  {
    title: "実績",
    links: [
      { label: "ワークス", href: "/works/" },
      { label: "これまでの事業", href: "/past-projects/" },
    ],
  },
  {
    title: "規約",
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
          <h2 className="mono ftr__group-h">お問い合わせ</h2>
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
