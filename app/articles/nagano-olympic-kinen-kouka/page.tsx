import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-02: 「長野オリンピック 記念硬貨」。出典: 造幣局「長野オリンピック記念（第1次〜第3次）10,000円金貨幣／5,000円銀貨幣／500円白銅貨幣」各ページ
   （金貨 純金15.6g・26mm、銀貨 銀925 銅75・15g・30mm、白銅 銅750 ニッケル250・7.2g・26.5mm、図柄）、
   財務省「記念貨幣一覧（2026.12.1現在）」（金貨 各5.5万枚・販売価格 第1次38,000円／第2次・第3次38,737円、銀貨 各500万枚、白銅 各2,000万枚、引換・申込開始日）、
   e-Gov「通貨の単位及び貨幣の発行等に関する法律」7条。確認日 2026-12-07。金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "長野オリンピック記念硬貨の価値 — 金貨・銀貨・500円の全9種の規格と、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/nagano-olympic-kinen-kouka/";
const DESC = "長野オリンピック冬季競技大会記念貨幣（1万円金貨・5千円銀貨・500円白銅貨の3次×3種＝9種）の規格・発行枚数・販売価格を造幣局と財務省の公式で確認し、金貨・銀貨に含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 15.6 * AU_B;
const silverPure = 15 * 0.925;
const silverValue = silverPure * AG_B;

/* 古銭買取店アンティーリンクの掲示額（税込・2027-01-02 10:15 更新の表示。1/2 に robots 確認後 curl・200）。
   比較に使う金の値は同じ日の田中貴金属の金の店頭買取価格 20,363円/g（固定の記録。毎朝の更新では変えない） */
const SHOP_PRICE = 292300;
const SHOP_AU = 20363;
const SHOP_PCT = Math.round((SHOP_PRICE / (15.6 * SHOP_AU)) * 100);

const ROWS = [
  { issue: "第1次", year: "平成9年", gold: "ジャンプ", silver: "アイスホッケー", wn: "スノーボード", goldPrice: "38,000円", start: "金貨申込 平成8年10月30日〜11月5日／銀貨・500円 平成9年2月7日" },
  { issue: "第2次", year: "平成9年", gold: "フィギュアスケート", silver: "バイアスロン", wn: "ボブスレー", goldPrice: "38,737円", start: "金貨申込 平成9年5月19日〜5月28日／銀貨・500円 平成9年8月7日" },
  { issue: "第3次", year: "平成10年（金貨・銀貨・500円）", gold: "スピードスケート", silver: "パラリンピック・アルペンスキー", wn: "フリースタイルスキー", goldPrice: "38,737円", start: "金貨申込 平成9年10月7日〜10月16日／銀貨・500円 平成10年2月2日" },
];

const FAQS = [
  { q: "長野オリンピック記念1万円金貨の買取価格はいくらですか？", a: `古銭買取店アンティーリンクの掲示額は292,300円です（税込・2027年1月2日10:15更新）。同じ日の田中貴金属の金の店頭買取価格で計算した金の値（15.6g）の約${SHOP_PCT}%にあたります（当サイトの計算）。第1次〜第3次で重さは同じで、買取価格は金の価格に合わせて変わります。` },
  { q: "長野オリンピックの記念硬貨は何種類ありますか？", a: "造幣局・財務省の一覧では、第1次〜第3次の3回、それぞれ10,000円金貨・5,000円銀貨・500円白銅貨の3種類が発行され、合計9種類です。金貨の裏面はりんどう、銀貨はかもしか、500円はらいちょう（いずれも長野県の県花・県獣・県鳥）です。" },
  { q: "長野オリンピック記念1万円金貨に含まれる金の値は？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。発行時の販売価格は38,000円（第1次）・38,737円（第2次・第3次）でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "5,000円銀貨は額面より高く売れますか？", a: `銀貨は銀92.5%・15gで、含まれる銀は約${silverPure.toFixed(2)}gです。田中貴金属の銀の店頭買取価格で計算すると約${yen(silverValue)}円で、${silverValue < 5000 ? "額面5,000円を下回ります" : "額面5,000円を上回ります"}（当サイトの計算）。記念貨幣としての評価は店によって異なります。` },
  { q: "500円の記念硬貨は使えますか？", a: "記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。500円白銅貨は銅75%・ニッケル25%で、貴金属は含まれていません。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "長野オリンピック記念硬貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-07", dateModified: "2027-01-02",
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

export default function NaganoOlympicKinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">長野オリンピック記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="長野オリンピック記念硬貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">長野オリンピック記念硬貨の価値 — 全9種の規格と、金貨・銀貨に含まれる金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格（第1次の金貨・銀貨と財務省の一覧）と買取価格の例は2027年1月2日に確認</p>

        <p>長野オリンピック冬季競技大会（平成10年）の記念硬貨は、第1次〜第3次の3回に分けて、<strong>10,000円金貨・5,000円銀貨・500円白銅貨</strong>の3種類ずつ、合計9種類が発行されました。価値の目安になる金属の量は種類ごとに大きく異なります。最新の田中貴金属の価格（{pubLabel}）で計算すると、1万円金貨（純金15.6g）に含まれる金の値は<strong>約{yen(goldValue)}円</strong>、5千円銀貨（銀92.5%・15g）に含まれる銀の値は<strong>約{yen(silverValue)}円</strong>です。500円白銅貨は貴金属を含みません。<strong>1万円金貨の買取価格の例は292,300円</strong>で（古銭買取店アンティーリンクの掲示額・税込・2027年1月2日10:15更新）、同じ日の金の値の約{SHOP_PCT}%でした。</p>

        <h2>3種類の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>裏面の図柄</th><th>発行枚数（各次）</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>りんどう（県花）</td><td>5.5万枚</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>5,000円銀貨</td><td>銀925・銅75（千分中）</td><td>15g・30mm</td><td>かもしか（県獣）</td><td>500万枚</td><td>銀 約{yen(silverValue)}円</td></tr>
              <tr><td>500円白銅貨</td><td>銅750・ニッケル250（千分中）</td><td>7.2g・26.5mm</td><td>らいちょう（県鳥）</td><td>2,000万枚</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「長野オリンピック記念（第1次〜第3次）」各貨幣のページ・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。金属の値は当サイトの計算（金貨＝15.6g×金の店頭買取価格、銀貨＝15g×0.925×銀の店頭買取価格）で、買取価格そのものではありません。</p>

        <p>上の例の買取店は、第1次〜第3次で重さ・大きさが同じで、現在プレミアはついていないと説明しています。パックに目立つ傷や折れがある場合は1,000円、割れや欠けがある場合は2,000円を差し引くとしているため、ケースやパックに入ったまま持ち込みます（<a href="https://antylink.jp/buyinglist/13450/" target="_blank" rel="noopener noreferrer">アンティーリンク</a>・2027年1月2日確認）。</p>

        <h2>第1次〜第3次の図柄と発行時期</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行</th><th>年銘</th><th>金貨（表）</th><th>銀貨（表）</th><th>500円（表）</th><th>金貨の販売価格</th><th>申込・引換開始</th></tr></thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.issue}><td>{r.issue}</td><td>{r.year}</td><td>{r.gold}</td><td>{r.silver}</td><td>{r.wn}</td><td>{r.goldPrice}</td><td>{r.start}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">第3次の金貨の販売申込は平成9年に行われ、年銘は平成10年です。財務省の一覧には、銀貨・500円の販売価格の記載はありません。</p>

        <h2>額面と金属の値の関係</h2>
        <p>同じ記念硬貨でも、額面と含まれる金属の値の関係は種類によって逆になります。1万円金貨は、含まれる金の値が額面の約{(goldValue / 10000).toFixed(0)}倍で、発行時の販売価格（38,000円・38,737円）も上回っています。一方、5千円銀貨に含まれる銀の値は約{yen(silverValue)}円で、{silverValue < 5000 ? <>額面5,000円を<strong>下回っています</strong>。銀の値だけで考えると、額面で使える5,000円の方が高いことになります</> : <>額面5,000円を上回っています</>}。500円白銅貨は額面の価値です。</p>
        <p>記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。記念貨幣としての評価（状態・ケースの有無など）は店によって異なるため、金貨は金の値、銀貨は額面と銀の値を下限の目安にして、見積もりを比べます。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>第何次かを伝える</strong>: 表面の図柄（ジャンプ・フィギュアスケート・スピードスケートなど）で第何次かが分かります。</li>
          <li><strong>金貨は金の値が基準になる</strong>: 金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
          <li><strong>銀貨は銀の価格で計算が変わる</strong>: 銀の値は毎日変わります。銀製品の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>をご覧ください。</li>
        </ul>
        <p>ほかの記念金貨は<Link href="/articles/gosokui-kinen-kinka/">天皇陛下御即位記念10万円金貨</Link>・<Link href="/articles/myakumyaku-kinka/">ミャクミャク金貨</Link>でも同じ方法で計算しています。</p>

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
          <li>造幣局「長野オリンピック記念（第1次）10,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page28.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「5,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page29.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「500円白銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page30.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>（第2次・第3次は「記念貨幣（発行データ）」<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>から各ページ）</li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>古銭買取専門店アンティーリンク「長野オリンピック1万円金貨の買取価格」<a href="https://antylink.jp/buyinglist/13450/" target="_blank" rel="noopener noreferrer">antylink.jp</a>（2027年1月2日確認）</li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="nagano-olympic-kinen-kouka" relatedSlugs={["kinka-kaitori-guide", "myakumyaku-kinka", "gosokui-kinen-kinka", "tokyo2020-kinen-kinka", "tokyo-olympic-1964-kinen-kouka", "silver-kaitori", "kin-kaitori-zeikin", "fifa2002-kinen-kinka", "aichi-expo-kinen-kinka", "hana-banpaku-kinen-kouka", "seoul-olympic-kinen-coin"]} />
      </article>
    </div>
  </>);
}
