import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261209（深夜02時の回）: 「銀メッキ 見分け方」。表示記号は日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」2026年度改訂版
   （4. 銀の表示法・12. めっきの表示・13. 張りの表示）、銀の密度は田中貴金属「貴金属元素データ Ag」、買取の扱いは田中貴金属 RE:TANAKA
   「お買取りができるもの／できないもの」「銀製品の買取対象範囲の見直し」（いずれも 2026-12-09 確認）。
   めっき層の銀の量と値は当サイトの計算（面積×厚み×密度×田中の銀の店頭買取価格）。価格は日次の gold-spot-prices.json から毎朝再計算する */
const TITLE = "銀メッキの見分け方 — 刻印（SV925・AGP）の読み方と、めっきに含まれる銀の量・買取の扱い";
const URL = "https://gold-biyori.com/articles/gin-mekki-mikata/";
const DESC = "銀メッキと銀製品（シルバー）の見分け方を、日本ジュエリー協会の表示規定の刻印で整理しました。銀めっきの記号「AGP」、銀の品位表示（SV925・Silver925など）、めっき層に含まれる銀の量と今日の値の計算、田中貴金属（RE:TANAKA）での買取の扱いを掲載しています。";

const AG_B = goldData.tanaka_official.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;
const yen = (n: number) => n.toLocaleString("ja-JP", { maximumFractionDigits: 2 });

/* 銀の密度 10.50 g/cm³（田中貴金属 貴金属元素データ Ag・293K）。めっき層の銀の質量＝面積(cm²)×厚み(μm)×1e-4×10.50 */
const DENSITY = 10.5;
const AREAS = [5, 10, 30];
const THICK = [0.5, 1, 3, 10];
const agG = (cm2: number, um: number) => cm2 * um * 1e-4 * DENSITY;

const MARKS = [
  { mark: "SV925・Ag925・Silver925・SILVER925・925", mean: "銀の品位925‰（銀製品）", note: "925は元素記号を省略した表示として認められています。品位925の銀合金は「Sterling」「Sterling Silver」とも表示できます" },
  { mark: "SV・Silver・SILVER（数字なし）", mean: "銀の品位925‰以上", note: "数字を併記せずに用いる場合は、925‰以上の純度でなければならないと定められています" },
  { mark: "SV958・SV900・SV835 など", mean: "銀の品位958‰・900‰・835‰", note: "ブリタニアシルバー（958）・コインシルバー（900）・ダッチシルバー（835）の表示例です" },
  { mark: "AGP", mean: "銀めっき", note: "めっきの表示は最表面の皮膜金属を表します。土台が貴金属の場合は、貴金属表示に続けてめっき記号を表示することが望ましいとされています" },
  { mark: "AGIP", mean: "銀イオンプレーティング", note: "めっき記号の「P」を「IP」に置き換えて表示します" },
  { mark: "Ag950 GP", mean: "銀950‰の地金に金めっき", note: "土台は銀製品です。金色でも、品位は銀として扱われます" },
];

const FAQS = [
  { q: "銀メッキはどの刻印で見分けますか？", a: "日本ジュエリー協会の表示規定では、銀めっきの表示記号は「AGP」、銀イオンプレーティングは「AGIP」です。一方、銀製品は「SV925」「Ag925」「Silver925」「925」などの品位で表示されます。刻印は製品によって省略されることもあるため、刻印がない場合は買取店で査定を受けて判断します。" },
  { q: "「SILVER」とだけ刻印されていれば銀製品ですか？", a: "表示規定では、SV・Silver・SILVERを品位の数字なしで用いる場合は、925‰以上の純度でなければならないと定められています。ただし、刻印は規定どおりに打たれているとは限らないため、高額な取引の前には買取店での確認をおすすめします。" },
  { q: "銀メッキの製品は買い取ってもらえますか？", a: "田中貴金属の貴金属製品買取（RE:TANAKA）は、「品位が特定しづらいもの」の例としてメッキ品を挙げ、お買取りできないものとしています（2026年12月9日確認）。めっき層に含まれる銀はごく少量で、当サイトの計算では10cm²・厚さ1μmで約0.01gです。" },
  { q: "金色のアクセサリーに「Ag950 GP」とあるのは何ですか？", a: "銀950‰の地金に金めっきを施した製品を表します。表示規定の例として掲載されている表示で、土台は銀製品です。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "銀メッキの見分け方", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-09", dateModified: goldData.date,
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

export default function GinMekkiMikataPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-platinum.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-platinum-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">銀メッキの見分け方</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="銀メッキの見分け方の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">銀メッキの見分け方 — 刻印の読み方と、めっきに含まれる銀の量</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月9日／確認日: 2026年12月9日／価格: {priceDateJa}（毎朝自動更新）</p>

        <p>銀メッキと銀製品は、まず<strong>刻印</strong>で見分けます。日本ジュエリー協会の表示規定では、銀めっきの表示記号は<strong>「AGP」</strong>（銀イオンプレーティングは「AGIP」）で、銀製品は<strong>「SV925」「Ag925」「Silver925」</strong>のように品位を併記して表示します。めっき層に含まれる銀はごく少量で、当サイトの計算では10cm²・厚さ1μmのめっきに含まれる銀は約{agG(10, 1).toFixed(4)}g、{priceDateJa}の田中貴金属の銀の店頭買取価格（1g {yen(AG_B)}円）で約{yen(agG(10, 1) * AG_B)}円分です。</p>

        <h2>刻印の読み方（日本ジュエリー協会の表示規定）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>刻印・表示</th><th>意味</th><th>補足</th></tr></thead>
            <tbody>
              {MARKS.map((m) => (
                <tr key={m.mark}><td>{m.mark}</td><td>{m.mean}</td><td>{m.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」2026年度改訂版（4. 銀の表示法、12. めっきの表示）。</p>
        <p>同じ規定では、めっきの表示をしない場合でも、めっきの色によって地金の色を誤認させる表示をしてはならないとされています。めっき仕上げの製品を説明するときは「めっき仕上げ」「めっき加工」「コーティング」と表現し、最表面のめっきの種類を示すことになっています。</p>

        <h2>めっき層に含まれる銀の量と値（当サイトの計算）</h2>
        <p>めっき層の銀の重さは「面積×厚み×銀の密度（10.50g/cm³）」で計算できます。めっきの面積と厚みごとの銀の重さと、{priceDateJa}の田中貴金属の銀の店頭買取価格（1g {yen(AG_B)}円・税込）で換算した値は次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>厚み＼面積</th>{AREAS.map((a) => <th key={a}>{a}cm²</th>)}</tr></thead>
            <tbody>
              {THICK.map((t) => (
                <tr key={t}><td>{t}μm</td>{AREAS.map((a) => <td key={a}>{agG(a, t).toFixed(4)}g（約{yen(agG(a, t) * AG_B)}円）</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">銀の密度: 田中貴金属「貴金属元素データ Ag」（293K）。価格: 田中貴金属工業の銀の店頭買取価格（毎朝更新）。めっきの厚みは製品の表示（例: GP 3μm のように記号の後に最小の厚みを付す）がある場合のみ分かります。</p>
        <p>たとえば厚さ{THICK[3]}μmのめっきが{AREAS[2]}cm²にかかっていても、含まれる銀は約{agG(AREAS[2], THICK[3]).toFixed(2)}gです。めっき品は表面の膜だけが銀で、製品の重さの大部分は土台の金属です。</p>

        <h2>買取での扱い</h2>
        <ul>
          <li>田中貴金属の貴金属製品買取（RE:TANAKA）は、「品位が特定しづらいもの」として時計・ベルト・メガネ枠・金歯などとともに<strong>メッキ品</strong>を挙げ、お買取りできないものとしています。</li>
          <li>RE:TANAKA の銀製品の買取対象は、2021年4月1日から、メダル・コイン、大判・小判、盃のうち、銀の含有を表す刻印または品位刻印があるもの（Ag800以上）に見直されています（田中貴金属の製品などを除く）。</li>
          <li>銀製品の品位がAg800未満のものは、RE:TANAKA ではお買取りできない品位とされています。</li>
        </ul>
        <p>買取店によって銀製品の取り扱いは異なります。銀製品の1gあたりの相場は<Link href="/articles/silver-kaitori/">シルバー（銀・SV925）の買取相場</Link>、金めっきの表示（GP・GF・RG）は<Link href="/articles/k24gp-toha/">24KGP（K24GP）とは</Link>、金めっきと本物の金の見分け方は<Link href="/articles/kin-mekki-mikata/">金メッキの見分け方</Link>、プラチナと銀の違いは<Link href="/articles/platinum-silver-chigai/">プラチナとシルバーの違い</Link>でご説明しています。</p>

        <h2>刻印がない・読めないとき</h2>
        <p>刻印は小さく、摩耗して読めないことや、もともと打たれていないこともあります。RE:TANAKA は「お買取りの可否は、実際にお品物を拝見したうえで判断します」と案内しています。刻印で判断できない場合は、ご自身で削ったり薬品を使ったりせず、買取店で査定を受けることをおすすめします。</p>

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
          <li>日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」2026年度改訂版 <a href="https://jja.ne.jp/lib/rules/pdf/metalguide.pdf" target="_blank" rel="noopener noreferrer">jja.ne.jp</a></li>
          <li>田中貴金属「貴金属元素データ Ag」<a href="https://tanaka-preciousmetals.com/jp/guide/element/ag.html" target="_blank" rel="noopener noreferrer">tanaka-preciousmetals.com</a></li>
          <li>田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「銀製品の買取対象範囲の見直しについて」<a href="https://gold.tanaka.co.jp/retanaka/service/notice.html" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「本日の地金価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月9日。価格は変動します。</p>

        <RelatedArticles currentSlug="gin-mekki-mikata" relatedSlugs={["silver-kaitori", "k24gp-toha", "kin-mekki-mikata", "platinum-silver-chigai", "kin-nisemono-mikata", "gin-kaitori"]} />
      </article>
    </div>
  </>);
}
