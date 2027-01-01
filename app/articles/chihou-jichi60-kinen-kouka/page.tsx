import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-02: 「地方自治法施行60周年記念貨幣」。
   出典: 造幣局 popup/data_kinen_page54（北海道分 1,000円銀貨幣：図柄 表 洞爺湖とタンチョウ／裏 雪月花・銀 純銀・31.1g・40mm・平成20年）・page55（5百円バイカラー・クラッド貨幣：
   ニッケル黄銅、白銅及び銅・銅750 亜鉛125 ニッケル125・7.1g・26.5mm）・記念貨幣の一覧（47都道府県分）、
   財務省「記念貨幣一覧（2026.12.1現在）」（47都道府県の千円銀貨：各10万枚・販売価格 平成20〜25年 6,000円／平成26〜28年 6,171円・申込開始日、岩手県分 平成24年 1万枚追加発行）、
   田中貴金属「年次銀価格推移」（2008〜2016年 参考小売価格・税抜 年平均）、e-Gov 通貨法 7条。確認日 2026-12-10。銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "地方自治法施行60周年記念貨幣の価値 — 47都道府県の千円銀貨の規格・販売価格と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/chihou-jichi60-kinen-kouka/";
const DESC = "地方自治法施行60周年記念貨幣（47都道府県の千円銀貨・500円バイカラー・クラッド貨幣）の規格・販売価格・申込開始日を造幣局と財務省の公式で確認しました。純銀31.1gの千円銀貨に含まれる銀の値を毎朝計算し、販売年の銀の値とも比べています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const AG_PURE = 31.1; // 純銀 31.1g（全47都道府県共通）
const silverValue = AG_PURE * AG_B;
/* 田中貴金属 銀 参考小売価格（税抜）年平均 円/g */
const AG_YEAR: Record<number, number> = { 2008: 53.5, 2009: 46.69, 2010: 59.04, 2011: 93.57, 2012: 82.79, 2013: 77.22, 2014: 67.6, 2015: 64.19, 2016: 62.03 };

/* 財務省「記念貨幣一覧（2026.12.1現在）」の千円銀貨（申込開始日順）。y は年銘 */
const PREFS = [
  { pref: "北海道", y: 2008, start: "平成20年5月21日", price: 6000 },
  { pref: "京都府", y: 2008, start: "平成20年8月22日", price: 6000 },
  { pref: "島根県", y: 2008, start: "平成20年10月14日", price: 6000 },
  { pref: "長野県", y: 2009, start: "平成21年3月11日", price: 6000 },
  { pref: "新潟県", y: 2009, start: "平成21年5月11日", price: 6000 },
  { pref: "茨城県", y: 2009, start: "平成21年7月27日", price: 6000 },
  { pref: "奈良県", y: 2009, start: "平成21年10月28日", price: 6000 },
  { pref: "高知県", y: 2010, start: "平成22年3月16日", price: 6000 },
  { pref: "岐阜県", y: 2010, start: "平成22年4月27日", price: 6000 },
  { pref: "福井県", y: 2010, start: "平成22年6月29日", price: 6000 },
  { pref: "愛知県", y: 2010, start: "平成22年8月4日", price: 6000 },
  { pref: "青森県", y: 2010, start: "平成22年10月5日", price: 6000 },
  { pref: "佐賀県", y: 2010, start: "平成22年11月2日", price: 6000 },
  { pref: "富山県", y: 2011, start: "平成23年5月23日", price: 6000 },
  { pref: "鳥取県", y: 2011, start: "平成23年6月29日", price: 6000 },
  { pref: "熊本県", y: 2011, start: "平成23年7月21日", price: 6000 },
  { pref: "滋賀県", y: 2011, start: "平成23年8月18日", price: 6000 },
  { pref: "岩手県", y: 2011, start: "平成23年10月5日", price: 6000 },
  { pref: "秋田県", y: 2011, start: "平成23年11月2日", price: 6000 },
  { pref: "沖縄県", y: 2012, start: "平成24年3月16日", price: 6000 },
  { pref: "神奈川県", y: 2012, start: "平成24年5月9日", price: 6000 },
  { pref: "宮崎県", y: 2012, start: "平成24年6月29日", price: 6000 },
  { pref: "栃木県", y: 2012, start: "平成24年8月24日", price: 6000 },
  { pref: "大分県", y: 2012, start: "平成24年9月15日", price: 6000 },
  { pref: "兵庫県", y: 2012, start: "平成24年11月10日", price: 6000 },
  { pref: "宮城県", y: 2013, start: "平成25年3月15日", price: 6000 },
  { pref: "広島県", y: 2013, start: "平成25年5月10日", price: 6000 },
  { pref: "群馬県", y: 2013, start: "平成25年6月27日", price: 6000 },
  { pref: "岡山県", y: 2013, start: "平成25年8月6日", price: 6000 },
  { pref: "静岡県", y: 2013, start: "平成25年9月7日", price: 6000 },
  { pref: "山梨県", y: 2013, start: "平成25年10月1日", price: 6000 },
  { pref: "鹿児島県", y: 2013, start: "平成25年11月7日", price: 6000 },
  { pref: "愛媛県", y: 2014, start: "平成26年3月8日", price: 6171 },
  { pref: "山形県", y: 2014, start: "平成26年4月4日", price: 6171 },
  { pref: "三重県", y: 2014, start: "平成26年4月26日", price: 6171 },
  { pref: "香川県", y: 2014, start: "平成26年8月8日", price: 6171 },
  { pref: "埼玉県", y: 2014, start: "平成26年9月9日", price: 6171 },
  { pref: "石川県", y: 2014, start: "平成26年11月5日", price: 6171 },
  { pref: "山口県", y: 2015, start: "平成27年4月10日", price: 6171 },
  { pref: "徳島県", y: 2015, start: "平成27年5月9日", price: 6171 },
  { pref: "福岡県", y: 2015, start: "平成27年6月23日", price: 6171 },
  { pref: "和歌山県", y: 2015, start: "平成27年8月7日", price: 6171 },
  { pref: "大阪府", y: 2015, start: "平成27年9月9日", price: 6171 },
  { pref: "長崎県", y: 2015, start: "平成27年10月1日", price: 6171 },
  { pref: "千葉県", y: 2015, start: "平成27年11月7日", price: 6171 },
  { pref: "福島県", y: 2016, start: "平成28年4月22日", price: 6171 },
  { pref: "東京都", y: 2016, start: "平成28年5月18日", price: 6171 },
];
const minYear = Object.entries(AG_YEAR).reduce((a, b) => (b[1] < a[1] ? b : a));
const maxYear = Object.entries(AG_YEAR).reduce((a, b) => (b[1] > a[1] ? b : a));

const FAQS = [
  { q: "地方自治法施行60周年記念貨幣は何種類ありますか？", a: "47都道府県ごとに、千円銀貨と500円バイカラー・クラッド貨幣が1種類ずつ発行されました。平成20年（2008年）の北海道・京都府・島根県から始まり、平成28年（2016年）の東京都分までです。千円銀貨の裏面は47都道府県共通の「雪月花」です。" },
  { q: "千円銀貨に含まれる銀の値は？", a: `造幣局の規格は純銀・31.1gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B.toLocaleString()}円）で計算すると約${yen(silverValue)}円で、販売価格6,000円・6,171円を${silverValue < 6000 ? "下回ります" : silverValue < 6171 ? "6,000円は上回り、6,171円は下回ります" : "上回ります"}（当サイトの計算・買取価格そのものではありません）。47都道府県とも規格が同じため、銀の値も同じです。` },
  { q: "500円の記念硬貨に銀は入っていますか？", a: "入っていません。造幣局の規格では、500円バイカラー・クラッド貨幣はニッケル黄銅、白銅及び銅（銅750・亜鉛125・ニッケル125／千分中）・7.1gで、金・銀を含みません。" },
  { q: "千円銀貨は1,000円として使えますか？", a: "使えます。記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。支払いに使った場合は、1枚1,000円としての扱いになります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "地方自治法施行60周年記念貨幣の価値", item: URL },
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

export default function ChihouJichi60KinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">地方自治法施行60周年記念貨幣の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="地方自治法施行60周年記念貨幣の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">地方自治法施行60周年記念貨幣の価値 — 47都道府県の千円銀貨と銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日に造幣局・財務省の公式で確認</p>

        <p>地方自治法施行60周年記念貨幣は、平成20年（2008年）から平成28年（2016年）にかけて、<strong>47都道府県ごとに千円銀貨と500円硬貨</strong>が発行されたシリーズです。銀を含むのは千円銀貨で、造幣局の規格は47都道府県とも<strong>純銀・31.1g・直径40mm</strong>です。最新の田中貴金属の銀の店頭買取価格（1g {AG_B.toLocaleString()}円・{pubLabel}）で計算すると、1枚に含まれる銀の値は<strong>約{yen(silverValue)}円</strong>です。</p>

        <h2>千円銀貨と500円硬貨の規格</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>千円銀貨</th><th>500円バイカラー・クラッド貨幣</th></tr></thead>
            <tbody>
              <tr><td>素材・品位</td><td>銀・純銀</td><td>ニッケル黄銅、白銅及び銅（銅750・亜鉛125・ニッケル125）</td></tr>
              <tr><td>重さ・直径</td><td>31.1g・40mm</td><td>7.1g・26.5mm</td></tr>
              <tr><td>図柄</td><td>表: 各都道府県の図柄／裏: 雪月花（共通）</td><td>表: 各都道府県の図柄／裏: 古銭のイメージ</td></tr>
              <tr><td>発行枚数</td><td>各10万枚（岩手県分は平成24年に1万枚を追加発行）</td><td>都道府県ごとに異なる</td></tr>
              <tr><td>販売価格</td><td>6,000円（平成20〜25年）／6,171円（平成26〜28年）</td><td>額面で引き換え</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「地方自治法施行60周年記念（北海道分）1,000円銀貨幣」「同 5百円バイカラー・クラッド貨幣」ほか各都道府県分のページ、財務省「記念貨幣一覧（2026.12.1現在）」。</p>

        <h2>47都道府県の千円銀貨 — 販売価格と販売年の銀の値</h2>
        <p>財務省の記念貨幣一覧に載っている47都道府県の千円銀貨を、申込開始日の順に並べました。「販売年の銀の値」は、田中貴金属の銀の参考小売価格（税抜）の年平均×31.1gで計算した値です（当サイトの計算）。販売年の銀価格は{minYear[0]}年の1g {minYear[1]}円から{maxYear[0]}年の1g {maxYear[1]}円まで幅があり、同じ規格の銀貨でも、販売時の銀の値は約{yen(AG_PURE * minYear[1])}円〜約{yen(AG_PURE * maxYear[1])}円と異なります。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>都道府県</th><th>申込開始日</th><th>販売価格</th><th>販売年の銀の値（年平均）</th><th>販売価格に対する比</th></tr></thead>
            <tbody>
              {PREFS.map((p) => (
                <tr key={p.pref}><td>{p.pref}</td><td>{p.start}</td><td>{p.price.toLocaleString()}円</td><td>約{yen(AG_PURE * AG_YEAR[p.y])}円（{p.y}年）</td><td>約{Math.round((AG_PURE * AG_YEAR[p.y] / p.price) * 100)}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」・田中貴金属「年次銀価格推移」。年は年銘による。今日の銀の値（約{yen(silverValue)}円）は47都道府県とも同じで、販売価格6,000円の約{Math.round((silverValue / 6000) * 100)}%・6,171円の約{Math.round((silverValue / 6171) * 100)}%です（当サイトの計算）。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀を含むのは千円銀貨だけ</strong>: 500円硬貨はニッケル黄銅、白銅及び銅で、貴金属としての値はありません。</li>
          <li><strong>貴金属店では買い取れない場合がある</strong>: 田中貴金属のRE:TANAKAは「お買取りできないもの」に「円表記のある法定通貨」を挙げています（田中貴金属が販売したメダル・コインは除く・2026年12月10日確認）。記念硬貨・コインを扱う店に査定を依頼します。</li>
          <li><strong>何県分かをそろえて伝える</strong>: 規格は47都道府県で同じですが、表面の図柄と申込開始日が異なります。複数枚ある場合は、都道府県ごとに枚数を数えてから査定を依頼すると話が早く進みます。</li>
          <li><strong>銀の価格は毎日変わる</strong>: 銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>をご覧ください。</li>
        </ul>
        <p>同じ純銀31.1gの千円銀貨は、<Link href="/articles/shinkansen-kinen-kouka/">新幹線鉄道開業50周年記念貨幣</Link>や<Link href="/articles/yubin150-kinen-kouka/">郵便制度150周年記念貨幣</Link>でも発行されています。記念金貨は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>でご覧いただけます。</p>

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
          <li>造幣局「地方自治法施行60周年記念（北海道分）1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page54.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「同 5百円バイカラー・クラッド貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page55.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・記念貨幣の一覧<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧（2026.12.1現在）」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="chihou-jichi60-kinen-kouka" relatedSlugs={["shinkansen-kinen-kouka", "yubin150-kinen-kouka", "okinawa-fukki50-kinen-kouka", "hana-banpaku-kinen-kouka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
