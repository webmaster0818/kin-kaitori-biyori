import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261208-02: 「近代通貨制度150周年 記念貨幣」。
   出典: 造幣局 popup/data_kinen_page2021_03（近代通貨制度150周年記念貨幣一万円金貨幣：「圓」の文字と「菊と桐」／現行通常貨幣（6貨種）の図柄・金・純金・15.6g・26mm・令和3年）
   ・2021_04（五千円金貨幣：同図柄・純金・7.8g・20mm・令和3年）・2021_05（千円銀貨幣：同図柄・純銀・31.1g・40mm・令和3年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（1万円金貨2万枚・145,000円・販売申込 令和3年6月16日〜7月6日／5千円金貨2万枚・76,000円・千円銀貨5万枚・11,700円・販売申込 令和3年9月2日〜9月22日／
   一覧で額面5,000円の金貨はこの1種のみ＝ほかの5,000円は銀貨）、田中貴金属「年次金価格推移」（2021年 参考小売価格・税抜 年平均 6,402円/g）。確認日 2026-12-08。
   金・銀の値・1gあたりの販売価格は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "近代通貨制度150周年記念貨幣の価値 — 1万円金貨・5千円金貨・千円銀貨の規格と、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/kindai-tsuka150-kinen-kouka/";
const DESC = "近代通貨制度150周年記念の1万円金貨（純金15.6g）・5千円金貨（純金7.8g）・千円銀貨（純銀31.1g）の規格・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値と金1gあたりの販売価格を毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const COINS = [
  { name: "10,000円金貨", metal: "純金", g: 15.6, mm: 26, count: "2万枚", price: 145000, apply: "令和3年6月16日〜7月6日", au: true },
  { name: "5,000円金貨", metal: "純金", g: 7.8, mm: 20, count: "2万枚", price: 76000, apply: "令和3年9月2日〜9月22日", au: true },
  { name: "1,000円銀貨", metal: "純銀", g: 31.1, mm: 40, count: "5万枚", price: 11700, apply: "令和3年9月2日〜9月22日", au: false },
];
const val = (c: (typeof COINS)[number]) => c.g * (c.au ? AU_B : AG_B);
const AU2021 = 6402; // 田中 金 参考小売価格（税抜）2021年平均 円/g

const FAQS = [
  { q: "近代通貨制度150周年の記念貨幣は何種類ですか？", a: "造幣局・財務省の公式では、1万円金貨・5千円金貨・千円銀貨の3種類です。3種類とも令和3年の発行で、表面は「圓」の文字と「菊と桐」、裏面は現行の通常貨幣6種類の図柄です。" },
  { q: "5千円金貨に含まれる金の値は？", a: `純金7.8gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(7.8 * AU_B)}円です。販売価格は76,000円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "1万円金貨と5千円金貨は、どちらが金1gあたり割安に販売されましたか？", a: `販売価格を金の重さで割ると、1万円金貨は1gあたり約${yen(145000 / 15.6)}円、5千円金貨は約${yen(76000 / 7.8)}円で、1万円金貨の方が低い価格でした（当サイトの計算）。金の量は1万円金貨が5千円金貨のちょうど2倍です。` },
  { q: "千円銀貨の価値は？", a: `純銀31.1gを田中貴金属の銀の店頭買取価格で計算すると約${yen(31.1 * AG_B)}円です。販売価格11,700円を下回ります（当サイトの計算）。記念貨幣としての評価は店によって異なります。` },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "近代通貨制度150周年記念貨幣の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-08", dateModified: "2026-12-08",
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

export default function KindaiTsuka150KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">近代通貨制度150周年記念貨幣の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="近代通貨制度150周年記念貨幣の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">近代通貨制度150周年記念貨幣の価値 — 金貨2種・銀貨1種の規格と、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月8日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月8日に造幣局・財務省の公式で確認</p>

        <p>近代通貨制度150周年の記念貨幣は、令和3年に発行された<strong>1万円金貨（純金15.6g）・5千円金貨（純金7.8g）・千円銀貨（純銀31.1g）の3種類</strong>です。最新の田中貴金属の店頭買取価格（{pubLabel}）で計算すると、含まれる金の値は1万円金貨が<strong>約{yen(15.6 * AU_B)}円</strong>、5千円金貨が<strong>約{yen(7.8 * AU_B)}円</strong>です。財務省の記念貨幣一覧で、<strong>額面5,000円の金貨はこの5千円金貨の1種類だけ</strong>です（ほかの額面5,000円の記念貨幣は銀貨）。</p>

        <h2>3種類の規格と販売条件（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>発行枚数</th><th>販売価格</th><th>販売申込期間</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              {COINS.map((c) => (
                <tr key={c.name}><td>{c.name}</td><td>{c.metal}</td><td>{c.g}g・{c.mm}mm</td><td>{c.count}</td><td>{c.price.toLocaleString()}円</td><td>{c.apply}</td><td>{c.au ? "金" : "銀"} 約{yen(val(c))}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「近代通貨制度150周年記念貨幣」一万円金貨幣・五千円金貨幣・千円銀貨幣の各ページ・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月8日確認）。図柄は3種類共通で、表面が「圓」の文字と「菊と桐」、裏面が現行通常貨幣（6貨種）の図柄です。縁はいずれも斜めギザです。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>金1gあたりの販売価格と、今日の金の値</h2>
        <p>金貨2種は金の量がちょうど2倍の関係ですが、販売価格は2倍ではありません。販売価格を金の重さで割り、販売年（2021年）の金の年平均価格（田中貴金属の参考小売価格・税抜 1g {AU2021.toLocaleString()}円）と今日の店頭買取価格に並べると次のとおりです（当サイトの計算）。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>金貨</th><th>販売価格÷金の重さ</th><th>2021年の金の年平均（1g）</th><th>今日の金の店頭買取価格（1g）</th><th>今日の金の値÷販売価格</th></tr></thead>
            <tbody>
              <tr><td>1万円金貨（15.6g）</td><td>約{yen(145000 / 15.6)}円</td><td>{AU2021.toLocaleString()}円</td><td>{AU_B.toLocaleString()}円</td><td>{((15.6 * AU_B) / 145000).toFixed(2)}倍</td></tr>
              <tr><td>5千円金貨（7.8g）</td><td>約{yen(76000 / 7.8)}円</td><td>{AU2021.toLocaleString()}円</td><td>{AU_B.toLocaleString()}円</td><td>{((7.8 * AU_B) / 76000).toFixed(2)}倍</td></tr>
            </tbody>
          </table>
        </div>
        <p>5千円金貨は、1gあたりの販売価格が1万円金貨より約{yen(76000 / 7.8 - 145000 / 15.6)}円高く設定されていました。今日の金の値で見ると、どちらも販売価格を{(7.8 * AU_B) / 76000 >= 1 ? "上回っています" : "下回っています"}が、販売価格に対する割合は1万円金貨の方が高くなります。購入時の価格と比べて損益を考える場合は、この割合の違いを踏まえて確認します。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>郵便制度150周年と同じ年の発行</strong>: 令和3年の<Link href="/articles/yubin150-kinen-kouka/">郵便制度150周年記念貨幣</Link>も1万円金貨145,000円・千円銀貨11,700円で、販売価格が同じです。ケース・証明書の名称で区別します。</li>
          <li><strong>円表記の貨幣を扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。記念貨幣を扱う店かを先に確認します。</li>
          <li><strong>法貨としても通用する</strong>: 記念貨幣は額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。金貨2種は金の値が額面を大きく上回ります。</li>
          <li>「円」の単位が始まった明治の貨幣は<Link href="/articles/meiji-kinka/">明治金貨</Link>・<Link href="/articles/ichien-ginka/">一円銀貨</Link>、金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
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
          <li>造幣局「近代通貨制度150周年記念貨幣一万円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2021_03.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「五千円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2021_04.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「千円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2021_05.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月8日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="kindai-tsuka150-kinen-kouka" relatedSlugs={["yubin150-kinen-kouka", "meiji-kinka", "ichien-ginka", "fifa2002-kinen-kinka", "kinka-kaitori-guide", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
