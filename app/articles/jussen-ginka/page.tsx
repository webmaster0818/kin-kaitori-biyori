import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261211-20: 「10銭銀貨」（竜・旭日の10銭銀貨）。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （十銭銀貨：明治4年 龍／旭日 銀80 銅20 17.57mm 2.50g／明治6年 龍／「十銭」17.57mm 2.69g／明治30年 貨幣法「十銭」／龍〔明治6年発行分と表裏の呼称変更のみ〕
   17.57mm 2.69g／明治40年「十銭」／旭日 銀72 銅28 17.57mm 2.25g、通用期限 昭和28年12月31日。比較用に五銭銀貨 明治4年 15.15mm 1.25g・明治6年 1.34g、
   二十銭銀貨 明治6年 5.39g〔いずれも銀80〕）、田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-11。
   含まれる銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "10銭銀貨の価値 — 竜・旭日の十銭銀貨4つの型の重さ・品位と、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/jussen-ginka/";
const DESC = "明治4年・明治6年・明治30年・明治40年の十銭銀貨の直径・重さ・品位・通用期限を日本銀行 貨幣博物館の一覧で確認し、1枚に含まれる銀の量と、田中貴金属の銀価格で換算した値を毎朝更新で掲載しています。五銭・二十銭銀貨との比較もあります。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 日本銀行 貨幣博物館「明治以降の貨幣」の十銭銀貨（表記どおり） */
const TYPES = [
  { start: "明治4年（1871年）", design: "龍／旭日", w: 2.5, r: 0.8, note: "" },
  { start: "明治6年（1873年）", design: "龍／「十銭」", w: 2.69, r: 0.8, note: "" },
  { start: "明治30年（1897年）", design: "「十銭」／龍", w: 2.69, r: 0.8, note: "明治6年発行分と表裏の呼称を変更したのみ" },
  { start: "明治40年（1907年）", design: "「十銭」／旭日", w: 2.25, r: 0.72, note: "品位を銀72%に変更" },
];
const ag = (t: { w: number; r: number }) => t.w * t.r;
const m6 = ag(TYPES[1]);
const m40 = ag(TYPES[3]);
/* 比較用（同じ一覧・明治6年の型・銀80） */
const OTHERS = [
  { name: "五銭銀貨", face: 5, w: 1.34 },
  { name: "十銭銀貨", face: 10, w: 2.69 },
  { name: "二十銭銀貨", face: 20, w: 5.39 },
];

const FAQS = [
  { q: "10銭銀貨の重さと品位は？", a: "日本銀行の貨幣博物館の一覧では、直径はどの型も17.57mmです。重さと品位は、明治4年の型が2.50g・銀80%、明治6年と明治30年の型が2.69g・銀80%、明治40年の型が2.25g・銀72%と示されています。" },
  { q: "竜10銭と旭日10銭はどう違いますか？", a: "一覧の図柄の欄では、明治4年・明治6年の型は表面が龍、明治30年の型は裏面が龍、明治40年の型は裏面が旭日です。なお、明治4年の型も裏面は旭日のため、呼び名だけで型を決めず、年号と重さで確かめるのが確実です。" },
  { q: "10銭銀貨1枚の銀の値はいくらですか？", a: `明治6年・明治30年の型（2.69g・銀80%）は銀約${m6.toFixed(2)}g、田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(m6 * AG_B)}円です。明治40年の型は約${yen(m40 * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "10銭銀貨は今も使えますか？", a: "使えません。日本銀行の貨幣博物館の一覧では、十銭銀貨の通用期限はいずれも昭和28年（1953年）12月31日です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "10銭銀貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-11", dateModified: "2026-12-11",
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

export default function JussenGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">10銭銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="10銭銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">10銭銀貨の価値 — 十銭銀貨の型ごとの重さ・品位と銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月11日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月11日に日本銀行 貨幣博物館の資料で確認</p>

        <p>十銭銀貨は、明治4年（1871年）から明治40年（1907年）までに4つの型が発行され、日本銀行の貨幣博物館の一覧では<strong>直径はどれも17.57mm</strong>です。明治6年と明治30年の型は<strong>2.69g・銀80%</strong>で、含まれる銀は約{m6.toFixed(2)}g、最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(m6 * AG_B)}円</strong>です（当サイトの計算）。通用期限は昭和28年（1953年）12月31日のため、現在は10銭として使えません。</p>

        <h2>十銭銀貨の4つの型と含まれる銀（日本銀行 貨幣博物館の一覧）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行開始</th><th>図柄（表／裏）</th><th>直径</th><th>重さ</th><th>品位</th><th>含まれる銀</th><th>銀の値</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.start}</td><td>{t.design}{t.note ? <><br /><span className="text-xs text-warm-gray">{t.note}</span></> : null}</td><td>17.57mm</td><td>{t.w}g</td><td>銀{Math.round(t.r * 100)}%</td><td>{ag(t).toFixed(2)}g</td><td>約{yen(ag(t) * AG_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」。品位の残りは銅（銀80%の型は銅20%、銀72%の型は銅28%）。含まれる銀＝重さ×品位、銀の値＝含まれる銀×田中貴金属の銀の店頭買取価格（当サイトの計算）で、買取価格そのものではありません。</p>

        <h2>大きさは同じで、明治40年の型は重さ・品位とも下がった</h2>
        <p>十銭銀貨は4つの型とも直径17.57mmで、大きさでは見分けられません。違いが出るのは重さと品位で、明治40年の型は<strong>重さが2.69gから2.25gに、品位が銀80%から72%に</strong>下がっています。含まれる銀は明治6年の型の約{Math.round((m40 / m6) * 100)}%です（当サイトの計算）。はかりで量ると、明治40年の型は1枚あたり約0.4g軽くなります。</p>
        <p>「竜10銭」「旭日10銭」という呼び名もよく使われますが、一覧の図柄の欄では、明治4年の型は表面が龍・裏面が旭日で、両方の図柄を持っています。呼び名だけで型を決めず、年号と重さで確かめると、査定額の説明を受けたときに比べやすくなります。</p>

        <h2>五銭・二十銭銀貨と比べた銀の量</h2>
        <p>同じ一覧で、明治6年に発行が始まった銀80%の銀貨を比べると、額面1銭あたりの銀の量はほぼそろっています（当サイトの計算）。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>銀貨（明治6年の型）</th><th>重さ</th><th>含まれる銀</th><th>額面1銭あたりの銀</th><th>銀の値</th></tr></thead>
            <tbody>
              {OTHERS.map((o) => (
                <tr key={o.name}><td>{o.face === 20 ? <Link href="/articles/nijissen-ginka/">{o.name}</Link> : o.name}</td><td>{o.w}g</td><td>{(o.w * 0.8).toFixed(3)}g</td><td>{((o.w * 0.8) / o.face).toFixed(3)}g</td><td>約{yen(o.w * 0.8 * AG_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">五銭銀貨は直径15.15mm・明治6年の型 1.34g、二十銭銀貨は明治6年の型 5.39g（いずれも銀80%・日本銀行 貨幣博物館の一覧）。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値は下限の目安</strong>: 上の表の値は、含まれる銀を地金として評価した場合の計算です。古銭としての評価は年号・状態によって異なり、当サイトでは古銭としての評価額は扱っていません。</li>
          <li><strong>地金の買取店では扱いが分かれる</strong>: 田中貴金属のRE:TANAKAは「円表記のある法定通貨」を買取できないものに挙げ、歴史的価値など貴金属以外の価値は評価しないとしています（2026年12月11日確認）。銭表記の旧貨幣の扱いは同ページに記載がないため、持ち込む前に店舗へご確認ください。</li>
          <li><strong>年号ごとに分けて量る</strong>: 枚数が多い場合は、明治40年以降の年号とそれ以前で分けて重さを量っておくと、上の表と比べられます。</li>
        </ul>
        <p>同じ時代の銀貨は<Link href="/articles/nijissen-ginka/">二十銭銀貨</Link>・<Link href="/articles/kogata-50sen-ginka/">小型50銭銀貨</Link>・<Link href="/articles/ichien-ginka/">一円銀貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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
        <p className="text-sm text-warm-gray">確認日: 2026年12月11日。銀価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="jussen-ginka" relatedSlugs={["nijissen-ginka", "kogata-50sen-ginka", "ichien-ginka", "meiji-kinka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
