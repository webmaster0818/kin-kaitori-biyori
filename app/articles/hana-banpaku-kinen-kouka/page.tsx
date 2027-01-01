import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261208-02: 「花の万博 記念硬貨」（国際花と緑の博覧会記念貨幣）。
   出典: 造幣局 popup/data_kinen_page15（国際花と緑の博覧会記念5,000円銀貨幣：人間の生活と自然界、植物界との調和を表わす花冠の少女／シンボルマーク・銀合金・銀925 銅75・15g・30mm・平成2年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（1,000万枚・引換開始 平成2年4月2日（会場内は4月1日）・記念行事 平成2年4月1日開始／
   額面5,000円・15g・30mm の銀貨：裁判所制度100周年 500万枚・議会開設100周年 500万枚〔いずれも平成2年・銀925〕、皇太子殿下御成婚 平成5年 純銀 500万枚、長野オリンピック 第1〜3次 平成9〜10年 銀925 各500万枚）、
   田中貴金属「年次銀価格推移」（1990年 参考小売価格・税抜 年平均 24.82円/g）。確認日 2026-12-08。
   銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "花の万博（国際花と緑の博覧会）記念硬貨の価値 — 5千円銀貨の規格と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/hana-banpaku-kinen-kouka/";
const DESC = "花の万博（国際花と緑の博覧会・1990年）記念の5千円銀貨（銀92.5%・15g・1,000万枚）の規格を造幣局と財務省の公式で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算しています。額面5,000円との比較と、同じ規格の5千円銀貨の一覧もあります。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const AG_PURE = 15 * 0.925; // 13.875g
const silverValue = AG_PURE * AG_B;
const AG1990 = 24.82; // 田中 銀 参考小売価格（税抜）1990年平均 円/g
const silver1990 = AG_PURE * AG1990;
const breakEven = 5000 / AG_PURE; // 銀の値が額面に並ぶ1gあたりの銀価格

const SAME_SPEC = [
  { y: "平成2年", name: "国際花と緑の博覧会", metal: "銀925・銅75", count: "1,000万枚", start: "平成2年4月2日" },
  { y: "平成2年", name: "裁判所制度100周年", metal: "銀925・銅75", count: "500万枚", start: "平成2年10月23日" },
  { y: "平成2年", name: "議会開設100周年", metal: "銀925・銅75", count: "500万枚", start: "平成2年11月21日" },
  { y: "平成5年", name: "皇太子殿下御成婚", metal: "純銀", count: "500万枚", start: "平成5年6月4日" },
  { y: "平成9〜10年", name: "長野オリンピック（第1次〜第3次）", metal: "銀925・銅75", count: "各500万枚", start: "平成9年2月7日ほか" },
];

const FAQS = [
  { q: "花の万博の記念硬貨は何種類ですか？", a: "造幣局・財務省の公式では、国際花と緑の博覧会記念の貨幣は額面5,000円の銀貨1種類です。金貨や500円硬貨は発行されていません。表面は「人間の生活と自然界、植物界との調和を表わす花冠の少女」、裏面はシンボルマークです。" },
  { q: "5千円銀貨に含まれる銀の値は？", a: `銀92.5%・15gで、含まれる銀は約${AG_PURE.toFixed(3)}gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B.toLocaleString()}円）で計算すると約${yen(silverValue)}円で、額面5,000円を${silverValue < 5000 ? "下回ります" : "上回ります"}（当サイトの計算・買取価格そのものではありません）。` },
  { q: "額面の5,000円で使えますか？", a: "使えます。記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。" },
  { q: "発行枚数はどのくらいですか？", a: "財務省の記念貨幣一覧では1,000万枚です。販売価格の記載はなく、平成2年4月2日（会場内は4月1日）から引き換えが始まりました。同じ平成2年の裁判所制度100周年・議会開設100周年の5千円銀貨（各500万枚）の2倍にあたります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "花の万博記念硬貨の価値", item: URL },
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

export default function HanaBanpakuKinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">花の万博記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="花の万博記念硬貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">花の万博（国際花と緑の博覧会）記念硬貨の価値 — 5千円銀貨の規格と、今日の銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月8日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月8日に造幣局・財務省の公式で確認</p>

        <p>花の万博（国際花と緑の博覧会・平成2年）の記念硬貨は、<strong>額面5,000円の銀貨1種類</strong>です。銀92.5%・銅7.5%の銀合金で重さ15g、含まれる銀は約{AG_PURE.toFixed(3)}gです。最新の田中貴金属の銀の店頭買取価格（{pubLabel}・1g {AG_B.toLocaleString()}円）で計算すると、銀の値は<strong>約{yen(silverValue)}円</strong>で、額面5,000円を{silverValue < 5000 ? <strong>下回ります</strong> : <strong>上回ります</strong>}。銀の値が額面に並ぶのは、銀の価格が1gあたり約{yen(breakEven)}円のときです（当サイトの計算）。</p>

        <h2>規格と発行（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>名称</td><td>国際花と緑の博覧会記念5,000円銀貨幣</td></tr>
              <tr><td>素材・品位</td><td>銀合金（千分中 銀925・銅75）</td></tr>
              <tr><td>重さ・直径</td><td>15g・30mm（縁はギザ）</td></tr>
              <tr><td>図柄</td><td>表：人間の生活と自然界、植物界との調和を表わす花冠の少女／裏：シンボルマーク</td></tr>
              <tr><td>発行年・枚数</td><td>平成2年・1,000万枚</td></tr>
              <tr><td>引換開始日</td><td>平成2年4月2日（会場内は4月1日）</td></tr>
              <tr><td>含まれる銀の値</td><td>約{yen(silverValue)}円（{pubLabel}）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「国際花と緑の博覧会記念5,000円銀貨幣」・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月8日確認）。銀の値は「15g×92.5%×田中貴金属の銀の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>発行時と今の銀の値</h2>
        <p>田中貴金属の年次銀価格推移では、1990年の銀の参考小売価格（税抜）の年平均は1g {AG1990}円でした。この値で計算すると、発行時の銀の値は約{yen(silver1990)}円で、額面5,000円の1割未満です。今日の銀の値（約{yen(silverValue)}円）は当時の約{(silverValue / silver1990).toFixed(0)}倍ですが、それでも額面{silverValue < 5000 ? "には届いていません" : "を上回っています"}。{silverValue < 5000 ? "銀の値だけで見ると、額面で使う方が多くなる点が金貨との大きな違いです。" : "銀の値が額面を上回る日は、銀として売る方が多くなります。"}</p>

        <h2>同じ規格（15g・30mm）の5千円銀貨</h2>
        <p>財務省の記念貨幣一覧で、額面5,000円・15g・直径30mmの銀貨は次のとおりです。花の万博の銀貨は、この中で発行枚数が最も多い1,000万枚です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年銘</th><th>記念行事</th><th>品位</th><th>発行枚数</th><th>引換開始日</th></tr></thead>
            <tbody>
              {SAME_SPEC.map((c) => (
                <tr key={c.name}><td>{c.y}</td><td>{c.name === "裁判所制度100周年" ? <Link href="/articles/saibansho100-kinen-kouka/">{c.name}</Link> : c.name}</td><td>{c.metal}</td><td>{c.count}</td><td>{c.start}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」。皇太子殿下御成婚の5千円銀貨だけは純銀（15g）のため、含まれる銀は約15gで、ほかの4種（約{AG_PURE.toFixed(3)}g）より多くなります。長野オリンピックの5千円銀貨は<Link href="/articles/nagano-olympic-kinen-kouka/">長野オリンピック記念硬貨</Link>、御成婚の記念貨幣は<Link href="/articles/goseikon-kinen-kinka/">御成婚記念金貨</Link>で解説しています。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値と額面を比べる</strong>: 買取の提示額が額面5,000円を下回る場合は、額面で使う方が手元に残る金額は多くなります。銀の値は毎朝このページで更新しています。</li>
          <li><strong>円表記の貨幣を扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。</li>
          <li><strong>2025年の大阪・関西万博とは別のもの</strong>: 大阪・関西万博の記念貨幣は1万円金貨・千円銀貨などで、<Link href="/articles/myakumyaku-kinka/">ミャクミャクの金貨</Link>で解説しています。2005年の愛知万博は<Link href="/articles/aichi-expo-kinen-kinka/">愛知万博記念金貨</Link>をご覧ください。</li>
          <li>銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀買取の基本</Link>をご覧ください。</li>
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
          <li>造幣局「国際花と緑の博覧会記念5,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page15.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月8日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="hana-banpaku-kinen-kouka" relatedSlugs={["saibansho100-kinen-kouka", "chihou-jichi60-kinen-kouka", "nagano-olympic-kinen-kouka", "aichi-expo-kinen-kinka", "myakumyaku-kinka", "silver-kaitori", "goseikon-kinen-kinka", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
