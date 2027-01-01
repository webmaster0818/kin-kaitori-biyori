import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-20: 「ピーターラビット 金貨」。出典: The Royal Mint（royalmint.com）アーカイブ
   Peter Rabbit 2017 UK 50p Gold Proof Coin & Book Gift Set（Maximum Coin Mintage 450）・2018 同（500）・2019 UK 50p Gold Proof Coin（500）・
   2020 UK 50p Gold Proof Coin（500）＝いずれも Alloy 22 Carat Gold・Weight 15.500g・Diameter 27.30mm・Reverse Emma Noble／
   2019 50p Silver Proof（.925 Sterling Silver・8.000g・27.30mm・35,000）・2019 50p Brilliant Uncirculated（Cupro-Nickel・8.000g・27.30mm）／
   The Tale of Peter Rabbit 2022 UK 1oz Gold Proof Coin（£100・999.9・31.21g・32.69mm・Mintage 130・Reverse Ffion Gwillim）。確認日 2026-12-07。
   22金の金の量（15.5g×22/24）・金の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "ピーターラビットの金貨 — 英国50ペンス金貨（22金・15.5g）の規格と発行枚数、銀貨・白銅貨との見分け方【毎朝更新】";
const URL = "https://gold-biyori.com/articles/peter-rabbit-kinka/";
const DESC = "英国王立造幣局（ロイヤルミント）が発行したピーターラビットの50ペンス金貨（22金・15.5g）と1オンス金貨の規格・最大発行枚数を公式で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。同じ図柄の銀貨・白銅貨との重さの違いも掲載しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const FINE50 = 15.5 * 22 / 24; // 22金＝金 22/24
const v50 = FINE50 * AU_B;
const OZ = 31.1035;
const v1oz = OZ * AU_B;

const GOLD50 = [
  { year: "2017", name: "Peter Rabbit 50p Gold Proof Coin & Book Gift Set（本とのセット）", mintage: "450枚" },
  { year: "2018", name: "Peter Rabbit 50p Gold Proof Coin & Book Gift Set（本とのセット）", mintage: "500枚" },
  { year: "2019", name: "Peter Rabbit 50p Gold Proof Coin", mintage: "500枚" },
  { year: "2020", name: "Peter Rabbit 50p Gold Proof Coin", mintage: "500枚" },
];

const FAQS = [
  { q: "ピーターラビットの50ペンス金貨は純金ですか？", a: "純金ではありません。ロイヤルミント公式の仕様では、素材は22金（22 Carat Gold）、重さ15.5g、直径27.30mmです。22金は金が24分の22（約91.7%）の合金です。" },
  { q: "50ペンス金貨に含まれる金の値は？", a: `15.5g×22/24＝約${FINE50.toFixed(2)}gの金を、田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(v50)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "金貨か銀貨か、どう見分けますか？", a: "同じ図柄の50ペンスには、22金のプルーフ金貨のほか、スターリングシルバー（銀92.5%）のプルーフ銀貨と、白銅（Cupro-Nickel）の未使用貨があります。直径はどれも27.30mmですが、重さは金貨15.5g・銀貨と白銅貨8.0gで、重さを量ると区別できます（2019年の公式仕様）。" },
  { q: "1オンスのピーターラビット金貨もありますか？", a: "ロイヤルミントは2022年に「The Tale of Peter Rabbit」の1オンス・プルーフ金貨（額面£100・999.9・31.21g・直径32.69mm・最大発行枚数130枚）を発行しています。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ピーターラビットの金貨", item: URL },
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

export default function PeterRabbitKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ピーターラビットの金貨</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="ピーターラビットの金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ピーターラビットの金貨 — 50ペンス金貨の規格と発行枚数、銀貨・白銅貨との見分け方</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日にロイヤルミントの公式で確認</p>

        <p>ピーターラビットの金貨は、英国王立造幣局（ロイヤルミント）がビアトリクス・ポターの作品を記念して発行した英国の50ペンス硬貨のうち、<strong>22金のプルーフ金貨（重さ15.5g・直径27.30mm）</strong>です。公式のアーカイブで確認できる2017年〜2020年の金貨は、各年の最大発行枚数が450〜500枚です。含まれる金（約{FINE50.toFixed(2)}g）の値は、田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(v50)}円</strong>です。</p>

        <h2>50ペンス金貨の規格と最大発行枚数（ロイヤルミントの公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年</th><th>名称</th><th>最大発行枚数</th></tr></thead>
            <tbody>
              {GOLD50.map((g) => (
                <tr key={g.year}><td>{g.year}</td><td>{g.name}</td><td>{g.mintage}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>4年とも仕様は同じで、<strong>額面50ペンス・22金・15.5g・直径27.30mm・プルーフ仕上げ</strong>、裏面のデザインはエマ・ノーブルです。22金は金が24分の22の合金のため、含まれる金は15.5g×22/24＝約{FINE50.toFixed(2)}gです。</p>
        <p className="text-sm text-warm-gray">出典: The Royal Mint の各年のアーカイブページ（Denomination・Maximum Coin Mintage・Alloy・Weight・Diameter、2026年12月7日確認）。金の値は「約{FINE50.toFixed(2)}g×田中貴金属の金の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。表は公式アーカイブで金貨のページを確認できた年だけを掲載しています。</p>

        <h2>同じ図柄の銀貨・白銅貨との違い</h2>
        <p>ピーターラビットの50ペンスは、金貨のほかに銀貨と白銅貨でも発行されています。直径は同じため、見た目の大きさでは区別できません。2019年の公式仕様を並べると次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材</th><th>重さ</th><th>直径</th><th>最大発行枚数</th></tr></thead>
            <tbody>
              <tr><td>プルーフ金貨</td><td>22金</td><td>15.5g</td><td>27.30mm</td><td>500枚</td></tr>
              <tr><td>プルーフ銀貨</td><td>スターリングシルバー（銀92.5%）</td><td>8.0g</td><td>27.30mm</td><td>35,000枚</td></tr>
              <tr><td>未使用貨（BU）</td><td>白銅（Cupro-Nickel）</td><td>8.0g</td><td>27.30mm</td><td>上限なし</td></tr>
            </tbody>
          </table>
        </div>
        <p>金貨は銀貨・白銅貨の<strong>約1.9倍の重さ</strong>です。手元のコインが金貨かどうかは、ケースの証明書の記載と、0.1g単位で量った重さで確かめられます。重さの量り方は<Link href="/articles/kin-omosa-hakarikata/">金の重さの量り方</Link>をご覧ください。</p>

        <h2>1オンスのピーターラビット金貨</h2>
        <p>ロイヤルミントは2022年に「The Tale of Peter Rabbit」の<strong>1オンス・プルーフ金貨</strong>（額面£100・品位999.9・重さ31.21g・直径32.69mm・最大発行枚数130枚・裏面デザイン フィオン・グウィリム）を発行しています。純金1トロイオンスの値は、同じ田中貴金属の価格で約{yen(v1oz)}円です（当サイトの計算）。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>証明書・ケース・本を揃える</strong>: 2017年・2018年は本とのセットで販売されました。プルーフ金貨は付属品の有無で評価が変わることがあります。</li>
          <li><strong>金の値は下限の目安</strong>: 発行枚数が少ない記念金貨は、金の値とは別に評価する店もあります。見積もりでは、金の値（約{yen(v50)}円）と比べて確認します。</li>
          <li><strong>22金の扱い</strong>: 22金の品位の見方は<Link href="/articles/k22-kaitori/">22金（K22）の買取相場</Link>、金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>で解説しています。</li>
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
          <li>The Royal Mint「Peter Rabbit 2017 UK 50p Gold Proof Coin &amp; Book Gift Set」<a href="https://www.royalmint.com/collect/archive/2017/the-tale-of-peter-rabbit-2017-50p-gold-edition-gift-set/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「2018」<a href="https://www.royalmint.com/collect/archive/2018/Peter-Rabbit-2018-UK-50p-Gold-Proof-Coin-Coin-Book-Gift-Set/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「2019 UK 50p Gold Proof Coin」<a href="https://www.royalmint.com/collect/archive/2019/peter-rabbit-2019-uk-50p-gold-proof-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「2020」<a href="https://www.royalmint.com/collect/archive/2020/peter-rabbit-2020-uk-50p-gold-proof-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a></li>
          <li>The Royal Mint「Peter Rabbit 2019 UK 50p Silver Proof Coin」<a href="https://www.royalmint.com/collect/archive/2019/peter-rabbit-2019-uk-50p-silver-proof-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a>・「Brilliant Uncirculated Coin」<a href="https://www.royalmint.com/collect/archive/2019/peter-rabbit-2019-uk-50p-brilliant-uncirculated-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a></li>
          <li>The Royal Mint「The Tale of Peter Rabbit 2022 UK 1oz Gold Proof Coin」<a href="https://www.royalmint.com/collect/archive/2022/the-tale-of-peter-rabbit-2022-1oz-gold-proof-coin/" target="_blank" rel="noopener noreferrer">royalmint.com</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="peter-rabbit-kinka" relatedSlugs={["queens-beasts-kinka", "sovereign-kaitori", "britannia-kinka", "k22-kaitori", "kinka-kaitori-guide"]} />
      </article>
    </div>
  </>);
}
