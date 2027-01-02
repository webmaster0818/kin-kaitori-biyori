import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { GoldSpotPriceCard } from "@/components/GoldSpotPriceCard";
import { WeightPriceTable } from "@/components/WeightPriceTable";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldSimulator } from "@/components/GoldSimulator";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import { TodayPriceAnswer } from "@/components/TodayPriceAnswer";
import ServiceCapture from "@/components/ServiceCapture";

/* 重量×金額の例: 日次の純度換算値から毎朝再計算（田中貴金属の公表値ベース） */
const _GP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const GP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const _gy = (n: number) => Math.round(n).toLocaleString();
const _gm = (n: number) => Math.round(n / 10000).toLocaleString();


function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "金ネックレス買取ガイド", item: "https://gold-biyori.com/articles/kin-necklace-kaitori/" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "金のネックレスの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "金の買取相場は毎日変動します。最新の目安は本ページ冒頭の「本日の買取相場」カードと重量別早見表（毎日自動更新）でご確認ください。10gのK18ネックレスなら約" + _gm(_GP.k18 * 10) + "万円前後（" + GP_DATE + "時点の目安）です。" } },
      { "@type": "Question", name: "切れたネックレスでも買取できますか？", acceptedAnswer: { "@type": "Answer", text: "はい、チェーンが切れたネックレスでも問題なく買取できます。金の買取は素材の重量と純度がベースなので、破損していても金としての価値は変わりません。" } },
      { "@type": "Question", name: "金のネックレスの重さの目安は？", acceptedAnswer: { "@type": "Answer", text: "K18ネックレスの一般的な重量は、細いチェーンで2〜5g、標準的なチェーンで5〜10g、太めのチェーンで10〜20g、喜平ネックレスで20〜100g程度です。" } },
      { "@type": "Question", name: "喜平ネックレスは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、喜平ネックレスは金の含有量（重量）が多いため、高額買取が期待できます。50gのK18六面ダブル喜平なら約" + _gm(_GP.k18 * 50) + "万円前後（" + GP_DATE + "時点の目安）です。喜平はデザイン性も評価されやすいチェーンです。" } },
      { "@type": "Question", name: "ペンダントトップの宝石も評価してもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、ペンダントトップにダイヤモンドや宝石がセットされている場合は、金の素材価値に加えて宝石の価値も評価されます。鑑定書がある場合は必ず持参することをおすすめします。" } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

function ArticleSchema() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "金ネックレスの買取相場はいくら？純度・重さ別の今日の価格と高く売るコツ",
    datePublished: "2026-04-13",
    dateModified: "2026-06-11",
    author: { "@type": "Organization", name: "金買取びより" },
    publisher: { "@type": "Organization", name: "金買取びより", url: "https://gold-biyori.com" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />;
}

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "金ネックレスの買取相場はいくら？純度・重さ別の今日の価格と高く売るコツ",
  description:
    "金ネックレスの最新買取相場をK24・K18・K14の純度別・重量別に掲載。喜平ネックレスの買取価格、チェーン切れでも売れる理由、ブランドネックレスの査定ポイント、高く売るコツとおすすめ買取業者4社を解説します。",
  alternates: { canonical: "https://gold-biyori.com/articles/kin-necklace-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">金ネックレスの無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">ネックレスの買取価格は業者によって差があります。複数社の査定額を比較することをおすすめします。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function KinNecklaceKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-necklace.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-necklace-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">金ネックレス買取ガイド</span></li>
        </ol>
      </nav>

      <div className="article-hero mb-8">
          <Image src="/images/article-hero-brand.png" alt="金ネックレスの買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">金ネックレスの買取相場はいくら？純度・重さ別の今日の価格</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

        <TodayPriceAnswer purity="k18" />

        <p>金のネックレスは、<strong>最も多く買取に持ち込まれる金製品</strong>の一つです。使わなくなったネックレス、チェーンが切れたネックレス、デザインが古くなったネックレス——いずれも金の素材価値があるため、買取業者で現金化できます。</p>

        <p>「金のネックレスっていくらで売れる？」「切れたチェーンでも大丈夫？」「喜平ネックレスの相場は？」——この記事では、金ネックレスの<strong>純度別・重量別の買取相場、チェーンの種類別の特徴、高く売るコツ</strong>を解説します。</p>

        <p>この記事では、以下の内容をご説明します。</p>
        <ul>
          <li>金ネックレスの純度別・重量別の最新買取相場</li>
          <li>喜平・あずき・ベネチアンなどチェーン種類別の特徴</li>
          <li>切れた・壊れたネックレスでも売れる理由</li>
          <li>ブランドネックレスの査定ポイント</li>
          <li>金ネックレスを高く売るコツとおすすめ業者</li>
        </ul>

        <CtaBox />

        <GoldSpotPriceCard purity="k18" />

        <WeightPriceTable purities={["k24", "k22", "k18", "k14"]} />


        <h2>金ネックレスの買取相場一覧（目安・毎日変動）</h2>

        <p>金ネックレスの買取価格は<strong>「純度（K24/K18/K14など）」×「重量（g）」</strong>で決まります。現在の1gあたりの買取目安は以下のとおりです。</p>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>純度</th><th>1gあたりの目安（{GP_DATE}時点）</th></tr></thead>
            <tbody>
              {["k24", "k22", "k18", "k14", "k10"].map((k) => (
                <tr key={k}><td>{k.toUpperCase()}</td><td>約{Math.round(_GP[k]).toLocaleString()}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">田中貴金属の公表値をもとに純度換算した目安（毎朝自動更新）。</p>

        <p>正確な重量は<strong>デジタルスケール（0.1g単位）</strong>で測定するのが最も確実です。自宅にスケールがない場合は、買取業者の店頭で正確に計量してもらえます。</p>

        <h2>チェーンの種類別の特徴と買取</h2>

        <h3>喜平チェーン</h3>

        <p>喜平（きへい）は<strong>金ネックレスの定番</strong>です。環をつなぎ合わせたシンプルな構造で、2面・6面・8面などの種類があります。面数が多いほど光の反射が美しく、重量も重くなります。</p>

        <p>喜平ネックレスは<strong>デザインよりも金の重量で価値が決まる</strong>ため、買取価格が安定しています。「2面カット」「6面ダブル」「8面トリプル」などの種類によって重量が異なるため、事前に計量しておくと査定額の目安がつけやすくなります。</p>

        <h3>あずきチェーン</h3>

        <p>小さな楕円形の環が連なる繊細なチェーンです。<strong>女性用ネックレスに多い</strong>定番のデザインで、ペンダントトップと組み合わせて使われるのが一般的です。重量は比較的軽め（2〜5g程度）ですが、金の素材価値で買取可能です。</p>

        <h3>ベネチアンチェーン</h3>

        <p>箱型のコマが連なるチェーンで、<strong>滑らかな質感と上品な光沢</strong>が特徴です。あずきチェーンと同様に女性用が多く、重量は3〜8g程度が一般的です。</p>

        <h3>ロープチェーン</h3>

        <p>環がねじれた構造のチェーンで、<strong>独特の編み目模様</strong>が特徴です。太さのバリエーションが豊富で、太いものは50g以上になることもあります。</p>

        <h3>スネークチェーン</h3>

        <p>蛇のように滑らかなチェーンです。密に編まれた構造のため、<strong>見た目のわりに重量がある</strong>のが特徴です。切れやすいというデメリットがありますが、切れていても買取には問題ありません。</p>

        <h2>切れた・壊れたネックレスも買取可能</h2>

        <p>金のネックレスは<strong>破損していても買取可能</strong>です。以下の状態でもすべて査定対象になります。</p>

        <ul>
          <li>チェーンが切れている</li>
          <li>留め具が壊れている</li>
          <li>ペンダントトップが外れている</li>
          <li>変色・黒ずみがある</li>
          <li>絡まってほどけない</li>
          <li>刻印が消えている・読めない</li>
        </ul>

        <p>金の買取は<strong>「素材としての価値」</strong>がベースです。チェーンが切れていても、金としての重量と純度は変わらないため、買取価格に影響はありません。「壊れているから売れない」と諦めずに、まず査定に出してみることをおすすめします。</p>

        <p>詳しくは<Link href="/articles/kowareta-kin-kaitori/" className="text-accent hover:underline">壊れた金・刻印なしの買取ガイド</Link>をご確認ください。</p>

        <CtaBox />

        <h2>ブランドネックレスの買取</h2>

        <p>ブランドの金ネックレスは、<strong>金の素材価値 + ブランド価値</strong>で査定されます。ブランド価値が加味されると、金の重量だけの査定より大幅に高くなることがあります。</p>

        <h3>高額買取が期待できるブランド</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ブランド</th>
                <th>人気モデル</th>
                <th>ブランド価値の評価</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>カルティエ</strong></td><td>トリニティ、ラブ</td><td>非常に高い</td></tr>
              <tr><td><strong>ティファニー</strong></td><td>Tスマイル、バイザヤード</td><td>非常に高い</td></tr>
              <tr><td><strong>ヴァンクリーフ</strong></td><td>アルハンブラ</td><td>非常に高い</td></tr>
              <tr><td><strong>ブルガリ</strong></td><td>ビー・ゼロワン、セルペンティ</td><td>非常に高い</td></tr>
              <tr><td><strong>エルメス</strong></td><td>シェーヌダンクル</td><td>高い</td></tr>
              <tr><td><strong>シャネル</strong></td><td>ココクラッシュ</td><td>高い</td></tr>
            </tbody>
          </table>
        </div>

        <p>ブランドネックレスを売る場合は、<strong>金買取専門店とブランド買取専門店の両方に見積もりを取る</strong>ことをおすすめします。金の素材価値だけを見る業者と、ブランド価値も含めて評価する業者では、<strong>数万円〜数十万円の差</strong>がつくことがあります。</p>

        <p>各ブランドの詳しい買取相場は、<Link href="/articles/cartier-kaitori/" className="text-accent hover:underline">カルティエ買取ガイド</Link>、<Link href="/articles/tiffany-kaitori/" className="text-accent hover:underline">ティファニー買取ガイド</Link>、<Link href="/articles/vancleef-kaitori/" className="text-accent hover:underline">ヴァンクリーフ買取ガイド</Link>をご覧ください。</p>

        <h3>ブランドネックレスの査定で重要なポイント</h3>

        <ul>
          <li><strong>付属品:</strong> 箱・保証書・ショッパー（紙袋）が揃っていると査定額が上乗せされる場合がある</li>
          <li><strong>状態:</strong> 傷・くすみが少ないほど高評価</li>
          <li><strong>人気モデル:</strong> 定番人気モデルは中古市場での需要が高く、高額買取になりやすい</li>
          <li><strong>サイズ:</strong> 一般的なサイズ（40〜45cm）は需要が高い</li>
        </ul>

        <h2>金ネックレスを高く売る5つのコツ</h2>

        <h3>1. 複数の買取業者に見積もりを取る</h3>

        <p>金ネックレスの買取価格は業者によって1gあたり数百円の差が出ます。20gのネックレスなら1gあたり200円の差で<strong>4,000円もの差額</strong>になります。<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！</a>の一括査定で効率的に比較することをおすすめします。</p>

        <h3>2. ブランド品は専門店にも見積もりを取る</h3>

        <p>カルティエやティファニーなどのブランドネックレスは、金の素材価値だけでなく<strong>ブランド価値</strong>も価格に大きく影響します。金買取店とブランド買取店の両方で見積もりを取り、高い方に売却することをおすすめします。</p>

        <h3>3. ペンダントトップと一緒に売る</h3>

        <p>チェーンとペンダントトップがセットの場合、<strong>一緒に売る方が査定額が高く</strong>なる場合があります。特にブランド品はセットでの価値が評価されます。</p>

        <h3>4. 付属品を揃える</h3>

        <p>保証書、箱、ケースがあると査定額が上がる場合があります。購入時の領収書も、取得費の証明（税金計算時）に役立ちます。</p>

        <h3>5. 軽く清掃してから査定に出す</h3>

        <p>柔らかい布で軽く拭いてから査定に出すことをおすすめします。見た目の印象が良くなり、査定員の心証も良くなります。ただし、<strong>研磨剤や化学薬品は使わない</strong>でください。金を傷つけたり、メッキを剥がしてしまう恐れがあります。</p>

        <CtaBox />

        <h2>金ネックレスの買取におすすめの業者4社</h2>

        <h3>ヒカカク！ — 一括査定で最高値を比較</h3>

        <ServiceCapture id="hikakaku" />
        <p><a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！</a>は複数の買取業者に一括で査定を依頼できるサービス。ネックレスの純度がわからなくても、写真を送るだけで概算査定を受けられます。</p>

        <h3>買取大吉 — 全国2,500店舗以上で即現金化</h3>

        <ServiceCapture id="daikichi" />
        <p><a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">買取大吉</a>は全国2,500店舗以上。ネックレスをその場で計量・査定し、即現金化。チェーン切れや刻印なしの品も比重などで品位を確認して査定（公式表記）。</p>

        <h3>ウリエル — 自宅で完結する出張買取</h3>

        <ServiceCapture id="uriel" />
        <p><a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウリエル</a>は出張買取が中心の買取専門店です（店頭買取は川崎店のみ・宅配買取の案内は公式サイトになし。出張買取は沖縄県など一部対象外の地域あり）。自宅にいながら査定を受けられ、複数のネックレスをまとめて売りたい場合に便利です。</p>

        <h3>ティファナ — 店頭・出張・宅配に対応</h3>

        <ServiceCapture id="tifana" />
        <p><a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ティファナ</a>は店頭・出張に対応しています。宅配買取は受付中です（公式 2026年12月26日確認）。</p>

        <h2>よくある質問（FAQ）</h2>

        <div className="space-y-3 not-prose">
          {[
            {
              q: "金のネックレスの買取相場はいくらですか？",
              a: "金の買取相場は毎日変動します。最新の目安は本ページ冒頭の「本日の買取相場」カードと重量別早見表（毎日自動更新）でご確認ください。" + GP_DATE + "時点の目安では、10gのK18ネックレスなら約" + _gy(Math.round(_GP.k18) * 10) + "円、50gのK18喜平ネックレスなら約" + _gy(Math.round(_GP.k18) * 50) + "円です。純度（K24/K18/K14/K10）と重量で価格が決まります。",
            },
            {
              q: "チェーンが切れたネックレスでも売れますか？",
              a: "はい、問題なく売れます。金の買取は素材の重量と純度がベースなので、チェーンが切れていても買取価格は変わりません。留め具の破損、変色、絡まりなど、どんな状態でも査定対象です。",
            },
            {
              q: "喜平ネックレスの6面と8面で買取価格は違いますか？",
              a: "面数の違い自体は買取価格に大きく影響しません。買取価格は主に「純度」と「重量」で決まります。ただし、8面トリプルは6面ダブルより重量が重い傾向があるため、結果として買取額も高くなる傾向があります。",
            },
            {
              q: "金メッキのネックレスは売れますか？",
              a: "金メッキ（GP: Gold Plated）のネックレスは金の含有量が非常に少ないため、ほとんどの業者で買取不可です。刻印に「GP」「GF」と書かれている場合はメッキ製品です。判断がつかない場合は、業者に持ち込めばX線分析で判定してもらえます。",
            },
            {
              q: "ネックレスの純度がわからない場合はどうすればいい？",
              a: "刻印をご確認ください。チェーンの留め具付近に「K18」「K14」「750」「585」などの刻印があります。刻印がない・読めない場合は、買取業者でX線分析により正確な純度を測定してもらえます。",
            },
          ].map((faq) => (
            <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 font-medium text-sm">
                <span>{faq.q}</span>
                <svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>

        <GoldPriceTrend />
        <ExpertQA category="product" />
        {/* p0-winner-cluster */}
        <div className="not-prose my-8">
          <GoldSimulator />
          <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 mt-8">金種・品目別の買取相場を見る</h2>
          <div className="flex flex-wrap gap-2">
          <Link href="/articles/kin-nobebo-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金の延べ棒・インゴット</Link>
          <Link href="/articles/kin-bracelet-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金ブレスレット買取（喜平・テニス）</Link>
          <Link href="/articles/k24-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">K24（純金）</Link>
          <Link href="/articles/k22-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">K22（22金）</Link>
          <Link href="/articles/k14-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">K14（14金）</Link>
          <Link href="/articles/kin-yubiwa-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金の指輪・リング</Link>
          <Link href="/souba-dashboard/" className="text-sm bg-amber/15 border border-amber/50 text-amber-dark font-bold rounded-lg px-3 py-2 hover:bg-amber/25">相場ダッシュボードで見る</Link>
          </div>
        </div>
        <RelatedArticles
          currentSlug="kin-necklace-kaitori"
          relatedSlugs={["k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "kin-chain-kaitori", "kin-bracelet-kaitori", "kin-yubiwa-kaitori", "kin-pierce-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "tokyo-kin-kaitori", "osaka-kin-kaitori", "cartier-kaitori"]}
        />

        <h2>まとめ</h2>

        <p>金のネックレスは、最も身近で最も多く買取に出される金製品です。チェーンが切れていても、デザインが古くても、刻印が消えていても——<strong>金の素材としての価値は変わりません</strong>。</p>

        <p>金の買取相場は毎日変動します。最新の目安は本ページ冒頭の「本日の買取相場」カードと重量別早見表（毎日自動更新）でご確認ください。{GP_DATE}時点の目安では、<strong>10gのK18ネックレスなら約{_gm(_GP.k18 * 10)}万円</strong>、<strong>50gのK18喜平ネックレスなら約{_gm(_GP.k18 * 50)}万円</strong>です。</p>

        <p>金ネックレスを少しでも高く売るために、以下のポイントを実践してください。</p>

        <ol>
          <li><strong>複数業者に見積もりを取る</strong>（一括査定で効率的に比較）</li>
          <li><strong>ブランド品は金買取とブランド買取の両方に見積もりを取る</strong></li>
          <li><strong>付属品（保証書・箱）を揃える</strong></li>
        </ol>

        <p>まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で、お手持ちの金ネックレスの価値を確認してみてください。査定は無料です。</p>
      </article>
    </div>
    </>
  );
}
