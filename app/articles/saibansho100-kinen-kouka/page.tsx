import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-04: 「裁判所制度100周年 記念硬貨」。
   出典: 造幣局 popup/data_kinen_page18（裁判所制度100周年記念5,000円銀貨幣：表 大法廷／裏 大はんごん草〔キク科〕と職員マーク：花言葉で公正、正義を表す・銀合金・銀925 銅75・15g・30mm・平成2年）、
   同 page19（議会開設100周年記念5,000円銀貨幣：表 国会議事堂／裏 有翼の獅子・同規格・平成2年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（裁判所制度100周年 500万枚・引換開始 平成2年10月23日・記念式典 平成2年11月1日／議会開設100周年 500万枚・平成2年11月21日・式典 平成2年11月29日／国際花と緑の博覧会 1,000万枚・平成2年4月2日・ギザ・販売価格の記載なし）、
   e-Gov 通貨の単位及び貨幣の発行等に関する法律7条（額面価格の20倍まで法貨）、田中貴金属「年次銀価格推移」（1990年 参考小売価格・税抜 年平均 24.82円/g）・RE:TANAKA（円表記のある法定通貨は買取不可）。確認日 2026-12-10。
   銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "裁判所制度100周年の記念硬貨の価値 — 5千円銀貨の規格・図柄と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/saibansho100-kinen-kouka/";
const DESC = "裁判所制度100周年記念の5千円銀貨（1990年・銀92.5%・15g・500万枚）の規格と図柄を造幣局と財務省の公式で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算しています。同じ年の議会開設100周年・花の万博の5千円銀貨との比較もあります。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const AG_PURE = 15 * 0.925; // 13.875g
const silverValue = AG_PURE * AG_B;
const AG1990 = 24.82; // 田中 銀 参考小売価格（税抜）1990年平均 円/g
const silver1990 = AG_PURE * AG1990;
const breakEven = 5000 / AG_PURE;

const H2_COINS = [
  { name: "国際花と緑の博覧会", front: "花冠の少女", back: "シンボルマーク", count: "1,000万枚", start: "平成2年4月2日", event: "平成2年4月1日 開始", href: "/articles/hana-banpaku-kinen-kouka/" },
  { name: "裁判所制度100周年", front: "大法廷", back: "大はんごん草（キク科）と職員マーク", count: "500万枚", start: "平成2年10月23日", event: "平成2年11月1日 式典", href: "" },
  { name: "議会開設100周年", front: "国会議事堂", back: "有翼の獅子", count: "500万枚", start: "平成2年11月21日", event: "平成2年11月29日 式典", href: "" },
];

const FAQS = [
  { q: "裁判所制度100周年の記念硬貨は何種類ですか？", a: "造幣局と財務省の公式では、裁判所制度100周年記念の貨幣は額面5,000円の銀貨1種類です。表面は大法廷、裏面は大はんごん草（キク科）と職員マークで、大はんごん草は花言葉で公正・正義を表すと説明されています。" },
  { q: "含まれる銀の値はいくらですか？", a: `銀92.5%・15gで、含まれる銀は約${AG_PURE.toFixed(3)}gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B.toLocaleString()}円）で計算すると約${yen(silverValue)}円で、額面5,000円を${silverValue < 5000 ? "下回ります" : "上回ります"}（当サイトの計算・買取価格そのものではありません）。` },
  { q: "額面の5,000円で使えますか？", a: "使えます。記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。" },
  { q: "いつ、何枚発行されましたか？", a: "財務省の記念貨幣一覧では、発行枚数は500万枚、引き換えの開始は平成2年（1990年）10月23日です。記念行事の欄には平成2年11月1日の式典が記載されています。販売価格の記載はありません。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "裁判所制度100周年の記念硬貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-10", dateModified: "2026-12-10",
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

export default function Saibansho100KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">裁判所制度100周年の記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="裁判所制度100周年の記念硬貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">裁判所制度100周年の記念硬貨の価値 — 5千円銀貨の規格と、今日の銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日に造幣局・財務省の公式で確認</p>

        <p>裁判所制度100周年の記念硬貨は、平成2年（1990年）に発行された<strong>額面5,000円の銀貨1種類</strong>です。表面に大法廷、裏面に大はんごん草と職員マークが描かれています。銀92.5%・銅7.5%で重さ15g、含まれる銀は約{AG_PURE.toFixed(3)}gで、最新の田中貴金属の銀の店頭買取価格（{pubLabel}・1g {AG_B.toLocaleString()}円）で計算すると<strong>約{yen(silverValue)}円</strong>です。額面の5,000円は今も法貨として使えるため、手放す場合は額面と比べて判断することになります。</p>

        <h2>規格と発行（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>名称</td><td>裁判所制度100周年記念5,000円銀貨幣</td></tr>
              <tr><td>図柄</td><td>表：大法廷／裏：大はんごん草（キク科）と職員マーク（花言葉で公正、正義を表す）</td></tr>
              <tr><td>素材・品位</td><td>銀合金（千分中 銀925・銅75）</td></tr>
              <tr><td>重さ・直径</td><td>15g・30mm（縁はギザ）</td></tr>
              <tr><td>発行枚数</td><td>500万枚</td></tr>
              <tr><td>引換開始日</td><td>平成2年10月23日（記念式典は平成2年11月1日）</td></tr>
              <tr><td>含まれる銀の値</td><td>約{yen(silverValue)}円（{pubLabel}）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「裁判所制度100周年記念5,000円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月10日確認）。銀の値は「15g×92.5%×田中貴金属の銀の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>平成2年に発行された3種類の5千円銀貨</h2>
        <p>平成2年には、規格がまったく同じ（銀925・15g・30mm）5千円銀貨が3種類発行されました。含まれる銀の量は同じで、違いは図柄と発行枚数、引き換えの時期です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>記念行事</th><th>図柄（表／裏）</th><th>発行枚数</th><th>引換開始日</th><th>記念行事の日付</th></tr></thead>
            <tbody>
              {H2_COINS.map((c) => (
                <tr key={c.name}><td>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name === "裁判所制度100周年" ? <strong>{c.name}</strong> : c.name}</td><td>{c.front}／{c.back}</td><td>{c.count}</td><td>{c.start}</td><td>{c.event}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」・造幣局の各貨幣のページ。3種類とも販売価格の記載はありません。</p>
        <p>裁判所制度100周年と議会開設100周年の銀貨は、ともに500万枚で、引き換えの開始も約1か月違いです。手元にある5千円銀貨がどちらかは、表面が大法廷か国会議事堂かで見分けられます。銀の値で比べる限り、3種類の差はありません。</p>

        <h2>発行時と今の銀の値</h2>
        <p>田中貴金属の年次銀価格推移では、1990年の銀の参考小売価格（税抜）の年平均は1g {AG1990}円でした。この値で計算すると、発行時の銀の値は約{yen(silver1990)}円で、額面5,000円の{Math.round((silver1990 / 5000) * 100)}%ほどです。今日の銀の値（約{yen(silverValue)}円）は当時の約{(silverValue / silver1990).toFixed(1)}倍ですが、銀の値が額面に並ぶのは、銀価格が1gあたり約{yen(breakEven)}円になったときです（当サイトの計算）。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値と額面を比べる</strong>: 買取の提示額が額面5,000円を下回る場合は、額面で使う方が手元に残る金額は多くなります。銀の値は毎朝このページで更新しています。</li>
          <li><strong>円表記の貨幣を扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月10日確認）。</li>
          <li><strong>磨かない</strong>: 表面を磨くと状態が変わります。ケースに入っている場合は、そのまま持ち込みます。</li>
        </ul>
        <p>同じ規格の5千円銀貨の一覧は<Link href="/articles/hana-banpaku-kinen-kouka/">花の万博の記念硬貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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
          <li>造幣局「裁判所制度100周年記念5,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page18.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「議会開設100周年記念5,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page19.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="saibansho100-kinen-kouka" relatedSlugs={["hana-banpaku-kinen-kouka", "nagano-olympic-kinen-kouka", "chihou-jichi60-kinen-kouka", "yubin150-kinen-kouka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
