import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-02: 「一円銀貨」。出典: 造幣局 150周年特設サイト リレーエッセイ「1円の歴史」（造幣博物館学芸員・直径37.58mm・重さ26.96g・開港場5か所・
   明治30年の貨幣法で廃止が決定・台湾向けに大正3年の1,150万枚まで製造）、日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」
   （一円銀貨〔貿易一円銀〕銀90 銅10・37.57mm・27g・発行開始 明治4/7/11年・貿易銀 27.2g 明治8年・通用期限 明治31年4月1日・明治11年以降国内無制限通用）、
   田中貴金属工業「本日の貴金属価格」。確認日 2026-12-07。含まれる銀の量と値は当サイトの計算（価格は gold-spot-prices.json・毎朝更新）。古銭としての評価額は扱わない */
const TITLE = "一円銀貨とは — 明治の1円銀貨の重さ・品位と、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/ichien-ginka/";
const DESC = "明治の一円銀貨（貿易一円銀・貿易銀）の重さ・品位・通用期限を、造幣局と日本銀行貨幣博物館の資料で確認しました。1枚に含まれる銀の量と、田中貴金属の銀価格で換算した値を毎朝更新で掲載しています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 日本銀行 貨幣博物館「明治以降の貨幣」の表の値（重量は表記どおり） */
const TYPES = [
  { name: "一円銀貨（貿易一円銀）", start: "明治4年（1871年）", w: 27, note: "裏面は旭日" },
  { name: "一円銀貨（貿易一円銀）", start: "明治7年（1874年）", w: 27, note: "裏面は「一圓」" },
  { name: "一円銀貨（貿易銀）", start: "明治8年（1875年）", w: 27.2, note: "裏面は「貿易銀」" },
  { name: "一円銀貨（貿易一円銀）", start: "明治11年（1878年）", w: 27, note: "明治7年制定の貿易一円銀と同形式" },
];
const RATIO = 0.9;
const MINT_W = 26.96; // 造幣局の解説の重さ
const pureMint = MINT_W * RATIO;

const FAQS = [
  { q: "一円銀貨の重さと品位は？", a: "造幣局の解説では、明治4年に発行された1円銀貨は直径37.58mm・重さ26.96gです。日本銀行の貨幣博物館の一覧では、品位は銀90%・銅10%、重さは27g（明治8年の貿易銀は27.2g）と示されています。" },
  { q: "一円銀貨は今も1円として使えますか？", a: "使えません。日本銀行の貨幣博物館の一覧では、一円銀貨の通用期限は明治31年（1898年）4月1日です。現在の価値は、古銭としての評価と、含まれる銀の値で考えることになります。" },
  { q: "一円銀貨1枚に含まれる銀の値はいくらですか？", a: `重さ26.96g・銀90%で計算すると、含まれる銀は約${pureMint.toFixed(2)}gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で換算すると約${yen(pureMint * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "なぜ「貿易銀」と呼ばれるのですか？", a: "造幣局の解説によると、1円銀貨は外国との貿易の支払い用に作られ、使用場所は函館・神奈川・新潟・兵庫・長崎の5か所の開港場に限られていました。日本銀行の一覧では、明治11年以降は国内でも無制限に通用するようになったと記載されています。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "一円銀貨とは", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-07", dateModified: "2026-12-07",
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

export default function IchienGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-silver.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-silver-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">一円銀貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="一円銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">一円銀貨とは — 重さ・品位と、1枚に含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・日本銀行貨幣博物館の資料で確認</p>

        <p>一円銀貨は、造幣局が創業した明治4年（1871年）に1円金貨とともに誕生した、龍の図柄の大型の銀貨です。造幣局の解説では<strong>直径37.58mm・重さ26.96g</strong>、日本銀行の貨幣博物館の一覧では<strong>品位は銀90%・銅10%</strong>です。1枚に含まれる銀は約{pureMint.toFixed(2)}gで、最新の田中貴金属の銀の店頭買取価格（1g {AG_B}円・{pubLabel}）で換算すると<strong>約{yen(pureMint * AG_B)}円</strong>です。通用期限は明治31年（1898年）4月1日のため、現在は1円として使えません。</p>

        <h2>一円銀貨の種類（日本銀行 貨幣博物館の一覧）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>名称</th><th>発行開始</th><th>重さ</th><th>含まれる銀（90%）</th><th>銀の値</th><th>備考</th></tr></thead>
            <tbody>
              {TYPES.map((t) => (
                <tr key={t.start}><td>{t.name}</td><td>{t.start}</td><td>{t.w}g</td><td>{(t.w * RATIO).toFixed(2)}g</td><td>{yen(t.w * RATIO * AG_B)}円</td><td>{t.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」。直径は37.57mm、品位は銀90・銅10、通用期限は明治31年4月1日。表の重さは一覧の表記（27g・27.2g）で、造幣局の解説では明治4年の1円銀貨は26.96gです。銀の値は当サイトの計算（重さ×0.9×田中貴金属の銀の店頭買取価格）で、買取価格そのものではありません。</p>

        <h2>なぜ大きな銀貨が「1円」だったのか</h2>
        <p>造幣局の学芸員の解説によると、明治4年の1円には金貨と銀貨の2種類がありました。1円金貨は直径13.51mmの小さな貨幣で約1.5gの金を含み、江戸時代の1両と同等の価値として扱われました。一方の1円銀貨は外国との<strong>貿易の支払い用</strong>で、使える場所は函館・神奈川・新潟・兵庫・長崎の5つの開港場に限られていました。日本銀行の一覧には、明治11年以降は国内でも無制限に通用するようになったと記載されています。</p>
        <p>図柄に天皇の肖像を使う案もありましたが、多くの人の手に触れるものには畏れ多いとして、天皇を象徴する龍が選ばれました。明治30年（1897年）の貨幣法で1円金貨と1円銀貨の廃止が決まり、台湾向けの製造は続いたものの、大正3年（1914年）の1,150万枚が最後の製造です（造幣局の解説）。</p>

        <h2>一円銀貨と同じ時代の金貨との比較</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>1円銀貨</th><th>旧1円金貨</th></tr></thead>
            <tbody>
              <tr><td>品位</td><td>銀90%・銅10%</td><td>金90%・銅10%</td></tr>
              <tr><td>直径</td><td>37.57mm（造幣局の解説では37.58mm）</td><td>13.51mm（明治5年）</td></tr>
              <tr><td>重さ</td><td>27g（造幣局の解説では26.96g）</td><td>1.66g（造幣局の解説では1.67g）</td></tr>
              <tr><td>通用期限</td><td>明治31年4月1日</td><td>昭和63年3月31日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行 貨幣博物館「明治以降の貨幣」・造幣局「1円の歴史」。明治の金貨は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、江戸時代の小判は<Link href="/articles/koban-kachi/">小判の価値</Link>で金の量を換算しています。</p>

        <h2>売る前に確認しておくこと</h2>
        <ul>
          <li><strong>銀の値は下限の目安</strong>: 上の表の値は、含まれる銀を地金として評価した場合の計算です。古銭としての評価は、年号・状態・種類によって異なり、当サイトでは扱っていません。</li>
          <li><strong>古銭の扱いがある店に</strong>: 田中貴金属の RE:TANAKA は、小判などの貴金属工芸品を買い取る一方、歴史的価値など貴金属以外の価値は評価しないとしています（2026年12月7日確認）。一円銀貨は、古銭・コインとして査定する店と、銀の重さで査定する店の両方に見積もりを取ると比較できます。</li>
          <li><strong>磨かない</strong>: 表面を磨くと状態が変わります。年号が読める状態のまま、ケースや袋に入れて持ち込みます。</li>
          <li><strong>銀の価格は変動する</strong>: 銀の店頭買取価格は毎日変わります。銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取</Link>をご覧ください。</li>
        </ul>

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
          <li>造幣局 150周年特設サイト リレーエッセイ「1円の歴史」<a href="https://www.mint.go.jp/150th/essay/essay_data03" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」<a href="https://www.imes.boj.or.jp/cm/history/haifu/mod/meijiiko_kahei.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="ichien-ginka" relatedSlugs={["gojissen-ginka", "jussen-ginka", "hyakuen-ginka", "koban-kachi", "meiji-kinka", "kogata-50sen-ginka", "nijissen-ginka", "silver-kaitori", "maria-theresia-taler", "gin-kaitori", "kinka-kaitori-guide", "kin-honisei"]} />
      </article>
    </div>
  </>);
}
