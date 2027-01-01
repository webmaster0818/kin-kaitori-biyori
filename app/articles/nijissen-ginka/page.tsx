import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-04: 「二十銭銀貨」。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （二十銭銀貨：明治4年 龍／旭日 銀80 銅20 23.33mm 5.00g／明治6年 龍／「二十銭」22.42mm 5.39g／明治30年 貨幣法〔明治6年発行分と表裏の呼称変更のみ〕／
   明治39年「二十銭」／旭日 20.30mm 4.05g、通用期限 昭和28年12月31日。比較用に五十銭銀貨 明治6年 13.5g・明治39年 10.1g〔銀80〕）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-10。
   含まれる銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "二十銭銀貨の価値 — 明治の20銭銀貨3種の重さ・品位と、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/nijissen-ginka/";
const DESC = "明治4年・明治6年・明治39年の二十銭銀貨（銀80%）の直径・重さ・通用期限を日本銀行 貨幣博物館の一覧で確認し、1枚に含まれる銀の量と、田中貴金属の銀価格で換算した値を毎朝更新で掲載しています。五十銭銀貨との比較もあります。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const RATIO = 0.8; // 銀80 銅20
/* 日本銀行 貨幣博物館「明治以降の貨幣」の二十銭銀貨（表記どおり） */
const TYPES = [
  { start: "明治4年（1871年）", design: "龍／旭日", d: 23.33, w: 5.0, fifty: 12.5 },
  { start: "明治6年（1873年）", design: "龍／「二十銭」", d: 22.42, w: 5.39, fifty: 13.5 },
  { start: "明治39年（1906年）", design: "「二十銭」／旭日", d: 20.3, w: 4.05, fifty: 10.1 },
];
const ag = (w: number) => w * RATIO;

const FAQS = [
  { q: "二十銭銀貨の重さと品位は？", a: "日本銀行の貨幣博物館の一覧では、品位はいずれも銀80%・銅20%です。重さは明治4年の型が5.00g、明治6年の型が5.39g、明治39年の型が4.05gと示されています。" },
  { q: "二十銭銀貨1枚の銀の値はいくらですか？", a: `明治6年の型（5.39g）で含まれる銀は約${ag(5.39).toFixed(2)}g、田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(ag(5.39) * AG_B)}円です。明治39年の型は約${yen(ag(4.05) * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "二十銭銀貨は今も使えますか？", a: "使えません。日本銀行の貨幣博物館の一覧では、二十銭銀貨の通用期限は昭和28年（1953年）12月31日です。" },
  { q: "大正以降の二十銭銀貨はありますか？", a: "日本銀行の貨幣博物館の一覧に載る二十銭銀貨は、明治4年・明治6年・明治30年（明治6年発行分と表裏の呼称を変えただけ）・明治39年の型で、大正以降に発行が始まった二十銭銀貨は載っていません。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "二十銭銀貨の価値", item: URL },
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

export default function NijissenGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">二十銭銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="二十銭銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">二十銭銀貨の価値 — 重さ・品位と、1枚に含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日に日本銀行 貨幣博物館の資料で確認</p>

        <p>二十銭銀貨は、明治4年（1871年）から発行された銀貨で、日本銀行の貨幣博物館の一覧では3つの型があり、品位はいずれも<strong>銀80%・銅20%</strong>です。明治6年の型（重さ5.39g）に含まれる銀は約{ag(5.39).toFixed(2)}gで、最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(ag(5.39) * AG_B)}円</strong>、明治39年の小さい型（4.05g）では<strong>約{yen(ag(4.05) * AG_B)}円</strong>です。通用期限は昭和28年（1953年）12月31日で、現在は使えません。</p>

        <h2>二十銭銀貨の3つの型と含まれる銀</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行開始</th><th>図柄（表／裏）</th><th>直径</th><th>重さ</th><th>含まれる銀（80%）</th><th>銀の値</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.start}</td><td>{t.design}</td><td>{t.d}mm</td><td>{t.w.toFixed(2)}g</td><td>{ag(t.w).toFixed(2)}g</td><td>約{yen(ag(t.w) * AG_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」。明治30年の貨幣法による二十銭銀貨は、明治6年発行分と表裏の呼称を変えただけで形式の変更はないため表から省いています。銀の値＝含まれる銀×田中貴金属の銀の店頭買取価格（当サイトの計算）で、買取価格そのものではありません。</p>

        <h2>五十銭銀貨と比べると、重さはほぼ額面どおり</h2>
        <p>同じ一覧で、同じ年に発行が始まった五十銭銀貨（品位も同じ銀80%）と重さを比べました。二十銭は五十銭の0.4倍の額面です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行開始</th><th>二十銭銀貨</th><th>五十銭銀貨</th><th>重さの比（二十銭÷五十銭）</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.start}</td><td>{t.w.toFixed(2)}g</td><td>{t.fifty}g</td><td>{(t.w / t.fifty).toFixed(3)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>3つの型とも重さの比が<strong>ほぼ0.40</strong>で、額面の比（20銭÷50銭）と一致します（当サイトの計算）。二十銭銀貨の重さが変わったとき（明治6年・明治39年）も、五十銭銀貨の重さは明治5年・明治39年にほぼ同じ比率で変わっており、品位も同じため、含まれる銀の量は額面に比例しています。なお、五十銭銀貨は大正11年に銀72%・4.95gの<Link href="/articles/kogata-50sen-ginka/">小型の五十銭銀貨</Link>に切り替わりましたが、二十銭銀貨には対応する新しい型が一覧にありません。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>型を見分ける</strong>: 直径（23.33mm・22.42mm・20.30mm）と、裏面が旭日か「二十銭」の文字かで型がわかります。重さは摩耗で表記より軽くなることがあります。</li>
          <li><strong>銀の値は下限の目安</strong>: 上の表の値は、含まれる銀を地金として評価した場合の計算です。古銭としての評価は、年号・状態によって異なり、当サイトでは扱っていません。</li>
          <li><strong>地金の買取店では扱いが分かれる</strong>: 田中貴金属のRE:TANAKAは「円表記のある法定通貨」を買取できないものに挙げ、歴史的価値など貴金属以外の価値は評価しないとしています（2026年12月10日確認）。銭表記の旧貨幣の扱いは同ページに記載がないため、持ち込む前に店舗へご確認ください。</li>
        </ul>
        <p>明治の大型の銀貨は<Link href="/articles/ichien-ginka/">一円銀貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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

        <RelatedArticles currentSlug="nijissen-ginka" relatedSlugs={["gojissen-ginka", "jussen-ginka", "kogata-50sen-ginka", "ichien-ginka", "meiji-kinka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
