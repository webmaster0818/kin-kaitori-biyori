import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261208-02: 「郵便制度150周年 記念貨幣」。
   出典: 造幣局 popup/data_kinen_page2021_01（郵便制度150周年記念貨幣一万円金貨幣：我が国初のポストである書状集箱と郵便物搭載作業風景／旧東京中央郵便局入口・金・純金・15.6g・26mm・令和3年）
   ・2021_02（千円銀貨幣：郵便差出箱一号丸型と郵便物搭載作業風景／旧東京中央郵便局入口・銀・純銀・31.1g・40mm・令和3年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（金貨2万枚・145,000円、銀貨5万枚・11,700円、販売申込 令和3年4月21日〜5月11日／近代通貨制度150周年 1万円金貨 145,000円・千円銀貨 11,700円）、
   田中貴金属「年次金価格推移」「年次銀価格推移」（2021年 参考小売価格・税抜 年平均 金6,402円/g・銀92.01円/g）。確認日 2026-12-08。
   金・銀の値・倍率は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "郵便制度150周年記念貨幣の価値 — 1万円金貨・千円銀貨の規格と販売価格、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/yubin150-kinen-kouka/";
const DESC = "郵便制度150周年記念の1万円金貨（純金15.6g）・千円銀貨（純銀31.1g）の図柄・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。販売時の金・銀の値との比較もあります。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const GOLD_PRICE = 145000;
const SILVER_PRICE = 11700;
const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;
const AU2021 = 6402; // 田中 金 参考小売価格（税抜）2021年平均 円/g
const AG2021 = 92.01; // 田中 銀 参考小売価格（税抜）2021年平均 円/g
const gold2021 = 15.6 * AU2021;
const silver2021 = 31.1 * AG2021;

const FAQS = [
  { q: "郵便制度150周年の記念貨幣は何種類ですか？", a: "造幣局・財務省の公式では、1万円金貨と千円銀貨の2種類です。どちらも令和3年の発行で、裏面は共通して旧東京中央郵便局入口の図柄です。500円などの通常の素材の記念硬貨は発行されていません。" },
  { q: "1万円金貨に含まれる金の値はいくらですか？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。販売価格は145,000円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "千円銀貨はいくらになりますか？", a: `純銀31.1gを田中貴金属の銀の店頭買取価格（1g ${AG_B.toLocaleString()}円）で計算すると約${yen(silverValue)}円です。販売価格は11,700円でした。銀の値だけでは販売価格に届かないため、記念貨幣としての評価が加わるかは店ごとに確認が必要です（当サイトの計算）。` },
  { q: "近代通貨制度150周年の記念貨幣と同じものですか？", a: "別の記念貨幣です。どちらも令和3年の発行で、1万円金貨の規格（純金15.6g・26mm）と販売価格（145,000円）、千円銀貨の販売価格（11,700円）は同じですが、図柄と販売申込期間が異なります。近代通貨制度150周年には5千円金貨もあります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "郵便制度150周年記念貨幣の価値", item: URL },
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

export default function Yubin150KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">郵便制度150周年記念貨幣の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="郵便制度150周年記念貨幣の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">郵便制度150周年記念貨幣の価値 — 1万円金貨・千円銀貨の規格と、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月8日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月8日に造幣局・財務省の公式で確認</p>

        <p>郵便制度150周年の記念貨幣は、令和3年に発行された<strong>1万円金貨（純金15.6g）と千円銀貨（純銀31.1g）の2種類</strong>です。最新の田中貴金属の店頭買取価格（{pubLabel}）で計算すると、金貨に含まれる金の値は<strong>約{yen(goldValue)}円</strong>（販売価格145,000円の約{(goldValue / GOLD_PRICE).toFixed(1)}倍）、銀貨に含まれる銀の値は<strong>約{yen(silverValue)}円</strong>（販売価格11,700円の約{(silverValue / SILVER_PRICE).toFixed(2)}倍）です。金貨と銀貨で、販売価格に対する金属の値の割合が大きく異なります。</p>

        <h2>2種類の規格と販売条件（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>表面の図柄</th><th>発行枚数</th><th>販売価格</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>我が国初のポストである書状集箱と郵便物搭載作業風景</td><td>2万枚</td><td>145,000円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>1,000円銀貨</td><td>純銀</td><td>31.1g・40mm</td><td>郵便差出箱一号丸型と郵便物搭載作業風景</td><td>5万枚</td><td>11,700円</td><td>銀 約{yen(silverValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「郵便制度150周年記念貨幣一万円金貨幣」「千円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月8日確認）。裏面はどちらも「旧東京中央郵便局入口」、縁は斜めギザです。販売申込期間は令和3年4月21日〜5月11日でした。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>販売された令和3年の金・銀の値との比較</h2>
        <p>田中貴金属の年次価格推移では、2021年の参考小売価格（税抜）の年平均は金が1g {AU2021.toLocaleString()}円、銀が1g {AG2021}円でした。この値で計算した当時の金属の値と、販売価格・今日の値を並べると次のとおりです（いずれも当サイトの計算）。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>販売価格</th><th>2021年の金属の値</th><th>販売価格÷当時の値</th><th>今日の金属の値</th></tr></thead>
            <tbody>
              <tr><td>1万円金貨</td><td>145,000円</td><td>約{yen(gold2021)}円</td><td>{(GOLD_PRICE / gold2021).toFixed(2)}倍</td><td>約{yen(goldValue)}円</td></tr>
              <tr><td>千円銀貨</td><td>11,700円</td><td>約{yen(silver2021)}円</td><td>{(SILVER_PRICE / silver2021).toFixed(1)}倍</td><td>約{yen(silverValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p>金貨の販売価格は当時の金の値の約{(GOLD_PRICE / gold2021).toFixed(1)}倍でしたが、その後の金価格の上昇で、今日の金の値は販売価格を上回っています。千円銀貨は販売価格が当時の銀の値の約{(SILVER_PRICE / silver2021).toFixed(0)}倍で、銀価格が上がった今日でも銀の値は販売価格を下回ります。銀貨は、記念貨幣としての評価がどの程度つくかで手取りが変わりやすい種類です。</p>

        <h2>売る・持っておく前に確認しておくこと</h2>
        <ul>
          <li><strong>同じ年の近代通貨制度150周年と取り違えない</strong>: 令和3年には<Link href="/articles/kindai-tsuka150-kinen-kouka/">近代通貨制度150周年記念貨幣</Link>も発行され、1万円金貨・千円銀貨の販売価格は同じです。ケースや証明書に書かれた名称で区別します。</li>
          <li><strong>円表記の貨幣を扱わない窓口がある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。</li>
          <li><strong>額面で使うと差額を失う</strong>: 記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。金貨・銀貨とも金属の値が額面を上回るため、額面で使う理由はほとんどありません。</li>
          <li>金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、同じ規格の1万円金貨の比較は<Link href="/articles/fifa2002-kinen-kinka/">日韓ワールドカップ記念金貨</Link>のページをご覧ください。</li>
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
          <li>造幣局「郵便制度150周年記念貨幣一万円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2021_01.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「千円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2021_02.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月8日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="yubin150-kinen-kouka" relatedSlugs={["shinkansen-kinen-kouka", "chihou-jichi60-kinen-kouka", "kindai-tsuka150-kinen-kouka", "meiji150-kinen-kouka", "fifa2002-kinen-kinka", "okinawa-fukki50-kinen-kouka", "kinka-kaitori-guide", "silver-kaitori", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
