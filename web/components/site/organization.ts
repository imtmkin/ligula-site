/* 会社そのものの構造化データ。**単価や方針と同じで、ここが機械向けの正本。**
   画面側(`app/company/page.tsx` の FACTS、`app/law-1/page.tsx` の FACTS)を直したら、ここも見る。 */

/* **所在地を出すかどうか。既定は false(出さない)。**

   住所そのものは `/company/` と `/law-1/` で既に公開していて、隠してはいない。
   ただし「神奈川県秦野市をブランド訴求に使わない」という決定がある。
   構造化データに住所を入れると、AI は「神奈川県秦野市の会社」と要約するようになる。
   これはまさに避けたかった打ち出しなので、既定では出さない。

   出すと決めたら true にする。それだけで切り替わる。
   判断の材料: 地元の事業者から探されたいなら true が有利。
   「秦野の会社」と呼ばれたくないなら false。**今井の判断。** */
const SHOW_ADDRESS = false;

const ADDRESS = {
  "@type": "PostalAddress",
  postalCode: "257-0001",
  addressRegion: "神奈川県",
  addressLocality: "秦野市",
  streetAddress: "鶴巻北二丁目5番20号",
  addressCountry: "JP",
};

/* `@id` を固定する。これが無いと、ページごとに別の会社として読まれる。 */
export const ORG_ID = "https://ligula.jp/#organization";

export const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  /* **社名の表記はここでも崩さない。**L だけ大文字。 */
  name: "株式会社Ligula",
  alternateName: ["Ligula", "リグラ"],
  url: "https://ligula.jp/",
  logo: "https://ligula.jp/logo.png",
  email: "info@ligula.jp",
  /* 電話番号は出さない(`/law-1/` も「請求があれば開示」の扱い)。 */
  foundingDate: "2022-08-31",
  founder: { "@type": "Person", name: "今井 智紀" },
  description:
    "ホームページの開設・改修・運営、システム開発、SNS運用、イベント受付・記録、" +
    "自社プロダクトの開発・提供を行う会社。窓口とディレクションは社内で持ち、" +
    "撮影・ライティング・イベント当日は外部のメンバーと組む。",
  ...(SHOW_ADDRESS ? { address: ADDRESS } : { address: { "@type": "PostalAddress", addressCountry: "JP" } }),
};

export const website = {
  "@type": "WebSite",
  "@id": "https://ligula.jp/#website",
  url: "https://ligula.jp/",
  name: "株式会社Ligula",
  inLanguage: "ja",
  publisher: { "@id": ORG_ID },
};
