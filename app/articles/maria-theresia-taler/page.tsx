import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261214-02: 「マリアテレジア ターラー」。
   出典: オーストリア造幣局（Münze Österreich）「Maria-Theresien-Taler Silber NP」（Historische Nachprägung・Normalprägung・直径42,00mm・
   Ag 833,3・Feingewicht 23,39g・Gesamtgewicht 28,07g・1741年初鋳・1780年から同じ図柄と年号・オーストリアでの法定通貨は1858年まで・
   帝国内外の各地（ボンベイ等）で鋳造・標語 Justitia et Clementia・42,97ユーロ〔20% USt 込み・2026-12-14 表示〕）、
   田中貴金属 RE:TANAKA「お買取りできないもの」（通貨の記載がある外国製コイン）。確認日 2026-12-14。
   銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "マリアテレジア・ターラー銀貨の価値 — 1780年銘の後鋳貨の規格と、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/maria-theresia-taler/";
const DESC = "マリア・テレジア・ターラー（1780年銘・オーストリア造幣局の後鋳貨）の重さ28.07g・銀833.3／1000・純銀23.39gをオーストリア造幣局の公式で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const TOTAL = 28.07;
const FINE_G = 23.39;
const MM = 42.0;
const EUR = 42.97;
const OZ = 31.1035;
const ICHIEN_AG = 26.96 * 0.9; // 一円銀貨（造幣局 26.96g × 銀90%）

const FAQS = [
  { q: "マリアテレジア・ターラーに含まれる銀は何グラムですか？", a: `オーストリア造幣局の製品情報では、総重量28.07g・銀833.3／1000で、純銀の重さ（Feingewicht）は23.39gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で計算すると約${yen(FINE_G * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "年号が1780年なのはなぜですか？", a: "オーストリア造幣局によると、ターラーは1741年に初めて鋳造され、その後何度か図柄が変わりましたが、1780年からは同じ図柄・同じ年号「1780」で作られ続けています。現在もオーストリア造幣局で鋳造されているため、年号だけでは作られた時期を判断できません。" },
  { q: "今も使えるお金ですか？", a: "オーストリア造幣局の説明では、オーストリアでの法定通貨としての扱いは1858年までです。現在オーストリア造幣局が販売しているものは「Historische Nachprägung（歴史的な後鋳貨）」として扱われています。" },
  { q: "新品はいくらで売られていますか？", a: `オーストリア造幣局の通販では、1枚${EUR.toFixed(2)}ユーロ（20%の付加価値税込み・2026年12月14日表示）です。純銀1gあたり約${(EUR / FINE_G).toFixed(2)}ユーロになります（当サイトの計算）。` },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "マリアテレジア・ターラー銀貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-14", dateModified: "2026-12-14",
    author: { "@type": "Organization", name: "金買取びより編集部" }, publisher: { "@type": "Organization", name: "金買取びより", url: "https://gold-biyori.com" } };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(art) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
  </>);
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
};

export default function MariaTheresiaTalerPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">マリアテレジア・ターラー銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="マリアテレジア・ターラー銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">マリアテレジア・ターラー銀貨の価値 — 1780年銘の後鋳貨の規格と、含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月14日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月14日にオーストリア造幣局の公式で確認</p>

        <p>マリア・テレジア・ターラーは、年号「1780」の入った大型の銀貨で、オーストリア造幣局（Münze Österreich）が現在も「歴史的な後鋳貨」として鋳造・販売しています。公式の規格は<strong>総重量28.07g・銀833.3／1000・純銀23.39g・直径42mm</strong>です。含まれる銀の値は、最新の田中貴金属の銀の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(FINE_G * AG_B)}円</strong>です（当サイトの計算）。</p>

        <h2>規格（オーストリア造幣局の製品情報）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>製品名</td><td>Maria-Theresien-Taler Silber NP（Historische Nachprägung＝歴史的な後鋳貨）</td></tr>
              <tr><td>品質</td><td>Normalprägung（通常の仕上げ）</td></tr>
              <tr><td>素材・品位</td><td>銀 833.3／1000</td></tr>
              <tr><td>総重量・純銀の重さ</td><td>{TOTAL}g・{FINE_G}g</td></tr>
              <tr><td>直径</td><td>{MM.toFixed(2)}mm</td></tr>
              <tr><td>年号・図柄</td><td>1780年。表は寡婦のベールを着けた女帝、裏は双頭の鷲・帝冠・紋章と標語「Justitia et Clementia（正義と寛容）」</td></tr>
              <tr><td>新品の販売価格</td><td>{EUR.toFixed(2)}ユーロ（20%の付加価値税込み・2026年12月14日表示）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: オーストリア造幣局「Maria-Theresien-Taler Silber NP」（2026年12月14日確認）。銀の値は「純銀の重さ×田中貴金属の銀の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>年号が1780年のまま作られ続けている理由</h2>
        <p>オーストリア造幣局によると、ターラーは1741年に初めて鋳造され、何度か図柄が変わったあと、<strong>1780年からは同じ図柄・同じ年号で作られています</strong>。オーストリアで法定通貨だったのは1858年までですが、神聖ローマ帝国やハプスブルク家の領地の各地の造幣所だけでなく、ボンベイ（現在のムンバイ）など域外でも鋳造された、国際的に知られた銀貨です。</p>
        <p>そのため、手元のターラーが18世紀のものか近年の後鋳貨かは、年号では見分けられません。銀の量で考える場合は、上の規格（純銀23.39g）が目安になります。</p>

        <h2>ほかの銀貨と銀の量を比べる</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>銀貨</th><th>含まれる銀</th><th>ターラーとの比</th><th>銀の値（{pubLabel}）</th></tr></thead>
            <tbody>
              <tr><td>マリアテレジア・ターラー</td><td>{FINE_G}g</td><td>1.00</td><td>約{yen(FINE_G * AG_B)}円</td></tr>
              <tr><td><Link href="/articles/ichien-ginka/">一円銀貨</Link>（26.96g・銀90%）</td><td>約{ICHIEN_AG.toFixed(2)}g</td><td>{(ICHIEN_AG / FINE_G).toFixed(2)}</td><td>約{yen(ICHIEN_AG * AG_B)}円</td></tr>
              <tr><td>純銀1トロイオンス（{OZ}g）</td><td>{OZ}g</td><td>{(OZ / FINE_G).toFixed(2)}</td><td>約{yen(OZ * AG_B)}円</td></tr>
              <tr><td><Link href="/articles/doitsu-5mark-ginka/">西ドイツ 5マルク銀貨</Link>（11.2g・銀625）</td><td>7.0g</td><td>{(7.0 / FINE_G).toFixed(2)}</td><td>約{yen(7.0 * AG_B)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">ターラーの銀は、明治の一円銀貨とほぼ同じ量で、1トロイオンスの約{(FINE_G / OZ * 100).toFixed(0)}%です。銀の値はいずれも当サイトの計算です。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（2026年12月14日確認）。外国コインを扱う店かを先に確認し、ターラーの買取の可否を問い合わせます。</li>
          <li><strong>重さと直径を確かめる</strong>: 公式の後鋳貨は28.07g・42mmです。大きく外れる場合は、銀の比率が違うものや別の製品の可能性があります。</li>
          <li><strong>新品価格との差を知っておく</strong>: 新品は1枚{EUR.toFixed(2)}ユーロ（税込み）で、銀の値に鋳造・販売の費用と税が加わった価格です。買取の提示額は、上の銀の値と並べて確かめます。</li>
          <li>同じオーストリア造幣局の後鋳の金貨は<Link href="/articles/ducat-kinka/">ダカット金貨</Link>、銀製品全般は<Link href="/articles/silver-kaitori/">銀の買取ガイド</Link>をご覧ください。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="space-y-3 not-prose">
          {FAQS.map((faq) => (
            <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 font-medium text-sm">
                <span>{faq.q}</span>
                <svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>

        <h2>出典</h2>
        <ul className="text-sm">
          <li>オーストリア造幣局（Münze Österreich）「Maria-Theresien-Taler Silber NP」<a href="https://www.muenzeoesterreich.at/produkte/maria-theresien-taler-silber-np" target="_blank" rel="noopener noreferrer">muenzeoesterreich.at</a></li>
          <li>造幣局 150周年特設サイト「1円の歴史」（一円銀貨の重さ）・田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月14日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="maria-theresia-taler" relatedSlugs={["ducat-kinka", "doitsu-5mark-ginka", "ichien-ginka", "vienna-kinka-kaitori", "silver-kaitori", "ounce-gram", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
