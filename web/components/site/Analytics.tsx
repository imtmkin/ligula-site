/* Google アナリティクス（GA4）。2026-12-19。

   - 本番（ligula.jp）でだけ動く。手元の確認や共有ページの閲覧は数えない。
   - 広告向けの機能（Google シグナル、広告の個人向け最適化）は切る。
   - 問い合わせの入口が押された回数を contact_click として送る。
     送るのは種類とページだけ。**欄に書かれた文は送らない。** */

"use client";

import { useEffect } from "react";
import { GA_ID } from "@/lib/google";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID || window.location.hostname !== "ligula.jp") return;
    const w = window as W;

    if (!w.gtag) {
      w.dataLayer = w.dataLayer || [];
      // gtag.js は配列ではなく arguments を受け取る決まり
      w.gtag = function () { w.dataLayer!.push(arguments); };
      w.gtag("js", new Date());
      w.gtag("config", GA_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const tag = document.createElement("script");
      tag.async = true;
      tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.append(tag);
    }

    const send = (method: string) => w.gtag?.("event", "contact_click", { method });
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) send("mail");
      else if (href.startsWith("https://buy.stripe.com/")) send("payment");
    };
    const onSubmit = (e: SubmitEvent) => {
      if ((e.target as Element | null)?.matches?.(".ask__form")) send("ask_form");
    };
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
