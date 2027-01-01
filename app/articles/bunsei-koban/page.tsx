import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-02: 「文政小判」。出典: 日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の移り変わり」
   （webP40_51EarlyModernTimes02.pdf：文政小判 1819年・品位56%・重さ13g、元文小判 1736年 66%・13g、天保小判 1837年 57%・11g、文政真文二分金・草文二分金・一分金・一朱金、文政の改鋳・天保の改鋳の説明／近世「庶民のお金」webP52_64：文政一朱金 1824年・品位12%、文政南鐐一朱銀 1829年・品位99%）、同館「お金の歴史に関するFAQ」（貨幣改鋳）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-10。
   金の量・地金としての値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "文政小判の価値 — 重さ13g・品位56%の金の量と、地金としての値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/bunsei-koban/";
const DESC = "文政小判（1819年）の重さと品位を日本銀行 貨幣博物館の資料で確認し、含まれる金の量と、田中貴金属の最新の金価格で換算した地金としての値を毎朝更新で掲載しています。元文小判・天保小判との比較と、文政期の金貨もあります。";

const AU_BUY = goldData.tanaka_official.au_buyback_per_g as number;
const _pub = (goldData as Record<string, unknown>).tanaka_published_at as string | null | undefined;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = (() => {
  const m = _pub ? /^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}:\d{2})$/.exec(_pub) : null;
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日 ${m[4]}公表` : `${_py}年${_pm}月${_pd}日取得`;
})();
const yen = (n: number) => Math.round(n).toLocaleString();

/* 重さ・品位は貨幣博物館 常設展示図録の表記（概数） */
const KOBAN = [
  { name: "元文小判", year: "1736年", w: 13, r: 0.66, main: false },
  { name: "文政小判", year: "1819年", w: 13, r: 0.56, main: true },
  { name: "天保小判", year: "1837年", w: 11, r: 0.57, main: false },
];
const MAIN = KOBAN.find((k) => k.main)!;
const gold = (k: { w: number; r: number }) => k.w * k.r;
const mainGold = gold(MAIN);

const FAQS = [
  { q: "文政小判の重さと品位は？", a: "日本銀行の貨幣博物館の常設展示図録では、文政小判は1819年の発行で、品位56%・重さ13gと示されています。重さ×品位で計算すると、含まれる金は約7.28gです（当サイトの計算）。" },
  { q: "文政小判と元文小判の違いは？", a: "貨幣博物館の図録の表記では、どちらも重さは13gですが、品位は元文小判が66%、文政小判が56%です。同じ重さで金の割合が下がったため、文政小判の金の量は元文小判の約85%です（当サイトの計算）。" },
  { q: "文政の改鋳はなぜ行われたのですか？", a: "貨幣博物館の図録は、文政の改鋳・天保の改鋳では、元禄の改鋳と同様に、改鋳で得た利益（改鋳益）で財政赤字を埋め合わせたと説明しています。" },
  { q: "文政小判は田中貴金属で売れますか？", a: "田中貴金属の貴金属製品買取（RE:TANAKA）は、「お買取りできるもの」の貴金属工芸品に小判・大判（レプリカ）を挙げています。ただし、歴史的価値など貴金属以外の価値は評価しないと明記しています（2026年12月10日確認）。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "文政小判の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-10", dateModified: "2026-12-29",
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

export default function BunseiKobanPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">文政小判の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="文政小判の価値の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">文政小判の価値 — 含まれる金の量と地金としての値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／更新: 2026年12月29日／金価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／重さ・品位は2026年12月10日に日本銀行 貨幣博物館の資料で確認</p>

        <p>文政小判は、文政2年にあたる1819年に発行された小判です。日本銀行の貨幣博物館の常設展示図録では<strong>品位56%・重さ13g</strong>と示されており、含まれる金は約{mainGold.toFixed(2)}gです。最新の田中貴金属の金の店頭買取価格（1g {yen(AU_BUY)}円・{pubLabel}）で計算すると、<strong>地金としての値は約{yen(mainGold * AU_BUY)}円</strong>です。ただしこれは金の量だけで計算した値で、古銭としての評価額ではありません。</p>

        <h2>文政小判と前後の小判の金の量</h2>
        <p>文政小判の前は元文小判（1736年）、次は天保小判（1837年）です。3種類の金の量と地金としての値を並べました。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>小判</th><th>発行</th><th>重さ</th><th>品位</th><th>金の量（重さ×品位・当サイトの計算）</th><th>地金としての値（当サイトの計算）</th></tr></thead>
            <tbody>
              {KOBAN.map((k) => (
                <tr key={k.name}><td>{k.main ? <strong>{k.name}</strong> : k.name}</td><td>{k.year}</td><td>{k.w}g</td><td>{Math.round(k.r * 100)}%</td><td>{gold(k).toFixed(2)}g</td><td>約{yen(gold(k) * AU_BUY)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">重さ・品位は貨幣博物館の常設展示図録の表記（概数）で、実物の重さ・品位は1枚ごとに異なります。地金としての値＝金の量×田中貴金属の金の店頭買取価格（{pubLabel}・1g {yen(AU_BUY)}円）。業者の買取価格ではありません。</p>
        <p>元文小判と文政小判は図録の表記ではどちらも13gで、違いは品位（66%→56%）です。文政小判の金の量は元文小判の約{Math.round((mainGold / gold(KOBAN[0])) * 100)}%にあたります（当サイトの計算）。次の天保小判は品位57%でほぼ同じですが、重さが11gに減りました。</p>

        <h2>文政の改鋳と、文政期に発行された金貨</h2>
        <p>貨幣博物館の図録によると、元文の改鋳の後、80年以上にわたり改鋳は行われませんでした。元文小判の次の小判が、1819年の文政小判です。図録は、文政の改鋳・天保の改鋳では、元禄の改鋳と同様に<strong>改鋳益で財政赤字を埋め合わせた</strong>と説明しています。</p>
        <p>文政期には小判のほかにも、図録で次の金貨・銀貨が紹介されています。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>貨幣</th><th>発行</th><th>1両に対する額面</th><th>図録の説明</th></tr></thead>
            <tbody>
              <tr><td>文政真文二分金・文政草文二分金</td><td>文政期</td><td>2分（2枚で1両）</td><td>二分金は1818年から発行</td></tr>
              <tr><td>文政一分金</td><td>文政期</td><td>1分（4枚で1両）</td><td>小判と重さ・金の含有量が4対1</td></tr>
              <tr><td>文政一朱金</td><td>1824年</td><td>1朱（16枚で1両）</td><td>品位12%・「極めて質の悪い金貨」</td></tr>
              <tr><td>文政南鐐一朱銀</td><td>1829年</td><td>1朱（16枚で1両）</td><td>品位99%・一朱金が不評だったため発行</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 貨幣博物館『常設展示図録』近世「金貨の移り変わり」「庶民のお金」・「小判1両を基準とした金・銀・銭貨等価表」。二分金・一分金・一朱金の重さは図録に記載がないため、金の量は計算していません。</p>

        <h2>売るときに確認しておきたいこと</h2>
        <ul>
          <li><strong>地金として売る場合</strong>: 田中貴金属のRE:TANAKAは、貴金属工芸品として小判・大判（レプリカ）を買取対象に挙げています。ただし、デザイン・ブランド・歴史的価値など、貴金属以外の価値は評価しないと明記しています（2026年12月10日確認）。{TANAKA_MEMBER_TEXT}</li>
          <li><strong>古銭として売る場合</strong>: 本物かどうか、保存状態などで評価が変わります。当サイトでは古銭としての評価額を掲載しておりません。古銭を扱う店と、金の重さで査定する店の両方に見積もりを取ると比較できます。</li>
          <li><strong>磨かない・刻印を残す</strong>: 表面を磨くと状態が変わります。極印が読める状態のまま、ケースや袋に入れて持ち込みます。</li>
        </ul>
        <p>ほかの小判・大判の金の量は<Link href="/articles/koban-kachi/">小判の価値</Link>、金の重さから買取額を計算する方法は<Link href="/articles/kin-gram-keisan/">金のグラム計算</Link>でご説明しています。</p>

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
          <li>日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の移り変わり」<a href="https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/webP40_51EarlyModernTimes02.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a>・近世「庶民のお金」<a href="https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/webP52_64EarlyModernTimes03.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>日本銀行金融研究所 貨幣博物館「お金の歴史に関するFAQ」（貨幣改鋳）<a href="https://www.imes.boj.or.jp/cm/history/historyfaq/" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。金価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="bunsei-koban" relatedSlugs={["tempo-goryoban", "koban-kachi", "genbun-koban", "ansei-koban", "meiji-kinka", "ichien-ginka", "kinka-kaitori-guide", "kin-gram-keisan"]} />
      </article>
    </div>
  </>);
}
