import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261201: 「金 ライター 買取」。出典: エス・テー・デュポン公式（jp.st-dupont.com）の製品ページ5件
   （016284・016827 ライン2 イエローゴールド／016424 ライン2 ピンクゴールド／C23009 ル・グラン デュポン イエローゴールド／027708 スリム7 ブラック＆ゴールデン：
   素材・仕上げ・サイズ・重量・価格）、ダンヒル公式（dunhill.com/ja-jp）の製品ページ2件（ゴールド ラインパターン ローラガスライター「真鍮にゴールドプレート」・
   ゴールドプレート ライン ターボライター「主素材：亜鉛合金50%…ゴールド仕上げ10%；外装：真鍮100%」）、
   田中貴金属 RE:TANAKA「お買取りできるもの／できないもの」（危険物＝ライター、品位が特定しづらいもの＝メッキ品等、貴金属以外の価値は評価しない）、
   日本ジュエリー協会「素材等の表示規定」（GP＝金めっき、厚み表示はμm）、徳力本店 物性表（金 19.32g/cm³）。確認日 2026-12-01。
   めっき層の金の量は当サイトの計算（外形の直方体の表面積×仮定の厚み×密度。価格は gold-spot-prices.json・毎朝更新） */
const TITLE = "金のライターは買取できる？デュポン・ダンヒルの公式表記は「真鍮に金仕上げ」— めっきの金の量を計算【毎朝更新】";
const URL = "https://gold-biyori.com/articles/kin-lighter-kaitori/";
const DESC = "金色のライターは金として売れるのかを、エス・テー・デュポンとダンヒルの公式の素材表記（真鍮・ゴールドプレート）と田中貴金属の買取条件（ライターは買取不可）で確認し、めっき層に含まれる金の量を製品の寸法から計算しました。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const _pub = (goldData as Record<string, unknown>).tanaka_published_at as string | null | undefined;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = (() => {
  const m = _pub ? /^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}:\d{2})$/.exec(_pub) : null;
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日 ${m[4]}公表` : `${_py}年${_pm}月${_pd}日取得`;
})();
const yen = (n: number) => Math.round(n).toLocaleString();

/* 公式の製品ページの記載（2026-12-01 確認） */
const PRODUCTS = [
  { brand: "エス・テー・デュポン", name: "ライン2 ダブル ダイヤモンドヘッド ゴールド（016284）", material: "真鍮", finish: "イエローゴールド", size: "縦60×横35×奥行10mm", weight: "115g", price: "272,800円" },
  { brand: "エス・テー・デュポン", name: "ライン2 ヴァーティカルライン イエローゴールド（016827）", material: "真鍮", finish: "イエローゴールド", size: "縦60×横35×奥行10mm", weight: "115g", price: "272,800円" },
  { brand: "エス・テー・デュポン", name: "ライン2 ダイヤモンドヘッド ピンクゴールド（016424）", material: "真鍮", finish: "ピンクゴールド", size: "縦60×横35×奥行10mm", weight: "115g", price: "272,800円" },
  { brand: "エス・テー・デュポン", name: "ル・グラン デュポン イエローゴールド ダイヤモンドヘッド（C23009）", material: "真鍮", finish: "イエローゴールド", size: "縦66×横39×奥行14mm", weight: "188g", price: "311,300円" },
  { brand: "エス・テー・デュポン", name: "スリム 7 ブラック＆ゴールデン（027708）", material: "真鍮", finish: "ラッカー&ゴールデン", size: "縦67×横37×奥行7mm", weight: "45g", price: "41,800円" },
  { brand: "ダンヒル", name: "ゴールド ラインパターン ローラガスライター", material: "真鍮", finish: "ゴールドプレート", size: "6.4×2.4cm", weight: "記載なし", price: "217,800円" },
  { brand: "ダンヒル", name: "ゴールドプレート ライン ターボライター", material: "外装：真鍮100%（主素材：亜鉛合金50%・セラミック20%・スチール10%・ブロンズ10%・ゴールド仕上げ10%）", finish: "ゴールドプレート", size: "5.9×4.5cm", weight: "記載なし", price: "277,200円" },
];

/* 外形を直方体とみなした表面積（cm²）。めっき層の金の質量＝面積×厚み(μm)×1e-4×19.32（徳力本店の物性表の金の密度） */
const DENSITY = 19.32;
const box = (a: number, b: number, c: number) => (2 * (a * b + a * c + b * c)) / 100;
const SHAPES = [
  { name: "デュポン ライン2（60×35×10mm）", area: box(60, 35, 10) },
  { name: "デュポン ル・グラン（66×39×14mm）", area: box(66, 39, 14) },
];
const THICK = [0.1, 0.5, 1, 3];
const goldG = (cm2: number, um: number) => cm2 * um * 1e-4 * DENSITY;
const L2_1UM = goldG(SHAPES[0].area, 1);

const FAQS = [
  { q: "金色のデュポンのライターは金でできていますか？", a: "2026年12月1日に確認したエス・テー・デュポン公式の製品ページでは、イエローゴールド・ピンクゴールド仕上げのライン2、ル・グラン デュポン、スリム7の素材はいずれも「真鍮」と記載されています。金色は仕上げ（表面の加工）で、本体は金ではありません。" },
  { q: "金のライターは金の重さで買い取ってもらえますか？", a: "金めっきのライターは、重さの大部分が真鍮などの金以外の金属のため、金の重さで値段を付けることはできません。田中貴金属の貴金属製品買取（RE:TANAKA）は、ライターを「危険物」、メッキ品を「品位が特定しづらいもの」として、どちらも買い取りできないものに挙げています。" },
  { q: "めっきに含まれる金はどのくらいですか？", a: `めっきの厚みは製品に表示されていないため分かりません。ライン2の外形（60×35×10mm）を直方体とみなし、厚み1μmと仮定すると約${L2_1UM.toFixed(2)}gです（当サイトの計算）。実際の表面積・厚みは製品ごとに異なります。` },
  { q: "K18などの刻印があるライターはどうなりますか？", a: "本体が金でできた製品は、刻印で品位を確認し、ガスタンク・着火部品など金以外の部品を除いた重さで金の値を計算します。ただし田中貴金属はライターを危険物として買い取っていないため、取り扱いのある買取店に、ガスを抜いた状態で相談します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "金のライターの買取", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-01", dateModified: "2026-12-01",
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

export default function KinLighterKaitoriPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-mekki.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-mekki-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">金のライターの買取</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="金色のライターの買取の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">金のライターは買取できるか — 公式の素材表記と、めっきに含まれる金の量</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月1日／素材表記は2026年12月1日に各社公式の製品ページで確認／金の値: {pubLabel}の田中貴金属の公表値（毎朝自動更新）</p>

        <p>金色のライターの多くは、金そのものではなく<strong>真鍮などの本体に金の仕上げ（めっき）をした製品</strong>です。2026年12月1日に確認したエス・テー・デュポンの公式製品ページでは、イエローゴールド仕上げの「ライン2」の素材は<strong>真鍮</strong>・重量115g、ダンヒルの金色のローラガスライターは「<strong>真鍮にゴールドプレート</strong>」と記載されています。めっきに含まれる金は、ライン2の外形で厚み1μmと仮定しても<strong>約{L2_1UM.toFixed(2)}g</strong>（当サイトの計算）で、金の重さで値段を付ける買取の対象にはなりにくい製品です。田中貴金属の貴金属製品買取（RE:TANAKA）は、ライターを「危険物」として買取できないものに挙げています。</p>

        <h2>金色のライターの公式の素材表記</h2>
        <p>現在販売されている金色のライターについて、メーカー公式の製品ページの「素材」「仕上げ」の記載を当サイトで並べました。いずれの製品も、金色は仕上げで、本体の素材は真鍮などの金以外の金属です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>メーカー</th><th>製品</th><th>素材</th><th>仕上げ</th><th>サイズ</th><th>重量</th><th>公式価格（税込）</th></tr></thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.name}><td>{p.brand}</td><td>{p.name}</td><td>{p.material}</td><td>{p.finish}</td><td>{p.size}</td><td>{p.weight}</td><td>{p.price}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: エス・テー・デュポン公式オンラインストア・ダンヒル公式オンラインストアの各製品ページ（2026年12月1日確認）。ダンヒルのサイズは公式の記載のとおりです。価格・仕様は変更される場合があります。</p>
        <p>重量115gのライン2でも、115gは真鍮の本体・着火の部品を含めた重さで、金の重さではありません。金めっきの製品は、日本ジュエリー協会の表示規定では「GP」（金めっき）と表示される素材で、金の買取で使う「重さ×品位×1gの価格」の計算は当てはまりません（<Link href="/articles/k24gp-toha/">24KGP（金めっき）とは</Link>）。</p>

        <h2>めっき層に含まれる金の量（当サイトの計算・毎朝更新）</h2>
        <p>メーカーはめっきの厚みを公表していないため、厚みを仮定して計算しました。デュポンの公式サイズから外形を直方体とみなした表面積に、厚みと金の密度（19.32g/cm³・徳力本店の物性表）を掛けています。24金のめっきと仮定し、金額は田中貴金属の金の店頭買取価格（1g {yen(AU_B)}円・{pubLabel}）で計算した参考値です。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>外形（表面積）</th>{THICK.map((t) => <th key={t}>厚み {t}μm</th>)}</tr></thead>
            <tbody>
              {SHAPES.map((s) => (
                <tr key={s.name}><td>{s.name}<br />約{s.area.toFixed(1)}cm²</td>{THICK.map((t) => <td key={t}>{goldG(s.area, t).toFixed(3)}g<br />約{yen(goldG(s.area, t) * AU_B)}円</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">計算方法（当サイト）: 表面積＝2×（縦×横＋縦×奥行＋横×奥行）。実際の製品は角が丸く、彫刻・ラッカー部分もあるため、表面積は目安です。厚みは仮定の値で、製品の実際の厚みではありません。金額は金の量に1gの価格を掛けた理論上の値で、めっきの金を取り出して売れる金額ではありません。</p>
        <p>仮に厚みが3μmあっても、ル・グラン デュポンの外形で金は1g未満です。めっきの金を分離するには精錬が必要で、店頭の買取でこの金額が支払われるわけではありません。</p>

        <h2>買取店に相談する前に確認すること</h2>
        <ul>
          <li><strong>刻印</strong>: 本体に「K18」「750」などの品位の刻印があるか、「GP」「GF」などのめっき・金張りの表示があるかを確認します。刻印の読み方は<Link href="/articles/kin-jundo-mikata/">金の純度の見方</Link>、めっきの見分け方は<Link href="/articles/kin-mekki-mikata/">金メッキと本物の金の見分け方</Link>をご覧ください。</li>
          <li><strong>地金商の買取条件</strong>: 田中貴金属のRE:TANAKAは、ライターを「危険物」、メッキ品を「品位が特定しづらいもの」として、どちらも買い取りできないものに挙げています。また、デザイン・ブランド・歴史的価値など、貴金属以外の価値は評価しないとしています。</li>
          <li><strong>金めっきのライター</strong>: 金の重さで値段を付ける買取の対象にはなりにくいため、ブランドのライターとして値段を付ける買取店に相談します。メーカー名・品番（デュポンは製品ページに品番の記載があります）・付属品の有無を伝えます。</li>
          <li><strong>本体が金の製品</strong>: 刻印で品位を確認できる場合は、ガスタンク・着火部品など金以外の部品を除いた重さで金の値を計算できます。持ち込む前にガスを抜き、取り扱いの可否を店舗に問い合わせます。壊れた金製品の扱いは<Link href="/articles/kowareta-kin-kaitori/">壊れた金の買取</Link>をご覧ください。</li>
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
          <li>エス・テー・デュポン公式「ライン2 ダブル ダイヤモンドヘッド ゴールド」<a href="https://jp.st-dupont.com/products/ligne-2-lighter-with-yellow-gold-finish-016284" target="_blank" rel="noopener noreferrer">jp.st-dupont.com</a>・「ライン2 ヴァーティカルライン イエローゴールド」<a href="https://jp.st-dupont.com/products/ligne-2-lighter-with-yellow-gold-finish-016827" target="_blank" rel="noopener noreferrer">jp.st-dupont.com</a>・「ライン2 ダイヤモンドヘッド ピンクゴールド」<a href="https://jp.st-dupont.com/products/ligne-2-lighter-with-rose-gold-finish-016424" target="_blank" rel="noopener noreferrer">jp.st-dupont.com</a>・「ル・グラン デュポン イエローゴールド ダイヤモンドヘッド」<a href="https://jp.st-dupont.com/products/le-grand-dupont-cling-yellow-gold-diamond-head-c23009" target="_blank" rel="noopener noreferrer">jp.st-dupont.com</a>・「スリム 7 ブラック＆ゴールデン」<a href="https://jp.st-dupont.com/products/slim-7-black-and-golden-finish-lighter-027708" target="_blank" rel="noopener noreferrer">jp.st-dupont.com</a></li>
          <li>ダンヒル公式「ゴールド ラインパターン ローラガスライター」<a href="https://www.dunhill.com/ja-jp/product/lighters/%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89-%E3%83%A9%E3%82%A4%E3%83%B3%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3-%E3%83%AD%E3%83%BC%E3%83%A9%E3%82%AC%E3%82%B9%E3%83%A9%E3%82%A4%E3%82%BF%E3%83%BC-DU25FRR5112710.html" target="_blank" rel="noopener noreferrer">dunhill.com</a>・「ゴールドプレート ライン ターボライター」<a href="https://www.dunhill.com/ja-jp/product/lighters/%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88-%E3%83%A9%E3%82%A4%E3%83%B3-%E3%82%BF%E3%83%BC%E3%83%9C%E3%83%A9%E3%82%A4%E3%82%BF%E3%83%BC-DU25FRT5114710.html" target="_blank" rel="noopener noreferrer">dunhill.com</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
          <li>日本ジュエリー協会「ジュエリーおよび貴金属製品の素材等の表示規定」<a href="https://jja.ne.jp/lib/rules/pdf/metalguide.pdf" target="_blank" rel="noopener noreferrer">jja.ne.jp</a>・徳力本店「金系の物理特性（参考値）」<a href="https://tokuriki-kanda.co.jp/industrial/pdf/industrial-material-001.pdf" target="_blank" rel="noopener noreferrer">tokuriki-kanda.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月1日。製品の仕様・買取条件は変更される場合があります。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="kin-lighter-kaitori" relatedSlugs={["kin-megane-kaitori", "k24gp-toha", "kin-mekki-mikata", "kowareta-kin-kaitori", "kin-jundo-mikata", "kin-nisemono-mikata"]} />
      </article>
    </div>
  </>);
}
