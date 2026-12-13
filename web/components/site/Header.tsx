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

/* 2026-12-05 今井さんの指示で英語にした。
   各ページの見出しの上にはもともと英語の札（SERVICE / WORKS / PHILOSOPHY …）が
   出ていて、トップのキューブも面の名前を英語で持っている。帯だけが和文だった。

   **CSS の text-transform で大文字にしない。**ここに大文字で書く。
   `.mono` を当てると画面だけ大文字になる作りがあり、社名に当たると
   「LIGULA」になってしまう（表記は 株式会社Ligula）。
   同じ仕掛けをナビに使うと、直すときに事故の種が1つ増える。

   2026-12-05、情報設計の指示書に合わせて中身を入れ替えた。
   前は SERVICE / WORKS / PHILOSOPHY / COMPANY で、**事業と会社と思想が
   同じ重さで並んでいた。**いまは「私たちについて・事業紹介・プロジェクト・
   ビジョン・お問い合わせ」の5つ（指示書 §8）。会社概要は COMPANY を
   独立させず、私たちについて（/thoughts/）の中から行けるようにする。

   札の言葉は英語のまま（2026-12-05 今井さんの指示）。指示書は和文で
   書いてあるが、あれは**並びの指定**であって言葉の指定ではないと読んだ。
   和文に戻すなら ABOUT→私たちについて の順で置き換えるだけでよい。

   行き先の URL は既存のものを使う（§8「既存URLは可能な限り維持する」）。
   VISION だけ新しい（/vision/）。 */
const NAV = [
  { label: "ABOUT", ja: "私たちについて", href: "/thoughts/" },
  { label: "BUSINESS", ja: "事業紹介", href: "/service/" },
  { label: "PROJECTS", ja: "プロジェクト", href: "/works/" },
  { label: "VISION", ja: "長期ビジョン", href: "/vision/" },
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

    /* requestAnimationFrame で間引かない。隠れたタブでは rAF が止まるので、
       「いま1回ぶん予約済み」の印が立ったまま固まり、タブに戻っても
       二度と更新されなくなる。update() はレイアウトを読まず、
       控えた数値を11個なぞるだけなので、そのまま呼んで足りる。 */
    const onScroll = () => update();

    /* 狭い画面では、メニューを開くパネル（popover）にする。
       広い画面では帯の中に並べたいので、popover を外す（外さないと
       最前面の層に居座って帯に並ばない）。

       popover がない環境では属性を足さない。足さなければ CSS 側で
       そのまま折り返して2段になるので、JavaScript なしでも
       JavaScript ありで popover が効かない環境でも、4ページに行ける。
       これで CDN からポリフィルを読む必要もない。

       popover プロパティではなく setAttribute / removeAttribute を使う
       （プロパティで触ると、ポリフィル併用時に取りこぼしが起きる）。 */
    const menu = hdr.querySelector<HTMLElement>("#hdr-menu");
    const canPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    const narrow = window.matchMedia("(max-width:640px)");
    const syncMenu = () => {
      if (!menu || !canPopover) return;
      const want = narrow.matches ? "auto" : null;
      /* いまと同じなら触らない。同じ値でも setAttribute すると
         属性を付け替えたことになり、開いているパネルが閉じる。
         スマホは画面を繰ると URL 欄が出入りして幅と高さが変わるので、
         触りに行くと、開いたメニューが勝手に閉じる。 */
      if (menu.getAttribute("popover") === want) return;
      if (want) menu.setAttribute("popover", want);
      else menu.removeAttribute("popover");
    };
    syncMenu();
    narrow.addEventListener("change", syncMenu);

    /* 幅の判定を matchMedia の change だけに任せない。
       イベントが来なかったぶんは、ここで拾い直す。
       syncMenu は、変える必要がないときは何もしない。 */
    const refresh = () => { syncMenu(); measure(); update(); };

    refresh();
    /* 字が届いて行数が変わると面の高さも変わる。body の寸法を見て測り直す */
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);

    /* 和文の Webフォントは、仮の字で組んでから差し替わる。
       body の高さが変わるぶんは上の ResizeObserver が拾うが、
       帯そのものの高さが変わるぶんは拾えない（帯は固定配置なので
       body の寸法に出ない）。--hdr-h は飛び先の余白と、どの面の上に
       いるかの判定に使うので、ずれたままだと両方ずれる。
       外れたあとに呼ばれても困らないよう、戻ってきたか確かめる。 */
    let live = true;
    document.fonts?.ready.then(() => { if (live) refresh(); });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refresh);
    /* 隠れているあいだのスクロールは取りこぼす。戻ったら引き直す */
    document.addEventListener("visibilitychange", refresh);
    return () => {
      live = false;
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
      narrow.removeEventListener("change", syncMenu);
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
        {/* 問い合わせは畳まない。狭い画面でも帯に出したままにする。
            行き先は /inquiry/ ではなく、いま見ているページの最後にある
            問い合わせの節（Contact の id="say"）。全ページがこの節を持つので、
            ページを読み込み直さずにその場で下へ飛べる。
            /inquiry/ は現行サイトから続いている URL なので残してあるが、
            中身は /#say へ飛ばすだけなので、ここから指すと一度余計に往復する。 */}
        <a className="hdr__cta" href="#say">CONTACT</a>
        {/* 開くボタンは、開く対象のすぐ前に置く。離すとブラウザが
            aria-details を勝手に足す。狭い画面でだけ出す（CSS） */}
        {/* 絵だけにしている。「メニュー」の字を添えると、ロゴ132px +
            問い合わせ113px + ボタン99px で 375px の画面に収まらず、
            ヘッダーが2段に折り返す。名前は aria-label が持つ。 */}
        <button className="hdr__burger" type="button" aria-label="メニュー"
                popoverTarget="hdr-menu" popoverTargetAction="toggle"
                aria-controls="hdr-menu">
          <span className="nav-cube" aria-hidden="true">
            {[0, 1, 2].map(row => (
              <span className="nav-cube__layer" key={row}>
                <span className="nav-cube__front" />
                <span className="nav-cube__side" />
                <span className="nav-cube__top" />
              </span>
            ))}
          </span>
        </button>
        <ul className="hdr__links" id="hdr-menu">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>
                <span className="hdr__tiles" aria-hidden="true">
                  {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
                </span>
                <span className="en">{n.label}</span>
                <span className="hdr__ja" lang="ja">{n.ja}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
