import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

/* output: "export" では、これを書かないとビルドが落ちる。
   書き出す先が1つのファイルなので、静的で正しい。 */
export const dynamic = "force-static";

/* サイトマップは手で書かない。ビルド時に app/ を数えて作る。
   2026-12-07 まで本番にあった sitemap.xml は旧サイトが置いた手書きのもので、
   lastmod が 2026-11-06 のまま、/works/ /vision/ /thoughts/ /service/ が
   1つも載っていなかった。手書きだと必ずこうなるので、数える側に寄せた。

   lastmod と priority は書かない。priority は検索側が見ていないし、
   lastmod は「全ページが今日更新された」と嘘をつくことになる(ビルド日時しか
   手元に無い)。日付が無いサイトマップは、嘘の日付より扱いが良い。 */

const APP = join(process.cwd(), "app");

/* デプロイから外しているページは載せない(deploy/push-to-xserver.sh の --exclude)。 */
const EXCLUDE = new Set(["studio"]);
/* /service/web/ と同じ中身なので、正式な URL のほうだけ載せる。 */
const DUPLICATE = new Set(["/diagnosis"]);

function routes(dir: string, base = ""): string[] {
  const found: string[] = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    /* (group) や [slug]、_private は URL にならない */
    if (/^[([_.]/.test(e.name)) continue;
    if (EXCLUDE.has(e.name)) continue;
    const path = `${base}/${e.name}`;
    const sub = join(dir, e.name);
    const files = readdirSync(sub);
    if (files.includes("page.tsx") || files.includes("page.ts")) found.push(path);
    found.push(...routes(sub, path));
  }
  return found;
}

export default function sitemap(): MetadataRoute.Sitemap {
  /* trailingSlash: true なので、実際に配信される URL の形に合わせる */
  const paths = ["", ...routes(APP).filter((p) => !DUPLICATE.has(p))].map((p) => `https://ligula.jp${p}/`);
  return paths.sort().map((url) => ({ url }));
}
