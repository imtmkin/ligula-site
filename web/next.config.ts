import type { NextConfig } from "next";

/* 静的に書き出して、いまの Xserver へ置く。DNS もメールも触らない。
   既存サイトの URL が /company/ の形なので trailingSlash を合わせる。 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
