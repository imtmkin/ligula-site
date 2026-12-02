/* サイト共通のヘッダー。行き先は実在する URL だけを指す。

   画面に貼り付いたまま、章ごとに地の色を変える。
   固定にしただけだと、ペーパー調の章で白い社名が消え、本文の上に重なる
   （creative-direction.md「分かったこと 1」）。そこで、

   - ヘッダーの下端が、いまどの面の上にあるかをスクロール位置から求める
   - その面が持つ地の class（on-dark / on-navy / on-paper / on-brand）を
     ヘッダー自身に付け替える
   - 地の class がトークン（--ground / --ink / --ink-strong / --rule）を全部決めるので、
     文字の色も罫の色もついてくる
   - ロゴは白と濃色の2枚を置いて、紙の章だけ濃色に差し替える

   ヒーローの上にいるあいだは地を敷かない。最初の1画面を帯で汚さないため。

   IntersectionObserver は使わない。1pxの帯で面を拾う作りにできるが、
   開発中のプレビューでは発火せず（マージン無しでも0件）、動いているか
   確かめられなかった。状態をスクロール位置の関数にしておけば、
   逆向きに読み戻しても崩れない。SiteCube.tsx が章を拾うのと同じ考え方。 */

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const NAV = [
  { label: "サービス", href: "/service/" },
  { label: "ワークス", href: "/works/" },
  { label: "思うこと", href: "/thoughts/" },
  { label: "会社", href: "/company/" },
];

/* 面の class から、ヘッダーに当てる地の class を引く。
   .contact はブランド色の面だが、その class ごと持ってくると
   章のレイアウト（padding や grid）まで付いてくるので、
   ヘッダー用に .on-brand を別に用意して当てる。 */
const GROUND: ReadonlyArray<readonly [string, string]> = [
  ["contact", "on-brand"],
  ["on-paper", "on-paper"],
  ["on-navy", "on-navy"],
  ["on-dark", "on-dark"],
];
const GROUND_CLASSES = ["on-brand", "on-paper", "on-navy", "on-dark"];

function groundOf(el: Element): string | null {
  for (const [cls, out] of GROUND) if (el.classList.contains(cls)) return out;
  return null;
}

type Band = {
  ground: string;
  /* 地を透かす章。後ろにあるのは章の色ではなく body の地（--page-ground） */
  open: boolean;
  hero: boolean;
  top: number;
  bottom: number;
};

export default function Header() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hdr = ref.current;
    if (!hdr) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".hero, .sec, .ftr")
    ).filter((el) => groundOf(el));
    if (!els.length) return;

    let bands: Band[] = [];
    let last = "";
    let hdrH = 0;

    /* 面の位置を文書座標で控える。読むたびに測り直さない */
    const measure = () => {
      const h = hdr.offsetHeight;
      hdrH = h;
      /* 飛び先がヘッダーの下に隠れないよう、高さを CSS に渡す */
      document.documentElement.style.setProperty("--hdr-h", `${h}px`);
      const sy = window.scrollY;
      bands = els.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          ground: groundOf(el)!,
          open: el.classList.contains("sec--open"),
          hero: el.classList.contains("hero"),
          top: r.top + sy,
          bottom: r.bottom + sy,
        };
      });
    };

    const update = () => {
      if (!bands.length) return;
      /* ヘッダーの下端が乗っている面。見つからなければ最初の面。
         高さは measure() で控えた値を使う。ここで offsetHeight を読むと
         スクロールのたびにレイアウトを起こす。 */
      const line = window.scrollY + hdrH;
      const b =
        bands.find((x) => line >= x.top && line < x.bottom) ??
        (line < bands[0].top ? bands[0] : bands[bands.length - 1]);
      const key = `${b.ground}/${b.open}/${b.hero}`;
      if (key === last) return;
      last = key;
      hdr.classList.remove(...GROUND_CLASSES);
      hdr.classList.add(b.ground);
      hdr.dataset.pinned = String(!b.hero);
      hdr.dataset.open = String(b.open);
    };

    const refresh = () => { measure(); update(); };

    /* requestAnimationFrame で間引かない。隠れたタブでは rAF が止まるので、
       「いま1回ぶん予約済み」の印が立ったまま固まり、タブに戻っても
       二度と更新されなくなる。update() はレイアウトを読まず、
       控えた数値を11個なぞるだけなので、そのまま呼んで足りる。 */
    const onScroll = () => update();

    refresh();
    /* 字が届いて行数が変わると面の高さも変わる。body の寸法を見て測り直す */
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refresh);
    /* 隠れているあいだのスクロールは取りこぼす。戻ったら引き直す */
    document.addEventListener("visibilitychange", refresh);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <header className="hdr on-dark" data-pinned="false" data-open="false" ref={ref}>
      <Link href="/" className="hdr__mark" aria-label="株式会社Ligula トップへ">
        {/* ロゴは作り直さず、現行サイトと同じ画像をそのまま使う。
            名前はリンクの aria-label が読み上げるので alt は空にする */}
        <img className="hdr__logo hdr__logo--light" src="/logo-light.png" alt=""
             width={492} height={146} />
        <img className="hdr__logo hdr__logo--dark" src="/logo.png" alt=""
             width={492} height={146} />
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
