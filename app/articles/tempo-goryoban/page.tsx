import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261211-20: 「天保五両判」。出典: 日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の改鋳」
   （webP40_51EarlyModernTimes02.pdf：天保五両判 1837年・品位84%・重さ34g「改鋳益で財政赤字を埋め合わせるために発行されたが、発行額は多くなかった」、
   天保小判 1837年 57%・11g、文政小判 1819年 56%・13g、安政小判 1859年 57%・9g、文政の改鋳・天保の改鋳は改鋳益で財政赤字を埋め合わせた、
   小判と一分金は4:1）・webP27_39（金貨1両＝一分金4枚＝二朱金8枚＝一朱金16枚）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-11。
   金の量・地金としての値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "天保五両判の価値 — 重さ34g・品位84%の金の量と、地金としての値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/tempo-goryoban/";
const DESC = "天保五両判（1837年）の重さと品位を日本銀行 貨幣博物館の図録で確認し、含まれる金の量と、田中貴金属の最新の金価格で換算した地金としての値を毎朝更新で掲載しています。同じ年の天保小判5枚分との比較もあります。";

const AU_BUY = goldData.tanaka_official.au_buyback_per_g as number;
const _pub = (goldData as Record<string, unknown>).tanaka_published_at as string | null | undefined;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = (() => {
  const m = _pub ? /^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}:\d{2})$/.exec(_pub) : null;
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日 ${m[4]}公表` : `${_py}年${_pm}月${_pd}日取得`;
})();
const yen = (n: number) => Math.round(n).toLocaleString();

/* 重さ・品位は貨幣博物館 常設展示図録の表記（概数） */
const COINS = [
  { name: "文政小判", year: "1819年", face: 1, w: 13, r: 0.56, main: false },
  { name: "天保小判", year: "1837年", face: 1, w: 11, r: 0.57, main: false },
  { name: "天保五両判", year: "1837年", face: 5, w: 34, r: 0.84, main: true },
  { name: "安政小判", year: "1859年", face: 1, w: 9, r: 0.57, main: false },
];
const gold = (c: { w: number; r: number }) => c.w * c.r;
const MAIN = COINS.find((c) => c.main)!;
const mainGold = gold(MAIN);
const tempoKoban = gold(COINS[1]);
const perRyo = mainGold / 5;
const ratioTo5 = mainGold / (tempoKoban * 5);

const FAQS = [
  { q: "天保五両判の重さと品位は？", a: `日本銀行の貨幣博物館の常設展示図録では、天保五両判は1837年の発行で、品位84%・重さ34gと示されています。重さ×品位で計算すると、含まれる金は約${mainGold.toFixed(2)}gです（当サイトの計算）。` },
  { q: "天保五両判は天保小判5枚と同じ金の量ですか？", a: `同じではありません。図録の表記で計算すると、天保小判（品位57%・11g）1枚の金は約${tempoKoban.toFixed(2)}g、5枚で約${(tempoKoban * 5).toFixed(2)}gです。天保五両判1枚の金（約${mainGold.toFixed(2)}g）はその約${Math.round(ratioTo5 * 100)}%にあたります（当サイトの計算）。` },
  { q: "天保五両判はなぜ発行されたのですか？", a: "図録は、天保五両判について「改鋳益で財政赤字を埋め合わせるために発行されたが、発行額は多くなかった」と説明しています。同じ図録では、文政の改鋳・天保の改鋳も改鋳益で財政赤字を埋め合わせたと説明されています。" },
  { q: "天保五両判は田中貴金属で売れますか？", a: "田中貴金属の貴金属製品買取（RE:TANAKA）は、「お買取りできるもの」の貴金属工芸品に小判・大判（レプリカ）を挙げています。五両判の記載はなく、歴史的価値など貴金属以外の価値は評価しないと明記しています（2026年12月11日確認）。持ち込む前に店舗へご確認ください。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "天保五両判の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-11", dateModified: "2026-12-29",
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

export default function TempoGoryobanPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">天保五両判の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="天保五両判の価値の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">天保五両判の価値 — 含まれる金の量と地金としての値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月11日／更新: 2026年12月29日／金価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／重さ・品位は2026年12月11日に日本銀行 貨幣博物館の資料で確認</p>

        <p>天保五両判は、天保8年にあたる1837年に、天保小判と同じ年に発行された額面5両の金貨です。日本銀行の貨幣博物館の常設展示図録では<strong>品位84%・重さ34g</strong>と示されており、含まれる金は約{mainGold.toFixed(2)}gです。最新の田中貴金属の金の店頭買取価格（1g {yen(AU_BUY)}円・{pubLabel}）で計算すると、<strong>地金としての値は約{yen(mainGold * AU_BUY)}円</strong>です。これは金の量だけで計算した値で、古銭としての評価額ではありません。</p>

        <h2>天保小判5枚分より金が少ない五両判</h2>
        <p>天保五両判は、品位が84%と同じ年の天保小判（57%）より高く、見た目の金の割合は高い金貨です。ところが、額面の5両を天保小判5枚と比べると、金の量は<strong>天保小判5枚分の約{Math.round(ratioTo5 * 100)}%</strong>にとどまります（図録の表記からの当サイトの計算）。1両あたりに直すと、天保五両判は約{perRyo.toFixed(2)}g、天保小判は約{tempoKoban.toFixed(2)}gです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>金貨</th><th>発行</th><th>額面</th><th>重さ</th><th>品位</th><th>金の量（当サイトの計算）</th><th>1両あたりの金</th><th>地金としての値（当サイトの計算）</th></tr></thead>
            <tbody>
              {COINS.map((c) => (
                <tr key={c.name}><td>{c.main ? <strong>{c.name}</strong> : c.name}</td><td>{c.year}</td><td>{c.face}両</td><td>{c.w}g</td><td>{Math.round(c.r * 100)}%</td><td>{gold(c).toFixed(2)}g</td><td>{(gold(c) / c.face).toFixed(2)}g</td><td>約{yen(gold(c) * AU_BUY)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">重さ・品位は貨幣博物館の常設展示図録の表記（概数）で、実物の重さ・品位は1枚ごとに異なります。天保小判の重さは、当サイトの<Link href="/articles/koban-kachi/">小判の価値</Link>では別資料の11.3gで計算しています。地金としての値＝金の量×田中貴金属の金の店頭買取価格（{pubLabel}・1g {yen(AU_BUY)}円）。業者の買取価格ではありません。</p>
        <p>前後の小判と比べても、天保五両判の1両あたりの金は、文政小判（約{gold(COINS[0]).toFixed(2)}g）・天保小判を下回り、22年後の安政小判（約{gold(COINS[3]).toFixed(2)}g）を少し上回る水準です。額面の大きい金貨を、1両あたりの金を少なくしてつくったことが数字から読み取れます。</p>

        <h2>天保の改鋳と五両判</h2>
        <p>貨幣博物館の図録は、天保五両判について「改鋳益で財政赤字を埋め合わせるために発行されたが、発行額は多くなかった」と説明しています。同じ図録では、文政の改鋳・天保の改鋳はいずれも、元禄の改鋳と同様に改鋳益で財政赤字を埋め合わせたものとされています。</p>
        <p>図録の両替の図では、金貨1両は二分金2枚・一分金4枚・二朱金8枚・一朱金16枚にあたります。小判（1両）と一分金（4分の1両）は常に同時に発行され、重さも金の含有量も正確に4対1につくられていたと図録は説明しています。天保五両判はこの1両の5倍を額面とする金貨で、上の表のとおり、金の量は額面どおりの5倍にはなっていません。</p>

        <h2>売るときに確認しておきたいこと</h2>
        <ul>
          <li><strong>地金として売る場合</strong>: 田中貴金属のRE:TANAKAは、貴金属工芸品として小判・大判（レプリカ）を買取対象に挙げていますが、五両判の記載はありません。歴史的価値など貴金属以外の価値は評価しないと明記しています（2026年12月11日確認）。{TANAKA_MEMBER_TEXT}</li>
          <li><strong>古銭として売る場合</strong>: 本物かどうか、保存状態などで評価が変わります。当サイトでは古銭としての評価額を掲載しておりません。古銭を扱う店と、金の重さで査定する店の両方に見積もりを取ると比較できます。</li>
          <li><strong>重さを控えておく</strong>: 天保五両判は図録の表記で34g、天保小判の約3倍の重さです。家庭用のはかりで重さを量っておくと、査定のときに図録の表記と比べられます。</li>
        </ul>
        <p>ほかの小判の金の量は<Link href="/articles/koban-kachi/">小判の価値</Link>・<Link href="/articles/bunsei-koban/">文政小判</Link>・<Link href="/articles/ansei-koban/">安政小判</Link>、金の重さから買取額を計算する方法は<Link href="/articles/kin-gram-keisan/">金のグラム計算</Link>でご説明しています。</p>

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
          <li>日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の改鋳」<a href="https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/webP40_51EarlyModernTimes02.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世（両替・貨幣の換算）<a href="https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/webP27_39EarlyModernTimes01.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月11日。金価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="tempo-goryoban" relatedSlugs={["koban-kachi", "bunsei-koban", "ansei-koban", "genbun-koban", "houei-koban", "meiji-kinka", "kinka-kaitori-guide", "kin-gram-keisan"]} />
      </article>
    </div>
  </>);
}
