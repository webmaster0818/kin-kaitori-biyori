import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-02: 「御在位60年 10万円金貨」。出典: 造幣局「天皇陛下御在位60年記念100,000円金貨幣」（鳩と水／菊の御紋章・純金・20g・30mm・昭和61年・昭和62年）、
   「天皇陛下御在位60年記念10,000円銀貨幣」（日の出と瑞鳥・瑞雲・純銀・20g・35mm）、「500円白銅貨幣」（紫宸殿・13g・30mm）、
   財務省「記念貨幣一覧（2026.12.1現在）」（10万円金貨 昭和61年 1,000万枚・引換開始 昭和61年11月10日／昭和62年 100万枚・昭和62年5月13日、
   1万円銀貨 1,000万枚、500円 5,000万枚）、e-Gov「通貨の単位及び貨幣の発行等に関する法律」7条・附則8条。
   確認日 2026-12-07。金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "御在位60年記念10万円金貨とは — 純金20g・昭和61年と62年の発行と、今日の金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/gozaii60-kinen-kinka/";
const DESC = "昭和の天皇陛下御在位60年記念10万円金貨（純金20g・直径30mm・昭和61年1,000万枚＋昭和62年100万枚）の規格を造幣局・財務省の公式で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。同時に発行された1万円銀貨との比較も掲載しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 20 * AU_B;
const silverValue = 20 * AG_B;
const n200 = Math.floor(2_000_000 / goldValue);

const FAQS = [
  { q: "御在位60年記念10万円金貨の重さと品位は？", a: "造幣局によると、天皇陛下御在位60年記念100,000円金貨幣は純金・20グラム・直径30mmです。表面の図柄は鳩と水（鳩は平和を、水は日本の自然・稲作文化を表現）、裏面は菊の御紋章です。" },
  { q: "昭和61年と昭和62年の違いは？", a: "財務省の記念貨幣一覧では、昭和61年銘が1,000万枚（引換開始 昭和61年11月10日）、昭和62年銘が100万枚（引換開始 昭和62年5月13日）です。規格（純金20g・直径30mm）は同じです。" },
  { q: "含まれる金の値はいくらですか？", a: `純金20gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円で、額面10万円の約${(goldValue / 100000).toFixed(1)}倍です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "今も10万円として使えますか？", a: "使えます。この金貨は旧法の臨時補助貨幣として発行されましたが、通貨の単位及び貨幣の発行等に関する法律の附則8条で、現行法の貨幣とみなされています。ただし金の値が額面を大きく上回るため、額面で使うと差額を失います。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "御在位60年記念10万円金貨とは", item: URL },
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

export default function Gozaii60KinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">御在位60年記念10万円金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="御在位60年記念10万円金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">御在位60年記念10万円金貨とは — 規格・発行枚数と、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>御在位60年記念10万円金貨は、昭和天皇の在位60年を記念して発行された<strong>天皇陛下御在位60年記念100,000円金貨幣</strong>です。造幣局によると<strong>純金・20グラム・直径30mm</strong>で、財務省の一覧では昭和61年銘が<strong>1,000万枚</strong>、昭和62年銘が<strong>100万枚</strong>発行されました。含まれる金の値は、最新の田中貴金属の金の店頭買取価格（1g {AU_B.toLocaleString()}円・{pubLabel}）で計算すると<strong>約{yen(goldValue)}円</strong>です。</p>

        <h2>規格と発行枚数（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>図柄</td><td>表：鳩と水（鳩は平和を、水は日本の自然・稲作文化を表現）／裏：菊の御紋章</td></tr>
              <tr><td>素材・品位</td><td>金・純金</td></tr>
              <tr><td>量目・直径</td><td>20グラム・30mm（縁はギザ）</td></tr>
              <tr><td>昭和61年銘</td><td>1,000万枚・引換開始 昭和61年11月10日</td></tr>
              <tr><td>昭和62年銘</td><td>100万枚・引換開始 昭和62年5月13日</td></tr>
              <tr><td>記念式典</td><td>昭和61年4月29日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「天皇陛下御在位60年記念100,000円金貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。</p>

        <h2>同時に発行された3種類の比較（毎朝更新）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・重さ・直径</th><th>表面の図柄</th><th>発行枚数</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>100,000円金貨</td><td>純金・20g・30mm</td><td>鳩と水</td><td>1,100万枚（昭和61年・62年の合計）</td><td>金 約{yen(goldValue)}円（額面の約{(goldValue / 100000).toFixed(1)}倍）</td></tr>
              <tr><td>10,000円銀貨</td><td>純銀・20g・35mm</td><td>日の出と瑞鳥・瑞雲</td><td>1,000万枚</td><td>銀 約{yen(silverValue)}円（額面の約{((silverValue / 10000) * 100).toFixed(0)}%）</td></tr>
              <tr><td>500円白銅貨</td><td>銅750・ニッケル250・13g・30mm</td><td>紫宸殿</td><td>5,000万枚</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: 重さ×田中貴金属の金・銀の店頭買取価格（{pubLabel}）。記念貨幣としての評価は含みません。</p>
        <p>同じ記念貨幣でも、金貨は含まれる金の値が額面を大きく上回る一方、1万円銀貨に含まれる銀の値は{silverValue < 10000 ? "額面1万円を下回っています" : "額面1万円を上回っています"}。銀貨は、額面と銀の値の高い方が目安になります。</p>

        <h2>今も10万円として使えるか</h2>
        <p>この金貨は、昭和61年の「天皇陛下御在位六十年記念のための十万円及び一万円の臨時補助貨幣の発行に関する法律」で発行されました。この法律は廃止されましたが、通貨の単位及び貨幣の発行等に関する法律の附則8条で、同法により発行された臨時補助貨幣は<strong>現行法の貨幣とみなす</strong>とされています。貨幣は額面価格の20倍までを限り法貨として通用します（同法7条）。ただし、金の値が額面を大きく上回るため、額面で使うと金の値との差額を失います。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>年銘を伝える</strong>: 昭和61年銘と昭和62年銘で規格は同じですが、発行枚数が10倍違います。記念貨幣として評価する店では年銘を確認します。</li>
          <li><strong>査定の基準を比べる</strong>: 金の重さを基準に査定する店と、記念貨幣として評価する店があります。金の値（上の表）を下限の目安にして見積もりを比べます。金貨全般は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
          <li><strong>支払調書</strong>: 1回の売却額が200万円を超えると、買い取った事業者が支払調書を提出します。金の値で計算すると、最新の価格では{n200}枚までが200万円以下です（当サイトの計算）。詳しくは<Link href="/articles/kin-baikyaku-mynumber/">金の売却とマイナンバー</Link>をご覧ください。</li>
        </ul>
        <p>平成の御即位記念10万円金貨（純金30g）は<Link href="/articles/gosokui-kinen-kinka/">御即位記念10万円金貨</Link>で、同じ方法で金の値を計算しています。</p>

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
          <li>造幣局「天皇陛下御在位60年記念100,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page10.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「10,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page11.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「500円白銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page12.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="gozaii60-kinen-kinka" relatedSlugs={["gosokui-kinen-kinka", "kinka-kaitori-guide", "myakumyaku-kinka", "nagano-olympic-kinen-kouka", "kin-baikyaku-mynumber"]} />
      </article>
    </div>
  </>);
}
