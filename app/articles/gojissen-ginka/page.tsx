import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261211-20: 「50銭銀貨」（竜・旭日・小型）。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （五十銭銀貨：明治4年 龍／旭日 31.51mm 12.50g／明治5年 30.90mm 13.5g／明治6年 龍／「五十銭」30.90mm 13.5g／明治30年 貨幣法「五十銭」／龍〔明治6年発行分と表裏の呼称変更のみ〕
   ／明治39年「五十銭」／旭日 27.27mm 10.1g〔以上 銀80 銅20〕／大正11年 鳳凰 銀72 銅28 23.50mm 4.95g、通用期限 昭和28年12月31日。
   比較用に一円銀貨〔貿易一円銀〕明治4年・7年・11年 37.57mm 27g 銀90 銅10）、田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」・「本日の貴金属価格」。確認日 2026-12-11。
   大正11年の型は既存 /articles/kogata-50sen-ginka/ で詳しく扱う（書き分け）。含まれる銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "50銭銀貨の価値 — 竜・旭日・小型の五十銭銀貨を直径で見分けて、含まれる銀の値を計算【毎朝更新】";
const URL = "https://gold-biyori.com/articles/gojissen-ginka/";
const DESC = "明治4年から大正11年までの五十銭銀貨（竜・旭日・小型）の直径・重さ・品位を日本銀行 貨幣博物館の一覧で確認し、直径での見分け方と、1枚に含まれる銀の値（田中貴金属の銀価格で毎朝更新）、一円銀貨との銀の量の比較を掲載しています。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 日本銀行 貨幣博物館「明治以降の貨幣」の五十銭銀貨（表記どおり） */
const TYPES = [
  { start: "明治4年（1871年）", design: "龍／旭日", d: 31.51, w: 12.5, r: 0.8, group: "竜", note: "" },
  { start: "明治5年（1872年）", design: "龍／旭日", d: 30.9, w: 13.5, r: 0.8, group: "竜", note: "" },
  { start: "明治6年（1873年）", design: "龍／「五十銭」", d: 30.9, w: 13.5, r: 0.8, group: "竜", note: "" },
  { start: "明治30年（1897年）", design: "「五十銭」／龍", d: 30.9, w: 13.5, r: 0.8, group: "竜", note: "明治6年発行分と表裏の呼称を変更したのみ" },
  { start: "明治39年（1906年）", design: "「五十銭」／旭日", d: 27.27, w: 10.1, r: 0.8, group: "旭日", note: "" },
  { start: "大正11年（1922年）", design: "鳳凰", d: 23.5, w: 4.95, r: 0.72, group: "小型", note: "" },
];
const ag = (t: { w: number; r: number }) => t.w * t.r;
const ryu = ag(TYPES[2]);
const kyoku = ag(TYPES[4]);
const kogata = ag(TYPES[5]);
const ichien = 27 * 0.9; // 一円銀貨（貿易一円銀）27g・銀90

const FAQS = [
  { q: "竜50銭・旭日50銭・小型50銭はどう見分けますか？", a: "日本銀行の貨幣博物館の一覧の直径で見分けられます。龍の図柄の型は30.90mm（明治4年の型は31.51mm）、明治39年の旭日の型は27.27mm、大正11年の鳳凰の型（小型）は23.50mmです。直径が約3〜4mmずつ違うため、定規でも区別できます。" },
  { q: "竜50銭銀貨に含まれる銀の値は？", a: `明治6年・明治30年の型（13.5g・銀80%）は銀約${ryu.toFixed(1)}gで、田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(ryu * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "旭日50銭銀貨に含まれる銀の値は？", a: `明治39年の型（10.1g・銀80%）は銀約${kyoku.toFixed(2)}gで、同じ価格で換算すると約${yen(kyoku * AG_B)}円です（当サイトの計算）。` },
  { q: "50銭銀貨は今も使えますか？", a: "使えません。日本銀行の貨幣博物館の一覧では、五十銭銀貨の通用期限はいずれも昭和28年（1953年）12月31日です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "50銭銀貨の価値", item: URL },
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

export default function GojissenGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">50銭銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="50銭銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">50銭銀貨の価値 — 竜・旭日・小型の見分け方と含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月11日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月11日に日本銀行 貨幣博物館の資料で確認</p>

        <p>五十銭銀貨は、明治4年（1871年）から大正11年（1922年）までに発行が始まった型があり、よく使われる呼び名では<strong>竜50銭（龍の図柄）・旭日50銭（明治39年の型）・小型50銭（大正11年の鳳凰の型）</strong>に分かれます。日本銀行の貨幣博物館の一覧では、竜の型は直径30.90mm・13.5g・銀80%で、含まれる銀は約{ryu.toFixed(1)}g、最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(ryu * AG_B)}円</strong>です（当サイトの計算）。同じ50銭でも、型によって銀の値は2倍以上違います。</p>

        <h2>五十銭銀貨の型と含まれる銀（日本銀行 貨幣博物館の一覧）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>呼び名</th><th>発行開始</th><th>図柄（表／裏）</th><th>直径</th><th>重さ</th><th>品位</th><th>含まれる銀</th><th>銀の値</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.group === "小型" ? <Link href="/articles/kogata-50sen-ginka/">小型</Link> : t.group}</td><td>{t.start}</td><td>{t.design}{t.note ? <><br /><span className="text-xs text-warm-gray">{t.note}</span></> : null}</td><td>{t.d}mm</td><td>{t.w}g</td><td>銀{Math.round(t.r * 100)}%</td><td>{ag(t).toFixed(2)}g</td><td>約{yen(ag(t) * AG_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」。「呼び名」は一般的な呼び方に合わせた当サイトの分類で、一覧の名称はいずれも「五十銭銀貨」です。明治4年・5年の型は裏面が旭日ですが、表面の龍に合わせて竜に分類しています。含まれる銀＝重さ×品位、銀の値＝含まれる銀×田中貴金属の銀の店頭買取価格（当サイトの計算）で、買取価格そのものではありません。</p>

        <h2>直径を測れば型が分かる</h2>
        <p>五十銭銀貨は、型が変わるたびに直径が小さくなっています。一覧の数字では、<strong>竜の型 30.90mm（明治4年の型のみ31.51mm）→ 旭日の型 27.27mm → 小型 23.50mm</strong>で、隣り合う型の差は3mm以上あります。図柄がすり減って読みにくい場合でも、定規やノギスで直径を測れば、どの型かの見当がつきます。</p>
        <p>重さも同じ順に13.5g→10.1g→4.95gと軽くなり、含まれる銀は竜の型 約{ryu.toFixed(1)}g、旭日の型 約{kyoku.toFixed(2)}g、小型 約{kogata.toFixed(2)}gです。小型は竜の型の約{Math.round((kogata / ryu) * 100)}%にとどまります（当サイトの計算）。大正11年の小型の型については<Link href="/articles/kogata-50sen-ginka/">小型50銭銀貨の価値</Link>で詳しくご説明しています。</p>

        <h2>50銭銀貨2枚と一円銀貨1枚の銀の量</h2>
        <p>同じ一覧で、一円銀貨（貿易一円銀）は27g・銀90%で、含まれる銀は約{ichien.toFixed(1)}gです。竜50銭銀貨2枚の銀は約{(ryu * 2).toFixed(1)}gで、一円銀貨1枚の<strong>約{Math.round(((ryu * 2) / ichien) * 100)}%</strong>にあたります（当サイトの計算）。額面の合計は同じ1円でも、五十銭銀貨は、一円銀貨より銀を少なめにつくられていたことが数字から分かります。旭日の型2枚では約{Math.round(((kyoku * 2) / ichien) * 100)}%です。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値は下限の目安</strong>: 上の表の値は、含まれる銀を地金として評価した場合の計算です。古銭としての評価は、年号・状態によって異なり、当サイトでは扱っていません。</li>
          <li><strong>地金の買取店では扱いが分かれる</strong>: 田中貴金属のRE:TANAKAは「円表記のある法定通貨」を買取できないものに挙げ、歴史的価値など貴金属以外の価値は評価しないとしています（2026年12月11日確認）。銭表記の旧貨幣の扱いは同ページに記載がないため、持ち込む前に店舗へご確認ください。</li>
          <li><strong>型ごとに分けておく</strong>: 枚数が多い場合は、直径で竜・旭日・小型に分けて重さを量っておくと、上の表と比べられます。表面は磨かないでください。</li>
        </ul>
        <p>同じ時代の銀貨は<Link href="/articles/ichien-ginka/">一円銀貨</Link>・<Link href="/articles/nijissen-ginka/">二十銭銀貨</Link>・<Link href="/articles/jussen-ginka/">10銭銀貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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

        <RelatedArticles currentSlug="gojissen-ginka" relatedSlugs={["kogata-50sen-ginka", "ichien-ginka", "nijissen-ginka", "jussen-ginka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
