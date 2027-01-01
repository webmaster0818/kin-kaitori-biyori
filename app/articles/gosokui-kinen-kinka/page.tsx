import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-02: 「御即位記念10万円金貨」。出典: 造幣局「天皇陛下御即位記念100,000円金貨幣」（鳳凰と瑞雲／菊の御紋と桐と唐草・純金・30g・33mm・平成2年）、
   「天皇陛下御即位記念500円白銅貨幣」（平成2年・13g・30mm）、「天皇陛下御即位記念一万円金貨幣」（令和元年・純金・20g・28mm）、
   財務省「記念貨幣一覧（2026.12.1現在）」（平成2年 10万円金貨 200万枚・引換開始 平成3年4月10日／500円 3,000万枚・平成2年11月8日／
   令和元年 1万円金貨 5万枚・販売価格140,555円・申込 令和元年7月11日〜7月31日）、e-Gov「通貨の単位及び貨幣の発行等に関する法律」7条。
   確認日 2026-12-07。金の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "御即位記念10万円金貨とは — 純金30g・発行200万枚の規格と、今日の金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/gosokui-kinen-kinka/";
const DESC = "平成2年の天皇陛下御即位記念10万円金貨（純金30g・直径33mm・200万枚）の規格を造幣局・財務省の公式で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。令和元年の御即位記念1万円金貨との違いもまとめました。";

const AU_B = goldData.tanaka_official.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const H_G = 30; // 平成2年 10万円金貨
const R_G = 20; // 令和元年 1万円金貨
const hValue = H_G * AU_B;
const rValue = R_G * AU_B;
const n200 = Math.floor(2_000_000 / hValue);

const FAQS = [
  { q: "御即位記念10万円金貨の重さと品位は？", a: "造幣局によると、平成2年の天皇陛下御即位記念100,000円金貨幣は純金・30グラム・直径33mmです。表面の図柄は鳳凰と瑞雲、裏面は菊の御紋と桐と唐草です。" },
  { q: "御即位記念10万円金貨に含まれる金の値はいくらですか？", a: `純金30gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(hValue)}円で、額面10万円の約${(hValue / 100000).toFixed(1)}倍です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "令和の御即位記念金貨とは違うものですか？", a: "違います。令和元年の天皇陛下御即位記念の金貨は額面10,000円で、純金・20グラム・直径28mm、発行枚数5万枚、販売価格は140,555円でした。平成2年の10万円金貨は純金30g・200万枚です。" },
  { q: "何枚まで売ると支払調書の対象になりますか？", a: `1回の売却額が200万円を超えると、買い取った事業者が税務署に支払調書を提出します。金の値で計算すると、最新の価格では${n200}枚までが200万円以下です（当サイトの計算。実際の買取価格で判断されます）。` },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "御即位記念10万円金貨とは", item: URL },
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

export default function GosokuiKinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">御即位記念10万円金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="御即位記念10万円金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">御即位記念10万円金貨とは — 規格と、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>御即位記念10万円金貨は、平成2年（1990年）の即位礼正殿の儀を記念して発行された<strong>天皇陛下御即位記念100,000円金貨幣</strong>です。造幣局によると<strong>純金・30グラム・直径33mm</strong>で、財務省の一覧では発行枚数は<strong>200万枚</strong>、引換開始日は平成3年4月10日です。含まれる金の値は、最新の田中貴金属の金の店頭買取価格（1g {AU_B.toLocaleString()}円・{pubLabel}）で計算すると<strong>約{yen(hValue)}円</strong>で、額面10万円の約{(hValue / 100000).toFixed(1)}倍です。</p>

        <h2>規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>正式名称</td><td>天皇陛下御即位記念100,000円金貨幣</td></tr>
              <tr><td>図柄</td><td>表：鳳凰と瑞雲／裏：菊の御紋と桐と唐草</td></tr>
              <tr><td>素材・品位</td><td>金・純金</td></tr>
              <tr><td>量目・直径</td><td>30グラム・33mm（縁はギザ）</td></tr>
              <tr><td>年銘</td><td>平成2年</td></tr>
              <tr><td>発行枚数</td><td>200万枚</td></tr>
              <tr><td>引換開始日</td><td>平成3年4月10日</td></tr>
              <tr><td>同時に発行された記念貨幣</td><td>天皇陛下御即位記念500円白銅貨幣（13g・30mm・3,000万枚・平成2年11月8日）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「天皇陛下御即位記念100,000円金貨幣」「天皇陛下御即位記念500円白銅貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。</p>

        <h2>平成と令和の「御即位記念金貨」の比較（毎朝更新）</h2>
        <p>「御即位記念」の金貨は平成と令和に1種類ずつあり、額面・重さ・発行枚数が異なります。売却や査定の依頼では、年銘と額面を確認して伝えます。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>平成2年 10万円金貨</th><th>令和元年 1万円金貨</th></tr></thead>
            <tbody>
              <tr><td>品位・量目</td><td>純金・30g</td><td>純金・20g</td></tr>
              <tr><td>直径</td><td>33mm</td><td>28mm</td></tr>
              <tr><td>図柄（表）</td><td>鳳凰と瑞雲</td><td>鳳凰と瑞雲</td></tr>
              <tr><td>図柄（裏）</td><td>菊の御紋と桐と唐草</td><td>菊花紋章と梓とハマナス</td></tr>
              <tr><td>発行枚数</td><td>200万枚</td><td>5万枚</td></tr>
              <tr><td>入手方法・価格</td><td>額面での引換（平成3年4月10日〜）</td><td>造幣局の販売 140,555円（申込 令和元年7月11日〜7月31日）</td></tr>
              <tr><td>含まれる金の値</td><td>約{yen(hValue)}円</td><td>約{yen(rValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: 純金の重さ×田中貴金属の金の店頭買取価格（{pubLabel}）。記念貨幣としての評価は含みません。平成2年の10万円金貨は財務省の一覧に販売価格の記載がなく、引換開始日が示されています。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>額面では使わない</strong>: 記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。ただし金の値が額面を大きく上回るため、額面で使うと差額を失います。</li>
          <li><strong>査定の基準を確認する</strong>: 金の重さを基準に査定する店と、記念貨幣として評価する店があります。金の値（上の表）を下限の目安にして、複数の見積もりを比べます。金貨全般は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
          <li><strong>支払調書</strong>: 1回の売却額が200万円を超えると、買い取った事業者が支払調書を提出します。金の値で計算すると、最新の価格では{n200}枚までが200万円以下です（当サイトの計算）。詳しくは<Link href="/articles/kin-baikyaku-mynumber/">金の売却とマイナンバー</Link>をご覧ください。</li>
          <li><strong>相続で受け取った場合</strong>: 相続した金の売却の注意点は<Link href="/articles/kin-souzoku-baikyaku/">相続した金の売却</Link>にまとめています。</li>
        </ul>
        <p>昭和の天皇陛下御在位60年記念10万円金貨は<Link href="/articles/gozaii60-kinen-kinka/">御在位60年記念10万円金貨</Link>、令和7年の万博記念金貨は<Link href="/articles/myakumyaku-kinka/">ミャクミャク金貨</Link>で、同じ方法で金の値を計算しています。</p>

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
          <li>造幣局「天皇陛下御即位記念100,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page16.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「天皇陛下御即位記念500円白銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page17.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「天皇陛下御即位記念一万円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page194.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="gosokui-kinen-kinka" relatedSlugs={["goseikon-kinen-kinka", "gozaii60-kinen-kinka", "kinka-kaitori-guide", "myakumyaku-kinka", "kin-baikyaku-mynumber", "kin-souzoku-baikyaku"]} />
      </article>
    </div>
  </>);
}
