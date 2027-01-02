import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

/* 重量×金額の例: 日次の純度換算値から毎朝再計算（田中貴金属の公表値ベース） */
const _GP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const _GT = goldData.tanaka_official as Record<string, number>;
const GP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const _gy = (n: number) => Math.round(n).toLocaleString();
const _gm = (n: number) => Math.round(n / 10000).toLocaleString();

/* live-price-consts */
const _LPP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const _LPT = goldData.tanaka_official as Record<string, number>;
const LP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const LP_K18 = Math.round(_LPP.k18).toLocaleString();
const LP_K24 = Math.round(_LPP.k24).toLocaleString();
const LP_PT = Math.round(_LPT.pt_buyback_per_g).toLocaleString();
const LP_PT850 = Math.round(_LPT.pt_buyback_per_g * 0.85).toLocaleString();
const LP_PT900 = Math.round(_LPT.pt_buyback_per_g * 0.9).toLocaleString();

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "【2026年最新】プラチナ買取相場ガイド — Pt900/Pt950/Pt1000の価格と高く売る方法",
  description:
    "プラチナ（Pt1000/Pt950/Pt900/Pt850）の最新買取相場を純度別に掲載。2026年のプラチナ価格高騰の背景、製品別（指輪・ネックレス・時計）の買取価格目安、金との違い・見分け方、おすすめ買取業者4社比較を解説します。",
  alternates: { canonical: "https://gold-biyori.com/articles/platinum-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">プラチナ製品の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">プラチナの買取価格は業者によって差があります。複数社の査定額を比較することをおすすめします。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "プラチナ買取ガイド", item: "https://gold-biyori.com/articles/platinum-kaitori/" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

function ArticleSchema() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】プラチナ買取相場ガイド — Pt900/Pt950/Pt1000の価格と高く売る方法",
    description: "プラチナ（Pt1000/Pt950/Pt900/Pt850）の最新買取相場を純度別に掲載。2026年のプラチナ価格高騰の背景、製品別（指輪・ネックレス・時計）の買取価格目安、金との違い・見分け方、おすすめ買取業者4社比較を解説します。",
    datePublished: "2026-04-15",
    dateModified: "2026-04-15",
    author: {
      "@type": "Organization",
      name: "金買取びより編集部",
    },
    publisher: {
      "@type": "Organization",
      name: "金買取びより",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
    />
  );
}

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "プラチナの買取価格は1gいくらですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${LP_DATE}時点、Pt1000（純プラチナ）の買取価格は1gあたり約${LP_PT}円、Pt900は約${LP_PT900}円、Pt850は約${LP_PT850}円が目安です。`,
        },
      },
      {
        "@type": "Question",
        name: "プラチナと金ではどちらが高いですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${LP_DATE}時点は金の方がプラチナよりも高価です。K24（純金）が1gあたり約${LP_K24}円に対し、Pt1000（純プラチナ）は約${LP_PT}円と、金の約${Math.round((_LPP.k24 / _LPT.pt_buyback_per_g) * 10) / 10}分の1の価格です。かつてはプラチナの方が高い時代もありましたが、2015年頃から逆転しています。`,
        },
      },
      {
        "@type": "Question",
        name: "Pt900とPt950の違いは何ですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "数字はプラチナの純度を表します。Pt900は純度90%、Pt950は純度95%です。Pt950の方がプラチナ含有率が高いため、1gあたりの買取価格も高くなります。日本のジュエリーではPt900とPt850が一般的で、海外ではPt950が多く使われています。",
        },
      },
      {
        "@type": "Question",
        name: "プラチナの刻印がない製品も買取できますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "はい、刻印がなくても買取は可能です。買取業者がX線蛍光分析装置（XRF）で純度を測定してくれます。ただし、プラチナは見た目がシルバーやホワイトゴールドと似ているため、素人目では判別が困難です。業者に持ち込めば無料で判定してもらえます。",
        },
      },
      {
        "@type": "Question",
        name: "プラチナは今後値上がりしますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "水素エネルギー社会の進展に伴い、燃料電池触媒としてのプラチナ需要は中長期的に拡大が見込まれています。また、鉱山の新規開発が難しく供給が限られていることも価格を支える要因です。ただし、価格予測は不確実であり、現在の価格に満足できるなら売却も合理的な判断です。",
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
    />
  );
}

export default function PlatinumKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
      <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-platinum.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-platinum-m.webp)" }}>
        <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">プラチナ買取ガイド</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/article-hero-souba.png" alt="金の相場・買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">【2026年最新】プラチナ買取相場ガイド — 純度別の価格と高く売る方法</h1>
          <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

          <p>プラチナ（白金）は、結婚指輪やダイヤモンドリングに使われる高級貴金属です。「プラチナのリングを売りたい」「Pt900の刻印があるけど、いくらで売れるのか」「金との価格差が気になる」——この記事では、プラチナ買取に関するあらゆる疑問を解決します。</p>

          <p>2026年現在、プラチナ価格は上昇トレンドにあります。水素エネルギー社会への移行に伴う産業需要の拡大、南アフリカの鉱山供給の制約、投資需要の増加が価格を押し上げています。</p>

          <p>この記事では、以下の内容をご説明します。</p>

          <ul>
            <li>プラチナの純度別（Pt1000/Pt950/Pt900/Pt850）買取相場</li>
            <li>2026年プラチナ価格高騰の背景</li>
            <li>プラチナ製品別（指輪・ネックレス・時計）の買取価格</li>
            <li>金とプラチナの違い・見分け方</li>
            <li>おすすめ買取業者4社の比較</li>
          </ul>

          <h2>プラチナ買取相場 — 純度別の価格目安</h2>

          <p>プラチナ製品は純度によって価格が異なります。純度別の買取相場の目安は以下のとおりです（田中貴金属の公表価格をもとにした{LP_DATE}時点の目安です）。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>純度表記</th>
                  <th>プラチナ含有率</th>
                  <th>1gあたり買取価格（税込目安）</th>
                  <th>主な用途</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Pt1000（純プラチナ）</strong></td><td>99.95%以上</td><td><strong>約{LP_PT}円</strong></td><td>インゴット、一部ジュエリー</td></tr>
                <tr><td><strong>Pt950</strong></td><td>95.0%</td><td>約{Math.round(goldData.tanaka_official.pt_buyback_per_g * 0.95).toLocaleString()}円</td><td>海外ジュエリー、ハイブランド</td></tr>
                <tr><td><strong>Pt900</strong></td><td>90.0%</td><td>約{LP_PT900}円</td><td>日本のジュエリー全般</td></tr>
                <tr><td><strong>Pt850</strong></td><td>85.0%</td><td>約{LP_PT850}円</td><td>ネックレスチェーン</td></tr>
              </tbody>
            </table>
          </div>

          <p>日本で最も多く流通しているプラチナジュエリーは<strong>Pt900</strong>です。指輪や婚約指輪に多く使われています。ネックレスのチェーン部分には<strong>Pt850</strong>が使われることが多く、これは強度を確保するためです。</p>

          <p>海外のハイブランド（カルティエ、ティファニー、ハリーウィンストンなど）では<strong>Pt950</strong>が主流です。</p>

          <h3>プラチナ価格の推移（2020年〜{goldData.date.slice(0, 4)}年）</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>年</th>
                  <th>Pt1000 1gあたり買取価格（年間平均目安）</th>
                  <th>前年比</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>2020年</td><td>約2,800円</td><td>—</td></tr>
                <tr><td>2021年</td><td>約3,500円</td><td>+25.0%</td></tr>
                <tr><td>2022年</td><td>約3,800円</td><td>+8.6%</td></tr>
                <tr><td>2023年</td><td>約4,200円</td><td>+10.5%</td></tr>
                <tr><td>2024年</td><td>約4,600円</td><td>+9.5%</td></tr>
                <tr><td>2025年</td><td>約5,000円</td><td>+8.7%</td></tr>
                <tr><td>2026年（12月30日時点）</td><td>約7,709円</td><td>—</td></tr>
                <tr><td>{goldData.date.slice(0, 4)}年（{LP_DATE}時点）</td><td>約{LP_PT}円</td><td>—</td></tr>
              </tbody>
            </table>
          </div>

          <p>プラチナの買取価格は2020年の約2,800円から{LP_DATE}時点の約{LP_PT}円へと、<strong>約{Math.round((_LPT.pt_buyback_per_g / 2800) * 10) / 10}倍</strong>に上昇しています（田中貴金属の公表買取価格・毎朝自動更新）。</p>

          <h2>2026年プラチナ価格高騰の背景</h2>

          <p>プラチナ価格が上昇を続けている背景には、以下の要因があります。</p>

          <h3>1. 水素エネルギー社会への移行</h3>

          <p>プラチナは<strong>燃料電池の触媒</strong>として不可欠な金属です。水素自動車（FCV）や定置用燃料電池の普及に伴い、プラチナの産業需要は今後大幅に拡大すると見込まれています。</p>

          <p>トヨタのMIRAI、ホンダのCR-V FCEVなど、燃料電池車の市販モデルが増えており、1台あたり約30〜60gのプラチナが使用されています。水素社会の実現が進めば、プラチナ需要は飛躍的に増加する可能性があります。</p>

          <h3>2. 鉱山供給の制約</h3>

          <p>世界のプラチナ生産の約70%は<strong>南アフリカ</strong>に集中しています。南アフリカでは電力不足（ロードシェディング）、老朽化した鉱山設備、労働問題などにより、生産量が伸び悩んでいます。新規鉱山の開発も困難であり、供給制約が価格を下支えしています。</p>

          <h3>3. 投資需要の増加</h3>

          <p>プラチナの価格は金の約3分の1まで割安になっており、「金に対して割安なプラチナ」に注目する投資家が増えています。プラチナETF（上場投資信託）への資金流入も増加傾向にあります。</p>

          <h3>4. 自動車触媒需要の回復</h3>

          <p>プラチナはディーゼル車の排ガス浄化触媒として大量に使用されています。欧州を中心にディーゼル車の販売は縮小傾向ですが、一方でガソリン車向けにもプラチナが代替使用されるようになっており、自動車触媒としての需要は底堅く推移しています。</p>

          <CtaBox />

          <h2>プラチナ製品別の買取価格目安</h2>

          <h3>プラチナ指輪・リング</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>種類</th>
                  <th>純度</th>
                  <th>重量の目安</th>
                  <th>買取価格の目安（{GP_DATE}時点）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>結婚指輪（細め）</td><td>Pt900</td><td>3〜5g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 3)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 5)}円</td></tr>
                <tr><td>結婚指輪（標準）</td><td>Pt900</td><td>5〜8g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 5)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 8)}円</td></tr>
                <tr><td>婚約指輪（ダイヤ付）</td><td>Pt900</td><td>4〜6g（枠のみ）</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 4)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 6)}円＋ダイヤの価値</td></tr>
                <tr><td>ファッションリング</td><td>Pt900</td><td>5〜15g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 5)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 15)}円</td></tr>
                <tr><td>メンズリング</td><td>Pt900</td><td>10〜25g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 10)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 25)}円</td></tr>
              </tbody>
            </table>
          </div>

          <p>ダイヤモンドが付いたプラチナリングの場合、プラチナの素材価値に加えて<strong>ダイヤモンドの価値が上乗せ</strong>されます。ダイヤモンドの評価は4C（カラット・カット・クラリティ・カラー）によって大きく異なるため、鑑定書があれば持参することをおすすめします。</p>

          <h3>プラチナネックレス</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>種類</th>
                  <th>純度</th>
                  <th>重量の目安</th>
                  <th>買取価格の目安（{GP_DATE}時点）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>チェーンネックレス（細め）</td><td>Pt850</td><td>3〜5g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.85 * 3)}〜{_gy(_GT.pt_buyback_per_g * 0.85 * 5)}円</td></tr>
                <tr><td>チェーンネックレス（太め）</td><td>Pt850</td><td>8〜15g</td><td>約{Math.round(_LPT.pt_buyback_per_g * 0.85 * 8).toLocaleString()}〜{Math.round(_LPT.pt_buyback_per_g * 0.85 * 15).toLocaleString()}円</td></tr>
                <tr><td>ペンダントネックレス</td><td>Pt900</td><td>5〜10g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.9 * 5)}〜{_gy(_GT.pt_buyback_per_g * 0.9 * 10)}円</td></tr>
                <tr><td>喜平ネックレス</td><td>Pt850</td><td>30〜50g</td><td>約{_gy(_GT.pt_buyback_per_g * 0.85 * 30)}〜{_gy(_GT.pt_buyback_per_g * 0.85 * 50)}円</td></tr>
              </tbody>
            </table>
          </div>

          <h3>プラチナ時計</h3>

          <p>プラチナケースの高級時計は、ブランド価値が大きく影響するため、素材価値だけでは買取価格を算出できません。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ブランド・モデル例</th>
                  <th>プラチナ素材価値目安</th>
                  <th>実際の買取相場（ブランド価値込み）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ロレックス デイデイト（Pt950）</td><td>約15〜25万円</td><td>約300〜800万円</td></tr>
                <tr><td>パテックフィリップ カラトラバ（Pt950）</td><td>約20〜30万円</td><td>約500〜2,000万円</td></tr>
                <tr><td>ノーブランド プラチナ時計</td><td>約10〜20万円</td><td>約10〜25万円（素材価値中心）</td></tr>
              </tbody>
            </table>
          </div>

          <p>ブランド時計の場合は、金属買取業者よりも<strong>時計専門の買取業者の方が高値</strong>がつく傾向があります。両方に見積もりを取って比較することをおすすめします。</p>

          <h2>金 vs プラチナ: 2026年、どちらを売るべきか</h2>

          <p>金とプラチナの両方を保有している方にとって、「どちらを先に売るべきか」は悩ましい問題です。{LP_DATE}時点の価格をもとに比較します。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>比較項目</th>
                  <th>金（K24）</th>
                  <th>プラチナ（Pt1000）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>現在の価格（1g・{LP_DATE}時点）</strong></td><td>約{LP_K24}円</td><td>約{LP_PT}円</td></tr>
                <tr><td><strong>今後の見通し</strong></td><td>高止まり〜緩やかな上昇</td><td>水素社会で中長期的な需要拡大</td></tr>
                <tr><td><strong>売り時の評価</strong></td><td>歴史的な高値圏にあり、売却を検討しやすい</td><td>価格は日々変動するため、売却当日の価格をご確認ください</td></tr>
              </tbody>
            </table>
          </div>

          <p><strong>まとめ：</strong>「今すぐ現金化したい」場合は、歴史的高値にある<strong>金を先に売却</strong>するのが合理的です。プラチナは水素社会への移行に伴う需要拡大が見込まれるため、もう少し待つ余地があります。ただし、「両方とも高値にあるうちに売りたい」のであれば、まとめて売却しても問題ありません。</p>

          <h2>Pt刻印の読み方ガイド</h2>

          <p>プラチナ製品の刻印（ホールマーク）にはいくつかのバリエーションがあります。正確に読み取ることで、製品の純度がわかります。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>刻印</th>
                  <th>意味</th>
                  <th>純度</th>
                  <th>備考</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Pt1000</strong></td><td>純プラチナ</td><td>99.95%以上</td><td>インゴットに多い</td></tr>
                <tr><td><strong>Pt950</strong></td><td>プラチナ95%合金</td><td>95.0%</td><td>海外ハイブランドに多い</td></tr>
                <tr><td><strong>Pt900</strong></td><td>プラチナ90%合金</td><td>90.0%</td><td>日本のジュエリーで最も一般的</td></tr>
                <tr><td><strong>Pt850</strong></td><td>プラチナ85%合金</td><td>85.0%</td><td>ネックレスチェーンに多い</td></tr>
                <tr><td><strong>Pm</strong></td><td>プラチナの旧表記</td><td>—</td><td>古い日本製品に見られる</td></tr>
                <tr><td><strong>PLAT</strong></td><td>プラチナの英語表記</td><td>—</td><td>海外製品</td></tr>
              </tbody>
            </table>
          </div>

          <p><strong>刻印の場所：</strong>指輪は内側、ネックレスは留め金（クラスプ）付近、ブレスレットは留め金の裏に刻まれているのが一般的です。ルーペ（10倍）を使うと見つけやすくなります。</p>

          <p><strong>「Pm」表記について：</strong>昔の日本製プラチナ製品には「Pm」（プラチナメタルの略）と刻印されているものがあります。これは正規のプラチナ製品です。現在は「Pt」表記が国際標準ですが、Pmの刻印があれば問題なく買取できます。</p>

          <h2>金とプラチナの違い・見分け方</h2>

          <p>金とプラチナは見た目が異なりますが、ホワイトゴールド（K18WG）とプラチナは非常によく似ています。以下の方法で見分けることができます。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>比較項目</th>
                  <th>金（K24/K18）</th>
                  <th>プラチナ（Pt900/Pt950）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>色</strong></td><td>黄金色（K18YG）/ 銀白色（K18WG）</td><td>銀白色（やや暗め）</td></tr>
                <tr><td><strong>比重</strong></td><td>K24: 19.3 / K18: 15.5</td><td>Pt900: 19.9 / Pt950: 20.3</td></tr>
                <tr><td><strong>硬度</strong></td><td>K24は柔らかい / K18は中程度</td><td>やや硬い</td></tr>
                <tr><td><strong>変色</strong></td><td>金は変色しない / K18WGはメッキ剥がれあり</td><td>変色しない</td></tr>
                <tr><td><strong>磁石反応</strong></td><td>反応しない</td><td>反応しない</td></tr>
                <tr><td><strong>刻印</strong></td><td>K24, K18, 750 など</td><td>Pt900, Pt950, Pt850 など</td></tr>
                <tr><td><strong>価格（{LP_DATE}時点）</strong></td><td>K24: 約{LP_K24}円/g</td><td>Pt1000: 約{LP_PT}円/g</td></tr>
              </tbody>
            </table>
          </div>

          <p><strong>最も確実な見分け方は刻印の確認です。</strong>プラチナには「Pt」の刻印が入っています。刻印が見えない場合や判別が難しい場合は、買取業者に持ち込めばX線蛍光分析装置で正確に判定してもらえます（大手業者なら無料）。</p>

          <h3>K18WG（ホワイトゴールド）との見分け方</h3>

          <p>K18WG（18金ホワイトゴールド）はプラチナに似た銀白色ですが、以下の違いがあります。</p>

          <ul>
            <li><strong>刻印：</strong>K18WGは「K18WG」「750」、プラチナは「Pt900」「Pt950」</li>
            <li><strong>重さ：</strong>プラチナの方がわずかに重い（同じサイズなら持ち比べで違いがわかることも）</li>
            <li><strong>メッキ剥がれ：</strong>K18WGは表面のロジウムメッキが経年で剥がれ、黄色っぽくなることがある。プラチナは変色しない</li>
            <li><strong>価格差：</strong>{LP_DATE}時点ではK18（約{LP_K18}円/g）の方がPt900（約{LP_PT900}円/g）より高い</li>
          </ul>

          <CtaBox />

          <h2>4社比較 — プラチナ買取におすすめの業者</h2>

          <ServiceCaptureGrid />

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>業者名</th>
                  <th>方式</th>
                  <th>プラチナ買取の特徴</th>
                  <th>おすすめの方</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ヒカカク！</strong></td>
                  <td>一括査定</td>
                  <td>複数業者のプラチナ買取価格を一括比較。最高値が簡単にわかる</td>
                  <td>最高値で売りたい</td>
                </tr>
                <tr>
                  <td><strong>買取大吉</strong></td>
                  <td>店頭買取</td>
                  <td>プラチナの純度をその場で測定。即現金化。Pt850から対応</td>
                  <td>即現金化したい</td>
                </tr>
                <tr>
                  <td><strong>ウリエル</strong></td>
                  <td>出張買取</td>
                  <td>自宅でプラチナジュエリーの査定が完結。出張費・査定料無料</td>
                  <td>自宅で完結したい</td>
                </tr>
                <tr>
                  <td><strong>ティファナ</strong></td>
                  <td>店頭/出張/宅配</td>
                  <td>店頭・出張に対応（宅配買取も受付中・公式 2026年12月26日確認）。プラチナ＋金をまとめて査定可能</td>
                  <td>方法を選びたい</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>プラチナ買取に関するFAQ</h2>

          <div className="space-y-3 not-prose">
            {[
              {
                q: "プラチナの買取価格は1gいくらですか？",
                a: `${LP_DATE}時点、Pt1000（純プラチナ）の買取価格は1gあたり約${LP_PT}円、Pt900は約${LP_PT900}円、Pt850は約${LP_PT850}円が目安です。ただし、国際プラチナ価格と為替レートにより毎日変動します。`,
              },
              {
                q: "プラチナと金ではどちらが高いですか？",
                a: `${LP_DATE}時点は金の方がプラチナよりも高価です。K24（純金）が1gあたり約${LP_K24}円に対し、Pt1000（純プラチナ）は約${LP_PT}円と、金の約${Math.round((_LPP.k24 / _LPT.pt_buyback_per_g) * 10) / 10}分の1の価格です。かつてはプラチナの方が高い時代もありましたが、2015年頃から逆転しています。ただし、ブランドジュエリーの場合はデザインやブランド価値が加算されるため、単純な素材比較だけでは判断できません。`,
              },
              {
                q: "Pt900とPt950の違いは何ですか？",
                a: "数字はプラチナの純度を表します。Pt900は純度90%（残り10%はパラジウムなど）、Pt950は純度95%です。Pt950の方がプラチナ含有率が高いため、1gあたりの買取価格も高くなります。日本のジュエリーではPt900とPt850が一般的で、海外のハイブランドではPt950が多く使われています。",
              },
              {
                q: "プラチナの刻印がない製品も買取できますか？",
                a: "はい、刻印がなくても買取は可能です。買取業者がX線蛍光分析装置（XRF）で純度を測定してくれます。ただし、プラチナは見た目がシルバーやホワイトゴールドと似ているため、素人目では判別が困難です。業者に持ち込めば無料で判定してもらえます。",
              },
              {
                q: "プラチナは今後値上がりしますか？",
                a: "水素エネルギー社会の進展に伴い、燃料電池触媒としてのプラチナ需要は中長期的に拡大が見込まれています。また、鉱山の新規開発が難しく供給が限られていることも価格を支える要因です。ただし、価格予測は不確実であり、現在の価格に満足できるなら売却も合理的な判断です。",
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
          <ExpertQA category="compare" />
          <RelatedArticles
            currentSlug="platinum-kaitori"
            relatedSlugs={["platinum-toha", "platinum-kachi-suii", "k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "daikichi-vs-nanboya", "ikkatsu-satei-hikaku", "tentou-vs-takuhai", "line-satei-seido", "kin-spot-vs-kaitori", "kin-jundo-mikata", "kin-nisemono-mikata", "kin-omosa-hakarikata", "diamond-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "platinum-ingot"]}
          />

          <h2>まとめ</h2>

          <p>プラチナは結婚指輪やダイヤモンドジュエリーに最も多く使われている貴金属です。純度別にPt1000、Pt950、Pt900、Pt850があり、日本ではPt900とPt850が主流です。</p>

          <p>{LP_DATE}時点、プラチナの買取相場はPt1000で<strong>1gあたり約{LP_PT}円</strong>と上昇トレンドにあります（田中貴金属の公表買取価格・毎朝自動更新）。水素エネルギー社会への移行に伴う需要拡大が中長期的に価格を支えると見られていますが、現在の価格水準でも2020年比で約1.9倍に上昇しており、売却を検討するには十分な水準です。</p>

          <p>プラチナを高く売るためには、<strong>複数業者への相見積もり</strong>が最も重要です。まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>でお手持ちのプラチナ製品の価値を確認してみてください。</p>
        </article>
      </div>
    </>
  );
}
