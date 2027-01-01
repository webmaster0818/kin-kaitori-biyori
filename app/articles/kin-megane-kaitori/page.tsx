import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261209（深夜04時の回）: 「18金 メガネフレーム 買取」。出典（2026-12-09 確認）:
   田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」（品位が特定しづらいもの＝時計・ベルト・メガネ枠…メッキ品等／
   ※3 時計・メガネは付属品が除かれた貴金属部分のみの状態で品種・品位が特定できれば買取できる場合がある）、
   なんぼや「金眼鏡(メガネ)買取」の買取参考価格（更新日 2026-12-08）・「金縁メガネは売れる？」（2026-12-07・刻印の位置、GP/GF、分解査定と概算査定）、
   日本ジュエリー協会「素材等の表示規定」（GP＝めっき／GF＝金合金の質量比1/20以上）。
   1gあたりの換算・重さ別の金の値は当サイトの計算（価格は gold-spot-prices.json・毎朝更新） */
const SLUG = "kin-megane-kaitori";
const URL = `https://gold-biyori.com/articles/${SLUG}/`;
const TITLE = "18金のメガネフレームは買取できる？刻印の位置・GPとGFの違い・重さ別の金の値【毎朝更新】";
const DESC = "18金（K18）のメガネフレームの買取について、刻印の位置、GP（めっき）・GF（金張り）との違い、田中貴金属の買取条件（付属品を除いた貴金属部分のみ）を公式情報で整理し、重さ別の金の値を毎朝計算しています。";

const P = goldData.purity_buyback_estimate_per_g;
const K18 = P.k18 as number;
const K14 = P.k14 as number;
const AU_B = goldData.tanaka_official.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* なんぼや「金眼鏡(メガネ)買取」の買取参考価格（更新日 2026-12-08・税込・2026-12-09 取得） */
const NANBOYA = [
  { item: "18金(K18) 金縁メガネ 30.1g", material: "K18", price: 475740 },
  { item: "ロトス 750 メガネ", material: "750（18金）", price: 203500 },
  { item: "ピアジェ 750 メガネ", material: "750（18金）", price: 187000 },
  { item: "ショーメ 750 メガネ", material: "750（18金）", price: 155100 },
  { item: "イヴサンローラン 18K メガネ", material: "18K", price: 124800 },
  { item: "ダンヒル K14WG メガネ", material: "K14ホワイトゴールド", price: 81400 },
  { item: "カルティエ ウッドテンプル GP×ウッド メガネ", material: "GP（金めっき）×木", price: 159500 },
  { item: "カルティエ GP メガネ", material: "GP（金めっき）", price: 20900 },
  { item: "カルティエ GP×プラスチック メガネ", material: "GP（金めっき）×樹脂", price: 18700 },
];
/* 30.1g の1gあたり（当サイトの計算）と、同じ 12/8 の田中貴金属 金の店頭買取価格（21,216円）×0.75 との比較 */
const NB_PER_G = 475740 / 30.1;
const TANAKA_1208_K18 = 21216 * 0.75;

const WEIGHTS = [10, 15, 20, 25, 30];

const FAQS = [
  { q: "18金のメガネフレームはどこに刻印がありますか？", a: "なんぼやの公式の解説では、刻印はフレームの内側や鼻当て（ブリッジ）の部分に刻まれるのが一般的とされています。「K18」「18K」「750」は18金、「K14」「585」は14金を示します。長く使ったフレームは刻印が薄れていることがあります。" },
  { q: "「K18GP」「GF」と刻印されたフレームは18金ですか？", a: "18金ではありません。日本ジュエリー協会の表示規定では、GPは金めっき、GF（金張り）は張り合わせた金合金の質量比が20分の1以上の素材です。金の量はK18のフレームより大幅に少なく、金の重さで値段を付ける計算は当てはまりません。" },
  { q: "レンズや鼻パッドが付いたままでも売れますか？", a: "田中貴金属のRE:TANAKAは、メガネ枠を「品位が特定しづらいもの」として買取できないものに挙げ、付属品を除いた貴金属部分のみの状態で品種・品位が特定できれば買取できる場合がある、としています。なんぼやは、分解して金として査定する方法と、金以外のパーツを除いた金額をおおよそで出す概算査定の2通りを案内しています。" },
  { q: "ブランドの金縁メガネは金の値より高く売れますか？", a: "なんぼやの買取参考価格（2026年12月8日更新）では、カルティエのGP（金めっき）×ウッドのメガネが159,500円で、金めっきでもブランド品として値段が付いています。金の重さで値段を付ける地金商（RE:TANAKA など）はブランドの価値を評価しないため、ブランドのフレームはブランド品として査定する買取店にも相談します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "18金のメガネフレームの買取", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-09", dateModified: "2026-12-29",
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

export default function KinMeganeKaitoriPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-brand-c.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-brand-c-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">18金のメガネフレームの買取</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="18金のメガネフレームの買取の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">18金のメガネフレームの買取 — 刻印・GPとGFの違い・重さ別の金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月9日／更新: 2026年12月29日／買取条件・参考価格は2026年12月9日に各社公式で確認／金の値: {priceDateJa}の当サイト参考値（毎朝自動更新）</p>

        <p>「K18」「18K」「750」の刻印がある金縁メガネは、レンズがなくても、フレームが曲がっていても、<strong>金として重さと品位で値段が付く</strong>製品です。今日（{priceDateJa}）の当サイトのK18参考値は<strong>1g {yen(K18)}円</strong>で、金の部分が20gなら約{yen(K18 * 20)}円です。一方で、「K18GP」「GF」の刻印はめっき・金張りを示し、18金のフレームではありません。田中貴金属のRE:TANAKAは、メガネ枠を「品位が特定しづらいもの」に挙げ、<strong>付属品を除いた貴金属部分のみの状態</strong>で品位が特定できれば買取できる場合がある、としています。</p>

        <h2>刻印で分かること（18金・14金・GP・GF）</h2>
        <p>なんぼやの公式の解説では、金縁メガネには18金や14金が多く使われ、刻印はフレームの内側や鼻当て（ブリッジ）の部分にあるのが一般的とされています。刻印の意味は、日本ジュエリー協会の表示規定にもとづき次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>刻印の例</th><th>意味</th><th>金の重さでの値付け</th></tr></thead>
            <tbody>
              <tr><td>K18・18K・750</td><td>18金（金の含有率75%）</td><td>対象（金以外の部品を除いた重さ×K18の1g価格）</td></tr>
              <tr><td>K14・14K・585</td><td>14金（金の含有率58.5%）</td><td>対象（K14の1g価格で計算）</td></tr>
              <tr><td>K18GP・GP</td><td>金めっき（表面だけが金の膜）</td><td>対象外（金はμm単位の膜のみ）</td></tr>
              <tr><td>GF・1/20 K14GF など</td><td>金張り（金合金の板を張り合わせた素材。金合金の質量比が1/20以上）</td><td>金の重さでの計算は当てはまらない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」、なんぼや「金縁メガネは売れる？買い取れるフレームの見分け方」（2026年12月7日付）。めっき・金張りの違いは<Link href="/articles/k24gp-toha/">24KGP（金めっき）とは</Link>で詳しくご説明しています。</p>
        <p>なんぼやの解説は、GP・GFの表記があるフレームも買取対象としています。ただし、金の重さで値段を付ける計算ではなく、金めっき・金張りの製品やブランド品としての査定になります。仮に20gの「1/20 K14GF」のフレームなら、表示規定上の金合金は1g以上で、含まれる金は約0.6g以上という計算です（当サイトの計算・K14の含有率58.5%）。</p>

        <h2>重さ別のK18・K14フレームの金の値（当サイトの計算・毎朝更新）</h2>
        <p>メガネのフレームには、ネジ・蝶番・鼻パッド・テンプルの先の樹脂など、金以外の部品が付いています。下の表の重さは<strong>金の部分だけの重さ</strong>として、当サイトの品位別参考値（{priceDateJa}・K18 1g {yen(K18)}円・K14 1g {yen(K14)}円）で計算しました。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>金の部分の重さ</th><th>K18（18金）</th><th>K14（14金）</th></tr></thead>
            <tbody>
              {WEIGHTS.map((w) => (
                <tr key={w}><td>{w}g</td><td>約{yen(K18 * w)}円</td><td>約{yen(K14 * w)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: 重さ×品位別参考値。品位別参考値は田中貴金属の金の店頭買取価格（{priceDateJa}・1g {yen(AU_B)}円）×品位×0.96で算出した目安です。実際の査定額は、買取店の価格設定・手数料・金以外の部品の重さの見積もり方によって変わります。</p>

        <h2>なんぼやの買取参考価格（2026年12月8日更新）</h2>
        <p>なんぼやは「金眼鏡（メガネ）買取」のページで、メガネの買取参考価格を公表しています。2026年12月9日に確認した掲載品は次のとおりです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>掲載品</th><th>素材（掲載名から）</th><th>参考価格（税込）</th></tr></thead>
            <tbody>
              {NANBOYA.map((n) => (
                <tr key={n.item}><td>{n.item}</td><td>{n.material}</td><td>{n.price.toLocaleString()}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: なんぼや「金眼鏡(メガネ)買取」の買取参考価格（更新日 2026年12月8日）。参考価格で、実際の買取価格を保証するものではないと記載されています。重さの記載があるのは「18金(K18) 金縁メガネ 30.1g」のみです。</p>
        <ul>
          <li>重さが記載された「18金(K18) 金縁メガネ 30.1g」の475,740円は、1gあたり<strong>約{yen(NB_PER_G)}円</strong>です（当サイトの計算）。同じ12月8日の田中貴金属の金の店頭買取価格（1g 21,216円）に18金の含有率0.75を掛けた値（約{yen(TANAKA_1208_K18)}円）に近い水準です。</li>
          <li>カルティエのGP（金めっき）×ウッドのメガネは159,500円で、GPのみのカルティエ（20,900円）の約7.6倍です。金めっきのフレームでも、ブランド・素材の組み合わせで値段が大きく変わることが分かります。</li>
          <li>ピアジェ・ショーメ・ロトスなどの750（18金）のフレームは重さの記載がないため、金の値とブランドの評価の内訳は分かりません。</li>
        </ul>

        <h2>売る前に確認すること</h2>
        <ul>
          <li><strong>刻印</strong>: フレームの内側・鼻当て付近で「K18」「750」などを確認します。なんぼやの解説は、長く使ったフレームは刻印が薄れたり消えたりしている場合があるとして、気になる場合は査定に出すことを勧めています（<Link href="/articles/kin-jundo-mikata/">金の純度の見方</Link>）。</li>
          <li><strong>分解するかどうか</strong>: なんぼやは、金として査定する一般的な方法として分解査定を挙げ、一度分解すると店舗では組み立て直せないと注意しています。複数社で比べたい場合は、金以外のパーツを除いた額をおおよそで出す概算査定を案内しています。</li>
          <li><strong>地金商の条件</strong>: 田中貴金属のRE:TANAKAは、メガネは付属品を除いた貴金属部分のみの状態で品種・品位が特定できれば買取できる場合がある、としています。デザイン・ブランドなど貴金属以外の価値は評価しないとしています。{TANAKA_MEMBER_TEXT}</li>
          <li><strong>ブランドのフレーム</strong>: カルティエ・ピアジェなどは、金の値に加えてブランド品として値段が付くことがあります。金の重さで値段を付ける店と、ブランド品として査定する店の両方で見積もりを取ると比べられます（<Link href="/articles/kowareta-kin-kaitori/">壊れた金の買取</Link>・<Link href="/articles/k18-kaitori/">K18の買取相場</Link>）。</li>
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
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>なんぼや「金眼鏡(メガネ)買取」<a href="https://nanboya.com/gold-kaitori/gold-glasses/" target="_blank" rel="noopener noreferrer">nanboya.com</a>・「金縁メガネは売れる？買い取れるフレームの見分け方」<a href="https://nanboya.com/gold-kaitori/post/selling-gold-glasses-frames/" target="_blank" rel="noopener noreferrer">nanboya.com</a></li>
          <li>日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」<a href="https://jja.ne.jp/lib/rules/pdf/metalguide.pdf" target="_blank" rel="noopener noreferrer">jja.ne.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月9日。買取条件・参考価格は変更される場合があります。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug={SLUG} relatedSlugs={["k18-kaitori", "k14-kaitori", "kowareta-kin-kaitori", "k24gp-toha", "kin-lighter-kaitori", "kin-jundo-mikata"]} />
      </article>
    </div>
  </>);
}
