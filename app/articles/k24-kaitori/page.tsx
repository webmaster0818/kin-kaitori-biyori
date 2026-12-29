import type { Metadata } from "next";
import TanakaMemberNote from "@/components/TanakaMemberNote";
import Link from "next/link";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldSimulator } from "@/components/GoldSimulator";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import { GoldSpotPriceCard } from "@/components/GoldSpotPriceCard";
import { WeightPriceTable } from "@/components/WeightPriceTable";
import { TodayPriceAnswer, formatDateJa } from "@/components/TodayPriceAnswer";
import goldData from "@/data/gold-spot-prices.json";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

const k24Price = goldData.purity_buyback_estimate_per_g.k24;
const k22Price = goldData.purity_buyback_estimate_per_g.k22;
const k18Price = goldData.purity_buyback_estimate_per_g.k18;
const k14Price = goldData.purity_buyback_estimate_per_g.k14;
const k10Price = goldData.purity_buyback_estimate_per_g.k10;
// K20/K9はサイト共通の算出式（K24目安×純度比）で算出した参考値
const k20Price = Math.round((k24Price * 20) / 24);
const k9Price = Math.round((k24Price * 9) / 24);
const tanakaBuyback = goldData.tanaka_official.au_buyback_per_g;
const tanakaSpread = goldData.tanaka_official.au_retail_per_g - goldData.tanaka_official.au_buyback_per_g;
const [, priceMonth, priceDay] = goldData.date.split("-").map(Number);
const priceDateJa = formatDateJa(goldData.date);

const todayFaq = {
  q: "今日のK24（純金）の1g買取価格はいくらですか？",
  a: `本日（${priceDateJa}時点）のK24買取相場の目安は1gあたり${k24Price.toLocaleString()}円です（毎朝自動更新）。田中貴金属公表の店頭買取価格をもとに算出した参考値で、実際の査定額は業者・状態・付属品により異なります。お手持ちの重量での概算は、本ページの重量別早見表とグラム計算機でご確認ください。`,
};

export const metadata: Metadata = {
  title: `K24（純金）の買取相場 今日1g${k24Price.toLocaleString()}円【${priceMonth}月${priceDay}日更新】インゴット・金貨の査定額も`,
  description: `本日（${priceMonth}月${priceDay}日）のK24（純金・純度99.99%）買取相場は1gあたり${k24Price.toLocaleString()}円（毎朝自動更新）。インゴット・金貨・ジュエリーの製品別査定額、K18・K22との価格差比較、高く売るポイント、おすすめ買取業者4社を解説します。`,
  alternates: { canonical: "https://gold-biyori.com/articles/k24-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">K24純金の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">K24は最も高値で取引される金製品です。複数社の査定額を比較することをおすすめします。</p>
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
      { "@type": "ListItem", position: 3, name: "K24純金買取ガイド", item: "https://gold-biyori.com/articles/k24-kaitori/" },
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
      {
        "@type": "Question",
        name: todayFaq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: todayFaq.a,
        },
      },
      {
        "@type": "Question",
        name: "K24のインゴットと金貨で買取価格は異なりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "はい、異なる場合があります。田中貴金属や徳力本店など有名ブランドのインゴットは信頼性が高く、買取単価が高めになる傾向があります。金貨はプレミアム（付加価値）が付く場合もあり、特に記念金貨や発行数が少ないものは額面以上の価格になることがあります。",
        },
      },
      {
        "@type": "Question",
        name: "K24とK18はどれくらい価格差がありますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: `K24は純度99.99%、K18は純度75%なので、同じ重量で比較するとK24はK18の約1.33倍の買取価格になります。10gの製品なら約${((k24Price - k18Price) * 10).toLocaleString()}円の差です（${priceDateJa}時点の目安）。最新の目安は本ページ冒頭の「本日のK24買取相場」と重量別早見表（毎朝自動更新）でご確認ください。`,
        },
      },
      {
        "@type": "Question",
        name: "K24の純金製品はどこで売るのが一番高いですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "複数の買取業者に見積もりを取って比較するのが最も確実です。ヒカカク！のような一括査定サービスを利用すれば、複数業者の査定価格を一度に比較できます。業者によって1gあたり数百円の差が出るため、重量が大きいインゴットなどでは数万円の差になることもあります。",
        },
      },
      {
        "@type": "Question",
        name: "K24の売却時に税金はかかりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "はい、金の売却益は譲渡所得として課税対象になります。保有期間5年以内の場合は短期譲渡所得、5年超の場合は長期譲渡所得（税額が半分）になります。また、1回の取引で200万円を超える場合は、買取業者が税務署に支払調書を提出します。年間50万円の特別控除があるため、売却益が50万円以内なら実質非課税です。",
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

function ArticleSchema() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `K24（純金）の買取相場 今日1g${k24Price.toLocaleString()}円【${priceMonth}月${priceDay}日更新】インゴット・金貨の査定額も`,
    datePublished: "2026-04-13",
    dateModified: goldData.date,
    author: {
      "@type": "Organization",
      name: "金買取びより",
    },
    publisher: {
      "@type": "Organization",
      name: "金買取びより",
    },
    description:
      "K24（純金・純度99.99%）の最新買取相場を1gあたりの価格で掲載。インゴット・金貨・ジュエリーの製品別買取価格、高く売るポイント、おすすめ買取業者4社を解説します。",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
    />
  );
}

export default function K24KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
      <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-k24.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-k24-m.webp)" }}>
        <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">K24純金買取ガイド</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/article-hero-souba.png" alt="金の相場・買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">K24（純金）買取相場 — 今日の1g価格と高く売る方法</h1>
          <p className="text-warm-gray text-sm mb-4">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

          <TodayPriceAnswer purity="k24" />

          <p>K24（純金）は<strong>純度99.99%</strong>の最も価値が高い金です。金投資の対象としてインゴット（金地金）や金貨を保有している方、あるいは純金ジュエリーをお持ちの方にとって、現在の買取相場は重要な判断材料です。</p>

          <p>{priceDateJa}時点、金価格は歴史的な高値圏にあります。国際情勢の不安定化、各国中央銀行の金購入拡大、円安の進行——これらの要因が重なり、<strong>K24の買取目安は1gあたり{k24Price.toLocaleString()}円</strong>（{priceDateJa}時点・毎朝自動更新）に達しています。2020年（約6,600円/g）と比較すると約{Math.round((k24Price / 6600) * 10) / 10}倍の上昇です。</p>

          <p>この記事では、K24（純金）の買取に関するすべての情報を網羅的に解説します。</p>

          <ul>
            <li>K24（純金）とは何か — 純度99.99%の意味と特性</li>
            <li>K24の最新買取相場（1gあたりの価格と推移）</li>
            <li>K24製品の種類別買取価格（インゴット・金貨・ジュエリー）</li>
            <li>K24 vs K18 vs K22 — 純度別の価格差比較</li>
            <li>K24を高く売るための実践ポイント</li>
            <li>おすすめ買取業者4社の比較</li>
          </ul>

          <GoldSpotPriceCard purity="k24" />

          <div id="weight-table">
            <WeightPriceTable purities={["k24"]} />
          </div>


          <h2>K24（純金）とは — 純度99.99%の金</h2>

          <p>K24は<strong>カラット（Karat）表記で24金</strong>、つまり<strong>純度99.99%以上の金</strong>を意味します。「K」はカラットの略で、金の純度を24分率で表す国際的な表記法です。K24は24/24＝100%に限りなく近い純度の金ということになります。</p>

          <p>厳密には100%の純金を精製することは技術的に困難なため、<strong>99.99%以上の純度をもって「純金」</strong>と定義しています。これを「フォーナイン（Four Nines）」と呼ぶこともあります。</p>

          <h3>K24の特性</h3>

        <div className="table-wrapper">
          <table>
            <tbody>
              <tr><th>純度</th><td>99.99%（純金・フォーナイン）</td></tr>
              <tr><th>主な刻印</th><td>K24・999.9・9999</td></tr>
              <tr><th>主な用途</th><td>インゴット・投資用金貨（メイプルリーフ等）・純金製品</td></tr>
              <tr><th>性質</th><td>非常に柔らかく傷つきやすい。地金としての買取単価は最も高い</td></tr>
            </tbody>
          </table>
        </div>


          <p>買取価格と小売価格の差額（スプレッド）は業者によって異なりますが、一般的に<strong>1gあたり200〜600円程度</strong>です。スプレッドが小さい業者ほど、売り手にとって有利と言えます。</p>

          
          <p><strong>有名ブランドのインゴットは買取に有利です。</strong>以下のブランドは「グッドデリバリーバー」として国際的に認定されており、信頼性が高く、スムーズに買取してもらえます。</p>

          <ul>
            <li><strong>田中貴金属工業</strong>（日本最大手。TANAKA の刻印）</li>
            <li><strong>徳力本店</strong>（日本の老舗精錬メーカー）</li>
            <li><strong>三菱マテリアル</strong>（三菱グループ）</li>
            <li><strong>住友金属鉱山</strong></li>
            <li><strong>日本マテリアル</strong></li>
            <li><strong>PAMP</strong>（スイスの大手精錬メーカー）</li>
            <li><strong>Valcambi</strong>（スイス）</li>
            <li><strong>Heraeus</strong>（ドイツ）</li>
          </ul>

          <p>ブランド不明のインゴットでも、純度が確認できれば買取は可能ですが、分析に時間がかかる場合や、若干手数料が発生する場合があります。</p>

          <h3>K24金貨</h3>

          <p>金貨は観賞用・収集用・投資用など多目的に流通しています。K24（純金）の金貨は「地金型金貨」と呼ばれ、金の価値にほぼ連動した価格で取引されます。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>金貨</th><th>発行国</th><th>純度</th></tr>
              </thead>
              <tbody>
                <tr><td>メイプルリーフ金貨</td><td>カナダ</td><td>K24（99.99%）</td></tr>
                <tr><td>ウィーン金貨ハーモニー</td><td>オーストリア</td><td>K24（99.99%）</td></tr>
                <tr><td>カンガルー金貨</td><td>オーストラリア</td><td>K24（99.99%）</td></tr>
              </tbody>
            </table>
          </div>

          <p>K24ジュエリーは柔らかいため、使用中に変形したり傷がついたりしていることがありますが、<strong>変形や傷があっても買取価格に影響しません</strong>。金としての素材価値で評価されるためです。</p>

          <h2>田中貴金属の小売価格と買取価格の差</h2>

          <p>田中貴金属工業は国内最大手の貴金属ディーラーであり、毎営業日にK24の小売価格と買取価格を公表しています。この「小売価格」と「買取価格」の差を<strong>スプレッド</strong>と呼び、業者の利益に相当します。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>項目</th>
                  <th>価格（目安・毎日変動）</th>
                  <th>説明</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>田中貴金属 買取価格</strong></td><td>{tanakaBuyback.toLocaleString()}円/g（{priceDateJa}公表）</td><td>金を「売る」場合の価格</td></tr>
                <tr><td><strong>スプレッド</strong></td><td>約{tanakaSpread.toLocaleString()}円/g（同日時点）</td><td>売買の差額（大手の標準的な水準）</td></tr>
              </tbody>
            </table>
          </div>

          <p>田中貴金属は直接の小売・買取を行っているため、スプレッドが小さい（{priceDateJa}時点で約{tanakaSpread.toLocaleString()}円/g）のが特徴です。一方、一般の買取業者は田中貴金属の買取価格よりさらに数百円/g程度低いのが一般的です。</p>

          <p>ただし、<strong>田中貴金属では持ち込み買取のみ対応</strong>で、出張買取や一括査定には対応していません。利便性を考慮すると、一括査定で複数業者を比較し、最も田中貴金属の価格に近い業者を選ぶのが実践的です。</p>
          <TanakaMemberNote />

          <h2>純金コイン vs 純金インゴット — どちらが高く売れるか</h2>

          <p>K24の金貨（純金コイン）とインゴット（金地金）は、どちらも純度99.99%の純金ですが、買取時の価格には微妙な違いがあります。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>比較項目</th>
                  <th>純金コイン（1oz/31.1g）</th>
                  <th>純金インゴット（30g）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>素材価値（{priceDateJa}時点の目安）</strong></td><td>約{Math.round(31.1 * k24Price).toLocaleString()}円</td><td>約{(30 * k24Price).toLocaleString()}円</td></tr>
                <tr><td><strong>プレミアム</strong></td><td>あり（数千〜数万円の上乗せ）</td><td>なし（素材価値のみ）</td></tr>
                <tr><td><strong>流動性</strong></td><td>高い（世界共通の規格品）</td><td>高い（ブランド品なら特に）</td></tr>
                <tr><td><strong>偽物リスク</strong></td><td>低い（造幣局発行）</td><td>やや高い（ノーブランドの場合）</td></tr>
                <tr><td><strong>保管のしやすさ</strong></td><td>コンパクト</td><td>重量が大きいと嵩張る</td></tr>
              </tbody>
            </table>
          </div>

          <p>純金コインは造幣局が発行する公式製品であるため、偽物リスクが低く、<strong>プレミアム（上乗せ価格）</strong>が付くことがあります。特に発行数が限定的な記念金貨や人気のメイプルリーフ金貨は、素材価値以上の価格で取引されます。</p>

          <p>一方、インゴットは重量が大きいほど効率的（1gあたりの単価が高い）ですが、ブランド（田中貴金属、PAMP等）がないノーブランドのインゴットは分析手数料がかかる場合があります。</p>

          <p><strong>まとめ：</strong>1オンス程度の小口であれば純金コインの方がやや有利。大口（100g以上）であればブランドインゴットの方が取引効率に優れています。</p>

          <h2>K24偽物・メッキ品の見分け方</h2>

          <p>金価格の高騰に伴い、偽物のK24製品も増えています。以下の方法で偽物・メッキ品を見分けることができます。</p>

          <h3>自分でできる簡易チェック</h3>

          <ol>
            <li><strong>磁石テスト：</strong>金は磁石に反応しません。磁石に付く場合は鉄やニッケルが含まれた偽物の可能性大</li>
            <li><strong>重さの確認：</strong>金は非常に重い金属（比重19.3）です。同じサイズの他の金属と比べて明らかに軽い場合は注意が必要</li>
            <li><strong>刻印の確認：</strong>「K24」「999.9」「FINE GOLD」などの刻印があるか。刻印が不鮮明だったり、「K24GP」「K24GF」と書かれている場合はメッキ・金張り</li>
            <li><strong>変色の確認：</strong>K24（純金）は一切変色しません。黒ずみや緑青（ろくしょう）が出ている場合は純金ではない</li>
          </ol>

          <h3>業者による正確な鑑定方法</h3>

          <ul>
            <li><strong>X線蛍光分析（XRF）：</strong>非破壊で金属組成を正確に測定。最も信頼性が高い</li>
            <li><strong>比重計：</strong>水に沈めて比重を計算。K24の比重19.3と比較</li>
            <li><strong>タッチストーン法：</strong>試金石に金をこすりつけ、酸で反応を見る伝統的な方法</li>
          </ul>

          <p>自分で判断できない場合は、<strong>買取業者に持ち込めば無料で鑑定</strong>してもらえます。大手業者はXRF分析装置を完備しているため、数秒で正確な純度がわかります。</p>

          <h2>K24 vs K18 vs K22 — 純度別の買取価格比較</h2>

          <p>「自分の金製品がどの純度なのか」「純度によってどれくらい価格が変わるのか」は気になるポイントです。以下の表で、主要な金の純度と買取価格を比較します。</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>純度表記</th>
                  <th>金の含有率</th>
                  <th>1gあたり買取価格（目安・毎日変動）</th>
                  <th>K24との価格比</th>
                  <th>主な用途</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>K24（24金）</strong></td><td>99.99%</td><td><strong>約{k24Price.toLocaleString()}円</strong></td><td>100%</td><td>インゴット、金貨</td></tr>
                <tr><td><strong>K22（22金）</strong></td><td>91.7%</td><td>約{k22Price.toLocaleString()}円</td><td>約92%</td><td>一部の金貨、高級ジュエリー</td></tr>
                <tr><td><strong>K20（20金）</strong></td><td>83.3%</td><td>約{k20Price.toLocaleString()}円</td><td>約83%</td><td>金歯、一部のジュエリー</td></tr>
                <tr><td><strong>K18（18金）</strong></td><td>75.0%</td><td>約{k18Price.toLocaleString()}円</td><td>約75%</td><td>ジュエリー全般</td></tr>
                <tr><td><strong>K14（14金）</strong></td><td>58.5%</td><td>約{k14Price.toLocaleString()}円</td><td>約58%</td><td>海外ジュエリー、時計</td></tr>
                <tr><td><strong>K10（10金）</strong></td><td>41.7%</td><td>約{k10Price.toLocaleString()}円</td><td>約42%</td><td>カジュアルジュエリー</td></tr>
                <tr><td><strong>K9（9金）</strong></td><td>37.5%</td><td>約{k9Price.toLocaleString()}円</td><td>約38%</td><td>英国ジュエリー</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-warm-gray">※ {priceDateJa}時点。田中貴金属公表のK24店頭買取価格から純度比×業者買取平均係数0.96で算出した参考値（毎朝自動更新）。</p>

          <p>この表から分かるとおり、<strong>買取価格は純度にほぼ比例</strong>します。K24とK18を比べると、K24の方が約33%高い買取価格になります。例えば10gの製品なら、K24は約{(10 * k24Price).toLocaleString()}円、K18は約{(10 * k18Price).toLocaleString()}円で、<strong>約{((k24Price - k18Price) * 10).toLocaleString()}円の差</strong>があります。</p>

          <blockquote>
            <p><strong>ポイント：</strong>K22は日本ではあまり馴染みがありませんが、イギリスのソブリン金貨や南アフリカのクルーガーランド金貨はK22（純度91.7%）です。純金ではありませんが、K24に近い高い純度を持っています。</p>
          </blockquote>

          <CtaBox />

          <h2>K24を高く売るための3つのポイント</h2>

          <ol>
            <li>
              <strong>複数業者に見積もりを取る（相見積もり）</strong>
              <p>K24の買取価格は業者によって1gあたり100〜500円の差が出ます。たとえば100gのインゴットを売却する場合、1gあたり300円の差があれば<strong>30,000円の差額</strong>になります。1kgのインゴットなら<strong>30万円以上の差</strong>です。</p>
              <p>一括査定サービス（ヒカカク！など）を利用すれば、複数の業者に一度に見積もりを取れるので効率的です。</p>
            </li>
            <li>
              <strong>付属品・証明書を揃える</strong>
              <p>インゴットの場合、<strong>品質保証書（アッセイカード）</strong>が付属しているかどうかで買取のスムーズさが変わります。保証書があればX線分析が不要になるため、即座に査定が完了します。</p>
              <p>金貨の場合も、専用ケース・発行証明書があると、収集価値が評価される場合があります。</p>
            </li>
            <li>
              <strong>売却タイミングを見極める</strong>
              <p>金価格は日々変動します。国際金価格の動向と為替レートの両方を確認し、<strong>金価格が高く、円安が進んでいるタイミング</strong>が最も有利です。</p>
              <p>ただし、相場の天井を予測することは困難です。「今の価格で十分な利益が出る」と感じたら、無理に待たずに売却するのも賢明な判断です。2026年現在の相場は歴史的高値圏にあり、売却を検討しやすい時期といえます。</p>
            </li>
          </ol>

          <h2>K24売却時の税金について</h2>

          <p>K24（純金）を売却して利益が出た場合、<strong>譲渡所得</strong>として確定申告が必要になることがあります。税金に関する重要なポイントをまとめます。</p>

          <h3>譲渡所得の計算方法</h3>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>項目</th>
                  <th>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>課税対象</strong></td><td>売却価格 - 取得費（購入価格） - 売却費用</td></tr>
                <tr><td><strong>特別控除</strong></td><td>年間50万円（他の譲渡所得と合算）</td></tr>
                <tr><td><strong>短期譲渡所得</strong></td><td>保有期間5年以内：全額が課税対象</td></tr>
                <tr><td><strong>長期譲渡所得</strong></td><td>保有期間5年超：課税対象の1/2が所得に算入</td></tr>
                <tr><td><strong>支払調書</strong></td><td>1回200万円超の取引で買取業者が税務署に提出</td></tr>
              </tbody>
            </table>
          </div>

          <p>たとえば、10年前に50万円で購入したK24インゴットを76万円で売却した場合：</p>

          <ul>
            <li>売却益：76万円 - 50万円 = 26万円</li>
            <li>特別控除50万円を適用：26万円 - 50万円 = 0円（課税なし）</li>
          </ul>

          <p>この場合、特別控除の範囲内のため<strong>税金はかかりません</strong>。しかし、大きな利益が出る場合は、保有期間が5年を超えているか確認し、長期譲渡所得の優遇を受けるのが有利です。</p>

          <blockquote>
            <p><strong>注意：</strong>購入時のレシートや明細がないと取得費が証明できず、売却額の5%を取得費とみなされる場合があります。購入時の書類は必ず保管しておくことをおすすめします。</p>
          </blockquote>

          <h2>4社比較 — K24買取におすすめの業者</h2>

          <ServiceCaptureGrid />

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>業者名</th>
                  <th>方式</th>
                  <th>K24買取の特徴</th>
                  <th>おすすめの方</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ヒカカク！</strong></td>
                  <td>一括査定</td>
                  <td>複数業者のK24買取価格を一括比較。インゴットの高額取引に特に有効</td>
                  <td>最高値で売りたい</td>
                </tr>
                <tr>
                  <td><strong>買取大吉</strong></td>
                  <td>店頭買取</td>
                  <td>目の前で重量測定・純度検査。その場で現金支払い。全国2,500店舗以上</td>
                  <td>即現金化したい</td>
                </tr>
                <tr>
                  <td><strong>ウリエル</strong></td>
                  <td>出張買取</td>
                  <td>自宅でインゴットや金貨を安全に査定・売却。重い金地金の持ち運び不要</td>
                  <td>自宅で完結したい</td>
                </tr>
                <tr>
                  <td><strong>ティファナ</strong></td>
                  <td>店頭/出張/宅配</td>
                  <td>店頭・出張に対応（宅配買取も受付中・公式 2026年12月26日確認）。K24以外の貴金属もまとめて査定可能</td>
                  <td>方法を選びたい</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>特にインゴットの売却は高額になるため、複数業者の比較が重要です。</strong>1kgのインゴットでは業者間で数十万円の差が出ることもあります。まずはヒカカク！で一括査定を取り、そのうえで個別に交渉するのがおすすめです。</p>

          <CtaBox />

          <h2>K24買取に関するFAQ</h2>

          <div className="space-y-3 not-prose">
            {[
              todayFaq,
              {
                q: "K24のインゴットと金貨で買取価格は異なりますか？",
                a: "はい、異なる場合があります。田中貴金属や徳力本店など有名ブランドのインゴットは信頼性が高く、買取単価が高めになる傾向があります。金貨はプレミアム（付加価値）が付く場合もあり、特に記念金貨や発行数が少ないものは額面以上の価格になることがあります。一般的な地金型金貨（メイプルリーフ等）は金の素材価値に近い価格で取引されます。",
              },
              {
                q: "K24とK18はどれくらい価格差がありますか？",
                a: `K24は純度99.99%、K18は純度75%なので、同じ重量で比較するとK24はK18の約1.33倍の買取価格になります。10gの製品なら約${((k24Price - k18Price) * 10).toLocaleString()}円の差です（${priceDateJa}時点の目安）。最新の目安は本ページ冒頭の「本日のK24買取相場」と重量別早見表（毎朝自動更新）でご確認ください。`,
              },
              {
                q: "K24の純金製品はどこで売るのが一番高いですか？",
                a: "複数の買取業者に見積もりを取って比較するのが最も確実です。ヒカカク！のような一括査定サービスを利用すれば、複数業者の査定価格を一度に比較できます。業者によって1gあたり数百円の差が出るため、重量が大きいインゴットなどでは数万円〜数十万円の差になることもあります。",
              },
              {
                q: "K24の売却時に税金はかかりますか？",
                a: "はい、金の売却益は譲渡所得として課税対象になります。ただし、年間50万円の特別控除があるため、売却益が50万円以内なら実質非課税です。保有期間5年超の場合は長期譲渡所得となり、課税額が半分になります。また、1回の取引で200万円を超える場合は、買取業者が税務署に支払調書を提出します。",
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
          <ExpertQA category="purity" />
        {/* p0-winner-cluster */}
        <div className="not-prose my-8">
          <GoldSimulator />
          <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 mt-8">金種・品目別の買取相場を見る</h2>
          <div className="flex flex-wrap gap-2">
          <Link href="/articles/kin-nobebo-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金の延べ棒・インゴット</Link>
          <Link href="/articles/kin-bracelet-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金ブレスレット買取（喜平・テニス）</Link>
          <Link href="/articles/k22-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">K22（22金）</Link>
          <Link href="/articles/k14-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">K14（14金）</Link>
          <Link href="/articles/kin-yubiwa-kaitori/" className="text-sm bg-cream border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">金の指輪・リング</Link>
          <Link href="/souba-dashboard/" className="text-sm bg-amber/15 border border-amber/50 text-amber-dark font-bold rounded-lg px-3 py-2 hover:bg-amber/25">相場ダッシュボードで見る</Link>
          </div>
        </div>
          <RelatedArticles
            currentSlug="k24-kaitori"
            relatedSlugs={["k22-kaitori", "kinseido-kaitori-guide", "k14-kaitori", "kin-necklace-kaitori", "kin-yubiwa-kaitori", "kin-bracelet-kaitori", "kin-nobebo-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "tokyo-kin-kaitori", "osaka-kin-kaitori"]}
          />

          <DealerComparisonTable
          heading="K24（純金）買取に強い業者 7社比較"
          intro="K24・純金製品の買取依頼前に、各業者の対応範囲・手数料を公式情報で比較することをおすすめします。"
          />
          <h2>まとめ</h2>

          <p>K24（純金）は純度99.99%の最も価値が高い金であり、インゴット・金貨・ジュエリーなどさまざまな形で保有されています。</p>

          <p>金の買取相場は毎日変動します。最新の目安は本ページ冒頭の「本日のK24買取相場」と重量別早見表（毎朝自動更新）でご確認ください。2020年の約6,600円/gから約{Math.round((k24Price / 6600) * 10) / 10}倍に上昇しており、保有している純金製品を売却するには絶好のタイミングと言えます。</p>

          <p>K24を最高値で売るためのポイントは以下の3つです。</p>

          <ol>
            <li><strong>複数業者に相見積もりを取る</strong>（一括査定が効率的）</li>
            <li><strong>付属品・証明書を揃える</strong>（インゴットのアッセイカード等）</li>
            <li><strong>相場を確認し、納得できる価格で売却する</strong></li>
          </ol>

          <p>特にインゴットや金貨は高額取引になるため、業者選びが重要です。まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で複数業者の買取価格を比較してみてください。査定は無料です。</p>
        </article>
      </div>
    </>
  );
}
