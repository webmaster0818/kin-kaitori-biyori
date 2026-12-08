import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";
import goldData from "@/data/gold-spot-prices.json";

/* kwexp-20261209（深夜02時の回）: 「ロジウム 価格」。出典: 田中貴金属「産業用貴金属相場」各月ページ（2021年1月〜2026年11月のうち掲載の月・業者間取引参考価格・税抜・円/g）、
   田中貴金属 貴金属元素データ Rh、田中貴金属工業「本日の地金価格」（ロジウムの掲載なし）、USGS Mineral Commodity Summaries 2026: Platinum-Group Metals。
   確認日 2026-12-09。金との比・値幅率・下落率は当サイトの計算。将来の価格の見通しは書かない（投資判断はしない） */
const TITLE = "ロジウムの価格 — 1gの相場（田中貴金属の月間平均）と推移、金との比較";
const URL = "https://gold-biyori.com/articles/rhodium-kakaku/";
const DESC = "ロジウムの1gあたりの価格を、田中貴金属の産業用貴金属相場（月間の高値・安値・平均、税抜）で掲載します。2021年からの推移、金との価格比、月内の値動きの幅、ドル建ての年平均（USGS）と単位の違いも整理しました。";

/* 田中貴金属 産業用貴金属相場（円/g・税抜）: [年月, ロジウム高値, 安値, 平均, 金平均] */
const MONTHS: [string, number, number, number, number][] = [
  ["2021年1月", 74500, 61500, 67667, 6240],
  ["2021年4月", 105000, 98000, 101190, 6174],
  ["2021年10月", 53000, 47500, 51095, 6468],
  ["2022年1月", 66500, 57000, 62406, 6729],
  ["2022年7月", 71500, 60500, 64725, 7656],
  ["2023年1月", 55000, 51500, 52250, 7987],
  ["2023年7月", 21000, 19500, 20325, 8845],
  ["2024年1月", 23500, 23000, 23417, 9585],
  ["2024年7月", 27100, 25500, 26545, 12141],
  ["2025年1月", 26900, 26000, 26189, 13634],
  ["2025年7月", 38500, 28500, 30841, 15787],
  ["2026年1月", 59400, 51000, 54663, 24087],
  ["2026年3月", 64000, 57600, 60619, 25079],
  ["2026年6月", 47000, 41500, 42877, 22065],
  ["2026年11月", 49000, 45500, 47037, 19762],
];
/* 2026年の各月（ロジウムと金の値幅率の比較用）: [月, Rh高, Rh安, Rh平均, Au高, Au安, Au平均] */
const Y2026: [string, number, number, number, number, number, number][] = [
  ["1月", 59400, 51000, 54663, 27045, 22215, 24087],
  ["2月", 63500, 54500, 56994, 26101, 24076, 25032],
  ["3月", 64000, 57600, 60619, 27170, 22460, 25079],
  ["4月", 55600, 54000, 54800, 24763, 23572, 24328],
  ["5月", 54400, 47000, 52678, 24183, 22930, 23504],
  ["6月", 47000, 41500, 42877, 23362, 20930, 22065],
  ["7月", 45500, 42000, 44705, 21790, 20934, 21395],
  ["8月", 47800, 43000, 46225, 24049, 20503, 22553],
  ["9月", 50000, 46000, 48053, 22990, 20922, 21856],
  ["10月", 48500, 45000, 46524, 21302, 20259, 20973],
  ["11月", 49000, 45500, 47037, 21100, 18259, 19762],
];
/* USGS MCS 2026（Engelhard の未加工地金の年平均価格・ドル/トロイオンス。2025年は推定） */
const USGS = [
  { y: 2021, rh: 20254.1, pt: 1094.31 },
  { y: 2022, rh: 15585.0, pt: 966.54 },
  { y: 2023, rh: 6660.58, pt: 973.0 },
  { y: 2024, rh: 4660.44, pt: 960.7 },
  { y: 2025, rh: 5800, pt: 1200 },
];
const TROY_OZ_G = 31.1035;

const yen = (n: number) => Math.round(n).toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a - b) / b) * 100;
const LATEST = MONTHS[MONTHS.length - 1];
const PEAK = MONTHS[1];
const LOW = MONTHS[6];
const AU_B = goldData.tanaka_official.au_buyback_per_g as number;
const [, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_pm}月${_pd}日`;
const rhRange = (r: (typeof Y2026)[number]) => ((r[1] - r[2]) / r[3]) * 100;
const auRange = (r: (typeof Y2026)[number]) => ((r[4] - r[5]) / r[6]) * 100;
const rhWider = Y2026.filter((r) => rhRange(r) > auRange(r)).length;

const FAQS = [
  { q: "ロジウムの価格は1gいくらですか？", a: `田中貴金属の産業用貴金属相場では、2026年11月のロジウムの月間平均は1gあたり${yen(LATEST[3])}円（税抜）、高値は${yen(LATEST[1])}円、安値は${yen(LATEST[2])}円でした。これは業者間取引の参考価格で、個人が店頭で売買する価格とは異なります。` },
  { q: "ロジウムは金より高いのですか？", a: `2026年11月の月間平均では、ロジウム（${yen(LATEST[3])}円）は金（${yen(LATEST[4])}円）の約${(LATEST[3] / LATEST[4]).toFixed(1)}倍でした（同じ田中貴金属の産業用相場・当サイトの計算）。2021年4月には約${(PEAK[3] / PEAK[4]).toFixed(0)}倍でしたが、2023年7月以降は2倍前後で推移しています。` },
  { q: "田中貴金属の店頭でロジウムを買えますか？", a: "田中貴金属工業の「本日の地金価格」に掲載されているのは金・プラチナ・銀で、ロジウムの店頭価格は掲載されていません（2026年12月9日確認）。産業用貴金属相場は業者間取引の参考価格で、この価格での取引を保証するものではないと明記されています。" },
  { q: "ロジウムめっきのアクセサリーはどのように査定されますか？", a: "ロジウムはホワイトゴールドなどの表面のめっきに使われます。買取の査定は、主に土台の金属（K18WGなど）の品位と重さをもとに行われます。日本ジュエリー協会の表示規定では、ロジウムめっきの表示記号は「RHP」です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ロジウムの価格", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-09", dateModified: "2026-12-09",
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

export default function RhodiumKakakuPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-platinum.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-platinum-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ロジウムの価格</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="ロジウムの価格の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ロジウムの価格 — 1gの相場と推移、金との比較</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月9日／確認日: 2026年12月9日</p>

        <p>ロジウムの価格は、田中貴金属が毎月公表している産業用貴金属相場で確認できます。<strong>2026年11月の月間平均は1gあたり{yen(LATEST[3])}円</strong>（税抜）で、月内の高値は{yen(LATEST[1])}円、安値は{yen(LATEST[2])}円でした。同じ相場の金の平均（{yen(LATEST[4])}円）と比べると約{(LATEST[3] / LATEST[4]).toFixed(1)}倍です（当サイトの計算）。この価格は<strong>業者間取引の参考価格</strong>で、田中貴金属は「資産用地金の価格（店頭小売価格）とは異なる」「本価格での取引を保証するものではない」と注記しています。</p>

        <h2>価格の見方 — 円/g（税抜）とドル/トロイオンス</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>公表元</th><th>単位</th><th>内容</th></tr></thead>
            <tbody>
              <tr><td>田中貴金属「産業用貴金属相場」</td><td>円/g（税抜）</td><td>当社調べの業者間取引参考価格。月ごとに高値・安値・平均を公表</td></tr>
              <tr><td>米国地質調査所（USGS）</td><td>ドル/トロイオンス</td><td>Engelhard の未加工地金の年平均価格（出典は S&amp;P Global Platts Metals Week）</td></tr>
              <tr><td>田中貴金属工業「本日の地金価格」</td><td>—</td><td>金・プラチナ・銀の店頭価格を掲載。ロジウムの掲載なし（2026年12月9日確認）</td></tr>
            </tbody>
          </table>
        </div>
        <p>1トロイオンスは{TROY_OZ_G}gです。ドル建ての価格を1gあたりに直すには、ドル/トロイオンスの値を{TROY_OZ_G}で割り、為替レートを掛けます。円建ての相場には税が含まれていないため、金の店頭価格（税込）と比べるときは注意が必要です。参考として、田中貴金属工業の金の店頭買取価格（税込）は{priceDateJa}時点で1g {yen(AU_B)}円です。</p>

        <h2>月間平均の推移（2021年〜2026年11月）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年月</th><th>ロジウム 平均</th><th>高値〜安値</th><th>金 平均</th><th>ロジウム÷金</th></tr></thead>
            <tbody>
              {MONTHS.map((m) => (
                <tr key={m[0]}><td>{m[0]}</td><td>{yen(m[3])}円</td><td>{yen(m[1])}〜{yen(m[2])}円</td><td>{yen(m[4])}円</td><td>{(m[3] / m[4]).toFixed(1)}倍</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 田中貴金属「産業用貴金属相場」各月のページ（円/g・税抜）。掲載したのは当サイトが抜き出した15か月分です。ロジウム÷金は当サイトの計算。</p>
        <ul>
          <li>掲載した月の中で最も高いのは<strong>{PEAK[0]}の{yen(PEAK[3])}円</strong>、最も安いのは<strong>{LOW[0]}の{yen(LOW[3])}円</strong>で、この間に約{Math.abs(Math.round(pct(LOW[3], PEAK[3])))}%下がりました。</li>
          <li>{LOW[0]}から2026年3月（{yen(MONTHS[12][3])}円）までに約{(MONTHS[12][3] / LOW[3]).toFixed(1)}倍に戻り、2026年11月はその3月と比べて約{Math.abs(Math.round(pct(LATEST[3], MONTHS[12][3])))}%低い水準です。</li>
          <li>金との比は、2021年には8〜16倍でしたが、2023年7月以降は2倍前後です。金の月間平均は2021年1月の{yen(MONTHS[0][4])}円から2026年11月の{yen(LATEST[4])}円へ約{(LATEST[4] / MONTHS[0][4]).toFixed(1)}倍になった一方、ロジウムは{yen(MONTHS[0][3])}円から{yen(LATEST[3])}円へ下がったためです（当サイトの計算）。</li>
        </ul>

        <h2>月内の値動きの幅（2026年の各月）</h2>
        <p>月内の高値と安値の差を、その月の平均で割った割合（値幅率）を、ロジウムと金で比べました（当サイトの計算）。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>2026年</th><th>ロジウム 高値〜安値</th><th>ロジウム 値幅率</th><th>金 値幅率</th></tr></thead>
            <tbody>
              {Y2026.map((r) => (
                <tr key={r[0]}><td>{r[0]}</td><td>{yen(r[1])}〜{yen(r[2])}円</td><td>{rhRange(r).toFixed(1)}%</td><td>{auRange(r).toFixed(1)}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>2026年1〜11月の11か月のうち、ロジウムの値幅率が金を上回ったのは{rhWider}か月でした。2021年は、上の推移の表に掲載した1月・4月・10月のいずれも、ロジウムの値幅率が金を上回りました。同じ相場の2021年5月・6月のページでは、ロジウムの値幅率は23.6%・24.3%（金は7.0%・7.2%）でした。</p>

        <h2>ロジウムとは — 元素データと用途</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>ロジウム（Rh）</th></tr></thead>
            <tbody>
              <tr><td>原子番号</td><td>45</td></tr>
              <tr><td>原子量</td><td>102.9055</td></tr>
              <tr><td>密度（293K）</td><td>12.41 g/cm³</td></tr>
              <tr><td>融点</td><td>1,963℃</td></tr>
              <tr><td>発見年</td><td>1803年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 田中貴金属「貴金属元素データ Rh」（単位の記載がないため、密度はg/cm³・融点は℃として表記）。</p>
        <p>田中貴金属は、ロジウムを「非常に硬く、表面を硬くするためにめっきに使われる」金属とし、自動車の排ガスを浄化する三元触媒では、ロジウムが窒素酸化物（NOx）を窒素に還元する役割を担うと説明しています。USGSは、白金族金属の国内最大の用途を自動車の排ガス触媒としています。</p>

        <h2>ドル建ての年平均（USGS）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年</th><th>ロジウム（ドル/トロイオンス）</th><th>プラチナ（ドル/トロイオンス）</th><th>ロジウム÷プラチナ</th></tr></thead>
            <tbody>
              {USGS.map((u) => (
                <tr key={u.y}><td>{u.y}年{u.y === 2025 ? "（推定）" : ""}</td><td>{u.rh.toLocaleString()}</td><td>{u.pt.toLocaleString()}</td><td>{(u.rh / u.pt).toFixed(1)}倍</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: USGS「Mineral Commodity Summaries 2026: Platinum-Group Metals」Salient Statistics。ロジウム÷プラチナは当サイトの計算。</p>
        <p>USGSは、2025年のロジウムの年平均価格が前年より24%上がったと推計し、その要因として生産の減少と、ハードディスクや化学触媒の分野での需要の増加などを挙げています。また、白金族金属を含む鉱石の世界最大の生産国である南アフリカの2025年の生産は、前年より推定9%減少したとしています。当サイトでは、将来の価格の見通しや売買の時期についての判断は掲載しておりません。</p>

        <h2>ジュエリーとロジウム</h2>
        <p>ロジウムは、ホワイトゴールドなどの表面のめっきに使われます。日本ジュエリー協会の表示規定では、ロジウムめっきの表示記号は「RHP」で、イエローゴールドの金750にロジウムめっきを施した製品は「K18 RHP」と表示し、「K18WG」と表示することは認められていません。ロジウムめっきの製品を売る場合も、査定は主に土台の金属の品位と重さで行われます。ホワイトゴールドの定義とめっきの扱いは<Link href="/articles/white-gold-toha/">ホワイトゴールドとは</Link>、8種類の貴金属の価格の比較は<Link href="/articles/kikinzoku-toha/">貴金属とは</Link>、プラチナの価格の推移は<Link href="/articles/platinum-kachi-suii/">プラチナの価値の推移</Link>でご説明しています。</p>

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
          <li>田中貴金属「産業用貴金属相場」<a href="https://tanaka-preciousmetals.com/jp/guide/rate/" target="_blank" rel="noopener noreferrer">2026年11月</a>・過去の月（例: <a href="https://tanaka-preciousmetals.com/jp/guide/rate/r2104.html" target="_blank" rel="noopener noreferrer">2021年4月</a>・<a href="https://tanaka-preciousmetals.com/jp/guide/rate/r2105.html" target="_blank" rel="noopener noreferrer">2021年5月</a>・<a href="https://tanaka-preciousmetals.com/jp/guide/rate/r2106.html" target="_blank" rel="noopener noreferrer">2021年6月</a>・<a href="https://tanaka-preciousmetals.com/jp/guide/rate/r2307.html" target="_blank" rel="noopener noreferrer">2023年7月</a>・<a href="https://tanaka-preciousmetals.com/jp/guide/rate/r2603.html" target="_blank" rel="noopener noreferrer">2026年3月</a>）</li>
          <li>田中貴金属「貴金属元素データ Rh」<a href="https://tanaka-preciousmetals.com/jp/guide/element/rh.html" target="_blank" rel="noopener noreferrer">tanaka-preciousmetals.com</a></li>
          <li>田中貴金属工業「本日の地金価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」2026年度改訂版 <a href="https://jja.ne.jp/lib/rules/pdf/metalguide.pdf" target="_blank" rel="noopener noreferrer">jja.ne.jp</a></li>
          <li>U.S. Geological Survey「Mineral Commodity Summaries 2026: Platinum-Group Metals」<a href="https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-platinum-group.pdf" target="_blank" rel="noopener noreferrer">pubs.usgs.gov</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月9日。価格は変動します。</p>

        <RelatedArticles currentSlug="rhodium-kakaku" relatedSlugs={["kikinzoku-toha", "white-gold-toha", "palladium-toha", "platinum-kachi-suii", "platinum-kaitori", "kinseido-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
