import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-20: 「日韓ワールドカップ 記念金貨」。出典: 造幣局 popup/data_kinen_page39（2002FIFAワールドカップ™記念10,000円金貨幣：選手とストライプ／エンブレムと桜と虹とボール・金・純金・15.6g・26mm・平成14年）
   ・40（1,000円銀貨幣：トロフィーと桜とムクゲ（韓国の国花）／エンブレムと選手・純銀・31.1g・40mm）・41〜43（500円ニッケル黄銅貨幣3種：地図と選手〔ヨーロッパ、アフリカ／アジア、オセアニア／南北アメリカ〕・7g・26.5mm）、
   財務省「記念貨幣一覧（2026.12.1現在）」（金貨10万枚・40,000円、銀貨10万枚・6,000円、販売申込 平成14年2月26日〜3月11日、500円 各1,000万枚・引換開始 平成14年5月27日／
   純金15.6g・26mm の1万円金貨 全17種の年銘・発行枚数・販売価格）、田中貴金属「年次金価格推移」（参考小売価格・税抜の年平均 円/g：1996 1,405・1997 1,337・2002 1,296・2004 1,472・
   2015 4,564・2018 4,543・2019 4,918・2020 6,122・2021 6,402・2022 7,649・2025 17,302）。確認日 2026-12-07。金・銀の値・倍率は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "日韓ワールドカップ（2002FIFAワールドカップ）記念金貨の価値 — 規格・販売価格と、同じ15.6gの1万円金貨17種の比較【毎朝更新】";
const URL = "https://gold-biyori.com/articles/fifa2002-kinen-kinka/";
const DESC = "2002FIFAワールドカップ（日韓大会）記念の1万円金貨（純金15.6g）・千円銀貨・500円3種の規格・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を毎朝計算しています。同じ規格の1万円金貨17種の販売価格も比較しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;

/* 財務省「記念貨幣一覧」の純金15.6g・直径26mm の10,000円金貨。avg＝販売（申込）年の田中 参考小売価格（税抜）年平均 円/g */
const COINS15 = [
  { y: "平成9年", name: "長野オリンピック（第1次）", count: "5.5万枚", price: 38000, sy: 1996, avg: 1405 },
  { y: "平成9年", name: "長野オリンピック（第2次）", count: "5.5万枚", price: 38737, sy: 1997, avg: 1337 },
  { y: "平成10年", name: "長野オリンピック（第3次）", count: "5.5万枚", price: 38737, sy: 1997, avg: 1337 },
  { y: "平成14年", name: "2002FIFAワールドカップ", count: "10万枚", price: 40000, sy: 2002, avg: 1296 },
  { y: "平成16年", name: "2005年日本国際博覧会", count: "7万枚", price: 40000, sy: 2004, avg: 1472 },
  { y: "平成27年", name: "東日本大震災復興事業（4種）", count: "各1万〜1.4万枚", price: 95000, sy: 2015, avg: 4564 },
  { y: "平成30年", name: "東京2020オリンピック・パラリンピック（第一次）", count: "4万枚", price: 120000, sy: 2018, avg: 4543 },
  { y: "平成31年", name: "ラグビーワールドカップ2019", slug: "rugby2019-kinen-kinka", count: "1万枚", price: 120000, sy: 2019, avg: 4918 },
  { y: "令和元年", name: "東京2020オリンピック・パラリンピック（第三次）", count: "4万枚", price: 122223, sy: 2019, avg: 4918 },
  { y: "令和2年", name: "東京2020オリンピック・パラリンピック（第四次）", count: "4万枚", price: 122223, sy: 2020, avg: 6122 },
  { y: "令和3年", name: "郵便制度150周年", slug: "yubin150-kinen-kouka", count: "2万枚", price: 145000, sy: 2021, avg: 6402 },
  { y: "令和3年", name: "近代通貨制度150周年", slug: "kindai-tsuka150-kinen-kouka", count: "2万枚", price: 145000, sy: 2021, avg: 6402 },
  { y: "令和4年", name: "沖縄復帰50周年", count: "2万枚", price: 153500, sy: 2022, avg: 7649 },
  { y: "令和7年", name: "2025年日本国際博覧会（第三次）", count: "3万枚", price: 268000, sy: 2025, avg: 17302 },
];

const FAQS = [
  { q: "日韓ワールドカップの記念金貨はどんな規格ですか？", a: "造幣局によると、2002FIFAワールドカップ™記念10,000円金貨幣は純金・15.6グラム・直径26mmで、発行年は平成14年です。表面は選手とストライプ、裏面はエンブレムと桜と虹とボールの図柄です。" },
  { q: "記念金貨に含まれる金の値は？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。発行時の販売価格は40,000円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "千円銀貨・500円の記念硬貨もありますか？", a: `千円銀貨（純銀31.1g・10万枚・販売価格6,000円）と、地図の地域が異なる500円ニッケル黄銅貨3種（各1,000万枚）があります。千円銀貨の銀の値は田中貴金属の銀の店頭買取価格で約${yen(silverValue)}円です（当サイトの計算）。500円に貴金属は含まれていません。` },
  { q: "同じ1万円金貨でも販売価格が違うのはなぜですか？", a: "純金15.6gの1万円金貨は、財務省の一覧で長野オリンピックの38,000円から2025年日本国際博覧会の268,000円まで販売価格が異なります。当サイトの計算では、販売価格はどの回も販売年の金の年平均価格（田中貴金属の参考小売価格・税抜）で計算した金の値の約1.0〜2.0倍で、金の値の上昇に合わせて上がっています。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "日韓ワールドカップ記念金貨の価値", item: URL },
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

export default function Fifa2002KinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">日韓ワールドカップ記念金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="日韓ワールドカップ記念金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">日韓ワールドカップ（2002FIFAワールドカップ）記念金貨の価値 — 規格・販売価格と、同じ15.6gの1万円金貨との比較</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>2002年の日韓共催のワールドカップ（2002FIFAワールドカップ™）の記念金貨は、平成14年に発行された<strong>額面10,000円・純金15.6g・直径26mm</strong>の金貨です。発行枚数は10万枚、販売価格は40,000円でした。最新の田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると、含まれる金の値は<strong>約{yen(goldValue)}円</strong>で、販売価格の約{(goldValue / 40000).toFixed(1)}倍です。</p>

        <h2>記念貨幣5種の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>表面の図柄</th><th>発行枚数</th><th>販売価格</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>選手とストライプ</td><td>10万枚</td><td>40,000円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>1,000円銀貨</td><td>純銀</td><td>31.1g・40mm</td><td>トロフィーと桜とムクゲ（韓国の国花）</td><td>10万枚</td><td>6,000円</td><td>銀 約{yen(silverValue)}円</td></tr>
              <tr><td>500円ニッケル黄銅貨（3種）</td><td>銅720・亜鉛200・ニッケル80（千分中）</td><td>7g・26.5mm</td><td>地図と選手（ヨーロッパ、アフリカ／アジア、オセアニア／南北アメリカ）</td><td>各1,000万枚</td><td>（額面で引換）</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「2002FIFAワールドカップ™記念」各貨幣のページ・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。金貨・銀貨の販売申込期間は平成14年2月26日〜3月11日、500円の引換開始は平成14年5月27日です。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>同じ15.6gの1万円金貨の販売価格の比較</h2>
        <p>純金15.6g・直径26mmの1万円金貨は、財務省の記念貨幣一覧に17種（東日本大震災復興事業は4種）あります。金の量はどれも同じで、今日の金の値も同じ約{yen(goldValue)}円です。違うのは販売価格です。販売年の金の年平均価格で計算した金の値と並べると次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年銘</th><th>記念行事</th><th>発行枚数</th><th>販売価格</th><th>販売年の金の値（15.6g）</th><th>販売価格÷当時の金の値</th></tr></thead>
            <tbody>
              {COINS15.map((c) => {
                const then = 15.6 * c.avg;
                return (
                  <tr key={c.name}><td>{c.y}</td><td>{"slug" in c && c.slug ? <Link href={`/articles/${c.slug}/`}>{c.name}</Link> : c.name}</td><td>{c.count}</td><td>{c.price.toLocaleString()}円</td><td>約{yen(then)}円（{c.sy}年）</td><td>{(c.price / then).toFixed(2)}倍</td></tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」・田中貴金属「年次金価格推移」（参考小売価格・税抜の年平均）。「販売年」は販売申込（引換開始）の年、金の値は15.6g×年平均による当サイトの計算です（税抜の小売価格で、買取価格ではありません）。</p>
        <p>日韓ワールドカップの金貨は、販売価格40,000円が当時の金の値（約{yen(15.6 * 1296)}円）の約{(40000 / (15.6 * 1296)).toFixed(1)}倍で、表の中で最も倍率が高い回でした。その後の金価格の上昇で、今日の金の値は販売価格を大きく上回っています。一方、2025年日本国際博覧会の金貨は販売価格が当時の金の値に近く、今日の金の値との差は小さくなっています。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>額面でも使える</strong>: 記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。金貨は金の値が額面を大きく上回ります。</li>
          <li><strong>ほかの記念金貨</strong>: <Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念硬貨</Link>・<Link href="/articles/aichi-expo-kinen-kinka/">愛知万博記念金貨</Link>・<Link href="/articles/tokyo2020-kinen-kinka/">東京2020オリンピック記念金貨</Link>・<Link href="/articles/okinawa-fukki50-kinen-kouka/">沖縄復帰50周年記念貨幣</Link>・<Link href="/articles/myakumyaku-kinka/">ミャクミャクの金貨</Link>も同じ方法で計算しています。金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>をご覧ください。</li>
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
          <li>造幣局「2002FIFAワールドカップ™記念10,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page39.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page40.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「500円ニッケル黄銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page41.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>（ほか2種は「記念貨幣（発行データ）」<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>から）</li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="fifa2002-kinen-kinka" relatedSlugs={["aichi-expo-kinen-kinka", "rugby2019-kinen-kinka", "yubin150-kinen-kouka", "kindai-tsuka150-kinen-kouka", "seoul-olympic-kinen-coin", "nagano-olympic-kinen-kouka", "tokyo2020-kinen-kinka", "okinawa-fukki50-kinen-kouka", "myakumyaku-kinka", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
