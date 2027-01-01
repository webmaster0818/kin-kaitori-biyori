import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-04: 「東京オリンピック 記念金貨」。出典: 造幣局「東京2020オリンピック競技大会記念一万円金貨幣（第一次・流鏑馬と心技体）」page174・
   「（第三次・勝利と栄光と心技体）」page196・「東京2020パラリンピック競技大会記念一万円金貨幣（第四次・聖火ランナーと国立競技場と心技体）」page213
   （いずれも純金・15.6g・26mm）、千円銀貨（純銀31.1g・40mm）、財務省「記念貨幣一覧（2026.12.1現在）」（金貨 各4万枚＋特別記念貨幣セット分 0.1万枚、
   販売価格 120,000円／122,223円／122,223円、千円銀貨 9,500円／9,676円、販売申込期間）。確認日 2026-12-07。金・銀の値は当サイトの計算（毎朝更新） */
const TITLE = "東京2020オリンピック記念金貨の価値 — 1万円金貨3種の規格・販売価格と、今日の金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/tokyo2020-kinen-kinka/";
const DESC = "東京2020オリンピック・パラリンピック記念の1万円金貨（第一次・第三次・第四次の3種）と千円銀貨の規格・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;

const GOLD = [
  { issue: "第一次（平成30年）", design: "流鏑馬と心技体", emblem: "オリンピック", price: 120000, apply: "平成30年7月10日〜8月1日" },
  { issue: "第三次（令和元年）", design: "「勝利」（野見宿禰像）と「栄光」（ギリシャの女神像）と心技体", emblem: "オリンピック", price: 122223, apply: "令和元年11月1日〜11月21日" },
  { issue: "第四次（令和2年）", design: "「聖火ランナー」と「国立競技場」と心技体", emblem: "パラリンピック", price: 122223, apply: "令和2年2月19日〜3月10日" },
];

const FAQS = [
  { q: "東京2020の記念金貨は何種類ありますか？", a: "財務省の記念貨幣一覧では、1万円金貨は第一次（流鏑馬と心技体）・第三次（勝利と栄光と心技体）・第四次（聖火ランナーと国立競技場と心技体）の3種類です。第二次発行分に金貨はありません。第四次の金貨の裏面はパラリンピックのエンブレムです。" },
  { q: "1万円金貨に含まれる金の値は？", a: `3種類とも純金15.6gです。田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "発行時の販売価格はいくらでしたか？", a: "財務省の一覧では、第一次が120,000円、第三次・第四次が122,223円です。発行枚数は各4万枚で、このほか令和2年の特別記念貨幣セット分が各0.1万枚あります。" },
  { q: "千円銀貨の銀の値は？", a: `東京2020の千円銀貨は純銀31.1gです。今日の田中貴金属の銀の店頭買取価格で計算すると約${yen(silverValue)}円で、販売価格（9,500円・9,676円）と比べられます（当サイトの計算）。` },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "東京2020オリンピック記念金貨の価値", item: URL },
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

export default function Tokyo2020KinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">東京2020オリンピック記念金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="東京2020オリンピック記念金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">東京2020オリンピック記念金貨の価値 — 1万円金貨3種の規格・販売価格と金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>東京2020オリンピック・パラリンピックの記念貨幣のうち、金貨は<strong>1万円金貨3種類</strong>（第一次・第三次・第四次）です。3種類とも<strong>純金15.6g・直径26mm</strong>で、含まれる金の値は田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(goldValue)}円</strong>です。発行時の販売価格は120,000円・122,223円でした。</p>

        <h2>1万円金貨3種類（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行</th><th>図柄（表）</th><th>裏面のエンブレム</th><th>販売価格</th><th>販売申込期間</th><th>販売価格と金の値の差</th></tr></thead>
            <tbody>
              {GOLD.map((r) => (
                <tr key={r.issue}><td>{r.issue}</td><td>{r.design}</td><td>{r.emblem}</td><td>{r.price.toLocaleString()}円</td><td>{r.apply}</td><td>{goldValue >= r.price ? "+" : ""}{yen(goldValue - r.price)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「東京2020オリンピック競技大会記念一万円金貨幣」（第一次・第三次）「東京2020パラリンピック競技大会記念一万円金貨幣」（第四次）・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。規格は3種類とも純金・15.6g・26mm・斜めギザ、発行枚数は各4万枚（ほかに令和2年の特別記念貨幣セット分 各0.1万枚）。右端は「15.6g×今日の金の店頭買取価格−販売価格」による当サイトの計算です。</p>

        <h2>同時に発行された千円銀貨・100円・500円</h2>
        <p>金貨と同じ回には、競技の図柄の<strong>千円銀貨</strong>（純銀31.1g・40mm）と、<strong>100円貨</strong>（白銅及び銅・銅87.5%・ニッケル12.5%・4.8g）が発行されました。第四次には500円貨（雷神・風神／ニッケル黄銅、白銅及び銅・7.1g）もあります。貴金属を含むのは金貨と千円銀貨だけです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・重さ</th><th>販売価格</th><th>含まれる金属の値（今日）</th></tr></thead>
            <tbody>
              <tr><td>1万円金貨</td><td>純金15.6g</td><td>120,000円／122,223円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>千円銀貨</td><td>純銀31.1g</td><td>9,500円／9,676円</td><td>銀 約{yen(silverValue)}円</td></tr>
              <tr><td>100円・500円</td><td>銅・ニッケル・亜鉛</td><td>（引換）</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p>金貨は、金の価格が上がったことで、含まれる金の値が販売価格を{goldValue > 122223 ? "上回っています" : "下回っています"}。千円銀貨は、銀の値が販売価格を{silverValue > 9676 ? "上回っています" : "下回っています"}。同じ記念貨幣でも、金貨と銀貨で発行時の価格との関係が異なります。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>第何次か・オリンピックかパラリンピックか</strong>: 表の図柄と裏のエンブレムで見分けられます。金の量は3種類とも同じです。</li>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の RE:TANAKA は「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>ケース・証明書</strong>: 記念貨幣としての評価（ケースの有無・状態）は店によって異なります。金の値を下限の目安にして、見積もりを比べます。金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
        </ul>
        <p>1964年大会の記念硬貨は<Link href="/articles/tokyo-olympic-1964-kinen-kouka/">東京オリンピック（1964年）記念硬貨</Link>、1998年の冬季大会は<Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念硬貨</Link>で、同じ方法で計算しています。</p>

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
          <li>造幣局「東京2020オリンピック競技大会記念一万円金貨幣（第一次）」<a href="https://www.mint.go.jp/popup/data_kinen_page174.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「（第三次）」<a href="https://www.mint.go.jp/popup/data_kinen_page196.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「東京2020パラリンピック競技大会記念一万円金貨幣（第四次）」<a href="https://www.mint.go.jp/popup/data_kinen_page213.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>造幣局「記念貨幣（発行データ）」<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="tokyo2020-kinen-kinka" relatedSlugs={["tokyo-olympic-1964-kinen-kouka", "rugby2019-kinen-kinka", "seoul-olympic-kinen-coin", "nagano-olympic-kinen-kouka", "myakumyaku-kinka", "kinka-kaitori-guide", "kin-kaitori-zeikin", "fifa2002-kinen-kinka", "okinawa-fukki50-kinen-kouka"]} />
      </article>
    </div>
  </>);
}
