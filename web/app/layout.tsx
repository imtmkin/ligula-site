import type { Metadata } from "next";
import { Manrope, Noto_Sans_JP, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/site/JsonLd";
import { organization, website } from "@/components/site/organization";

/* フォントは自分のドメインから配る。外部CDNへ取りに行かせない */
const en = Manrope({
  subsets: ["latin"], weight: ["400", "500", "600"],
  variable: "--font-en", display: "swap",
});
const jp = Noto_Sans_JP({
  subsets: ["latin"], weight: ["400", "500"],
  variable: "--font-jp", display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"], weight: ["400"],
  variable: "--font-mono", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ligula.jp"),
  title: {
    default: "株式会社Ligula｜組み合わせは、無限だ。",
    template: "%s｜株式会社Ligula",
  },
  description:
    "株式会社Ligulaは、異なる可能性を組み合わせ、共創によって新しい価値と事業を生み出す会社です。共創型開発、BPO・業務運用、自社プロダクト・新規事業。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${en.variable} ${jp.variable} ${mono.variable}`}>
      <body>
        {children}
        {/* 構造化データは全ページに置く。AI は入口を選べないので、
            どのページを拾われても会社が分かる状態にしておく。
            `@id` を固定しているので、20ページぶんが同じ1社として読まれる。 */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [organization, website],
          }}
        />
      </body>
    </html>
  );
}
