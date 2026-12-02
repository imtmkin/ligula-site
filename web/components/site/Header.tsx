/* サイト共通のヘッダー。行き先は現行サイトに実在する URL だけを指す。 */

import Link from "next/link";

const NAV = [
  { label: "事業", href: "#business" },
  { label: "共創", href: "#co-creation" },
  { label: "会社", href: "/company/" },
];

export default function Header() {
  return (
    <header className="hdr">
      <Link href="/" className="hdr__mark en" aria-label="株式会社Ligula トップへ">
        Ligula
      </Link>
      <nav className="hdr__nav" aria-label="メインメニュー">
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
        <a className="hdr__cta" href="/inquiry/">お問い合わせ</a>
      </nav>
    </header>
  );
}
