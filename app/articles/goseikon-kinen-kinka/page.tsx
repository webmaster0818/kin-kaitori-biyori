import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-04: 「御成婚記念金貨」（御成婚記念 5万円金貨も同じページ）。出典: 造幣局「皇太子殿下御成婚記念 50,000円金貨幣」page21
   （純金・18g・27mm・平成5年・図柄 瑞鳥の鶴2羽と波／菊の御紋章と皇太子殿下のお印の梓）、「同5,000円銀貨幣」page22（純銀・15g・30mm）、
   「同500円白銅貨幣」page23（銅750 ニッケル250・7.2g・26.5mm）、財務省「記念貨幣一覧（2026.12.1現在）」（発行枚数 200万枚／500万枚／3,000万枚・
   引換開始日 平成5年9月9日／6月4日／6月4日・結婚の儀 平成5年6月9日）、e-Gov 通貨の単位及び貨幣の発行等に関する法律 7条。確認日 2026-12-07 */
const TITLE = "御成婚記念金貨（5万円金貨）の価値 — 純金18gの規格と、今日の金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/goseikon-kinen-kinka/";
const DESC = "平成5年の皇太子殿下御成婚記念5万円金貨・5千円銀貨・500円白銅貨の規格と発行枚数を造幣局と財務省の公式で確認し、金貨・銀貨に含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 18 * AU_B;
const silverValue = 15 * AG_B;
const under = Math.floor(2000000 / goldValue);

const FAQS = [
  { q: "御成婚記念金貨はいつ発行されましたか？", a: "財務省の記念貨幣一覧では、皇太子殿下御成婚（結婚の儀 平成5年6月9日）を記念して、5万円金貨が平成5年9月9日から、5千円銀貨と500円白銅貨が平成5年6月4日から引き換えられました。年銘はいずれも平成5年です。" },
  { q: "5万円金貨に含まれる金の値は？", a: `純金18gです。田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円で、額面5万円の約${(goldValue / 50000).toFixed(1)}倍です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "5千円銀貨は額面より高く売れますか？", a: `純銀15gで、田中貴金属の銀の店頭買取価格で計算した銀の値は約${yen(silverValue)}円です。${silverValue < 5000 ? "額面5,000円を下回るため、銀の値だけで見ると額面の方が高くなります" : "額面5,000円を上回ります"}（当サイトの計算）。` },
  { q: "5万円金貨は今も使えますか？", a: "記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。ただし金の値が額面を大きく上回るため、額面で使うと差額を失います。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "御成婚記念金貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-07", dateModified: "2026-12-07",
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

export default function GoseikonKinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">御成婚記念金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="御成婚記念金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">御成婚記念金貨（5万円金貨）の価値 — 純金18gの規格と、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>平成5年（1993年）の皇太子殿下御成婚を記念して発行された<strong>5万円金貨</strong>は、<strong>純金18g・直径27mm</strong>です。田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると、含まれる金の値は<strong>約{yen(goldValue)}円</strong>で、額面5万円の約{(goldValue / 50000).toFixed(1)}倍です。同じ記念で5千円銀貨と500円白銅貨も発行されています。</p>

        <h2>3種類の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>図柄（表）</th><th>発行枚数</th><th>引換開始</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>50,000円金貨</td><td>純金</td><td>18g・27mm</td><td>瑞鳥の鶴2羽と波</td><td>200万枚</td><td>平成5年9月9日</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>5,000円銀貨</td><td>純銀</td><td>15g・30mm</td><td>瑞鳥の鶴2羽と瑞雲</td><td>500万枚</td><td>平成5年6月4日</td><td>銀 約{yen(silverValue)}円</td></tr>
              <tr><td>500円白銅貨</td><td>銅750・ニッケル250（千分中）</td><td>7.2g・26.5mm</td><td>瑞鳥の鶴2羽と波</td><td>3,000万枚</td><td>平成5年6月4日</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「皇太子殿下御成婚記念 50,000円金貨幣」「同5,000円銀貨幣」「同500円白銅貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。裏面は3種類とも菊の御紋章と皇太子殿下のお印の梓です。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>ほかの記念金貨との比較</h2>
        <p>純金の記念金貨は、額面と重さの組み合わせが記念行事ごとに異なります。金の量で並べると、御成婚記念5万円金貨（18g）は、<Link href="/articles/gosokui-kinen-kinka/">天皇陛下御即位記念10万円金貨</Link>（平成2年・30g）や<Link href="/articles/gozaii60-kinen-kinka/">御在位60年記念10万円金貨</Link>（20g）より軽く、<Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念1万円金貨</Link>（15.6g）より重い位置にあります。額面1円あたりの金の量では、5万円金貨は10万円金貨より多くなります。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>記念金貨</th><th>額面</th><th>純金の重さ</th><th>金の値（今日）</th></tr></thead>
            <tbody>
              <tr><td>天皇陛下御即位記念（平成2年）</td><td>10万円</td><td>30g</td><td>約{yen(30 * AU_B)}円</td></tr>
              <tr><td>御在位60年記念</td><td>10万円</td><td>20g</td><td>約{yen(20 * AU_B)}円</td></tr>
              <tr><td>皇太子殿下御成婚記念</td><td>5万円</td><td>18g</td><td>約{yen(goldValue)}円</td></tr>
              <tr><td>長野オリンピック記念</td><td>1万円</td><td>15.6g</td><td>約{yen(15.6 * AU_B)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">規格は各記念金貨の造幣局のページによります。金の値は当サイトの計算です。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>枚数と支払調書</strong>: 1回の売却額が200万円を超えると、買い取った事業者が税務署に支払調書を提出します。金の値で計算すると、最新の価格では5万円金貨{under}枚までが200万円以下です（当サイトの計算。実際の買取価格で判断されます）。制度の詳細は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の RE:TANAKA は「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>ケース・状態</strong>: 記念貨幣としての評価は店によって異なります。金の値を下限の目安にして見積もりを比べます。金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>で解説しています。</li>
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
          <li>造幣局「皇太子殿下御成婚記念 50,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page21.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「5,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page22.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「500円白銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page23.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="goseikon-kinen-kinka" relatedSlugs={["gosokui-kinen-kinka", "gozaii60-kinen-kinka", "nagano-olympic-kinen-kouka", "kinka-kaitori-guide", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
