import type { Metadata } from "next";
import { Manrope, Noto_Sans_JP, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/site/Analytics";
import JsonLd from "@/components/site/JsonLd";
import { organization, website } from "@/components/site/organization";
import { GA_ID, SEARCH_CONSOLE } from "@/lib/google";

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
  ...(SEARCH_CONSOLE && { verification: { google: SEARCH_CONSOLE } }),
  metadataBase: new URL("https://ligula.jp"),
  title: {
    default: "株式会社Ligula｜組み合わせは、無限だ。",
    template: "%s｜株式会社Ligula",
  },
  description:
    "株式会社Ligulaは、地域に根ざした事業者とともに、ホームページの改修・運営や経営課題の支援、イベント受付代行に取り組んでいます（Ligula Business Solutions）。宿泊の Ligula Places、ブランドや音楽の Ligula Entertainment も準備を進めています。",
  /* SNS に貼ったときの画像。題名と説明は各ページのものが自動で入る。
     画像を差し替えるときはファイル名を変える（X などは同じ URL の画像を覚えている）。 */
  openGraph: {
    type: "website", siteName: "株式会社Ligula", locale: "ja_JP",
    images: [{ url: "/img/og/ligula-home.jpg", width: 1200, height: 630, alt: "株式会社Ligula　組み合わせは、無限だ。" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${en.variable} ${jp.variable} ${mono.variable}`}>
      <body>
        {children}
        {GA_ID && <Analytics />}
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
