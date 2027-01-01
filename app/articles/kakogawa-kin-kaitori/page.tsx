import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { PurityPriceTable } from "@/components/PurityPriceTable";
import Link from "next/link";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import RelatedArticles from "@/components/RelatedArticles";
import { NearbyAreas } from "@/components/NearbyAreas";
import { LocalStores } from "@/components/LocalStores";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

function BreadcrumbSchema() {
  const d = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "加古川の金買取おすすめ", item: "https://gold-biyori.com/articles/kakogawa-kin-kaitori/" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

function ArticleSchema() {
  const d = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】加古川の金買取おすすめ業者ガイド — 相場・方法・高く売るコツ",
    description: "加古川で金を高く売るならどこ？加古川の金買取相場、店頭・出張・宅配の方法別比較、兵庫県で高く売るポイントと注意点を公開情報をもとに解説します。",
    datePublished: "2026-06-05",
    dateModified: "2026-12-31",
    author: { "@type": "Organization", name: "金買取びより編集部" },
    publisher: { "@type": "Organization", name: "金買取びより" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

function FaqSchema() {
  const d = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "加古川で金買取の価格が高い業者の選び方は？", acceptedAnswer: { "@type": "Answer", text: "加古川では複数の買取業者を比較することが重要です。同じ純度・重量でも、業者によって1gあたりの査定額が異なる場合があります。ヒカカク！の一括査定などで複数社から見積もりを取り、査定額を比較したうえで業者を選ぶことをおすすめします。" } },
      { "@type": "Question", name: "加古川で金を即日現金化できますか？", acceptedAnswer: { "@type": "Answer", text: "はい、店頭買取であれば査定後その場で現金を受け取れます。JR加古川駅から徒歩3分の買取大吉 加古川カピル店は「その場で査定、即現金払い」「予約不要」、徒歩2分のおたからや 加古川ヤマトヤシキ店は「その場で現金支払い致します」と公式サイトで案内しています（2026年12月31日確認）。" } },
      { "@type": "Question", name: "加古川で出張買取は利用できますか？", acceptedAnswer: { "@type": "Answer", text: "ウリエルは公式の出張対応エリアに兵庫県を含めています（一部対応できない市町村あり）。ティファナの出張エリアは東京・埼玉・神奈川・千葉の一部地域のため、兵庫県は対象外です。出張費・査定料は無料で、自宅で金製品の売却が完了するため、外出が難しい方や量が多い方に適しています。" } },
      { "@type": "Question", name: "加古川の金買取で必要な持ち物は？", acceptedAnswer: { "@type": "Answer", text: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必須です。古物営業法で買取時の身分証提示が義務付けられています。保証書や箱などの付属品があれば、査定額が上がる場合があります。" } },
      { "@type": "Question", name: "加古川と都心部で金の買取価格に差はありますか？", acceptedAnswer: { "@type": "Answer", text: "純度・重量が同じなら金の地金価値は全国共通ですが、業者の経費や競争状況により提示額に差が出ます。一括査定や宅配買取を利用すれば、地域を問わず複数の業者の査定額を比較できます。" } }
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "【2026年最新】加古川の金買取おすすめ業者ガイド — 相場・方法・高く売るコツ",
  description: "加古川で金を高く売るならどこ？加古川の金買取相場、店頭・出張・宅配の方法別比較、兵庫県で高く売るポイントと注意点を公開情報をもとに解説します。",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://gold-biyori.com/articles/kakogawa-kin-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">加古川で金の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">複数社の査定額を比較することをおすすめします。査定はいずれも無料です。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function KakogawaKinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/region-hyogo.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-hyogo-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">加古川の金買取おすすめ</span></li>
        </ol>
      </nav>

      <div className="article-hero mb-8">
        <Image src="/images/article-hero-area.png" alt="加古川の金買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>

      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">【2026年最新】加古川の金買取おすすめ業者ガイド</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

        <p>加古川市は東播磨地域の中核都市です。JR加古川駅の徒歩圏のほか、米田町・神野町・別府町に買取店があります。</p>

        <p>「加古川で金を売るならどこがいい？」「相場はいくら？」——この記事では、加古川での金買取に役立つ<strong>相場・方法・高く売るコツ</strong>を、公開情報にもとづいてまとめました。</p>
        <ul>
          <li>加古川の金買取相場（{priceDateJa}時点の目安）</li>
          <li>店頭・出張・宅配・一括査定の方法別比較</li>
          <li>加古川で金を高く売るためのポイント</li>
          <li>送客先4社の特徴と選び方</li>
        </ul>

        <h2>加古川の金買取相場（毎日自動更新）</h2>
        <p>金の地金価格は世界共通の国際相場で決まり、純度と重量で買取額が算出されます。最新の加古川での買取目安は以下のとおりです（毎日自動更新）。</p>
        <PurityPriceTable />
        <p>金相場は歴史的な高値圏で推移しています。加古川でも、まとまった量や高純度の金製品は高額査定が期待できます。最新の相場は<Link href="/articles/kin-kaitori-souba/">金買取相場一覧</Link>で確認できます。</p>

        <h2>加古川の主な金買取エリア</h2>
        <h3>JR加古川駅の南側（加古川町篠原町）</h3>
        <p><strong>JR加古川駅</strong>の南口から徒歩2分の加古川ヤマトヤシキ3階におたからや 加古川ヤマトヤシキ店、徒歩3分の加古川カピル1階に買取大吉 加古川カピル店があります。どちらの店舗も、公式サイトで近くの駐車場として加古川駅前立体駐車場を案内しています。</p>
        <h3>米田町・神野町・別府町</h3>
        <p>米田町のマックスバリュ加古川西店に買取大吉 西加古川店、神野町石守に買取大吉 神野石守店、別府町のアリオ加古川 アネックス館2階に買取大吉 アリオ加古川店があります。神野石守店は、店舗敷地内に無料の専用駐車場があります。アリオ加古川店は山陽電鉄 別府駅から徒歩5分です。</p>

        <LocalStores citySlug="kakogawa-kin-kaitori" cityLabel="加古川" pref="兵庫県" />

        <CtaBox />

        <h2>加古川での金買取方法を比較</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>方法</th><th>おすすめ業者</th><th>メリット</th><th>おすすめの方</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>店頭買取</strong></td><td>買取大吉</td><td>即日現金化・目の前で計量</td><td>すぐに現金化したい方</td></tr>
              <tr><td><strong>出張買取</strong></td><td>ウリエル</td><td>自宅で完結・量が多い場合も依頼しやすい</td><td>外出が難しい方</td></tr>
              <tr><td><strong>宅配買取</strong></td><td>ティファナ（受付中・公式 2026年12月26日確認）</td><td>ティファナの宅配買取は送料・宅配キットが無料です。買い取れる品目は公式サイトでご確認ください</td><td>—</td></tr>
              <tr><td><strong>一括査定</strong></td><td>ヒカカク！</td><td>複数業者を一度に比較</td><td>複数社の査定額を比較したい方</td></tr>
            </tbody>
          </table>
        </div>
        <p>加古川にお住まいの方は<strong>「一括査定で相場を把握 → 最高値の店舗・出張で売却」</strong>の流れをおすすめします。あわせて<Link href="/articles/kaitori-houhou-hikaku/">買取方法の比較</Link>もご参照ください。</p>

        <h2>加古川で金を高く売る5つのポイント</h2>
        <ol>
          <li><strong>最低3社に見積もりを取る</strong><p>1社だけで決めず、複数社から見積もりを取ることをおすすめします。一括査定を利用すれば、一度に複数社の査定額を比較できます。</p></li>
          <li><strong>純度と重量を事前に把握する</strong><p>刻印（K24・K18など）と重さの目安を知っておくと、提示額が適正か判断しやすくなります。<Link href="/articles/kin-omosa-hakarikata/">重さの量り方</Link>もご参照ください。</p></li>
          <li><strong>付属品を揃える</strong><p>ブランドジュエリーは保証書・箱があると評価が上がる場合があります。</p></li>
          <li><strong>手数料無料の業者を選ぶ</strong><p>査定料・精錬費などを差し引く業者もあります。買取大吉・ティファナ・ウリエルは査定料・手数料の無料を公式に明記しています。ヒカカク！経由の場合は、手数料・返送料を申し込み先の業者ごとにご確認ください。</p></li>
          <li><strong>相場の高いタイミングを狙う</strong><p>金価格は日々変動します。<Link href="/articles/kin-uridoki-2026/">売り時の見極め方</Link>もあわせてご確認ください。</p></li>
        </ol>

        <h2>加古川の金買取で利用できる送客先4社</h2>
        <p>当サイトでは、兵庫県でも利用できる以下の4サービスをおすすめしています。</p>
        <ul>
          <li><strong>ヒカカク！</strong>：複数の業者へ一括で査定を依頼でき、査定額を比較できる</li>
          <li><strong>買取大吉</strong>：全国展開の大手チェーン。予約不要で即日現金化に対応</li>
          <li><strong>ウリエル</strong>：出張買取が中心（店頭買取は川崎店のみ・宅配買取の案内は公式サイトになし）。出張費・査定料すべて無料</li>
          <li><strong>ティファナ</strong>：店頭・出張に対応（宅配買取も受付中・公式 2026年12月26日確認）</li>
        </ul>
        <ServiceCaptureGrid />

        <CtaBox />

        <h2>加古川の金買取 注意点</h2>
        <h3>押し買いに注意</h3>
        <p>事前の約束なく自宅を訪問し、強引に買い取る「押し買い」のトラブルが各地で報告されています。訪問を約束していない業者による勧誘は、特定商取引法で禁止されています。</p>
        <h3>クーリング・オフ制度</h3>
        <p>出張買取には、特定商取引法によりクーリング・オフ（8日間）が適用されます。店頭への持ち込みは適用外のため、高額品の売却は慎重にご判断ください。詳しくは<Link href="/articles/kin-kaitori-sagi/">買取詐欺・トラブル対策</Link>をご参照ください。</p>

        <h2>加古川の金買取に関するFAQ</h2>
        <div className="space-y-3 not-prose">
          {[
            {
              q: "加古川で金買取の価格が高い業者の選び方は？",
              a: "加古川では複数の買取業者を比較することが重要です。同じ純度・重量でも、業者によって1gあたりの査定額が異なる場合があります。ヒカカク！の一括査定などで複数社から見積もりを取り、査定額を比較したうえで業者を選ぶことをおすすめします。",
            },
            {
              q: "加古川で金を即日現金化できますか？",
              a: "はい、店頭買取であれば査定後その場で現金を受け取れます。JR加古川駅から徒歩3分の買取大吉 加古川カピル店は「その場で査定、即現金払い」「予約不要」、徒歩2分のおたからや 加古川ヤマトヤシキ店は「その場で現金支払い致します」と公式サイトで案内しています（2026年12月31日確認）。",
            },
            {
              q: "加古川で出張買取は利用できますか？",
              a: "ウリエルは公式の出張対応エリアに兵庫県を含めています（一部対応できない市町村あり）。ティファナの出張エリアは東京・埼玉・神奈川・千葉の一部地域のため、兵庫県は対象外です。出張費・査定料は無料で、自宅で金製品の売却が完了するため、外出が難しい方や量が多い方に適しています。",
            },
            {
              q: "加古川の金買取で必要な持ち物は？",
              a: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必須です。古物営業法で買取時の身分証提示が義務付けられています。保証書や箱などの付属品があれば、査定額が上がる場合があります。",
            },
            {
              q: "加古川と都心部で金の買取価格に差はありますか？",
              a: "純度・重量が同じなら金の地金価値は全国共通ですが、業者の経費や競争状況により提示額に差が出ます。一括査定や宅配買取を利用すれば、地域を問わず複数の業者の査定額を比較できます。",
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
        <ExpertQA category="region" />
        <NearbyAreas pref="兵庫県" areas={[{ slug: "akashi-kin-kaitori", label: "明石" }, { slug: "amagasaki-kin-kaitori", label: "尼崎" }, { slug: "himeji-kin-kaitori", label: "姫路" }, { slug: "hyogo-ken-kin-kaitori", label: "兵庫県" }, { slug: "itami-kin-kaitori", label: "伊丹" }, { slug: "kawanishi-kin-kaitori", label: "川西" }, { slug: "kobe-kin-kaitori", label: "神戸" }, { slug: "nishinomiya-kin-kaitori", label: "西宮" }]} />
        <RelatedArticles currentSlug="kakogawa-kin-kaitori" relatedSlugs={["himeji-kin-kaitori", "akashi-kin-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kin-takaku-uru", "daikichi-vs-nanboya", "kin-kaitori-sagi"]} />

        <DealerComparisonTable
          heading="加古川の金買取で利用できる主要サービス比較"
          intro="兵庫県でも利用できる金買取サービスを公式情報で比較しました。"
        />

        <h2>まとめ</h2>
        <p>加古川で金を高く売るには、<strong>複数業者の比較</strong>が重要です。金相場は歴史的な高値圏にあるため、お手元の金製品を見直す機会としてご活用ください。</p>
        <p>まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で、お手持ちの金の買取価格をご確認いただけます。査定は無料です。</p>
      </article>
    </div>
    </>
  );
}
