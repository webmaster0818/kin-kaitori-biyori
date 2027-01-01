import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-02: 「安政小判」。出典: 日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の移り変わり」
   （webP40_51EarlyModernTimes02.pdf：安政小判 1859年・品位57%・重さ9g、天保小判 1837年 57%・11g、万延小判 1860年 57%・3g、安政二分金・安政一分金、万延の改鋳の説明、慶長小判と万延小判の比較）、同館「お金の歴史に関するFAQ」（貨幣改鋳）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-10。
   金の量・地金としての値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "安政小判の価値 — 重さ9g・品位57%の金の量と、地金としての値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/ansei-koban/";
const DESC = "安政小判（1859年）の重さと品位を日本銀行 貨幣博物館の資料で確認し、含まれる金の量と、田中貴金属の最新の金価格で換算した地金としての値を毎朝更新で掲載しています。天保小判・万延小判との比較もあります。";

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
  { name: "天保小判", year: "1837年", w: 11, r: 0.57, main: false },
  { name: "安政小判", year: "1859年", w: 9, r: 0.57, main: true },
  { name: "万延小判", year: "1860年", w: 3, r: 0.57, main: false },
];
const MAIN = KOBAN.find((k) => k.main)!;
const gold = (k: { w: number; r: number }) => k.w * k.r;
const mainGold = gold(MAIN);

const FAQS = [
  { q: "安政小判の重さと品位は？", a: "日本銀行の貨幣博物館の常設展示図録では、安政小判は1859年の発行で、品位57%・重さ9gと示されています。重さ×品位で計算すると、含まれる金は約5.13gです（当サイトの計算）。" },
  { q: "安政小判と万延小判の違いは？", a: "図録の表記では、品位はどちらも57%ですが、重さは安政小判が9g、翌1860年の万延小判が3gです。万延小判の金の量は安政小判の3分の1です（当サイトの計算）。" },
  { q: "万延の改鋳はなぜ行われたのですか？", a: "貨幣博物館の図録によると、金と銀の交換比率（金銀比価）が国内と海外とで異なっていた状況を改めるため、金貨に含まれる金の量を大幅に減らしました。開港直後に行われ、改鋳益の一部は従来の金貨を持っていた人々に支払われましたが、大半は財政赤字の埋め合わせに使われたと説明しています。" },
  { q: "安政小判は田中貴金属で売れますか？", a: "田中貴金属の貴金属製品買取（RE:TANAKA）は、「お買取りできるもの」の貴金属工芸品に小判・大判（レプリカ）を挙げています。ただし、歴史的価値など貴金属以外の価値は評価しないと明記しています（2026年12月10日確認）。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "安政小判の価値", item: URL },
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

export default function AnseiKobanPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">安政小判の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="安政小判の価値の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">安政小判の価値 — 含まれる金の量と地金としての値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／更新: 2026年12月29日／金価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／重さ・品位は2026年12月10日に日本銀行 貨幣博物館の資料で確認</p>

        <p>安政小判は、安政6年にあたる1859年に発行された小判です。日本銀行の貨幣博物館の常設展示図録では<strong>品位57%・重さ9g</strong>と示されており、含まれる金は約{mainGold.toFixed(2)}gです。最新の田中貴金属の金の店頭買取価格（1g {yen(AU_BUY)}円・{pubLabel}）で計算すると、<strong>地金としての値は約{yen(mainGold * AU_BUY)}円</strong>です。ただしこれは金の量だけで計算した値で、古銭としての評価額ではありません。</p>

        <h2>天保・安政・万延小判の金の量</h2>
        <p>天保小判（1837年）・安政小判（1859年）・万延小判（1860年）は、図録の表記ではいずれも品位57%で、違いは重さです。3種類の金の量と地金としての値を並べました。</p>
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
        <p>品位が同じため、金の量は重さに比例します。安政小判は天保小判の約{Math.round((mainGold / gold(KOBAN[0])) * 100)}%、翌年の万延小判は安政小判の約{Math.round((gold(KOBAN[2]) / mainGold) * 100)}%です（当サイトの計算）。安政小判は、発行の翌年に万延小判へ切り替わった短い期間の小判です。</p>

        <h2>開港と万延の改鋳</h2>
        <p>貨幣博物館の図録は、19世紀半ばの時期を「開港後の通貨の混乱」として紹介しています。安政小判の翌年に行われた万延の改鋳について、図録は、<strong>金銀比価（金と銀の交換比率）が国内と海外とで異なっていた状況を改めるため</strong>、金貨に含まれる金の量を大幅に減らしたと説明しています。改鋳は開港直後に行われ、改鋳益の一部は従来の金貨を持っていた人々に支払われましたが、大半は財政赤字の埋め合わせに使われました。</p>
        <p>図録によると、最初につくられた慶長小判と最後につくられた万延小判とを比べると、1両の重さは約6分の1になり、含まれている金の量は約9割減りました。安政小判はその途中の段階にあたります。同じ時期には安政二分金・安政一分金も発行されています。</p>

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
          <li>日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の移り変わり」<a href="https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/webP40_51EarlyModernTimes02.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>日本銀行金融研究所 貨幣博物館「お金の歴史に関するFAQ」（貨幣改鋳）<a href="https://www.imes.boj.or.jp/cm/history/historyfaq/" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。金価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="ansei-koban" relatedSlugs={["tempo-goryoban", "koban-kachi", "genbun-koban", "bunsei-koban", "meiji-kinka", "ichien-ginka", "kinka-kaitori-guide", "kin-gram-keisan"]} />
      </article>
    </div>
  </>);
}
