/* サイト共通のヘッダー。行き先は実在する URL だけを指す。 */

import Link from "next/link";

const NAV = [
  { label: "サービス", href: "/service/" },
  { label: "ワークス", href: "/works/" },
  { label: "思うこと", href: "/thoughts/" },
  { label: "会社", href: "/company/" },
];

export default function Header() {
  return (
    <header className="hdr">
      <Link href="/" className="hdr__mark" aria-label="株式会社Ligula トップへ">
        {/* ロゴは作り直さず、現行サイトと同じ画像をそのまま使う */}
        <img src="/logo-light.png" alt="株式会社Ligula" width={492} height={146} />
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
