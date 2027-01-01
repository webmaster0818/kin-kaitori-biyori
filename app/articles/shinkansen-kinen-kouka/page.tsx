import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-02: 「新幹線 記念硬貨」（新幹線鉄道開業50周年記念貨幣）。
   出典: 造幣局 popup/data_kinen_page134（1,000円銀貨幣：表 ０系新幹線と富士山と桜／裏 ０系新幹線（虹色発色）・銀 純銀・31.1g・40mm・平成26年）、
   data_kinen_page135〜139・166〜169（100円クラッド貨幣 9種：白銅及び銅・銅875 ニッケル125・4.8g・22.6mm）、
   財務省「記念貨幣一覧（2026.12.1現在）」（千円銀貨 5万枚・販売価格 8,300円・販売申込 平成26年10月11日〜10月31日／
   100円 9種の発行枚数と引換開始日 平成27年4月22日・平成28年4月20日）、田中貴金属「年次銀価格推移」（2014年 参考小売価格・税抜 年平均 67.60円/g）、
   e-Gov 通貨の単位及び貨幣の発行等に関する法律 7条。確認日 2026-12-10。銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "新幹線の記念硬貨の価値 — 開業50周年の千円銀貨・100円硬貨9種の規格と、今日の銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/shinkansen-kinen-kouka/";
const DESC = "新幹線鉄道開業50周年記念貨幣（千円銀貨1種・100円クラッド貨幣9種）の素材・重さ・発行枚数を造幣局と財務省の公式で確認しました。純銀31.1gの千円銀貨に含まれる銀の値を、田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const AG_PURE = 31.1; // 純銀 31.1g
const silverValue = AG_PURE * AG_B;
const PRICE = 8300; // 販売価格（財務省 記念貨幣一覧）
const AG2014 = 67.6; // 田中 銀 参考小売価格（税抜）2014年平均 円/g
const silver2014 = AG_PURE * AG2014;
const breakEven = PRICE / AG_PURE; // 銀の値が販売価格に並ぶ1gあたりの銀価格

/* 100円クラッド貨幣 9種（財務省 記念貨幣一覧・造幣局の各ページ） */
const HYAKU = [
  { line: "東海道新幹線", car: "N700A", count: "232.4万枚", start: "平成27年4月22日" },
  { line: "山陽新幹線", car: "500系", count: "229.2万枚", start: "平成27年4月22日" },
  { line: "東北新幹線", car: "E5系", count: "230.4万枚", start: "平成27年4月22日" },
  { line: "上越新幹線", car: "E4系", count: "228.8万枚", start: "平成27年4月22日" },
  { line: "北陸新幹線", car: "E7系・W7系", count: "236万枚", start: "平成27年4月22日" },
  { line: "山形新幹線", car: "E3系", count: "297.2万枚", start: "平成28年4月20日" },
  { line: "秋田新幹線", car: "E6系", count: "298.4万枚", start: "平成28年4月20日" },
  { line: "九州新幹線", car: "新800系", count: "299.6万枚", start: "平成28年4月20日" },
  { line: "北海道新幹線", car: "H5系", count: "301.6万枚", start: "平成28年4月20日" },
];

const FAQS = [
  { q: "新幹線の記念硬貨は何種類ありますか？", a: "造幣局・財務省の公式では、新幹線鉄道開業50周年記念貨幣は、平成26年の千円銀貨1種類と、平成27〜28年の100円クラッド貨幣9種類（東海道・山陽・東北・上越・北陸・山形・秋田・九州・北海道）の計10種類です。100円硬貨の裏面はすべて0系新幹線です。" },
  { q: "100円の新幹線記念硬貨に銀は入っていますか？", a: "入っていません。造幣局の規格では、100円クラッド貨幣の素材は白銅及び銅（銅875・ニッケル125／千分中）で、重さは4.8gです。金・銀を含まないため、貴金属としての値はありません。" },
  { q: "千円銀貨に含まれる銀の値は？", a: `純銀31.1gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B.toLocaleString()}円）で計算すると約${yen(silverValue)}円で、当時の販売価格8,300円を${silverValue < PRICE ? "下回ります" : "上回ります"}（当サイトの計算・買取価格そのものではありません）。` },
  { q: "記念硬貨は額面で使えますか？", a: "使えます。記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。千円銀貨は1,000円、100円クラッド貨幣は100円として扱われます。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "新幹線の記念硬貨の価値", item: URL },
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

export default function ShinkansenKinenKoukaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">新幹線の記念硬貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="新幹線の記念硬貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">新幹線の記念硬貨の価値 — 千円銀貨・100円硬貨9種の規格と銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日に造幣局・財務省の公式で確認</p>

        <p>新幹線の記念硬貨（新幹線鉄道開業50周年記念貨幣）は、<strong>千円銀貨1種類</strong>と<strong>100円クラッド貨幣9種類</strong>です。貴金属を含むのは千円銀貨だけで、造幣局の規格は<strong>純銀・31.1g・直径40mm</strong>です。最新の田中貴金属の銀の店頭買取価格（1g {AG_B.toLocaleString()}円・{pubLabel}）で計算すると、含まれる銀の値は<strong>約{yen(silverValue)}円</strong>です。100円硬貨9種は白銅及び銅で、金・銀を含みません。</p>

        <h2>千円銀貨の規格（造幣局・財務省）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>図柄</td><td>表: ０系新幹線と富士山と桜／裏: ０系新幹線（虹色発色）</td></tr>
              <tr><td>素材・品位</td><td>銀・純銀</td></tr>
              <tr><td>重さ・直径</td><td>31.1g・40mm（斜めギザ）</td></tr>
              <tr><td>発行年・発行枚数</td><td>平成26年（2014年）・5万枚</td></tr>
              <tr><td>販売価格・販売申込期間</td><td>8,300円・平成26年10月11日〜10月31日</td></tr>
              <tr><td>含まれる銀の値（当サイトの計算）</td><td>約{yen(silverValue)}円（31.1g×1g {AG_B.toLocaleString()}円）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「新幹線鉄道開業50周年記念1,000円銀貨幣」、財務省「記念貨幣一覧（2026.12.1現在）」。銀の値は当サイトの計算で、業者の買取価格ではありません。</p>

        <h2>販売時と今日の銀の値の比較</h2>
        <p>千円銀貨が販売された2014年の田中貴金属の銀の参考小売価格（税抜・年平均）は1g 67.60円でした。この値で計算すると、31.1gの銀は<strong>約{yen(silver2014)}円</strong>で、販売価格8,300円の約{Math.round((silver2014 / PRICE) * 100)}%にあたります（当サイトの計算）。今日の銀の値は約{yen(silverValue)}円で、販売価格の約{Math.round((silverValue / PRICE) * 100)}%です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>時点</th><th>銀1gの価格</th><th>31.1gの銀の値</th><th>販売価格8,300円との比</th></tr></thead>
            <tbody>
              <tr><td>2014年（販売年・参考小売価格の年平均）</td><td>67.60円</td><td>約{yen(silver2014)}円</td><td>約{Math.round((silver2014 / PRICE) * 100)}%</td></tr>
              <tr><td>{pubLabel}（店頭買取価格）</td><td>{AG_B.toLocaleString()}円</td><td>約{yen(silverValue)}円</td><td>約{Math.round((silverValue / PRICE) * 100)}%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">銀の値が販売価格8,300円に並ぶのは、銀1gあたり約{yen(breakEven)}円のときです（当サイトの計算）。2014年の値は参考小売価格（税抜）、今日の値は店頭買取価格で、種類が異なる点にご注意ください。</p>

        <h2>100円クラッド貨幣9種の一覧</h2>
        <p>100円硬貨は、表面に各路線の車両、裏面に0系新幹線を描いた9種類です。造幣局の規格はすべて共通で、白銅及び銅（銅875・ニッケル125／千分中）・4.8g・直径22.6mmです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>路線（表面の車両）</th><th>発行枚数</th><th>引換開始日</th></tr></thead>
            <tbody>
              {HYAKU.map((h) => (
                <tr key={h.line}><td>{h.line}（{h.car}）</td><td>{h.count}</td><td>{h.start}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 財務省「記念貨幣一覧（2026.12.1現在）」・造幣局の各貨幣のページ。9種の発行枚数は合計2,353.6万枚（当サイトの集計）で、千円銀貨（5万枚）の約470倍です。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀を含むのは千円銀貨だけ</strong>: 100円硬貨9種は白銅及び銅で、貴金属としての値はありません。</li>
          <li><strong>貴金属店では買い取れない場合がある</strong>: 田中貴金属のRE:TANAKAは「お買取りできないもの」に「円表記のある法定通貨」を挙げています（田中貴金属が販売したメダル・コインは除く・2026年12月10日確認）。記念硬貨・コインを扱う店に査定を依頼します。</li>
          <li><strong>付属品をそろえる</strong>: 千円銀貨は、購入時の付属品がある場合はそろえ、表面に触れずに保管したまま持ち込みます。</li>
          <li><strong>銀の価格は毎日変わる</strong>: 銀の値は日々変動します。銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>をご覧ください。</li>
        </ul>
        <p>同じ純銀31.1gの千円銀貨は、<Link href="/articles/chihou-jichi60-kinen-kouka/">地方自治法施行60周年記念貨幣</Link>（47都道府県）や<Link href="/articles/yubin150-kinen-kouka/">郵便制度150周年記念貨幣</Link>でも発行されています。記念金貨の一覧は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>でご覧いただけます。</p>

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
          <li>造幣局「新幹線鉄道開業50周年記念1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page134.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「新幹線鉄道開業50周年記念（東海道新幹線）100円クラッド貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page135.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・記念貨幣の一覧<a href="https://www.mint.go.jp/coin/data/data_kinen_index.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧（2026.12.1現在）」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次銀価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-silver.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="shinkansen-kinen-kouka" relatedSlugs={["chihou-jichi60-kinen-kouka", "yubin150-kinen-kouka", "tokyo-olympic-1964-kinen-kouka", "hana-banpaku-kinen-kouka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
