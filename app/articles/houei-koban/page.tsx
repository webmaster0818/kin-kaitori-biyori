import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-04: 「宝永小判」。出典: 日本銀行金融研究所 貨幣博物館『貨幣博物館 常設展示図録』（2017年）近世「金貨の改鋳」
   （webP40_51EarlyModernTimes02.pdf：宝永小判 1710年・品位84%・重さ9g、元禄小判 1695年 57%・18g、正徳小判 1714年 84%・18g、享保小判 1715年 87%・18g、
   元禄の改鋳〔荻原重秀・出目で財政赤字〕・正徳・享保の改鋳〔新井白石・慶長金銀と同等の含有量へ〕の説明、小判と一分金は4:1、宝永一分金）、
   同館「お金の歴史に関するFAQ」（正徳・享保の改鋳は元禄・宝永の改鋳がもたらした物価の高騰などを是正するため）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-10。
   金の量・地金としての値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "宝永小判の価値 — 重さ9g・品位84%の金の量と、地金としての値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/houei-koban/";
const DESC = "宝永小判（1710年）の重さと品位を日本銀行 貨幣博物館の図録で確認し、含まれる金の量と、田中貴金属の最新の金価格で換算した地金としての値を毎朝更新で掲載しています。前後の元禄・正徳小判との比較もあります。";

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
  { name: "元禄小判", year: "1695年", w: 18, r: 0.57, main: false },
  { name: "宝永小判", year: "1710年", w: 9, r: 0.84, main: true },
  { name: "正徳小判", year: "1714年", w: 18, r: 0.84, main: false },
  { name: "享保小判", year: "1715年", w: 18, r: 0.87, main: false },
];
const MAIN = KOBAN.find((k) => k.main)!;
const gold = (k: { w: number; r: number }) => k.w * k.r;
const mainGold = gold(MAIN);
const genroku = gold(KOBAN[0]);
const shotoku = gold(KOBAN[2]);
const ichibu = mainGold / 4; // 小判と一分金は4:1（図録）

const FAQS = [
  { q: "宝永小判の重さと品位は？", a: "日本銀行の貨幣博物館の常設展示図録では、宝永小判は1710年の発行で、品位84%・重さ9gと示されています。重さ×品位で計算すると、含まれる金は約7.56gです（当サイトの計算）。" },
  { q: "宝永小判は元禄小判より金が多いのですか？", a: `品位は宝永小判（84%）のほうが元禄小判（57%）より高いものの、重さが半分（9g）のため、1枚に含まれる金は宝永小判 約${mainGold.toFixed(2)}g・元禄小判 約${genroku.toFixed(2)}gで、宝永小判のほうが少なくなります（図録の表記からの当サイトの計算）。` },
  { q: "宝永小判の次の正徳小判では何が変わりましたか？", a: "図録によると、正徳小判（1714年）は品位84%・重さ18gで、品位は宝永小判と同じまま重さが2倍に戻りました。新井白石が、貨幣の悪鋳が将軍の威信低下につながっていると考え、金銀の含有量を慶長金銀と同等にしたと説明されています。" },
  { q: "宝永小判は田中貴金属で売れますか？", a: "田中貴金属の貴金属製品買取（RE:TANAKA）は、「お買取りできるもの」の貴金属工芸品に小判・大判（レプリカ）を挙げています。ただし、歴史的価値など貴金属以外の価値は評価しないと明記しています（2026年12月10日確認）。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "宝永小判の価値", item: URL },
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

export default function HoueiKobanPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">宝永小判の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="宝永小判の価値の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">宝永小判の価値 — 含まれる金の量と地金としての値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／更新: 2026年12月29日／金価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／重さ・品位は2026年12月10日に日本銀行 貨幣博物館の資料で確認</p>

        <p>宝永小判は、宝永7年にあたる1710年に発行された小判です。日本銀行の貨幣博物館の常設展示図録では<strong>品位84%・重さ9g</strong>と示されており、含まれる金は約{mainGold.toFixed(2)}gです。最新の田中貴金属の金の店頭買取価格（1g {yen(AU_BUY)}円・{pubLabel}）で計算すると、<strong>地金としての値は約{yen(mainGold * AU_BUY)}円</strong>です。ただしこれは金の量だけで計算した値で、古銭としての評価額ではありません。</p>

        <h2>品位は上がり、重さは半分になった小判</h2>
        <p>宝永小判の特徴は、直前の元禄小判と比べると<strong>品位が57%から84%に上がった一方で、重さが18gから9gへ半分になった</strong>点です。品位だけを見ると金の割合が高い小判ですが、1枚に含まれる金の量は元禄小判より少なくなります。元禄・宝永・正徳・享保の4種類を、図録の表記で並べました。</p>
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
        <p className="text-sm text-warm-gray">重さ・品位は貨幣博物館の常設展示図録の表記（概数）で、実物の重さ・品位は1枚ごとに異なります。元禄小判の重さは、当サイトの<Link href="/articles/koban-kachi/">小判の価値</Link>では別資料の17.9gで計算しています。地金としての値＝金の量×田中貴金属の金の店頭買取価格（{pubLabel}・1g {yen(AU_BUY)}円）。業者の買取価格ではありません。</p>
        <p>計算すると、宝永小判の金の量は元禄小判の約{Math.round((mainGold / genroku) * 100)}%、4年後の正徳小判の約{Math.round((mainGold / shotoku) * 100)}%です（当サイトの計算）。図録では、小判（1両）と一分金（4分の1両）は常に同時に発行され、重さも金の含有量も正確に4対1につくられていると説明されています。この比で計算すると、同じ時期の宝永一分金に含まれる金は約{ichibu.toFixed(2)}gです。</p>

        <h2>元禄・宝永の改鋳と、正徳の改鋳</h2>
        <p>貨幣博物館の図録は、元禄の改鋳について、5代将軍綱吉に仕えた荻原重秀が貨幣の流通量を増やし、改鋳で得た利益（出目）で寺社造営や明暦の大火後の江戸復興などに伴う財政赤字を埋め合わせたと説明しています。同館のFAQでは、その後の正徳・享保の改鋳は、<strong>元禄・宝永の改鋳がもたらした物価の高騰などを是正するため</strong>、慶長金銀と同じ金・銀の含有量に戻したものだとしています。</p>
        <p>宝永小判はこの2つの改鋳の間にあたり、発行から4年後には品位84%・重さ18gの正徳小判に切り替わりました。同館のFAQは、含有量を戻した正徳・享保の改鋳について、貨幣流通量が減少し、物価の下落や経済の停滞を招いたとも説明しています。</p>

        <h2>売るときに確認しておきたいこと</h2>
        <ul>
          <li><strong>地金として売る場合</strong>: 田中貴金属のRE:TANAKAは、貴金属工芸品として小判・大判（レプリカ）を買取対象に挙げています。ただし、デザイン・ブランド・歴史的価値など、貴金属以外の価値は評価しないと明記しています（2026年12月10日確認）。{TANAKA_MEMBER_TEXT}</li>
          <li><strong>古銭として売る場合</strong>: 本物かどうか、保存状態などで評価が変わります。当サイトでは古銭としての評価額を掲載しておりません。古銭を扱う店と、金の重さで査定する店の両方に見積もりを取ると比較できます。</li>
          <li><strong>重さを量っておく</strong>: 宝永小判は元禄・正徳小判のおよそ半分の重さです。家庭用のはかりで重さを控えておくと、査定のときに図録の表記と比べられます。</li>
        </ul>
        <p>ほかの小判の金の量は<Link href="/articles/koban-kachi/">小判の価値</Link>・<Link href="/articles/genbun-koban/">元文小判</Link>、金の重さから買取額を計算する方法は<Link href="/articles/kin-gram-keisan/">金のグラム計算</Link>でご説明しています。</p>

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
          <li>日本銀行金融研究所 貨幣博物館「お金の歴史に関するFAQ」（江戸時代の貨幣改鋳の目的）<a href="https://www.imes.boj.or.jp/cm/history/historyfaq/" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。金価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="houei-koban" relatedSlugs={["koban-kachi", "genbun-koban", "bunsei-koban", "ansei-koban", "meiji-kinka", "kinka-kaitori-guide", "kin-gram-keisan"]} />
      </article>
    </div>
  </>);
}
