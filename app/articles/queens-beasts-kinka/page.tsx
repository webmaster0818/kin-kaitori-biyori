import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-20: 「クイーンズビースト」。出典: The Royal Mint（royalmint.com）のアーカイブ・製品ページ
   The Queen's Beasts 2016 The Lion 1oz／1/4oz、2017 Griffin・Dragon、2018 Unicorn・Black Bull、2019 Falcon・Yale、
   2020 White Lion of Mortimer・White Horse of Hanover、2021 White Greyhound of Richmond 1oz／1/4oz、2021 Gold 1oz（11枚目・最終）
   （Denomination £100／£25、999.9 Fine Gold、Diameter 32.69mm／22.00mm、Pure Metal Content 1 Troy Oz／0.25 Troy Oz、
   「first in a series of ten designs」「the eleventh and final coin」「Exempt from UK Capital Gains Tax for UK residents」）。確認日 2026-12-07。
   金の値は当サイトの計算（1トロイオンス＝31.1035g〔計量単位令〕×gold-spot-prices.json・毎朝更新） */
const TITLE = "クイーンズビースト金貨とは — 10種の図柄と発行年、1オンス・1/4オンスの規格と含まれる金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/queens-beasts-kinka/";
const DESC = "英国王立造幣局（ロイヤルミント）のクイーンズビースト金貨（2016〜2021年・10種＋最終の1種）の発行年・額面・品位・直径を公式で確認し、1オンス・1/4オンスに含まれる金の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const OZ = 31.1035;
const v1 = OZ * AU_B;
const vq = (OZ / 4) * AU_B;

/* ロイヤルミント公式のアーカイブ・製品ページで確認した発行年と図柄（2026-12-07） */
const BEASTS = [
  { year: "2016", en: "The Lion of England", ja: "イングランドのライオン" },
  { year: "2017", en: "The Griffin of Edward III", ja: "エドワード3世のグリフィン" },
  { year: "2017", en: "The Red Dragon of Wales", ja: "ウェールズの赤いドラゴン" },
  { year: "2018", en: "The Unicorn of Scotland", ja: "スコットランドのユニコーン" },
  { year: "2018", en: "The Black Bull of Clarence", ja: "クラレンスの黒い雄牛" },
  { year: "2019", en: "The Falcon", ja: "ハヤブサ（ファルコン）" },
  { year: "2019", en: "The Yale of Beaufort", ja: "ボーフォートのエール" },
  { year: "2020", en: "The White Lion of Mortimer", ja: "モーティマーの白いライオン" },
  { year: "2020", en: "The White Horse of Hanover", ja: "ハノーヴァーの白い馬" },
  { year: "2021", en: "The White Greyhound of Richmond", ja: "リッチモンドの白いグレーハウンド" },
  { year: "2021", en: "10頭すべてと女王（最終の11枚目）", ja: "コンプリーター" },
];

const FAQS = [
  { q: "クイーンズビースト金貨の金の純度と重さは？", a: "ロイヤルミント公式の仕様では、品位999.9の純金で、1オンス金貨は純金量1トロイオンス（約31.10g）・直径32.69mm、1/4オンス金貨は0.25トロイオンス（約7.78g）・直径22.00mmです。" },
  { q: "1オンスのクイーンズビースト金貨に含まれる金の値は？", a: `純金1トロイオンス（31.1035g）を田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(v1)}円です。1/4オンスは約${yen(vq)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "クイーンズビーストは何種類ありますか？", a: "ロイヤルミントによると、地金型（ブリオン）金貨のシリーズは10頭の紋章獣を1頭ずつ描いた10種で、2021年に10頭すべてと女王を1枚に描いた11枚目の最終デザインが発行されました。" },
  { q: "額面の100ポンドで評価されますか？", a: "額面（1オンス£100・1/4オンス£25）は英国の法定通貨としての表示で、含まれる金の値は額面を大きく上回ります。売却時は、金の値をもとに見積もりが出されるのが一般的です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "クイーンズビースト金貨とは", item: URL },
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

export default function QueensBeastsKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">クイーンズビースト金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="クイーンズビースト金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">クイーンズビースト金貨とは — 10種の図柄と発行年、1オンス・1/4オンスの規格と含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日にロイヤルミントの公式で確認</p>

        <p>クイーンズビースト（The Queen&apos;s Beasts）金貨は、英国王立造幣局（ロイヤルミント）が<strong>2016年から2021年</strong>にかけて発行した地金型の金貨です。1953年のエリザベス2世の戴冠式でウェストミンスター寺院の入口に置かれた10頭の紋章獣の像を、コインデザイナーのジョディ・クラークが1頭ずつ描きました。品位は<strong>999.9</strong>で、1オンス金貨に含まれる純金1トロイオンスの値は、田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(v1)}円</strong>です。</p>

        <h2>1オンス・1/4オンスの規格（ロイヤルミントの公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>サイズ</th><th>額面</th><th>品位</th><th>純金量</th><th>直径</th><th>金の値（今日）</th></tr></thead>
            <tbody>
              <tr><td>1オンス</td><td>£100</td><td>999.9</td><td>1トロイオンス（約31.10g）</td><td>32.69mm</td><td>約{yen(v1)}円</td></tr>
              <tr><td>1/4オンス</td><td>£25</td><td>999.9</td><td>0.25トロイオンス（約7.78g）</td><td>22.00mm</td><td>約{yen(vq)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: The Royal Mint の各金貨の仕様（Denomination・Fineness・Pure Metal Content・Diameter、2026年12月7日確認）。1トロイオンス＝31.1035g（計量単位令）。金の値は「純金量×田中貴金属の金の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。2016年〜2021年のどの図柄も、同じサイズなら同じ仕様です。</p>

        <h2>10種の図柄と発行年</h2>
        <p>ロイヤルミントは、ライオン（2016年）を「10種のシリーズの1枚目」と案内し、2021年に10頭すべてと女王を1枚に描いた金貨を「11枚目で最終のデザイン」として発行しました。公式のアーカイブ・製品ページで確認できた発行年は次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>発行年</th><th>図柄（英語名）</th><th>日本語での呼び方の例</th></tr></thead>
            <tbody>
              {BEASTS.map((b) => (
                <tr key={b.en}><td>{b.year}</td><td>{b.en}</td><td>{b.ja}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">日本語の呼び方は当サイトの訳で、販売店によって表記が異なります。2022年以降、ロイヤルミントは別シリーズ「ロイヤル・チューダー・ビースト（The Royal Tudor Beasts）」の金貨を発行しています。名前が似ていますが別のシリーズです。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>オンス数を確かめる</strong>: 直径32.69mmなら1オンス、22.00mmなら1/4オンスです。純金量は4倍の差があります。オンスとグラムの換算は<Link href="/articles/ounce-gram/">1オンスは何グラム</Link>をご覧ください。</li>
          <li><strong>地金型とプルーフ型</strong>: このページの仕様は地金型（Bullion）です。ロイヤルミントは同じ図柄でプルーフ型や5オンス・1kgの金貨も発行しており、重さが異なります。</li>
          <li><strong>ケースから出さない</strong>: 公式では1枚ずつカプセルに入れて出荷されています。傷や汚れは、地金型でも見積もりに影響することがあります。</li>
          <li><strong>同じ造幣局のほかの金貨</strong>: <Link href="/articles/britannia-kinka/">ブリタニア金貨</Link>・<Link href="/articles/sovereign-kaitori/">ソブリン金貨</Link>も同じロイヤルミントの金貨です。金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>で解説しています。</li>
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
          <li>The Royal Mint「The Queen&apos;s Beasts 2016 The Lion 1 oz Gold Bullion Coin」<a href="https://www.royalmint.com/collect/archive/2016/queens-beasts-2016-lion-1oz-gold-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「1/4 oz」<a href="https://www.royalmint.com/collect/archive/2016/queens-beasts-2016-lion-quarter-oz-gold-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a></li>
          <li>The Royal Mint「The Queen&apos;s Beasts 2021 White Greyhound of Richmond 1oz Gold Bullion Coin」<a href="https://www.royalmint.com/invest/bullion/bullion-coins/gold-coins/queens-beasts-2021-white-greyhound-gold-1oz-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「The Queen&apos;s Beasts 2021 Gold 1oz Bullion Coin」<a href="https://www.royalmint.com/invest/bullion/bullion-coins/gold-coins/queens-beasts-2021-gold-1oz-bullion-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a>（ほかの図柄も同社のアーカイブ・製品ページで確認）</li>
          <li>e-Gov法令検索「計量単位令」<a href="https://laws.e-gov.go.jp/law/404CO0000000357" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="queens-beasts-kinka" relatedSlugs={["britannia-kinka", "sovereign-kaitori", "kinka-kaitori-guide", "ounce-gram", "peter-rabbit-kinka"]} />
      </article>
    </div>
  </>);
}
