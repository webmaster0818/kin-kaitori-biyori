import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261210-04: 「カナダ 100ドル金貨」。出典: カナダ王室造幣局（Royal Canadian Mint）製品アーカイブ（pre-2010）の各ページの Specifications
   （1976 モントリオール五輪 14kt：58.33% gold, 41.67% silver・13.34 g・$100・circulation・650,000／1976 同 22kt：91.67% gold, 8.33% silver・16.97 g・proof・350,000／
   1977 Silver Jubilee：22kt 16.97 g・$100・proof・180,396／1978 Canadian Unity：16.97 g・proof・200,000／1979 International Year of the Child：16.97 g・$100・proof・250,000／
   1995 Louisbourg 275th：14kt 13.34 g・$100・proof・16,918／2005 Supreme Court of Canada 130th：14 karat 12 g・$100・proof・9,000）。
   ※1976 22kt・1978 のページは Face Value 欄が $1 と表示（製品名は $100）＝額面は製品名の $100 として扱う。
   田中貴金属 RE:TANAKA（通貨の記載がある外国製コインは買取不可〔田中販売品を除く〕）・「本日の貴金属価格」。確認日 2026-12-10。
   金・銀の量と値は当サイトの計算（gold-spot-prices.json・毎朝更新）。収集品としての評価額は扱わない */
const TITLE = "カナダ100ドル金貨の価値 — 14金・22金の2つの規格と、含まれる金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/canada-100dollar-kinka/";
const DESC = "カナダの100ドル金貨（1976年〜）の規格を、カナダ王室造幣局の公式アーカイブで7種確認しました。14金（13.34g・12g）と22金（16.97g）で含まれる金の量が倍近く違います。田中貴金属の価格で換算した金・銀の値を毎朝更新で掲載しています。";

const T = goldData.tanaka_official;
const AU_BUY = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const _pub = (goldData as Record<string, unknown>).tanaka_published_at as string | null | undefined;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = (() => {
  const m = _pub ? /^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}:\d{2})$/.exec(_pub) : null;
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日 ${m[4]}公表` : `${_py}年${_pm}月${_pd}日取得`;
})();
const yen = (n: number) => Math.round(n).toLocaleString();

/* カナダ王室造幣局アーカイブの Specifications（表記どおり） */
const COINS = [
  { y: 1976, name: "モントリオール五輪（14金）", au: 0.5833, ag: 0.4167, w: 13.34, finish: "通常（circulation）", mint: "650,000" },
  { y: 1976, name: "モントリオール五輪（22金）", au: 0.9167, ag: 0.0833, w: 16.97, finish: "プルーフ", mint: "350,000" },
  { y: 1977, name: "エリザベス2世 在位25周年", au: 0.9167, ag: 0.0833, w: 16.97, finish: "プルーフ", mint: "180,396" },
  { y: 1978, name: "カナダの統一（Canadian Unity）", au: 0.9167, ag: 0.0833, w: 16.97, finish: "プルーフ", mint: "200,000" },
  { y: 1979, name: "国際児童年", au: 0.9167, ag: 0.0833, w: 16.97, finish: "プルーフ", mint: "250,000" },
  { y: 1995, name: "ルイブール建設275周年", au: 0.5833, ag: 0.4167, w: 13.34, finish: "プルーフ", mint: "16,918" },
  { y: 2005, name: "カナダ最高裁判所130周年", au: 0.5833, ag: 0.4167, w: 12, finish: "プルーフ", mint: "9,000" },
];
const auG = (c: { w: number; au: number }) => c.w * c.au;
const agG = (c: { w: number; ag: number }) => c.w * c.ag;
const val = (c: { w: number; au: number; ag: number }) => auG(c) * AU_BUY + agG(c) * AG_B;
const k14 = COINS[0];
const k22 = COINS[1];
const k14s = COINS[6];

const FAQS = [
  { q: "カナダ100ドル金貨は純金ですか？", a: "純金ではありません。カナダ王室造幣局の公式アーカイブでは、1976年のモントリオール五輪の100ドル金貨に14金（金58.33%・銀41.67%）と22金（金91.67%・銀8.33%）の2種類があり、その後の100ドル金貨もこのどちらかの品位で記載されています（当サイトが確認した7種）。" },
  { q: "1枚に含まれる金はどのくらいですか？", a: `公式の重さ×品位で計算すると、22金・16.97gの型は金約${auG(k22).toFixed(2)}g、14金・13.34gの型は金約${auG(k14).toFixed(2)}g、2005年の14金・12gの型は金約${auG(k14s).toFixed(2)}gです（当サイトの計算）。` },
  { q: "メイプルリーフ金貨とは違うのですか？", a: "違います。メイプルリーフ金貨は純金（K24）の地金型金貨です。100ドル金貨は記念行事ごとに図柄が変わる記念金貨で、品位も14金・22金です。メイプルリーフ金貨は金貨買取ガイドでご説明しています。" },
  { q: "田中貴金属で売れますか？", a: "田中貴金属の RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月10日確認）。額面の記載がある100ドル金貨は、コインを扱う店舗に確認が必要です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "カナダ100ドル金貨の価値", item: URL },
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

export default function Canada100DollarKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">カナダ100ドル金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="カナダ100ドル金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">カナダ100ドル金貨の価値 — 14金・22金の規格と、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月10日／金・銀価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月10日にカナダ王室造幣局の公式アーカイブで確認</p>

        <p>カナダの100ドル金貨は、1976年のモントリオール五輪から発行が続く記念金貨です。カナダ王室造幣局の公式アーカイブでは、品位は<strong>14金（金58.33%・銀41.67%）と22金（金91.67%・銀8.33%）の2種類</strong>で、重さは型によって12g・13.34g・16.97gと異なります。22金・16.97gの型に含まれる金は約{auG(k22).toFixed(2)}gで、最新の田中貴金属の価格（{pubLabel}）で換算すると<strong>金と銀の値は合わせて約{yen(val(k22))}円</strong>、14金・13.34gの型では<strong>約{yen(val(k14))}円</strong>です。いずれも地金としての計算で、収集品としての評価額ではありません。</p>

        <h2>公式アーカイブで確認した100ドル金貨7種</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年</th><th>記念行事</th><th>重さ</th><th>品位</th><th>含まれる金</th><th>含まれる銀</th><th>金と銀の値（当サイトの計算）</th><th>仕上げ・発行枚数</th></tr></thead>
            <tbody>
              {COINS.map((c) => (
                <tr key={c.name}><td>{c.y}</td><td>{c.name}</td><td>{c.w}g</td><td>{c.au > 0.9 ? "22金" : "14金"}</td><td>{auG(c).toFixed(2)}g</td><td>{agG(c).toFixed(2)}g</td><td>約{yen(val(c))}円</td><td>{c.finish}・{c.mint}枚</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: Royal Canadian Mint 製品アーカイブ（pre-2010）の各ページの Specifications（2026年12月10日確認）。記念行事の名称は当サイトの訳です。1976年22金・1978年のページは額面欄が「$1」と表示されていますが、製品名の「$100」として掲載しています。金と銀の値＝含まれる金×田中貴金属の金の店頭買取価格（1g {yen(AU_BUY)}円）＋含まれる銀×銀の店頭買取価格（1g {AG_B}円）。業者の買取価格ではありません。</p>

        <h2>14金と22金で、金の量は約2倍違う</h2>
        <p>表のとおり、同じ「100ドル」でも、22金・16.97gの型に含まれる金（約{auG(k22).toFixed(2)}g）は、14金・13.34gの型（約{auG(k14).toFixed(2)}g）の<strong>約{(auG(k22) / auG(k14)).toFixed(1)}倍</strong>です（当サイトの計算）。1976年のモントリオール五輪では、同じ図柄で14金の通常仕上げ（65万枚）と22金のプルーフ（35万枚）が同時に発行されています。</p>
        <p>また、14金の型は重さの約4割が銀です。2005年の12gの型では、含まれる銀は約{agG(k14s).toFixed(2)}gで、金の値に加えて銀の値（約{yen(agG(k14s) * AG_B)}円）もあります。手元の金貨がどちらの型かは、年号と図柄から公式アーカイブの記載を確認し、重さを量ると見分けられます。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>型を確認する</strong>: 1976年は同じ図柄で14金・22金の2種類があります。重さ（12g・13.34g・16.97g）を量っておくと、査定のときに上の表と比べられます。</li>
          <li><strong>外国製コインを扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月10日確認）。</li>
          <li><strong>磨かない</strong>: 表面を磨くと状態が変わります。ケースや証明書があれば一緒に持ち込みます。</li>
        </ul>
        <p>純金の地金型金貨（メイプルリーフ金貨など）は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、14金・22金の製品の買取は<Link href="/articles/k14-kaitori/">K14の買取</Link>・<Link href="/articles/k22-kaitori/">K22の買取</Link>でご説明しています。</p>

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
          <li>Royal Canadian Mint「$100 - 14kt Gold Coin, Montreal Olympic Commemoratives (1976)」<a href="https://www.mint.ca/en-us/shopping/archives/pre-2010/$100---14kt-gold-coin-montreal-olympic-commemoratives-1976" target="_blank" rel="noopener noreferrer">mint.ca</a>・「$100 - 22kt Gold Coin, Montreal Olympic Commemoratives (1976)」<a href="https://www.mint.ca/en/shop/coins/pre-2010/$100---22kt-gold-coin-montreal-olympic-commemoratives-1976" target="_blank" rel="noopener noreferrer">mint.ca</a></li>
          <li>Royal Canadian Mint「Queen Elizabeth II Silver Jubilee (1977)」<a href="https://www.mint.ca/en-us/shopping/archives/pre-2010/$100---gold-coin-queen-elizabeth-ii-silver-jubilee-commemorative-1977" target="_blank" rel="noopener noreferrer">mint.ca</a>・「Canadian Unity (1978)」<a href="https://www.mint.ca/en/shop/coins/pre-2010/$100---gold-coin-canadian-unity-1978" target="_blank" rel="noopener noreferrer">mint.ca</a>・「International Year of the Child (1979)」<a href="https://www.mint.ca/en/shop/coins/pre-2010/$100---gold-coin-international-year-of-the-child-1979" target="_blank" rel="noopener noreferrer">mint.ca</a></li>
          <li>Royal Canadian Mint「275th Anniversary of the Founding of Louisbourg (1995)」<a href="https://www.mint.ca/en-us/shopping/archives/pre-2010/$100---gold-coin-o-canada-1981" target="_blank" rel="noopener noreferrer">mint.ca</a>・「130th Anniversary of the Supreme Court of Canada (2005)」<a href="https://www.mint.ca/en-us/shopping/archives/pre-2010/$100---14-karat-gold-coin-130th-anniversary-of-the-supreme-court-of-canada-2005" target="_blank" rel="noopener noreferrer">mint.ca</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月10日。金・銀価格は変動します。ご売却の際は、各業者の最新の買取価格をご確認ください。</p>

        <RelatedArticles currentSlug="canada-100dollar-kinka" relatedSlugs={["kinka-kaitori-guide", "britannia-kinka", "krugerrand-kaitori", "k22-kaitori", "k14-kaitori", "queens-beasts-kinka"]} />
      </article>
    </div>
  </>);
}
