/* フッター。現行サイトに実在する URL だけを指す。
   個別LPと規約類は残す方針なので、規約類はここから必ず辿れるようにする。 */

const GROUPS = [
  {
    title: "事業",
    links: [
      { label: "サービス", href: "/service/" },
      { label: "Web運営", href: "/service/web/" },
      { label: "イベント受付", href: "/service/event/" },
      { label: "たらればボード", href: "/service/tarareba-board/" },
    ],
  },
  {
    title: "会社",
    links: [
      { label: "会社概要", href: "/company/" },
      { label: "思うこと", href: "/thoughts/" },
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

      {/* 出どころの表記。CC BY と CC BY-SA は表示が条件なので落とせない。
          現行サイト（site/company/）に出しているものと同じ内容。 */}
      <p className="ftr__credit">
        写真:{" "}
        <a href="https://www.metmuseum.org/art/collection/search/69235">伊勢型紙</a>
        （メトロポリタン美術館, CC0）、{" "}
        <a href="https://commons.wikimedia.org/wiki/File:India_-_Sights_%26_Culture_-_Hand-loom_pattern_cards_for_silk_sari_weaving_(2507306023).jpg">紋紙</a>
        ・{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Masson_Mills_WTM_10_Jacquard_Card_Cutter_5890.jpg">カード穿孔機</a>
        （CC BY / CC BY-SA, via Wikimedia Commons）、{" "}
        <a href="https://commons.wikimedia.org/wiki/File:A_woman_with_a_Hollerith_pantograph_punch.jpg">穿孔機</a>
        （パブリックドメイン）。
      </p>

      <p className="ftr__copy mono mono--asis">© 株式会社Ligula</p>
    </footer>
  );
}
