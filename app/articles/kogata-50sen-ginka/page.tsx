import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-04: 「小型50銭銀貨」。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （五十銭銀貨6行：明治4年 旭日 31.51mm 12.50g／明治5年 30.90mm 13.5g／明治6年「五十銭」30.90mm 13.5g／明治30年 貨幣法 30.90mm 13.5g〔表裏の呼称変更のみ〕／
   明治39年 旭日 27.27mm 10.1g〔以上 銀80 銅20〕／大正11年 鳳凰 銀72 銅28 23.50mm 4.95g、通用期限 昭和28年12月31日、側面の刻み有）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」（円表記の法定通貨は買取対象外・歴史的価値は評価しない）・「本日の貴金属価格」。確認日 2026-12-10。
   「小型」は当サイトの呼び分け（一覧の五十銭銀貨のうち最も小さい大正11年の型）。含まれる銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "小型50銭銀貨の価値 — 大正11年の五十銭銀貨（4.95g・銀72%）に含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/kogata-50sen-ginka/";
const DESC = "大正11年（1922年）発行の小型の五十銭銀貨（直径23.50mm・4.95g・銀72%）の規格を日本銀行 貨幣博物館の一覧で確認し、含まれる銀の量と、田中貴金属の銀価格で換算した値を毎朝更新で掲載しています。明治の大型の五十銭銀貨との比較もあります。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 日本銀行 貨幣博物館「明治以降の貨幣」の五十銭銀貨（重量・直径は表記どおり） */
const TYPES = [
  { start: "明治4年（1871年）", design: "龍／旭日", d: 31.51, w: 12.5, r: 0.8, main: false },
  { start: "明治5年（1872年）", design: "龍／旭日", d: 30.9, w: 13.5, r: 0.8, main: false },
  { start: "明治6年（1873年）", design: "龍／「五十銭」", d: 30.9, w: 13.5, r: 0.8, main: false },
  { start: "明治39年（1906年）", design: "「五十銭」／旭日", d: 27.27, w: 10.1, r: 0.8, main: false },
  { start: "大正11年（1922年）", design: "鳳凰", d: 23.5, w: 4.95, r: 0.72, main: true },
];
const MAIN = TYPES.find((t) => t.main)!;
const ag = (t: { w: number; r: number }) => t.w * t.r;
const mainAg = ag(MAIN);
const meiji39 = ag(TYPES[3]);
const meiji6 = ag(TYPES[2]);

const FAQS = [
  { q: "小型50銭銀貨の重さと品位は？", a: `日本銀行の貨幣博物館の一覧では、大正11年（1922年）発行の五十銭銀貨は直径23.50mm・重さ4.95g、品位は銀72%・銅28%です。含まれる銀は約${mainAg.toFixed(2)}gです（当サイトの計算）。` },
  { q: "明治の50銭銀貨とどれくらい違いますか？", a: `一覧の表記では、明治6年の五十銭銀貨は13.5g・銀80%、明治39年の型は10.1g・銀80%です。含まれる銀は明治6年の型 約${meiji6.toFixed(2)}g、明治39年の型 約${meiji39.toFixed(2)}gで、大正11年の型（約${mainAg.toFixed(2)}g）はその半分以下です（当サイトの計算）。` },
  { q: "50銭銀貨は今も使えますか？", a: "使えません。日本銀行の貨幣博物館の一覧では、五十銭銀貨の通用期限はいずれも昭和28年（1953年）12月31日です。現在の価値は、古銭としての評価と、含まれる銀の値で考えることになります。" },
  { q: "50銭銀貨1枚の銀の値はいくらですか？", a: `大正11年の型は銀約${mainAg.toFixed(2)}gで、田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(mainAg * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "小型50銭銀貨の価値", item: URL },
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

export default function Kogata50senGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">小型50銭銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="小型50銭銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">小型50銭銀貨の価値 — 大正11年の五十銭銀貨に含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日に日本銀行 貨幣博物館の資料で確認</p>

        <p>大正11年（1922年）に発行が始まった五十銭銀貨は、図柄に鳳凰を用いた銀貨で、日本銀行の貨幣博物館の一覧では<strong>直径23.50mm・重さ4.95g・銀72%・銅28%</strong>です。一覧に載る五十銭銀貨のうち最も小さいため、このページでは「小型50銭銀貨」としてご説明します。1枚に含まれる銀は約{mainAg.toFixed(2)}gで、最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(mainAg * AG_B)}円</strong>です。通用期限は昭和28年（1953年）12月31日のため、現在は50銭として使えません。</p>

        <h2>五十銭銀貨の種類と含まれる銀（日本銀行 貨幣博物館の一覧）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行開始</th><th>図柄（表／裏）</th><th>直径</th><th>重さ</th><th>品位</th><th>含まれる銀</th><th>銀の値</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.main ? <strong>{t.start}</strong> : t.start}</td><td>{t.design}</td><td>{t.d}mm</td><td>{t.w}g</td><td>銀{Math.round(t.r * 100)}%</td><td>{ag(t).toFixed(2)}g</td><td>約{yen(ag(t) * AG_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」。明治30年の貨幣法による五十銭銀貨は、明治6年発行分と表裏の呼称を変えただけで形式の変更はないため表から省いています。通用期限はいずれも昭和28年12月31日。含まれる銀＝重さ×品位、銀の値＝含まれる銀×田中貴金属の銀の店頭買取価格（当サイトの計算）で、買取価格そのものではありません。</p>

        <h2>大正11年に何が変わったのか</h2>
        <p>一覧の数字を並べると、五十銭銀貨は2回小さくなっています。明治39年（1906年）の型で直径が30.90mmから27.27mm、重さが13.5gから10.1gになり、大正11年の型では<strong>直径23.50mm・重さ4.95gとさらに半分以下</strong>になりました。同時に品位も銀80%から72%に下がっています。</p>
        <p>その結果、1枚に含まれる銀は、明治6年の型の約{meiji6.toFixed(2)}gに対して、大正11年の型は約{mainAg.toFixed(2)}gで、<strong>約{Math.round((mainAg / meiji6) * 100)}%</strong>にとどまります（当サイトの計算）。明治39年の型と比べても約{Math.round((mainAg / meiji39) * 100)}%です。同じ「50銭」でも、型によって銀の値が大きく違うため、売る前に年号と大きさを確かめておくと、査定額の説明を受けたときに比べやすくなります。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値は下限の目安</strong>: 上の表の値は、含まれる銀を地金として評価した場合の計算です。古銭としての評価は、年号・状態によって異なり、当サイトでは扱っていません。</li>
          <li><strong>地金の買取店では扱いが分かれる</strong>: 田中貴金属のRE:TANAKAは「円表記のある法定通貨」を買取できないものに挙げ、歴史的価値など貴金属以外の価値は評価しないとしています（2026年12月10日確認）。銭表記の旧貨幣の扱いは同ページに記載がないため、持ち込む前に店舗へご確認ください。</li>
          <li><strong>磨かない・まとめて量る</strong>: 表面を磨くと状態が変わります。枚数が多い場合は、年号ごとに分けて重さを量っておくと、上の表の重さと比べられます。</li>
        </ul>
        <p>竜・旭日の五十銭銀貨を含む型ごとの見分け方は<Link href="/articles/gojissen-ginka/">50銭銀貨の価値</Link>、同じ時代の銀貨は<Link href="/articles/ichien-ginka/">一円銀貨</Link>・<Link href="/articles/nijissen-ginka/">二十銭銀貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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
          <li>日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」<a href="https://www.imes.boj.or.jp/cm/history/haifu/mod/meijiiko_kahei.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。銀価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="kogata-50sen-ginka" relatedSlugs={["gojissen-ginka", "jussen-ginka", "nijissen-ginka", "ichien-ginka", "meiji-kinka", "silver-kaitori", "koban-kachi", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
