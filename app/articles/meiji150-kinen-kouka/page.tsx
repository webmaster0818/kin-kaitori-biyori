import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261214-02: 「明治150年 記念硬貨」。
   出典: 造幣局「明治150年記念千円銀貨幣」popup/data_kinen_page179（図柄 表＝明治初期の鉄道駅の様子と「明治150年」関連施策推進ロゴマーク・
   裏＝明治初期の20円金貨幣の表面紋様／銀・純銀・31.1g・40mm・平成30年）、造幣局「記念貨幣一覧」（平成30年 明治150年記念 1,000円 銀貨幣 51千枚）、
   財務省「記念貨幣一覧（2026.12.1現在）」（5.1万枚・斜めギザ・販売価格 9,000円・販売申込期間 平成30年8月3日〜8月23日・平成30年10月23日式典／
   同年の小笠原諸島復帰50周年 千円銀貨 9,000円 5万枚・東京2020 千円銀貨 9,500円 各10万枚＝いずれも純銀31.1g・40mm）、
   田中貴金属「年次銀価格推移」（2018年 参考小売価格 税抜 年平均 58.49円/g）、RE:TANAKA「お買取りできないもの」（円表記のある法定通貨）。確認日 2026-12-14。
   銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "明治150年の記念硬貨の価値 — 千円銀貨の規格・図柄・発行枚数と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/meiji150-kinen-kouka/";
const DESC = "明治150年記念千円銀貨（平成30年・純銀31.1g・5.1万枚・販売価格9,000円）の規格と図柄を造幣局・財務省の資料で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算。販売時との比較つき。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const AG = 31.1;
const PRICE = 9000;
const AG_2018 = 58.49; // 田中 2018年 年平均（参考小売価格・税抜）
const BREAK = PRICE / AG;

/* 財務省「記念貨幣一覧」平成30年の千円銀貨（いずれも純銀31.1g・40mm） */
const SAME = [
  { name: "明治150年記念", count: "5.1万枚", price: 9000, link: "" },
  { name: "小笠原諸島復帰50周年記念", count: "5万枚", price: 9000, link: "" },
  { name: "東京2020オリンピック競技大会（第一次・水泳）", count: "10万枚", price: 9500, link: "/articles/tokyo2020-kinen-kinka/" },
  { name: "東京2020パラリンピック競技大会（第一次・柔道）", count: "10万枚", price: 9500, link: "/articles/tokyo2020-kinen-kinka/" },
];

const FAQS = [
  { q: "明治150年の記念硬貨は何種類ありますか？", a: "造幣局と財務省の記念貨幣一覧に載っている明治150年の記念貨幣は、平成30年（2018年）の千円銀貨1種類です。発行枚数は5.1万枚で、販売価格は9,000円でした。" },
  { q: "明治150年記念千円銀貨に含まれる銀の値は？", a: `造幣局の規格は純銀・31.1g・直径40mmです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で計算すると、含まれる銀の値は約${yen(AG * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "販売価格の9,000円と比べるとどうですか？", a: `9,000円を31.1gで割ると1gあたり約${BREAK.toFixed(0)}円で、銀の店頭買取価格がこの水準を上回ると、銀の値が販売価格を超える計算です。${pubLabel}の銀の値は販売価格の約${((AG * AG_B) / PRICE * 100).toFixed(0)}%です（当サイトの計算）。` },
  { q: "千円として使えますか？", a: "記念貨幣は額面の1,000円で使える法定通貨です。そのため、田中貴金属の買取サービス RE:TANAKA は「円表記のある法定通貨」を買取できないものに挙げています（2026年12月14日確認）。売る場合は記念貨幣を扱う店に確認します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "明治150年の記念硬貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-14", dateModified: "2026-12-14",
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

export default function Meiji150KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">明治150年の記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="明治150年記念千円銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">明治150年の記念硬貨の価値 — 千円銀貨の規格・図柄・発行枚数と、今日の銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月14日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月14日に造幣局・財務省の公式で確認</p>

        <p>明治150年の記念硬貨は、平成30年（2018年）に発行された<strong>明治150年記念千円銀貨幣</strong>の1種類です。造幣局の規格は<strong>純銀・31.1g・直径40mm</strong>、発行枚数は<strong>5.1万枚</strong>、販売価格は<strong>9,000円</strong>でした。含まれる銀の値は、最新の田中貴金属の銀の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(AG * AG_B)}円</strong>です（当サイトの計算）。額面の1,000円は上回りますが、販売価格には届いていません。</p>

        <h2>規格と図柄（造幣局・財務省）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>額面・種類</td><td>1,000円 銀貨幣（年銘 平成30年）</td></tr>
              <tr><td>素材・品位</td><td>銀（純銀）</td></tr>
              <tr><td>量目・直径</td><td>31.1g・40.0mm（縁は斜めギザ）</td></tr>
              <tr><td>図柄（表）</td><td>明治初期の鉄道駅の様子と「明治150年」関連施策推進ロゴマーク</td></tr>
              <tr><td>図柄（裏）</td><td>明治初期の20円金貨幣の表面紋様</td></tr>
              <tr><td>発行枚数</td><td>5.1万枚</td></tr>
              <tr><td>販売価格・申込期間</td><td>9,000円・平成30年8月3日〜8月23日</td></tr>
              <tr><td>記念式典</td><td>平成30年10月23日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「明治150年記念千円銀貨幣」「記念貨幣一覧」、財務省「記念貨幣一覧（2026.12.1現在）」（いずれも2026年12月14日確認）。裏面の図柄のもとになった明治の20円金貨は、<Link href="/articles/meiji-kinka/">明治金貨の価値</Link>で規格を紹介しています。</p>

        <h2>販売時と今の銀の値の比較</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>時点</th><th>銀1gの価格</th><th>31.1gの銀の値</th><th>販売価格9,000円に対する割合</th></tr></thead>
            <tbody>
              <tr><td>2018年（販売年）</td><td>{AG_2018}円（田中 年平均・参考小売価格 税抜）</td><td>約{yen(AG * AG_2018)}円</td><td>約{((AG * AG_2018) / PRICE * 100).toFixed(0)}%</td></tr>
              <tr><td>{pubLabel}</td><td>{AG_B}円（田中 店頭買取価格）</td><td>約{yen(AG * AG_B)}円</td><td>約{((AG * AG_B) / PRICE * 100).toFixed(0)}%</td></tr>
            </tbody>
          </table>
        </div>
        <p>販売された2018年の銀の値は販売価格の2割程度で、記念貨幣としての価格が大きく上乗せされていました。その後の銀価格の上昇で差は縮まっていますが、銀の値が販売価格に並ぶには、銀の店頭買取価格が1gあたり約{BREAK.toFixed(0)}円を上回る必要があります（当サイトの計算）。2018年と今の数字は、年平均の小売価格と当日の買取価格という違う種類の値なので、目安としてご覧ください。</p>

        <h2>同じ年の同じ規格の千円銀貨</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>記念貨幣（平成30年銘）</th><th>発行枚数</th><th>販売価格</th></tr></thead>
            <tbody>
              {SAME.map((s) => (
                <tr key={s.name}><td>{s.link ? <Link href={s.link}>{s.name}</Link> : s.name}</td><td>{s.count}</td><td>{s.price.toLocaleString()}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」。いずれも純銀31.1g・直径40mmで、含まれる銀の値は同じです。明治150年は4種の中で発行枚数が5.1万枚と少ない部類です。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（2026年12月14日確認）。記念貨幣は額面で使える法定通貨のため、記念貨幣を扱う店かを先に確認します。</li>
          <li><strong>額面と比べる</strong>: 記念貨幣は額面の1,000円で使える法定通貨です。査定額が額面を下回ることはないか、銀の値（今日は約{yen(AG * AG_B)}円）とあわせて確かめます。</li>
          <li>ほかの記念銀貨の例は<Link href="/articles/yubin150-kinen-kouka/">郵便制度150周年</Link>・<Link href="/articles/shinkansen-kinen-kouka/">新幹線</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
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
          <li>造幣局「明治150年記念千円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page179.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「記念貨幣一覧」<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧（2026.12.1現在）」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>田中貴金属工業「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月14日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="meiji150-kinen-kouka" relatedSlugs={["meiji-kinka", "yubin150-kinen-kouka", "kindai-tsuka150-kinen-kouka", "tokyo2020-kinen-kinka", "shinkansen-kinen-kouka", "silver-kaitori", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
