import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-02: 「ミャクミャク 金貨」。出典: 造幣局「2025年日本国際博覧会記念貨幣（第三次発行）」10,000円金貨幣（図柄 ミャクミャクと日本政府館・純金・15.6g・26mm・令和7年）、
   同 1,000円銀貨幣（第一次・第二次・第三次＝純銀・31.1g・40mm）、500円（ニッケル黄銅・白銅及び銅・7.1g・26.5mm）、
   財務省「記念貨幣一覧（2026.12.1現在）」（金貨 3万枚＋コンプリートセット分0.1万枚・販売価格268,000円・販売申込期間 令和7年3月6日〜3月26日／銀貨 第一次・第二次 13,800円・第三次 15,200円・各5万枚）、
   e-Gov「通貨の単位及び貨幣の発行等に関する法律」5条・7条・10条。確認日 2026-12-07。金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "ミャクミャク金貨とは — 大阪・関西万博記念1万円金貨の規格・販売価格と、今日の金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/myakumyaku-kinka/";
const DESC = "2025年日本国際博覧会（大阪・関西万博）記念のミャクミャク1万円金貨の規格（純金15.6g・直径26mm）、発行枚数、造幣局の販売価格を財務省・造幣局の公式で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const GOLD_G = 15.6;
const GOLD_PRICE = 268000;
const goldValue = GOLD_G * AU_B;
const SILVER_G = 31.1;
const silverValue = SILVER_G * AG_B;

const COINS = [
  { issue: "第一次（令和5年）", face: "1,000円銀貨", design: "ロゴマークと夢洲の万博会場", spec: "純銀・31.1g・40mm", count: "5万枚", price: "13,800円" },
  { issue: "第二次（令和6年）", face: "1,000円銀貨", design: "ミャクミャクとハートと双葉", spec: "純銀・31.1g・40mm", count: "5万枚", price: "13,800円" },
  { issue: "第三次（令和7年）", face: "10,000円金貨", design: "ミャクミャクと日本政府館", spec: "純金・15.6g・26mm", count: "3万枚", price: "268,000円" },
  { issue: "第三次（令和7年）", face: "1,000円銀貨", design: "ミャクミャクと虹と万博会場からあふれ出す光", spec: "純銀・31.1g・40mm", count: "5万枚", price: "15,200円" },
  { issue: "第三次（令和7年）", face: "500円", design: "ミャクミャク", spec: "ニッケル黄銅・白銅及び銅・7.1g・26.5mm", count: "220.8万枚", price: "額面で引換（令和7年4月8日〜）" },
];

const FAQS = [
  { q: "ミャクミャクの金貨はどんな規格ですか？", a: "造幣局によると、2025年日本国際博覧会記念貨幣（第三次発行）の10,000円金貨幣は、表面がミャクミャクと日本政府館、裏面が2025年日本国際博覧会ロゴマークで、純金・15.6グラム・直径26mmです。発行年は令和7年です。" },
  { q: "ミャクミャク金貨の販売価格と発行枚数は？", a: "財務省の記念貨幣一覧では、販売価格は268,000円、発行枚数は3万枚（ほかにコンプリートセット分0.1万枚）、販売申込期間は令和7年3月6日〜3月26日です。" },
  { q: "ミャクミャク金貨に含まれる金の値はいくらですか？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。当サイトの計算で、買取価格そのものではありません。` },
  { q: "額面の1万円として使えますか？", a: "記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。ただし、含まれる金の値が額面を大きく上回るため、額面で使うと金の値との差額を失うことになります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ミャクミャク金貨とは", item: URL },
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

export default function MyakumyakuKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ミャクミャク金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="ミャクミャク金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ミャクミャク金貨とは — 万博記念1万円金貨の規格と、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格・販売価格は2026年12月7日に財務省・造幣局の公式で確認</p>

        <p>ミャクミャクの金貨は、2025年日本国際博覧会（大阪・関西万博）の記念貨幣の第三次発行として令和7年に発行された<strong>額面10,000円の金貨</strong>です。造幣局によると<strong>純金・15.6グラム・直径26mm</strong>で、表面はミャクミャクと日本政府館です。財務省の一覧では販売価格は<strong>268,000円</strong>、発行枚数は3万枚でした。含まれる金の値は、最新の田中貴金属の金の店頭買取価格（1g {AU_B.toLocaleString()}円・{pubLabel}）で計算すると<strong>約{yen(goldValue)}円</strong>です。</p>

        <h2>万博記念貨幣の一覧（ミャクミャクの図柄を含む）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行</th><th>種類</th><th>表面の図柄</th><th>素材・重さ・直径</th><th>発行枚数</th><th>販売価格</th></tr></thead>
            <tbody>
              {COINS.map((c) => (
                <tr key={c.issue + c.face}><td>{c.issue}</td><td>{c.face}</td><td>{c.design}</td><td>{c.spec}</td><td>{c.count}</td><td>{c.price}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」・造幣局「2025年日本国際博覧会記念貨幣」各ページ（2026年12月7日確認）。裏面はいずれも2025年日本国際博覧会ロゴマーク。表の発行枚数とは別に、各貨幣にコンプリートセット分（各0.1万枚）があります。500円は額面での引換分（220.8万枚）のほか、造幣局の販売分（12万枚・販売申込期間 令和7年1月17日〜2月6日）があります。</p>

        <h2>販売価格と、含まれる金・銀の値の比較（毎朝更新）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>貨幣</th><th>額面</th><th>販売価格</th><th>含まれる金属の値（当サイトの計算）</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨（純金15.6g）</td><td>10,000円</td><td>268,000円</td><td>約{yen(goldValue)}円（販売価格の約{((goldValue / GOLD_PRICE) * 100).toFixed(0)}%）</td></tr>
              <tr><td>1,000円銀貨（純銀31.1g・第三次）</td><td>1,000円</td><td>15,200円</td><td>約{yen(silverValue)}円（販売価格の約{((silverValue / 15200) * 100).toFixed(0)}%）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: 金貨＝15.6g×田中貴金属の金の店頭買取価格、銀貨＝31.1g×銀の店頭買取価格（{pubLabel}）。プルーフ貨幣としての評価は含みません。販売価格は造幣局が通信販売した時の価格です。</p>
        <p>法律上、造幣局は、貴金属を含む記念貨幣のうち製造費用が額面を超えるものを販売し、その販売価格は製造費用と額面を下回らない範囲で、発行枚数と需要動向を勘案して政令で定めるとされています（通貨の単位及び貨幣の発行等に関する法律10条）。額面1万円の金貨が26万8千円で販売されたのはこのためです。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>購入時の付属品をそろえる</strong>: 記念貨幣は状態がコレクターの評価に影響することがあるため、購入時のケースや付属品があれば一緒に査定に出します。</li>
          <li><strong>金の値と、記念貨幣としての評価</strong>: 金の重さを基準に査定する店と、記念貨幣として評価する店があります。両方の見積もりを比べます。金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
          <li><strong>額面では使わない</strong>: 法律上は額面1万円として使えますが、含まれる金の値が額面を大きく上回ります。</li>
          <li><strong>税金</strong>: 売却して利益が出た場合は譲渡所得の対象です。詳しくは<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
        </ul>
        <p>ほかの日本の記念金貨・記念硬貨は、<Link href="/articles/gosokui-kinen-kinka/">天皇陛下御即位記念10万円金貨</Link>・<Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念硬貨</Link>でも同じ方法で金の値を計算しています。</p>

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
          <li>造幣局「2025年日本国際博覧会記念貨幣（第三次発行）10,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2024_09.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2024_10.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「第二次発行」<a href="https://www.mint.go.jp/popup/data_kinen_page2024_01.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「記念貨幣（発行データ）」<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="myakumyaku-kinka" relatedSlugs={["kinka-kaitori-guide", "gosokui-kinen-kinka", "nagano-olympic-kinen-kouka", "kinka-kounyusaki", "kin-kaitori-zeikin", "aichi-expo-kinen-kinka", "fifa2002-kinen-kinka"]} />
      </article>
    </div>
  </>);
}
