import { notFound } from "next/navigation";
import CubeStudy from "@/components/experience/CubeStudy";

/* 素材スタディ。開発中だけのページ。
 *
 * 本番ビルドでは 404 にする。書き出し（output: export）は
 * ビルド時に走るので、公開物に studio の中身は一切出ない。
 * deploy 側の --exclude と二重に守る（要件 §9.7
 * 「非公開情報はCSSによる非表示で管理しない」の考え方に合わせる）。 */
export default function Studio() {
  if (process.env.NODE_ENV === "production") notFound();
  return <CubeStudy />;
}
