import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261208-02: 「ラグビーワールドカップ 1万円金貨」。
   出典: 造幣局 popup/data_kinen_page182（ラグビーワールドカップ2019™日本大会記念一万円金貨幣：ウェブ・エリス・カップとラグビーボール／トーナメントマークと桜花・金・純金・15.6g・26mm・平成31年）
   ・183（千円銀貨幣：競技選手（タックルシーン）とゴールポスト／トーナメントマークとラグビーボールと開催都市名・純銀・31.1g・40mm・平成31年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（金貨1万枚・120,000円、銀貨5万枚・9,500円、販売申込 平成31年3月15日〜4月4日／
   同じ平成31年〜令和元年の東京2020 第三次 1万円金貨 4万枚・122,223円）、田中貴金属「年次金価格推移」「年次銀価格推移」（2019年 参考小売価格・税抜 年平均 金4,918円/g・銀59.52円/g）。確認日 2026-12-08。
   金・銀の値・倍率は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "ラグビーワールドカップ2019記念1万円金貨の価値 — 発行1万枚の金貨と千円銀貨の規格、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/rugby2019-kinen-kinka/";
const DESC = "ラグビーワールドカップ2019日本大会記念の1万円金貨（純金15.6g・発行1万枚）と千円銀貨（純銀31.1g）の図柄・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const GOLD_PRICE = 120000;
const SILVER_PRICE = 9500;
const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;
const AU2019 = 4918; // 田中 金 参考小売価格（税抜）2019年平均 円/g
const AG2019 = 59.52; // 田中 銀 参考小売価格（税抜）2019年平均 円/g

const FAQS = [
  { q: "ラグビーワールドカップの1万円金貨は何枚発行されましたか？", a: "財務省の記念貨幣一覧では、発行枚数は1万枚です。同じ2019年（令和元年）に販売された東京2020オリンピック・パラリンピックの1万円金貨（第三次・4万枚）の4分の1です。千円銀貨は5万枚です。" },
  { q: "1万円金貨に含まれる金の値は？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。販売価格は120,000円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "千円銀貨の価値は？", a: `純銀31.1gを田中貴金属の銀の店頭買取価格で計算すると約${yen(silverValue)}円で、販売価格9,500円を${silverValue < SILVER_PRICE ? "下回ります" : "上回ります"}（当サイトの計算）。記念貨幣としての評価は店によって異なります。` },
  { q: "金貨の図柄は？", a: "造幣局によると、表面はウェブ・エリス・カップ（優勝トロフィー）とラグビーボール、裏面はトーナメントマークと桜花です。千円銀貨の表面はタックルシーンの競技選手とゴールポスト、裏面はトーナメントマークとラグビーボールと開催都市名です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ラグビーワールドカップ2019記念1万円金貨の価値", item: URL },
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

export default function Rugby2019KinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ラグビーワールドカップ2019記念1万円金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="ラグビーワールドカップ2019記念金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ラグビーワールドカップ2019記念1万円金貨の価値 — 発行1万枚の金貨と千円銀貨の規格、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月8日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月8日に造幣局・財務省の公式で確認</p>

        <p>ラグビーワールドカップ2019™日本大会の記念1万円金貨は、平成31年に発行された<strong>純金15.6g・直径26mm</strong>の金貨で、<strong>発行枚数は1万枚</strong>、販売価格は120,000円でした。最新の田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると、含まれる金の値は<strong>約{yen(goldValue)}円</strong>で、販売価格の約{(goldValue / GOLD_PRICE).toFixed(1)}倍です。同時に販売された千円銀貨（純銀31.1g・5万枚）の銀の値は約{yen(silverValue)}円です。</p>

        <h2>金貨・銀貨の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>表面／裏面の図柄</th><th>発行枚数</th><th>販売価格</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>ウェブ・エリス・カップとラグビーボール／トーナメントマークと桜花</td><td>1万枚</td><td>120,000円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>1,000円銀貨</td><td>純銀</td><td>31.1g・40mm</td><td>競技選手（タックルシーン）とゴールポスト／トーナメントマークとラグビーボールと開催都市名</td><td>5万枚</td><td>9,500円</td><td>銀 約{yen(silverValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「ラグビーワールドカップ2019™日本大会記念一万円金貨幣」「千円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月8日確認）。販売申込期間は金貨・銀貨とも平成31年3月15日〜4月4日、縁は斜めギザです。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>同じ時期の東京2020の金貨との違い</h2>
        <p>同じ2019年の令和元年11月には、東京2020オリンピック・パラリンピックの1万円金貨（第三次）も販売されました。金の量は同じですが、発行枚数と販売価格が異なります。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>金貨</th><th>発行枚数</th><th>販売価格</th><th>2019年の金の値（15.6g）</th><th>今日の金の値</th></tr></thead>
            <tbody>
              <tr><td>ラグビーワールドカップ2019</td><td>1万枚</td><td>120,000円</td><td>約{yen(15.6 * AU2019)}円</td><td>約{yen(goldValue)}円</td></tr>
              <tr><td>東京2020（第三次）</td><td>4万枚</td><td>122,223円</td><td>約{yen(15.6 * AU2019)}円</td><td>約{yen(goldValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">2019年の金の値は、田中貴金属の年次金価格推移の2019年平均（参考小売価格・税抜 1g {AU2019.toLocaleString()}円）×15.6gによる当サイトの計算です。</p>
        <p>販売価格は当時の金の値の約{(GOLD_PRICE / (15.6 * AU2019)).toFixed(2)}倍でした。発行枚数は東京2020の金貨の4分の1ですが、含まれる金の値はどちらも同じです。発行枚数の少なさが買取価格にどの程度反映されるかは店によって異なるため、金の値を下限の目安として複数の店で確認します。千円銀貨は、2019年の銀の年平均（1g {AG2019}円）で計算した銀の値が約{yen(31.1 * AG2019)}円で、販売価格9,500円はその約{(SILVER_PRICE / (31.1 * AG2019)).toFixed(1)}倍でした。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>円表記の貨幣を扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。</li>
          <li><strong>ケースと証明書をそろえる</strong>: 記念貨幣として評価する店では、付属品の有無や状態で評価が変わります。</li>
          <li><strong>額面でも通用する</strong>: 記念貨幣は額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）が、金貨は金の値が額面を大きく上回ります。</li>
          <li>東京2020の金貨は<Link href="/articles/tokyo2020-kinen-kinka/">東京オリンピック記念金貨</Link>、同じ15.6gの1万円金貨17種の比較は<Link href="/articles/fifa2002-kinen-kinka/">日韓ワールドカップ記念金貨</Link>、金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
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
          <li>造幣局「ラグビーワールドカップ2019™日本大会記念一万円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page182.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「千円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page183.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月8日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="rugby2019-kinen-kinka" relatedSlugs={["tokyo2020-kinen-kinka", "fifa2002-kinen-kinka", "nagano-olympic-kinen-kouka", "kinka-kaitori-guide", "silver-kaitori", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
