import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-04: 「東京オリンピック 1964 記念硬貨」。出典: 造幣局「東京オリンピック記念1,000円銀貨幣」「同100円銀貨幣」
   （品位 銀925 銅75・20g・35mm／銀600 銅300 亜鉛100・4.8g・22.6mm・図柄）、財務省「記念貨幣一覧（2026.12.1現在）」
   （発行枚数 1,500万枚／8,000万枚・引換開始 昭和39年10月2日／9月21日）、e-Gov 通貨の単位及び貨幣の発行等に関する法律 7条・附則8条。
   確認日 2026-12-07。銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "東京オリンピック（1964年）記念硬貨の価値 — 1000円銀貨・100円銀貨の規格と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/tokyo-olympic-1964-kinen-kouka/";
const DESC = "昭和39年（1964年）の東京オリンピック記念1,000円銀貨・100円銀貨の品位・重さ・発行枚数を造幣局と財務省の公式で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const ag1000 = 20 * 0.925;
const ag100 = 4.8 * 0.6;
const v1000 = ag1000 * AG_B;
const v100 = ag100 * AG_B;

const FAQS = [
  { q: "1964年の東京オリンピック記念硬貨は何種類ありますか？", a: "造幣局・財務省の一覧では、1,000円銀貨と100円銀貨の2種類です。金貨は発行されていません。1,000円銀貨は富士山と桜、100円銀貨は聖火台と五輪マークの図柄です。" },
  { q: "東京オリンピック記念1000円銀貨に含まれる銀の値は？", a: `銀92.5%・20gで、含まれる銀は${ag1000.toFixed(1)}gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B.toLocaleString()}円）で計算すると約${yen(v1000)}円で、${v1000 > 1000 ? "額面1,000円を上回ります" : "額面1,000円を下回ります"}（当サイトの計算・買取価格そのものではありません）。` },
  { q: "100円銀貨にも銀が入っていますか？", a: `入っています。品位は銀60%・銅30%・亜鉛10%、重さ4.8gで、含まれる銀は${ag100.toFixed(2)}gです。今日の銀の値で計算すると約${yen(v100)}円です（当サイトの計算）。` },
  { q: "今もお金として使えますか？", a: "使えます。通貨の単位及び貨幣の発行等に関する法律の附則8条で、オリンピック東京大会記念の千円の臨時補助貨幣と旧臨時通貨法による臨時補助貨幣は、同法の貨幣とみなされています。ただし、含まれる銀の値が額面を上回る場合、額面で使うとその差額を失います。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "東京オリンピック（1964年）記念硬貨の価値", item: URL },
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

export default function TokyoOlympic1964KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">東京オリンピック（1964年）記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="東京オリンピック（1964年）記念硬貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">東京オリンピック（1964年）記念硬貨の価値 — 1000円銀貨・100円銀貨の規格と銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>昭和39年（1964年）の東京オリンピックでは、<strong>1,000円銀貨と100円銀貨</strong>の2種類の記念貨幣が発行されました（金貨はありません）。財務省の「記念貨幣一覧」で最初に掲載されている記念貨幣です。どちらも銀を含んでおり、最新の田中貴金属の銀の店頭買取価格（{pubLabel}）で計算すると、含まれる銀の値は1,000円銀貨が<strong>約{yen(v1000)}円</strong>、100円銀貨が<strong>約{yen(v100)}円</strong>です。</p>

        <h2>2種類の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>品位（千分中）</th><th>重さ・直径</th><th>図柄（表／裏）</th><th>発行枚数</th><th>引換開始</th><th>含まれる銀・銀の値</th></tr></thead>
            <tbody>
              <tr><td>1,000円銀貨</td><td>銀925・銅75</td><td>20g・35mm</td><td>富士山と桜／桜と五輪マーク</td><td>1,500万枚</td><td>昭和39年10月2日</td><td>{ag1000.toFixed(1)}g・約{yen(v1000)}円</td></tr>
              <tr><td>100円銀貨</td><td>銀600・銅300・亜鉛100</td><td>4.8g・22.6mm</td><td>聖火台と五輪マーク／太陽と「100」</td><td>8,000万枚</td><td>昭和39年9月21日</td><td>{ag100.toFixed(2)}g・約{yen(v100)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「東京オリンピック記念1,000円銀貨幣」「東京オリンピック記念100円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。銀の値は「重さ×銀の品位×田中貴金属の銀の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>額面と銀の値の関係</h2>
        <p>2種類とも、含まれる銀の値が額面を{v1000 > 1000 && v100 > 100 ? "上回っています" : "上回るかどうかは銀の価格によって変わります"}。今日の値では、1,000円銀貨は額面の約{(v1000 / 1000).toFixed(1)}倍、100円銀貨は額面の約{(v100 / 100).toFixed(1)}倍です。発行枚数は1,000円銀貨が1,500万枚、100円銀貨が8,000万枚と多く、記念貨幣としての希少性よりも、銀の量が値段の土台になります。</p>
        <p>同じ東京で開かれた大会でも、<Link href="/articles/tokyo2020-kinen-kinka/">2020年大会の記念貨幣</Link>には純金の1万円金貨と純銀の千円銀貨があり、品位が異なります。1998年の<Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念硬貨</Link>の5千円銀貨は銀92.5%で、1964年の1,000円銀貨と同じ品位です。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>今も法律上の貨幣</strong>: 通貨の単位及び貨幣の発行等に関する法律の附則8条で、この2種類は同法の貨幣とみなされています。貨幣は額面価格の20倍までを限り法貨として通用します（同法7条）。銀の値が額面を上回る間は、額面で使うと差額を失います。</li>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の RE:TANAKA は「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>枚数がまとまるときは重さで比べる</strong>: 銀の値は重さに比例します。見積もりが1枚いくらか、銀の重さ×単価かを確認すると比べやすくなります。銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>をご覧ください。</li>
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
          <li>造幣局「東京オリンピック記念1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page01.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「東京オリンピック記念100円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page02.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="tokyo-olympic-1964-kinen-kouka" relatedSlugs={["hyakuen-ginka", "nagano-olympic-kinen-kouka", "tokyo2020-kinen-kinka", "silver-kaitori", "ichien-ginka", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
