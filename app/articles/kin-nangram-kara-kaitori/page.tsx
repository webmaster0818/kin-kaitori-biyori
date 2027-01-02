import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20270103（深夜02時の回・GSC 由来）: 「金 買取 数グラム」「金 買取 何グラムから」。出典（2027-01-03 確認）:
   RE:TANAKA「最新のリサイクル価格」（手数料込みの1g価格・買取り例 K18イヤリング2g・銀製品は総重量10g以上）・「お買取りができるもの／できないもの」・「よくあるご質問」、
   田中貴金属「売買価格と別途手数料」（売却は1件あたりの合計重量）、三菱マテリアル GOLDPARK（500g未満の買取手数料）、
   徳力本店「取扱品目・手数料」（買取手数料は同一買取単価1件当たりの総重量）、リファスタ トップのFAQ・よくある質問、おたからや「よくあるご質問」。
   RE:TANAKA の1g価格は gold-spot-prices.json の retanaka_au_recycle_per_g（毎朝更新・取れない日は null → 表を出さない） */
const SLUG = "kin-nangram-kara-kaitori";
const URL = `https://gold-biyori.com/articles/${SLUG}/`;
const TITLE = "金の買取は何グラムから？数グラムでも売れる条件と1g・3g・5gの受取額【毎朝更新】";
const DESC = "金の買取が何グラムからできるかを、田中貴金属・リファスタ・おたからやの公式情報で整理しました。1g・2g・3g・5gの受取額の目安（毎朝更新）と、小さい金地金にかかる買取手数料の3社比較も掲載しています。";

const AU_B = goldData.tanaka_official.au_buyback_per_g as number;
const RT = (goldData as unknown as { retanaka_au_recycle_per_g: Record<string, number> | null }).retanaka_au_recycle_per_g;
const ja = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return `${y}年${m}月${dd}日`; };
const priceDateJa = ja(goldData.date);
const RT_PUB = (goldData as unknown as { retanaka_published_at?: string | null }).retanaka_published_at;
const rtPubJa = RT_PUB ? `${ja(RT_PUB.split(" ")[0])} ${RT_PUB.split(" ")[1]}発表` : priceDateJa;
const yen = (n: number) => Math.round(n).toLocaleString();

const GRAMS = [0.5, 1, 2, 3, 5];
const KARATS: [string, string][] = [["k24", "K24"], ["k18", "K18"], ["k14", "K14"], ["k10", "K10"]];

/* 小さい金地金を売るときの買取手数料（税込・2027-01-03 確認）。null は公式の表に区分の記載なし */
const FEES: { g: number; tanaka: number | null; mmc: number | null; tokuriki: number | null }[] = [
  { g: 5, tanaka: 2200, mmc: 6600, tokuriki: 1650 },
  { g: 10, tanaka: 2200, mmc: 6600, tokuriki: 3300 },
  { g: 20, tanaka: 4400, mmc: 6600, tokuriki: 3300 },
  { g: 50, tanaka: 8800, mmc: 6600, tokuriki: 5500 },
];
const pct = (fee: number, g: number) => ((fee / (AU_B * g)) * 100).toFixed(1);
const cell = (fee: number | null, g: number) => (fee === null ? "—" : `${fee.toLocaleString()}円（${pct(fee, g)}%）`);

const FAQS = [
  { q: "金の買取は何グラムからできますか？", a: "RE:TANAKA（田中貴金属）の公式ページには、金製品の最低重量の記載は見当たらず、2gのK18イヤリングの買取り例が載っています。リファスタは「指輪1点など、少量から」、おたからやは「少量の金でも」買い取ると案内しています（2027年1月3日確認）。" },
  { q: "片方だけのピアスや、切れたチェーンでも売れますか？", a: "リファスタは、片耳だけのピアス、切れたネックレスチェーン、壊れた貴金属ジュエリーを買取の対象としています。RE:TANAKAも貴金属ジュエリーの切れ端を買取できるものに挙げています。" },
  { q: "数グラムだと手数料で損をしますか？", a: "売る物によって異なります。RE:TANAKAの金製品（ジュエリーなど）は手数料込みの1g価格で計算され、リファスタも買取手数料はかからないとしています。一方、5gや10gの金地金（インゴット）を地金商で売る場合は、1件ごとの手数料が差し引かれます。" },
  { q: "少量の金は、まとめて売るほうがよいですか？", a: "金地金は、会社と重さによります。田中貴金属では5gの地金2本を1件にまとめると手数料は2,200円で、2件に分けた場合の半分です。徳力本店では、同じ2本をまとめても分けても合計3,300円です。手数料が別にかからない金製品は、まとめても1gあたりの計算は変わりません。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "金の買取は何グラムから", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2027-01-03", dateModified: "2027-01-03",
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

export default function KinNangramKaraKaitoriPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-gram-keisan.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-gram-keisan-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">金の買取は何グラムから</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="少量の金の買取の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="article-content">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">金の買取は何グラムから？ — 数グラムで売れる条件と受取額の目安</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2027年1月3日／買取条件・手数料は2027年1月3日に各社公式で確認／金の値: {rtPubJa}（毎朝自動更新）</p>

        <p>金のアクセサリーは、<strong>指輪1点や片耳だけのピアスなど、数グラムでも買取の対象</strong>になります。田中貴金属のRE:TANAKAは、公式の買取り例に2gのK18イヤリングを載せています。{RT && <>{rtPubJa}の価格（K18 1g {yen(RT.k18)}円・手数料込み）では、1gで{yen(RT.k18)}円、3gで{yen(RT.k18 * 3)}円です。</>}一方、5gや10gの<strong>金地金（インゴット）は1件ごとに手数料</strong>がかかり、軽いほど受取額に占める割合が大きくなります。</p>

        <h2>少量の金の買取について、公式の記載</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>会社</th><th>少量の扱い</th><th>手数料（金製品）</th><th>対象外のもの・条件</th></tr></thead>
            <tbody>
              <tr><td>RE:TANAKA（田中貴金属）</td><td>金製品の最低重量の記載は見当たらない。買取り例にK18イヤリング2g</td><td>1g価格に含まれ、別途なし</td><td>K9未満、金歯、粉末状・粒状、メッキ品など</td></tr>
              <tr><td>リファスタ</td><td>切れたチェーンや指輪1点など、少量から</td><td>買取手数料なし（重さ×単価）</td><td>出張買取は原則、事前査定額100万円以上</td></tr>
              <tr><td>おたからや</td><td>少量の金でも査定・買取すると案内</td><td>出張料・査定料・買取手数料は無料</td><td>1gあたりの計算方法は店舗で確認</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 各社公式サイト（2027年1月3日確認）。銀は条件が異なり、RE:TANAKAの銀製品は1件あたりの総重量10g以上が対象です。</p>
        <p>数グラムの場合、宅配の送料や交通費も受取額に響きます。キャンセル時の返送料や振込手数料の負担は会社ごとに違うため、<Link href="/articles/kin-kaitori-tesuryo-hikaku/">金買取の手数料比較</Link>もあわせてご確認ください。</p>

        {RT && (<>
        <h2>0.5g〜5gの受取額の目安（RE:TANAKAの価格で計算・毎朝更新）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>金の部分の重さ</th>{KARATS.map(([k, label]) => (<th key={k}>{label}</th>))}</tr></thead>
            <tbody>
              {GRAMS.map((g) => (
                <tr key={g}><td>{g}g</td>{KARATS.map(([k]) => (<td key={k}>{yen(RT[k] * g)}円</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: RE:TANAKAの金製品リサイクル価格（{rtPubJa}・税込・手数料込み）×重さ。1gあたり K24 {yen(RT.k24)}円／K18 {yen(RT.k18)}円／K14 {yen(RT.k14)}円／K10 {yen(RT.k10)}円です。宝石や留め具など、金以外の部分の重さは含めません。実際の金額は、店頭での計量・鑑定と受付時点の価格で決まります。</p>
        <p>K18の場合、重さが0.1g違うと約{yen(RT.k18 * 0.1)}円の差になります。数グラムの品は計量の影響が相対的に大きいため、査定の前に0.1g単位のはかりで量っておくと、提示された重さと見比べられます（<Link href="/articles/kin-omosa-hakarikata/">金の重さの量り方</Link>）。5gを超える重さは<Link href="/kin-kaitori-keisanki/">グラム計算機</Link>で計算できます。</p>
        </>)}

        <h2>5g・10gの金地金は手数料に注意（3社の買取手数料）</h2>
        <p>アクセサリーと違い、500g未満の金地金を地金商で売ると、地金の代金から手数料が差し引かれます。かっこ内は、田中貴金属の店頭買取価格（{priceDateJa}時点の掲載値・1g {yen(AU_B)}円）で計算した地金代金に対する割合です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>地金の重さ</th><th>田中貴金属</th><th>三菱マテリアル</th><th>徳力本店</th></tr></thead>
            <tbody>
              {FEES.map((f) => (
                <tr key={f.g}><td>{f.g}g</td><td>{cell(f.tanaka, f.g)}</td><td>{cell(f.mmc, f.g)}</td><td>{cell(f.tokuriki, f.g)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 各社公式の手数料（税込・2027年1月3日確認）。割合は当サイトの計算で、3社とも同じ1g価格とみなしています。実際の買取価格は会社ごとに異なり、他社製の地金は価格や条件が変わる場合があります。</p>
        <ul>
          <li><strong>1gの地金</strong>: 徳力本店は、自社の1gカードの買取手数料を0円としています。田中貴金属の手数料表では、20g未満は一律2,200円です。</li>
          <li><strong>まとめて売る</strong>: 田中貴金属は1件あたりの合計重量で手数料が決まります。5gの地金2本を2件に分けて売ると2,200円が2回で4,400円、1件にまとめて10gとして売ると2,200円です。</li>
          <li><strong>逆の例</strong>: 徳力本店は10g未満が1,650円、10g以上50g未満が3,300円のため、5gを2本まとめても、2回に分けても、手数料の合計は同じ3,300円です。</li>
        </ul>
        <p>地金の大きさごとの購入時の手数料は<Link href="/articles/ingot-toha/">インゴットとは</Link>に掲載しています。</p>

        <h2>数グラムの金を売る前の確認事項</h2>
        <ul>
          <li><strong>刻印</strong>: K18とK10では、同じ重さでも値段が約2倍違います。「GP」「GF」は金めっき・金張りの表示です（<Link href="/articles/kin-jundo-mikata/">金の純度の見方</Link>）。</li>
          <li><strong>石や部品</strong>: RE:TANAKAは、石などの付属品を買取の対象とせず、貴金属部分の重さだけで計算します。石の付いた指輪は、全体の重さより金の重さが軽くなります。</li>
          <li><strong>壊れた品</strong>: 切れたチェーンや片方だけのピアスは捨てずに、ほかの品と一緒に査定に出せます（<Link href="/articles/kowareta-kin-kaitori/">壊れた金の買取</Link>）。</li>
          <li><strong>店頭での手続き</strong>: {TANAKA_MEMBER_TEXT}</li>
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
          <li>RE:TANAKA「最新のリサイクル価格」<a href="https://gold.tanaka.co.jp/retanaka/price/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「よくあるご質問」<a href="https://gold.tanaka.co.jp/retanaka/question/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>田中貴金属工業「売買価格と別途手数料」<a href="https://gold.tanaka.co.jp/inquire/buying/charge02.html" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>三菱マテリアル GOLDPARK（金地金の買取手数料）<a href="https://gold.mmc.co.jp/" target="_blank" rel="noopener noreferrer">gold.mmc.co.jp</a></li>
          <li>徳力本店「取扱品目・手数料」<a href="https://www.tokuriki-kanda.co.jp/goldetc/item/" target="_blank" rel="noopener noreferrer">tokuriki-kanda.co.jp</a></li>
          <li>リファスタ トップページのよくある質問<a href="https://kinkaimasu.jp/" target="_blank" rel="noopener noreferrer">kinkaimasu.jp</a>・「よくある質問」<a href="https://kinkaimasu.jp/faq/" target="_blank" rel="noopener noreferrer">kinkaimasu.jp</a></li>
          <li>おたからや「よくあるご質問」<a href="https://www.otakaraya.jp/faq/" target="_blank" rel="noopener noreferrer">otakaraya.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2027年1月3日。買取条件・手数料は変更される場合があります。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug={SLUG} relatedSlugs={["kin-gram-keisan", "kin-omosa-hakarikata", "kowareta-kin-kaitori", "k18-kaitori", "kin-kaitori-tesuryo-hikaku", "ingot-toha"]} />
      </article>
    </div>
  </>);
}
