import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Contact from "@/components/sections/Contact";
import SiteCube from "@/components/experience/SiteCube";
import { ArticleLede, ArticleFoot } from "@/components/sections/NewsArticle";

export const metadata: Metadata = {
  title: "Spalie を株式会社WASABI へ譲渡しました",
  description:
    "アパレルブランド「Spalie（スペイリー）」の事業を、移動式ゴミ箱事業「BinGo」を運営する株式会社WASABI へ譲渡しました。",
};

/* 共同で出した発表なので、相手方の社名・代表者名・コメントがそのまま入る。
   現行サイトで公開済みの文面を1文字も変えずに運ぶ。要約も言い換えもしない。 */

export default function Page() {
  return (
    <>
      <SiteCube turnBase={3.8} />
      <Header />
      <ArticleLede id="ar-h" slug="spalie_ma" head={<>Spalie を<br />WASABI へ譲渡</>} />

      <section className="sec on-paper" data-scene="17" aria-labelledby="ar-body">
        <div className="pg__say">
          <p className="mono">Transfer</p>
          <h2 id="ar-body" className="sec__h">
            ミッションを早めるための、<br />提携です。
          </h2>
        </div>
        <div className="pg__body prose">
          <p>
            株式会社Ligula（本社：神奈川県秦野市、代表取締役：今井 智紀、以下「Ligula社」）は、
            展開するアパレルブランド「Spalie（スペイリー）」の事業を、
            移動式ゴミ箱事業「BinGo」を運営する株式会社WASABI
            （本社：東京都渋谷区、代表取締役：木戸 洵成、以下「WASABI社」）へ譲渡しました。
          </p>
          <p>
            本件は、環境問題に対する社会の行動変容を促すという共通のミッションを持つ両社が、
            それぞれの強みを活かし、その実現を早めることを目的としています。
          </p>
          <h3>背景</h3>
          <p>
            Ligula社が展開してきた「Spalie」は、“ゴミを拾う宇宙人”をトレードマークに、
            「地球と自分の未来を考える」というミッションを掲げてきました。
          </p>
          <p>
            一方、WASABI社が運営する「BinGo」は、街中のゴミ問題を若者から解決することを軸に、
            捨てたいときに捨てられる場所を作るため、移動式のゴミ箱を展開してきました。
          </p>
          <p>
            かねてより両社はコラボレーションを通じて連携してきましたが、
            Spalie の掲げるミッションを持続的に社会へ浸透させるには、
            現場での行動を促す BinGo と、意識を変えるメッセージを持つ Spalie の統合が
            必要だという結論に至りました。
          </p>
          <p>
            これにより WASABI社は BinGo の活動をアパレルという形で表現し、
            Ligula社は主力ブランドである Liguee に資源を集中します。
          </p>

          <h3>株式会社Ligula 代表取締役 今井 智紀</h3>
          <p>
            Ligula社は Liguee を中心に新たな世界への一歩目を後押ししてきましたが、
            その一歩を踏み出す基盤となる地球環境の課題は避けて通れません。
            Spalie は、その問いに宇宙的な視点から光を当てるブランドとして生まれました。
            Spalie が掲げる「自分と地球の未来」を本気で実現するには、
            ゴミ拾いという具体的な行動を全国に広めている WASABI社の実行力が欠かせないと、
            代表の木戸氏との度重なる意見交換で確信しました。
            今回は単なるブランドの売却ではなく、共通のミッションを早めるための提携です。
          </p>

          <h3>株式会社WASABI 代表取締役 木戸 洵成 氏</h3>
          <p>
            WASABI社は街中のゴミ問題を若者の力で解決することを軸に、
            移動式ゴミ箱広告 BinGo を展開してきました。
            活動のなかで、ゴミ問題の解決だけでなく、インバウンドの方への対応や
            道ゆく人とのコミュニケーションなど、町全体を活性化させる活動だと確信しています。
            この活動をより多くの人に広めるために、
            今井氏率いる Ligula社の Spalie との提携を決断しました。
            今後は Spalie のデザインを使ったユニフォームでの活動や、
            全国で支援してくださる方にも Spalie の服を着てもらい、
            ゴミ拾い活動を行っていきたいと考えています。
          </p>
        </div>

        <dl className="facts pg__full" style={{ marginTop: "3.2rem" }}>
          <dt>譲渡先</dt>
          <dd>
            株式会社WASABI<br />
            所在地：東京都渋谷区／代表取締役　木戸 洵成／移動式ゴミ箱事業「BinGo」等の企画・運営／{" "}
            <a className="en" href="https://wasabi-jp.biz">wasabi-jp.biz</a>
          </dd>
        </dl>
      </section>

      <ArticleFoot slug="spalie_ma" />
      <Contact scene="18" />
      <Footer />
    </>
  );
}
