import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-20: 「沖縄復帰50周年 記念貨幣」。出典: 造幣局 popup/data_kinen_page2022_01（沖縄復帰50周年記念一万円金貨幣：首里城正殿と琉球舞踊「四つ竹（ゆちだき）」／伝統工芸「紅型（びんがた）」・金・純金・15.6g・26mm・令和4年）
   ・2022_02（千円銀貨幣：首里城正殿とノグチゲラ（県鳥）とデイゴ（県花）／紅型・銀・純銀・31.1g・40mm・令和4年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（発行枚数 金貨2万枚・銀貨5万枚、販売価格 153,500円・11,700円、販売申込 令和4年5月15日〜6月6日／
   沖縄国際海洋博覧会 100円白銅 昭和50年・22.6mm・4.8g・12,000万枚／沖縄復帰20周年 500円白銅 平成4年・30.0mm・13.0g・2,000万枚／
   地方自治法施行60周年（沖縄県分）平成24年 千円銀貨 純銀31.1g・10万枚・6,000円、500円 ニッケル黄銅、白銅及び銅 7.1g・176万枚）、
   田中貴金属「年次金価格推移」（2022年 参考小売価格・税抜 年平均7,649円/g）。確認日 2026-12-07。金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "沖縄復帰50周年記念貨幣の価値 — 1万円金貨・千円銀貨の規格と販売価格、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/okinawa-fukki50-kinen-kouka/";
const DESC = "沖縄復帰50周年記念の1万円金貨（純金15.6g）・千円銀貨（純銀31.1g）の図柄・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。沖縄にちなむほかの記念貨幣も一覧にしています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;
const AVG2022 = 7649; // 田中 参考小売価格（税抜）2022年平均 円/g
const gold2022 = 15.6 * AVG2022;

const OKINAWA = [
  { year: "昭和50年", name: "沖縄国際海洋博覧会記念", coin: "100円白銅貨", spec: "白銅・4.8g・22.6mm", count: "12,000万枚", price: "額面で引換" },
  { year: "平成4年", name: "沖縄復帰20周年記念", coin: "500円白銅貨", spec: "白銅・13.0g・30.0mm", count: "2,000万枚", price: "額面で引換" },
  { year: "平成24年", name: "地方自治法施行60周年記念（沖縄県分）", coin: "1,000円銀貨", spec: "純銀・31.1g・40.0mm", count: "10万枚", price: "6,000円" },
  { year: "平成24年", name: "地方自治法施行60周年記念（沖縄県分）", coin: "500円貨", spec: "ニッケル黄銅、白銅及び銅・7.1g・26.5mm", count: "176万枚", price: "額面で引換" },
  { year: "令和4年", name: "沖縄復帰50周年記念", coin: "10,000円金貨", spec: "純金・15.6g・26.0mm", count: "2万枚", price: "153,500円" },
  { year: "令和4年", name: "沖縄復帰50周年記念", coin: "1,000円銀貨", spec: "純銀・31.1g・40.0mm", count: "5万枚", price: "11,700円" },
];

const FAQS = [
  { q: "沖縄復帰50周年の記念貨幣は何種類ですか？", a: "造幣局・財務省の一覧では、10,000円金貨（純金15.6g・2万枚）と1,000円銀貨（純銀31.1g・5万枚）の2種類です。いずれも令和4年発行で、裏面は伝統工芸「紅型（びんがた）」の図柄です。" },
  { q: "1万円金貨に含まれる金の値は？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。販売価格は153,500円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "千円銀貨の銀の値は販売価格より高いですか？", a: `純銀31.1gを田中貴金属の銀の店頭買取価格で計算すると約${yen(silverValue)}円で、販売価格11,700円を${silverValue < 11700 ? "下回ります" : "上回ります"}（当サイトの計算）。額面1,000円は上回っています。` },
  { q: "沖縄復帰50周年の記念貨幣はいつ販売されましたか？", a: "財務省の一覧では、販売申込期間は令和4年5月15日〜6月6日です。5月15日は沖縄の本土復帰の日にあたります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "沖縄復帰50周年記念貨幣の価値", item: URL },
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

export default function OkinawaFukki50KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">沖縄復帰50周年記念貨幣の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="沖縄復帰50周年記念貨幣の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">沖縄復帰50周年記念貨幣の価値 — 1万円金貨・千円銀貨の規格と、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>沖縄復帰50周年の記念貨幣は、令和4年に発行された<strong>10,000円金貨（純金15.6g）と1,000円銀貨（純銀31.1g）</strong>の2種類です。最新の田中貴金属の店頭買取価格（{pubLabel}）で計算すると、金貨に含まれる金の値は<strong>約{yen(goldValue)}円</strong>、銀貨に含まれる銀の値は<strong>約{yen(silverValue)}円</strong>です。販売価格は金貨153,500円・銀貨11,700円でした。</p>

        <h2>2種類の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>表面の図柄</th><th>発行枚数</th><th>販売価格</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>首里城正殿と琉球舞踊「四つ竹（ゆちだき）」</td><td>2万枚</td><td>153,500円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>1,000円銀貨</td><td>純銀</td><td>31.1g・40mm</td><td>首里城正殿とノグチゲラ（県鳥）とデイゴ（県花）</td><td>5万枚</td><td>11,700円</td><td>銀 約{yen(silverValue)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「沖縄復帰50周年記念一万円金貨幣」「千円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。裏面はどちらも伝統工芸「紅型（びんがた）」です。販売申込期間は令和4年5月15日〜6月6日。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>販売価格と金・銀の値の関係</h2>
        <p>田中貴金属の年次金価格推移では、2022年の金の参考小売価格（税抜）の年平均は1g {AVG2022.toLocaleString()}円でした。この値で15.6gを計算すると約{yen(gold2022)}円で、金貨の販売価格153,500円は当時の金の値の約{(153500 / gold2022).toFixed(2)}倍でした。今日の金の値（約{yen(goldValue)}円）は販売価格を{goldValue > 153500 ? "上回っています" : "下回っています"}。</p>
        <p>千円銀貨は、銀の値（約{yen(silverValue)}円）が額面1,000円を上回る一方、販売価格11,700円とは{silverValue < 11700 ? <>まだ<strong>差があります</strong>。銀の値だけで考えると、購入時の価格を下回ることになります</> : <>同程度以上です</>}（いずれも当サイトの計算）。</p>

        <h2>沖縄にちなむ記念貨幣の一覧</h2>
        <p>財務省の記念貨幣一覧から、沖縄に関する記念貨幣を抜き出しました。金貨は沖縄復帰50周年の1種類だけです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年銘</th><th>記念行事</th><th>貨種</th><th>素材・重さ・直径</th><th>発行枚数</th><th>販売価格</th></tr></thead>
            <tbody>
              {OKINAWA.map((o) => (
                <tr key={o.year + o.coin}><td>{o.year}</td><td>{o.name}</td><td>{o.coin}</td><td>{o.spec}</td><td>{o.count}</td><td>{o.price}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認・当サイトが沖縄に関するものを抜き出して作成）。地方自治法施行60周年記念（沖縄県分）は、一覧で「沖縄復帰40周年」と併記されています。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>額面でも使える</strong>: 記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。</li>
          <li><strong>金貨は金の値、銀貨は銀の値と額面を目安に</strong>: 金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、銀製品は<Link href="/articles/silver-kaitori/">銀の買取</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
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
          <li>造幣局「沖縄復帰50周年記念一万円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2022_01.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「千円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page2022_02.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="okinawa-fukki50-kinen-kouka" relatedSlugs={["fifa2002-kinen-kinka", "yubin150-kinen-kouka", "kindai-tsuka150-kinen-kouka", "aichi-expo-kinen-kinka", "myakumyaku-kinka", "kinka-kaitori-guide", "silver-kaitori", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
