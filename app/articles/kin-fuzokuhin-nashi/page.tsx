import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

function BreadcrumbSchema() {
  const d = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "保証書・箱なしでも金買取できる？", item: "https://gold-biyori.com/articles/kin-fuzokuhin-nashi/" },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}
function ArticleSchema() {
  const d = { "@context": "https://schema.org", "@type": "Article",
    headline: "保証書・箱なしでも金買取できる？｜査定への影響", description: "付属品なしの金買取を解説。保証書・箱がなくても売れるのか、査定額への影響と、それでも高く売るコツを紹介します。",
    datePublished: "2026-06-05", dateModified: "2026-06-05",
    author: { "@type": "Organization", name: "金買取びより編集部" },
    publisher: { "@type": "Organization", name: "金買取びより" } };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}
function FaqSchema() {
  const d = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "箱や保証書がなくても売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。金は素材価値が中心のため、付属品がなくても買取可能です。" } },
      { "@type": "Question", name: "付属品なしだと安くなりますか？", acceptedAnswer: { "@type": "Answer", text: "素材買取では大きな差は出ませんが、ブランドジュエリーは付属品があると有利です。" } },
      { "@type": "Question", name: "刻印がない場合は？", acceptedAnswer: { "@type": "Answer", text: "業者が比重・成分検査で純度を判定するため売却可能です。" } }
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "保証書・箱なしでも金買取できる？｜査定への影響",
  description: "付属品なしの金買取を解説。保証書・箱がなくても売れるのか、査定額への影響と、それでも高く売るコツを紹介します。",
  alternates: { canonical: "https://gold-biyori.com/articles/kin-fuzokuhin-nashi/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">付属品なしでも売れる？の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">複数社の査定額を比較することをおすすめします。査定はいずれも無料です。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function KinFuzokuhinNashiPage() {
  return (
    <>
      <FaqSchema /><BreadcrumbSchema /><ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-fuzokuhin.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-fuzokuhin-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">保証書・箱なしでも金買取できる？</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-area.png" alt="【2026年最新】保証書・箱なしでも金買取できる？" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">【2026年最新】保証書・箱なしでも金買取できる？</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>
        <p>「保証書や箱を捨ててしまった」——付属品がなくても金製品は売却できます。素材価値が評価の中心だからです。</p>
        <h2>ポイント</h2>
        <ul>
          <li>金は素材価値が中心のため付属品なしでも売れる</li>
          <li>ブランド品は付属品があると評価が上がる</li>
          <li>刻印があれば純度確認はスムーズ</li>
        </ul>
        <CtaBox />
        <h2>よくある質問</h2>
        <div className="space-y-3 not-prose">
          {[
            {
              q: "箱や保証書がなくても売れますか？",
              a: "はい。金は素材価値が中心のため、付属品がなくても買取可能です。",
            },
            {
              q: "付属品なしだと安くなりますか？",
              a: "素材買取では大きな差は出ませんが、ブランドジュエリーは付属品があると有利です。",
            },
            {
              q: "刻印がない場合は？",
              a: "業者が比重・成分検査で純度を判定するため売却可能です。",
            },
          ].map((faq) => (
            <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 font-medium text-sm">
                <span>{faq.q}</span>
                <svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
        <GoldPriceTrend />
        <ExpertQA category="howto" />
        <ServiceCaptureGrid label="当サイトで比較している買取サービス4社の公式サイト" />
        <RelatedArticles currentSlug="kin-fuzokuhin-nashi" relatedSlugs={["kin-kaitori-tetsuzuki-guide", "kin-jundo-mikata", "kin-nisemono-mikata", "kin-takaku-uru", "kaitori-houhou-hikaku"]} />
        <DealerComparisonTable heading="付属品なしでも売れる？の買取で使える主要サービス比較" intro="公式情報をもとに金買取サービスを比較しました。" />
        <h2>まとめ</h2>
        <p>金・貴金属を高く売る最大のコツは<strong>複数業者の比較</strong>です。金相場が金相場は歴史的な高値圏にあるため、お手元の品を見直す機会としてご活用ください。まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で買取価格を確認してみてください。査定は完全無料です。</p>
      </article>
    </div>
    </>
  );
}
