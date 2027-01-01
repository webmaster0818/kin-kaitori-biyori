import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261211-20: 「100円銀貨」（鳳凰・稲穂・東京五輪の3種）。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （百円銀貨 鳳凰／日章・桜花 銀60 銅30 亜鉛10 側面の刻み有 22.6mm 4.8g 1957 昭和32［現在有効］・稲穂／「100」・分銅 同規格 1959 昭和34［現在有効］・
   百円白銅貨 桜花／「100」 銅75 ニッケル25 22.6mm 4.8g 1967 昭和42）、造幣局「東京オリンピック記念100円銀貨幣」（銀600 銅300 亜鉛100・4.8g・22.6mm・昭和39年・
   聖火台の上に五輪マーク／太陽に算用数字100）、e-Gov 通貨の単位及び貨幣の発行等に関する法律 附則8条（旧臨時通貨法の臨時補助貨幣は同法の貨幣とみなす）、
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」（円表記のある法定通貨は買取できない）・「本日の貴金属価格」。確認日 2026-12-11。
   含まれる銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "100円銀貨の価値 — 鳳凰・稲穂・東京五輪の3種の規格と、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/hyakuen-ginka/";
const DESC = "鳳凰（昭和32年）・稲穂（昭和34年）・東京オリンピック記念（昭和39年）の100円銀貨の品位・重さ・直径を日本銀行 貨幣博物館と造幣局の資料で確認し、含まれる銀の量と、田中貴金属の銀価格で換算した値を毎朝更新で掲載しています。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const W = 4.8;
const R = 0.6; // 銀60 銅30 亜鉛10
const AG = W * R;
const V = AG * AG_B;
const breakEven = 100 / AG; // 銀の値が額面100円と並ぶ銀価格（円/g）

/* 図柄・発行開始は日本銀行 貨幣博物館「明治以降の貨幣」・造幣局の表記どおり */
const TYPES = [
  { name: "鳳凰100円銀貨", start: "昭和32年（1957年）", design: "鳳凰／日章・桜花", src: "貨幣博物館", link: null as string | null },
  { name: "稲穂100円銀貨", start: "昭和34年（1959年）", design: "稲穂／「100」・分銅", src: "貨幣博物館", link: null },
  { name: "東京オリンピック記念100円銀貨", start: "昭和39年（1964年）", design: "聖火台の上に五輪マーク／太陽に算用数字100", src: "造幣局", link: "/articles/tokyo-olympic-1964-kinen-kouka/" },
];

const FAQS = [
  { q: "100円銀貨の品位と重さは？", a: `鳳凰・稲穂・東京オリンピック記念の3種とも、品位は銀60%・銅30%・亜鉛10%、重さ4.8g、直径22.6mmです（日本銀行 貨幣博物館の一覧・造幣局）。含まれる銀は${AG.toFixed(2)}gです（当サイトの計算）。` },
  { q: "100円銀貨1枚の銀の値はいくらですか？", a: `銀${AG.toFixed(2)}gを田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(V)}円です（当サイトの計算・買取価格そのものではありません）。3種とも規格が同じため、銀の値も同じです。` },
  { q: "100円銀貨は今も使えますか？", a: "使えます。日本銀行の貨幣博物館の一覧では、鳳凰・稲穂の百円銀貨は「現在有効」とされています。通貨の単位及び貨幣の発行等に関する法律の附則8条で、旧臨時通貨法による臨時補助貨幣は同法の貨幣とみなされています。ただし、銀の値が額面を上回っている場合、100円として使うとその差額を失います。" },
  { q: "100円白銅貨と見分ける方法は？", a: "日本銀行の貨幣博物館の一覧では、昭和42年（1967年）からの百円白銅貨も直径22.6mm・重さ4.8gで、100円銀貨と同じ大きさ・重さです。重さでは見分けられないため、図柄（鳳凰・稲穂・聖火台）と年号で確認します。百円白銅貨の図柄は桜花です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "100円銀貨の価値", item: URL },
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

export default function HyakuenGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">100円銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="100円銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">100円銀貨の価値 — 鳳凰・稲穂・東京五輪の3種に含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月11日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月11日に日本銀行 貨幣博物館・造幣局の資料で確認</p>

        <p>100円銀貨には、昭和32年（1957年）の鳳凰、昭和34年（1959年）の稲穂、昭和39年（1964年）の東京オリンピック記念の3種があります。3種とも<strong>銀60%・銅30%・亜鉛10%、重さ4.8g、直径22.6mm</strong>で、1枚に含まれる銀は{AG.toFixed(2)}gです。最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(V)}円</strong>で、{V > 100 ? "額面の100円を上回ります" : "額面の100円を下回ります"}（当サイトの計算）。</p>

        <h2>100円銀貨3種の規格と含まれる銀</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>発行開始</th><th>図柄（表／裏）</th><th>品位</th><th>重さ・直径</th><th>含まれる銀</th><th>銀の値</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.name}><td>{t.link ? <Link href={t.link}>{t.name}</Link> : t.name}</td><td>{t.start}</td><td>{t.design}</td><td>銀60%</td><td>4.8g・22.6mm</td><td>{AG.toFixed(2)}g</td><td>約{yen(V)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 鳳凰・稲穂は日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」、東京オリンピック記念は造幣局「東京オリンピック記念100円銀貨幣」。含まれる銀＝重さ×品位、銀の値＝含まれる銀×田中貴金属の銀の店頭買取価格（当サイトの計算）で、買取価格そのものではありません。</p>

        <h2>銀の値は額面の何倍か</h2>
        <p>100円銀貨は銀の割合が60%と、明治の銀貨（72〜90%）より低い銀貨ですが、それでも今日の銀の値は額面の<strong>約{(V / 100).toFixed(1)}倍</strong>です。逆に計算すると、銀の店頭買取価格が<strong>1gあたり約{breakEven.toFixed(1)}円</strong>を上回っていれば、1枚に含まれる銀の値が100円を超えます（当サイトの計算）。</p>
        <p>ただし、100円銀貨は今も法律上の貨幣です。日本銀行の貨幣博物館の一覧では鳳凰・稲穂の百円銀貨が「現在有効」とされ、通貨の単位及び貨幣の発行等に関する法律の附則8条は、旧臨時通貨法による臨時補助貨幣を同法の貨幣とみなしています。地金の買取店では、田中貴金属のRE:TANAKAが「円表記のある法定通貨」を買取できないものに挙げています（2026年12月11日確認）。銀の値が額面を上回っていても、地金の買取店では買取の対象外となる場合がありますので、持ち込む前に店舗へご確認ください。</p>

        <h2>同じ大きさの100円白銅貨と見分ける</h2>
        <p>貨幣博物館の一覧では、昭和42年（1967年）から発行された百円白銅貨（銅75%・ニッケル25%）も、<strong>直径22.6mm・重さ4.8gで100円銀貨と同じ</strong>です。はかりでは区別できないため、次の点で確かめます。</p>
        <ul>
          <li><strong>図柄</strong>: 鳳凰・稲穂・聖火台と五輪マークなら100円銀貨、桜花なら百円白銅貨です。</li>
          <li><strong>年号</strong>: 鳳凰は昭和32年から、稲穂は昭和34年から、東京オリンピック記念は昭和39年です。</li>
          <li><strong>磨かない</strong>: 表面を磨くと状態が変わります。そのままの状態で査定に出すことをおすすめします。</li>
        </ul>
        <p>東京オリンピック記念の1,000円銀貨は<Link href="/articles/tokyo-olympic-1964-kinen-kouka/">東京オリンピック（1964年）記念硬貨</Link>、明治の銀貨は<Link href="/articles/ichien-ginka/">一円銀貨</Link>・<Link href="/articles/kogata-50sen-ginka/">小型50銭銀貨</Link>、銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>でご説明しています。</p>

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
          <li>造幣局「東京オリンピック記念100円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page02.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」附則第8条<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月11日。銀価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="hyakuen-ginka" relatedSlugs={["tokyo-olympic-1964-kinen-kouka", "ichien-ginka", "kogata-50sen-ginka", "nijissen-ginka", "silver-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
