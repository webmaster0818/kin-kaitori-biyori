import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { PurityPriceTable } from "@/components/PurityPriceTable";
import { TodayPriceAnswer } from "@/components/TodayPriceAnswer";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { NearbyAreas } from "@/components/NearbyAreas";
import { LocalStores } from "@/components/LocalStores";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";
/* live-price-consts */
const _LPP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const _LPT = goldData.tanaka_official as Record<string, number>;
const LP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const LP_K18 = Math.round(_LPP.k18).toLocaleString();
const LP_K24 = Math.round(_LPP.k24).toLocaleString();

function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "名古屋の金買取おすすめ", item: "https://gold-biyori.com/articles/nagoya-kin-kaitori/" },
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
      { "@type": "Question", name: "名古屋で金買取の価格が高いエリアはどこですか？", acceptedAnswer: { "@type": "Answer", text: "名古屋駅周辺・栄・大須エリアが金買取の激戦区です。特に大須は宝石・貴金属の専門店が集まるエリアとして知られ、競争による高値が期待できます。ただし店舗間の価格差があるため、複数店での比較が重要です。" } },
      { "@type": "Question", name: "名古屋の金買取で即日現金化できますか？", acceptedAnswer: { "@type": "Answer", text: "はい、店頭買取であれば査定後その場で現金を受け取れます。買取大吉やおたからやなどの大手チェーンは名古屋市内に多数の店舗があり、予約不要で即日現金化が可能です。" } },
      { "@type": "Question", name: "名古屋で出張買取に対応している業者はありますか？", acceptedAnswer: { "@type": "Answer", text: "ウリエル（公式の出張対応エリアに愛知県を含む。一部対応できない市町村あり）など、名古屋で出張買取に対応している業者があります。ティファナの出張エリアは東京・埼玉・神奈川・千葉の一部地域のため、愛知県は対象外です。出張費・査定料は無料で、自宅にいながら金の売却が完結します。" } },
      { "@type": "Question", name: "名古屋と東京で金の買取価格に差はありますか？", acceptedAnswer: { "@type": "Answer", text: "基本的に大きな差はありません。金の買取価格は国際相場に連動しているため、名古屋でも東京でもほぼ同じ水準です。ただし買取価格は業者ごとに異なるため、複数の店で見積もりを取って比べてください。" } },
      { "@type": "Question", name: "名古屋の金買取で必要な持ち物は？", acceptedAnswer: { "@type": "Answer", text: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必要です。古物営業法は買取額1万円以上の取引で本人確認を義務付けています（1万円未満は原則免除。警視庁の古物商向けチェック表）。マイナンバーが必要になるのは、金地金・白金地金・金貨・白金貨を200万円超で売るときです（業者が税務署へ支払調書を出すため。国税庁）。付属品（保証書・箱）があれば査定額が上がる場合があります。" } },
      { "@type": "Question", name: "名鉄名古屋駅や久屋大通駅の近くに金買取店はありますか？", acceptedAnswer: { "@type": "Answer", text: "名鉄名古屋駅は地下街サンロード・エスカに「なんぼや」が直結しています。久屋大通駅は直下のセントラルパーク地下街に「バイセル」が徒歩1分です。栄・大須にも大手が集中しており、名駅・栄・久屋大通・大須のいずれも駅近で比較できます。" } },
      { "@type": "Question", name: "栄生駅の近くでブランド品も買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "買取大吉 中村栄生店（名鉄名古屋本線 栄生駅より徒歩5分・10:00〜18:00・年中無休〔お盆・年末年始除く〕）は、公式の買取品目に時計・バッグ・財布・服と金・貴金属、宝石・ジュエリーを掲載しており、金とブランド品をまとめて査定に出せます。買取強化ブランドはロレックス・オメガ・エルメス・シャネル・ルイ・ヴィトン・カルティエ・ティファニーなどです（2026年10月22日確認）。もう1店比べるなら、名鉄で1駅の名鉄名古屋駅側にKOMEHYO 名駅店（10:30〜19:30・取扱はジュエリー・時計・ブランドバッグ・ブランド衣料）があります。" } },
      { "@type": "Question", name: "近鉄名古屋駅の近くに金買取店はありますか？", acceptedAnswer: { "@type": "Answer", text: "あります。なんぼや 名古屋サンロード店（ナゴヤ地下街サンロード／中村区名駅4-7-25先）が、公式表記で近鉄名古屋駅 正面出口より徒歩1分です。営業は10:00〜20:00（施設に準ずる）で、金・プラチナ・貴金属に対応しています（2026年10月23日確認）。比較サイトに載っている「おたからや 近鉄パッセ店」は、公式の店舗ページが名古屋本店へ転送されており、営業を確認できませんでした（2026年10月22日確認）。" } },
      { "@type": "Question", name: "栄生駅の近くに金買取店はありますか？", acceptedAnswer: { "@type": "Answer", text: "あります。買取大吉 中村栄生店が名鉄名古屋本線 栄生駅より徒歩5分（名古屋市中村区佐古前町2番49号）で、営業時間は10:00〜18:00・年中無休（お盆・年末年始を除く）です。金・貴金属に加え宝石・ジュエリーも買取品目にあり、公式にはエルメス・シャネル・ルイ・ヴィトン・カルティエ・ティファニーなどが買取強化ブランドとして掲載されています（2026年10月11日に公式店舗ページで確認）。" } },
      { "@type": "Question", name: "名古屋大学駅の近くに金買取店はありますか？", acceptedAnswer: { "@type": "Answer", text: "名古屋大学駅（名城線）の目の前には見当たりませんが、エコリング 名古屋本山店が公式表記で名古屋大学駅から徒歩11分（本山駅から徒歩5分）です。営業は11:00〜18:30・毎週水曜定休。名城線で1駅の本山駅にはおたからや 本山店（本山駅より徒歩2分・10:00〜18:00・日曜定休。おたからや公式の店舗一覧の表記は日曜日・祝日）、2駅先の八事駅には KOMEHYO買取センター八事（2番出口より徒歩1分・10:00〜19:00）があります（2026年11月7日に各店の店舗ページで再確認）。" } },
      { "@type": "Question", name: "本陣駅・ささしまライブ駅・堀田駅の近くに金買取店はありますか？", acceptedAnswer: { "@type": "Answer", text: "ささしまライブ駅は、おたからや マックスバリュ太閤店（名古屋市中村区太閤1丁目19-42・10:00〜19:00・年中無休）が駅から直線で約470mです（公式のアクセス表記は「名古屋駅より徒歩4分」・2026年10月27日確認）。本陣駅は、エコリング 名古屋中村店（名古屋市中村区鳥居通3-35・11:00〜18:30・毎週水曜定休）が公式表記で本陣駅から徒歩6分（430m）です（2026年11月20日確認）。東山線で2駅の名古屋駅に出れば、なんぼや 名古屋サンロード店（東山線 名古屋駅 南改札より徒歩1分程度・10:00〜20:00）なども使えます。堀田駅は、駅からの徒歩圏に金買取店を確認できませんでした。堀田駅からは名鉄で金山、名城線で矢場町・栄へ。移動が難しければ無料の出張買取・宅配買取で自宅から売れます。" } },
      { "@type": "Question", name: "ささしまライブ駅・本陣駅でブランド品や宝石を売るならどこですか？", acceptedAnswer: { "@type": "Answer", text: "ささしまライブ駅なら、駅から直線約470mのおたからや マックスバリュ太閤店です。店舗ページの買取可能商品に金、宝石・ダイヤ、ブランド、ブランド時計が載っています（2026年11月20日確認）。本陣駅なら、駅から徒歩6分（430m）のエコリング 名古屋中村店（11:00〜18:30・毎週水曜定休）で、店舗ページにブランドのバッグ・財布・時計と貴金属・宝石の買取が載っています（2026年11月20日確認）。もう1店比べるなら東山線で2駅の名古屋駅へ。金とブランド品をまとめて出すならなんぼや 名古屋サンロード店、ブランドバッグ・時計・ジュエリーを比べるならサンロードS5出口のKOMEHYO 名駅店（10:30〜19:30・買取は2階）です（2026年10月27日確認）。" } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

function ArticleSchema() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "名古屋の金・ブランド買取｜栄生・近鉄名古屋・本陣・ささしまライブ 駅別の店舗と徒歩分【2026年12月】",
    datePublished: "2026-04-24",
    dateModified: "2026-12-12",
    author: { "@type": "Organization", name: "金買取びより" },
    publisher: { "@type": "Organization", name: "金買取びより", url: "https://gold-biyori.com" },
    description: "栄生駅は徒歩5分に買取大吉（金・宝石・ブランド品）、近鉄名古屋駅は正面出口徒歩1分になんぼや、ささしまライブ駅は直線約470mにおたからや。本陣駅は徒歩6分にエコリング（金・宝石・ブランド）。駅別に金・宝石・ブランドの買取店を公式で確認（2026年12月2日）。",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />;
}

const [, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `2026年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "名古屋の金・ブランド買取｜栄生・近鉄名古屋・本陣・ささしまライブ 駅別の店舗と徒歩分【2026年12月】",
  description:
    "栄生駅は徒歩5分に買取大吉（金・宝石・ブランド品）、近鉄名古屋駅は正面出口徒歩1分になんぼや、ささしまライブ駅は直線約470mにおたからや。本陣駅は徒歩6分にエコリング（金・宝石・ブランド）。駅別に金・宝石・ブランドの買取店を公式で確認（2026年12月2日）。",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://gold-biyori.com/articles/nagoya-kin-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">名古屋で金の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">名古屋には多くの買取業者があります。複数社の査定額を比較することをおすすめします。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function NagoyaKinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/region-aichi-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-aichi-a-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">名古屋の金買取おすすめ</span></li>
        </ol>
      </nav>

      <div className="article-hero mb-8">
          <Image src="/images/article-hero-area.png" alt="地域の金買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">名古屋の金・ブランド買取｜栄生・近鉄名古屋・本陣・ささしまライブ 駅別の店舗と徒歩分【2026年12月】</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

        <div className="bg-white border-2 border-accent/30 rounded-xl p-5 md:p-6 mb-6 not-prose">
          <p className="font-bold text-navy text-lg mb-3">駅名で即答：いちばん近い金・ブランド買取店</p>
          <ul className="space-y-2 text-sm md:text-base">
            <li><strong>栄生駅</strong> → 買取大吉 中村栄生店（徒歩5分・10:00〜18:00・年中無休）。金・宝石・ブランド品とも同じ店で査定。<a href="#sako" className="text-accent-dark underline">詳しく</a></li>
            <li><strong>近鉄名古屋駅</strong> → なんぼや 名古屋サンロード店（正面出口 徒歩1分・地下街・10:00〜20:00）。<a href="#kintetsu-nagoya" className="text-accent-dark underline">詳しく</a></li>
            <li><strong>ささしまライブ駅</strong>（金・宝石・ブランド）→ おたからや マックスバリュ太閤店（中村区太閤1-19-42・駅から直線約470m・10:00〜19:00・年中無休）。店舗ページの買取可能商品に金・宝石/ダイヤ・ブランド・ブランド時計。<a href="#honjin-sasashima" className="text-accent-dark underline">詳しく</a></li>
            <li><strong>本陣駅</strong>（金・宝石・ブランド）→ エコリング 名古屋中村店（中村区鳥居通3-35・公式表記で本陣駅から徒歩6分〔430m〕・11:00〜18:30・毎週水曜定休）。店舗ページに金・貴金属、宝石、ブランドバッグ・時計の買取を掲載。もう1店比べるなら東山線で2駅の名古屋駅（なんぼや 名古屋サンロード店・KOMEHYO 名駅店）。<a href="#honjin-sasashima" className="text-accent-dark underline">詳しく</a></li>
            <li><strong>久屋大通駅</strong> → バイセル 名古屋栄セントラルパーク店（南改札 徒歩1分・月〜土21時まで）。別の会社では質屋かんてい局 名古屋栄錦三丁目店（4番出口 徒歩約2分・13:00〜22:00・日曜定休）。<Link href="/articles/hisayaodori-eki-kin-kaitori/" className="text-accent-dark underline">久屋大通駅の専用記事</Link></li>
            <li><strong>妙音通駅・堀田駅</strong> → 徒歩圏に店なし。金山（さてい屋 東口徒歩2分）・大須・栄へ移動するか出張・宅配。<a href="#hotta" className="text-accent-dark underline">詳しく</a></li>
          </ul>
          <p className="font-bold text-navy mt-4 mb-2">ささしまライブ駅・本陣駅・栄生駅：金・宝石・ブランドを売れる最寄り店</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gold-bg"><th className="border border-warm-border p-2 text-left">駅</th><th className="border border-warm-border p-2 text-left">最寄りの店（駅から）</th><th className="border border-warm-border p-2 text-left">金</th><th className="border border-warm-border p-2 text-left">宝石</th><th className="border border-warm-border p-2 text-left">ブランド</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-warm-border p-2"><strong>ささしまライブ駅</strong></td><td className="border border-warm-border p-2">おたからや マックスバリュ太閤店（直線約470m／公式表記は「名古屋駅より徒歩4分」・10:00〜19:00・年中無休）</td><td className="border border-warm-border p-2">○ 金</td><td className="border border-warm-border p-2">○ 宝石・ダイヤ</td><td className="border border-warm-border p-2">○ ブランド・ブランド時計</td></tr>
                <tr><td className="border border-warm-border p-2"><strong>本陣駅</strong></td><td className="border border-warm-border p-2">エコリング 名古屋中村店（徒歩6分・430m／11:00〜18:30・毎週水曜定休）</td><td className="border border-warm-border p-2">○ 金・貴金属</td><td className="border border-warm-border p-2">○ ジュエリー・宝石</td><td className="border border-warm-border p-2">○ バッグ・財布・時計</td></tr>
                <tr><td className="border border-warm-border p-2"><strong>栄生駅</strong></td><td className="border border-warm-border p-2">買取大吉 中村栄生店（徒歩5分／10:00〜18:00・年中無休〔お盆・年末年始除く〕）</td><td className="border border-warm-border p-2">○ 金・貴金属</td><td className="border border-warm-border p-2">○ 宝石・ジュエリー</td><td className="border border-warm-border p-2">○ 時計・バッグ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-2">○＝各店の公式店舗ページの買取品目に載っているもの（2026年12月2日確認）。出典：<a href="https://www.otakaraya-shop.jp/taiko/" target="_blank" rel="noopener noreferrer nofollow">おたからや マックスバリュ太閤店</a>／<a href="https://www.eco-ring.com/shop/aichi/nagoya-nakamura/nagoyanakamura" target="_blank" rel="noopener noreferrer nofollow">エコリング 名古屋中村店</a>／<a href="https://www.kaitori-daikichi.jp/store/nakamura-sako/" target="_blank" rel="noopener noreferrer nofollow">買取大吉 中村栄生店</a></p>
          <p className="text-xs text-warm-gray mt-3">各社の公式店舗ページの表記（2026年12月12日に再確認。エコリング2店〔本陣駅の名古屋中村店・名古屋大学駅の名古屋本山店〕は公式ページが取得できず、中村店は12月2日・本山店は11月7日の確認のまま。詳しくは下の早見表の出典欄）。ほかの駅は<a href="#stations" className="text-accent-dark underline">駅別早見表</a>へ。</p>
        </div>

        <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-5 md:p-6 mb-8 not-prose">
          <p className="font-bold text-navy text-lg mb-3">名古屋で金を売る際の目的別の選び方</p>
          <ul className="space-y-2 text-sm md:text-base">
            <li>⏱️ <strong>すぐ売りたい・駅近で探す</strong> → 名駅（なんぼや サンロード/エスカ）・栄・久屋大通・大須に大手が集中。<a href="#stations" className="text-accent-dark underline">駅別に探す</a></li>
            <li>💰 <strong>高く売りたい</strong> → 複数社の相見積もりをおすすめします。まず<a href="/articles/ikkatsu-satei-hikaku/" className="text-accent-dark underline">一括査定で比較</a>し、地金は大須の専門店も検討。</li>
            <li>🧾 <strong>手数料を抑えたい</strong> → 宅配返送料・振込手数料は業者によって異なります。<a href="/articles/kin-kaitori-tesuryo-hikaku/" className="text-accent-dark underline">手数料13社比較</a>で無料の業者をご確認ください。</li>
          </ul>
        </div>

        <TodayPriceAnswer purity="k18" />

        <h2 id="stations">名古屋の駅別に金買取店を探す</h2>

        <p>「栄生駅」「近鉄名古屋駅」など<strong>最寄り駅から探したい</strong>方向けに、駅ごとに徒歩圏内の実在店舗をまとめました。店舗が見当たらない駅は、出張買取・宅配買取を利用する選択肢をご案内します（掲載は各社公式店舗ページで確認した実在店のみ）。</p>
        <nav aria-label="駅から探す" className="not-prose bg-white border border-warm-border rounded-xl p-4 my-4 text-sm">
          <p className="font-bold mb-2">駅名から探す</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            <li><a href="#sako" className="text-accent-dark underline">栄生駅（金・ブランド）</a></li>
            <li><a href="#kintetsu-nagoya" className="text-accent-dark underline">近鉄名古屋駅・名鉄名古屋駅・名古屋駅</a></li>
            <li><a href="#honjin-sasashima" className="text-accent-dark underline">本陣駅・ささしまライブ駅</a></li>
            <li><a href="#hisayaodori" className="text-accent-dark underline">久屋大通駅</a></li>
            <li><a href="#sakae" className="text-accent-dark underline">栄駅・栄町駅・矢場町駅</a></li>
            <li><a href="#nagoya-daigaku" className="text-accent-dark underline">名古屋大学駅・本山駅・八事駅</a></li>
            <li><a href="#osu" className="text-accent-dark underline">大須観音駅・上前津駅</a></li>
            <li><a href="#kanayama" className="text-accent-dark underline">金山駅</a></li>
            <li><a href="#hotta" className="text-accent-dark underline">堀田駅・妙音通駅</a></li>
          </ul>
        </nav>

        <h3>駅別早見表：最寄りの金買取店・駅からの徒歩分・営業時間</h3>
        <p>住所・アクセス・営業時間は、各社の公式店舗ページの表記をそのまま掲載しています（<strong>2026年12月12日再確認</strong>。エコリング2店は公式ページが取得できず、名古屋中村店は12月2日・名古屋本山店は11月7日の確認）。祝日や施設の休業日で変わることがあるため、来店前に公式ページでご確認ください。</p>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>駅</th>
                <th>店舗（住所）</th>
                <th>駅からのアクセス（公式表記）</th>
                <th>営業時間・定休日</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>栄生駅</strong>（名鉄・<a href="#sako" className="text-accent-dark underline">金・ブランド</a>）</td><td>買取大吉 中村栄生店（中村区佐古前町2番49号）</td><td>名鉄名古屋本線 栄生駅より徒歩5分</td><td>10:00〜18:00／年中無休（お盆・年末年始除く）</td></tr>
              <tr><td><strong>近鉄名古屋駅・名鉄名古屋駅</strong>（<a href="#kintetsu-nagoya" className="text-accent-dark underline">詳しく</a>）</td><td>なんぼや 名古屋サンロード店（中村区名駅4-7-25先 ナゴヤ地下街サンロード）</td><td>近鉄名古屋駅 正面出口より徒歩1分／名鉄名古屋駅 中央改札口より徒歩3分／東山線 名古屋駅 南改札より徒歩1分程度</td><td>10:00〜20:00／施設に準ずる</td></tr>
              <tr><td><strong>JR名古屋駅</strong></td><td>なんぼや 名古屋エスカ店（中村区椿町6-9 エスカ地下街）</td><td>JR名古屋駅 中央口より徒歩1分程度</td><td>10:00〜20:00／エスカ定休日に準ずる</td></tr>
              <tr><td><strong>JR名古屋駅・地下鉄名古屋駅</strong></td><td>バイセル KITTE名古屋店（中村区名駅1-1-1 JPタワー名古屋 KITTE名古屋 2階）※</td><td>JR名古屋駅 桜通口より徒歩5分／地下鉄名古屋駅 中改札北口より徒歩5分</td><td>10:00〜20:00／1月1日休</td></tr>
              <tr><td><strong>久屋大通駅</strong></td><td>バイセル 名古屋栄セントラルパーク店（中区錦3-15-13 セントラルパーク地下街B1F）</td><td>桜通線・名城線 久屋大通駅 南改札より徒歩1分</td><td>月〜土 10:00〜21:00／日・祝 10:00〜20:00（<Link href="/articles/hisayaodori-eki-kin-kaitori/" className="text-accent-dark underline">久屋大通駅の詳しい記事</Link>）</td></tr>
              <tr><td><strong>久屋大通駅・栄駅</strong></td><td>質屋かんてい局 名古屋栄錦三丁目店（中区錦3-8-8-2）</td><td>地下鉄 久屋大通駅 4番出口より徒歩約2分／栄駅 1番出口より徒歩約5分</td><td>13:00〜22:00／日曜定休（年末年始も休み）</td></tr>
              <tr><td><strong>久屋大通駅・栄駅・栄町駅</strong>（名鉄瀬戸線）</td><td>バイセル 栄セントラルパーク2号店（中区錦3-15-13先 セントラルパーク地下街49番区画）※</td><td>久屋大通駅 南改札口より徒歩5分／栄駅 東山線 東改札・名鉄瀬戸線より徒歩5分</td><td>11:00〜20:00（施設に準ずる）</td></tr>
              <tr><td><strong>栄駅</strong></td><td>なんぼや メルサ栄店（中区栄3-4-5 メルサ栄本店4F）</td><td>栄駅 S7a・S7b出口より徒歩1分程度</td><td>10:00〜20:00（最終受付19:30）／施設に準ずる</td></tr>
              <tr><td><strong>栄駅</strong></td><td>大黒屋 質名古屋栄買取センター（中区栄3-7-9 新鏡栄ビル2F）</td><td>サカエチカ S7a出口より徒歩1分／栄駅 8番出口より徒歩3分</td><td>10:30〜19:30／定休日なし</td></tr>
              <tr><td><strong>栄駅</strong></td><td>堀田商事 栄地下店（中区栄3-5-12先 栄地下街南一番街）</td><td>名城線 栄駅 南改札口／東山線 栄駅 中改札口 すぐ</td><td>10:00〜19:00／年中無休</td></tr>
              <tr><td><strong>栄駅</strong></td><td>KOMEHYO買取センター 栄森の地下街（中区栄3-5-12先）※ブランド品・ジュエリー中心</td><td>地下鉄栄駅 中改札出てすぐ</td><td>10:00〜19:00</td></tr>
              <tr><td><strong>矢場町駅</strong></td><td>おたからや 名古屋本店（中区栄3-27-7）</td><td>名城線 矢場町駅 5出入口より徒歩4分</td><td>10:00〜19:00／年中無休（年末年始除く）</td></tr>
              <tr><td><strong>丸の内駅</strong></td><td>買取大吉 名古屋錦店（中区錦2-6-25）</td><td>桜通線 丸の内駅より徒歩4分</td><td>10:00〜19:00／年中無休</td></tr>
              <tr><td><strong>名古屋大学駅</strong>（名城線）</td><td>エコリング 名古屋本山店（千種区東山通二丁目8番地）◆</td><td>名古屋大学駅から徒歩11分（870m）／本山駅から徒歩5分（350m）</td><td>11:00〜18:30／毎週水曜定休</td></tr>
              <tr><td><strong>本山駅</strong>（名古屋大学駅から名城線で1駅）</td><td>おたからや 本山店（千種区猫洞通5-31-2）◆</td><td>地下鉄本山駅より徒歩2分</td><td>10:00〜18:00／日曜定休（事前予約で日曜も営業）。おたからや公式の店舗一覧の表記は日曜日・祝日</td></tr>
              <tr><td><strong>八事駅</strong>（名古屋大学駅から名城線で2駅）</td><td>KOMEHYO買取センター八事（昭和区広路町石坂35 クルールテラス八事1階）◆</td><td>名城線・鶴舞線 八事駅 2番出口より徒歩1分</td><td>10:00〜19:00</td></tr>
              <tr><td><strong>ささしまライブ駅</strong>（あおなみ線）</td><td>おたからや マックスバリュ太閤店（中村区太閤1丁目19-42 マックスバリュ太閤店1F）★</td><td>駅から直線約470m（公式のアクセス表記は「名古屋駅より徒歩4分」）</td><td>10:00〜19:00／年中無休</td></tr>
              <tr><td><strong>本陣駅</strong>（東山線・<a href="#honjin-sasashima" className="text-accent-dark underline">詳しく</a>）</td><td>エコリング 名古屋中村店（中村区鳥居通3-35）●</td><td>本陣駅から徒歩6分（430m）／中村日赤駅から徒歩4分（260m）</td><td>11:00〜18:30／毎週水曜定休</td></tr>
              <tr><td><strong>堀田駅</strong></td><td>徒歩圏の店舗は確認できず</td><td>金山などへ移動するか、出張・宅配買取（下記）</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">出典（エコリング2店を除く16店は 2026年12月12日に再確認〔おたからや本山店の「おたからや公式の店舗一覧の表記」は一覧が取得できず11月7日の確認〕。エコリング 名古屋本山店は11月7日、名古屋中村店は12月2日に確認。以下の日付はそれ以前の確認日）：<a href="https://www.kaitori-daikichi.jp/store/nakamura-sako/" target="_blank" rel="noopener noreferrer nofollow">買取大吉 中村栄生店</a>／<a href="https://kanteikyoku.jp/store/nagoyanishiki/" target="_blank" rel="noopener noreferrer nofollow">質屋かんてい局 名古屋栄錦三丁目店</a>（<a href="https://kanteikyoku.jp/store/nagoyanishiki/news/600233/" target="_blank" rel="noopener noreferrer nofollow">徒歩分のお知らせ</a>・<a href="https://kanteikyoku.jp/store/nagoyanishiki/gold/" target="_blank" rel="noopener noreferrer nofollow">貴金属買取</a>・2026年11月6日確認）／<a href="https://nanboya.com/gold-kaitori/shop/nagoya-brandshop/" target="_blank" rel="noopener noreferrer nofollow">なんぼや 名古屋サンロード店（エスカ店も掲載）</a>／<a href="https://buysell-kaitori.com/store/nagoya/" target="_blank" rel="noopener noreferrer nofollow">バイセル 名古屋栄セントラルパーク店</a>／<a href="https://nanboya.com/gold-kaitori/shop/melsa-sakae-brandshop/" target="_blank" rel="noopener noreferrer nofollow">なんぼや メルサ栄店</a>／<a href="https://kaitori.e-daikoku.com/metal/gold-sakae/" target="_blank" rel="noopener noreferrer nofollow">大黒屋 質名古屋栄買取センター</a>／<a href="https://horita78.co.jp/company/shop/" target="_blank" rel="noopener noreferrer nofollow">堀田商事 店舗案内</a>／<a href="https://www.otakaraya.jp/shop/nagoya-honten/" target="_blank" rel="noopener noreferrer nofollow">おたからや 名古屋本店</a>／<a href="https://www.kaitori-daikichi.jp/store/nagoya-nishiki/" target="_blank" rel="noopener noreferrer nofollow">買取大吉 名古屋錦店</a>（いずれも2026年10月11日確認。栄生は10月14日、名駅サンロード・エスカは10月23日に再確認）／※の3店は2026年10月14日確認：<a href="https://buysell-kaitori.com/store/kitte-nagoya/" target="_blank" rel="noopener noreferrer nofollow">バイセル KITTE名古屋店</a>／<a href="https://buysell-kaitori.com/store/nagoya-centralpark/" target="_blank" rel="noopener noreferrer nofollow">バイセル 栄セントラルパーク2号店</a>／<a href="https://komehyo.jp/kaitori/shop/kc-sakae-morinochikagai" target="_blank" rel="noopener noreferrer nofollow">KOMEHYO買取センター 栄森の地下街</a>（公式の取扱は時計・バッグ・ジュエリー・貴金属製品など）／◆の3店は2026年10月20日確認：<a href="https://www.eco-ring.com/shop/aichi/nagoya-chikusa/nagoyamotoyama" target="_blank" rel="noopener noreferrer nofollow">エコリング 名古屋本山店</a>／<a href="https://motoyamaten.originality-otakaraya.net/" target="_blank" rel="noopener noreferrer nofollow">おたからや 本山店（加盟店の店舗サイト）</a>／<a href="https://komehyo.jp/kaitori/shop/kc-yagoto" target="_blank" rel="noopener noreferrer nofollow">KOMEHYO買取センター八事</a>／★は2026年10月27日確認：<a href="https://www.otakaraya.jp/shop/aichi/nagoya_shi/" target="_blank" rel="noopener noreferrer nofollow">おたからや 名古屋市の店舗一覧</a>・<a href="https://www.otakaraya-shop.jp/taiko/" target="_blank" rel="noopener noreferrer nofollow">店舗ページ</a>（11月7日確認）（直線距離は国土地理院の住所検索とWikipediaの駅の座標から算出）／●は2026年11月20日確認：<a href="https://www.eco-ring.com/shop/aichi/nagoya-nakamura/nagoyanakamura" target="_blank" rel="noopener noreferrer nofollow">エコリング 名古屋中村店</a></p>

        <h3 id="sako">栄生駅の金・ブランド買取（買取大吉 中村栄生店）</h3>
        <p>栄生駅から歩ける実店舗があります。<strong>買取大吉 中村栄生店</strong>（名鉄名古屋本線 栄生駅より徒歩5分／名古屋市中村区佐古前町2番49号）。営業時間 10:00〜18:00、年中無休（お盆・年末年始を除く）。買取品目に金・貴金属と宝石・ジュエリーがあり、無料査定・出張買取・無料駐車場に対応しています。改札を出て高架下を右へ進み、直進した右手です（店長あいさつ欄では「栄生駅より徒歩3分」・名古屋環状線沿いの栄生南交差点の近く）。店舗の西側に駐車場が2台分あります。</p>
        <p><strong>ブランド品・宝石も同じ店で査定できます。</strong>公式店舗ページには「買取強化ブランド」として、ロレックス・オメガなどの時計、エルメス・シャネル・ルイ・ヴィトン・ディオール・グッチ、ジュエリーではカルティエ・ティファニー・ハリー・ウィンストン・ブルガリ・ヴァン クリーフ＆アーペルが挙がっています。金のブランドジュエリーは素材（金の重さ）とブランド価値の両方で見てもらえるので、栄生で「金」と「ブランド」をまとめて売りたい場合はここが最寄りです。<a href="https://www.kaitori-daikichi.jp/store/nakamura-sako/" target="_blank" rel="noopener noreferrer nofollow">出典：買取大吉 公式店舗ページ</a>（2026年10月11日確認・10月22日再確認）</p>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>栄生で売れるもの（公式の買取品目）</th><th>店舗ページの表記（2026年10月22日確認）</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>ブランド品</strong></td><td>時計・バッグ・財布・服が買取品目に掲載。設備欄に「バッグ買取強化」「時計買取強化」</td></tr>
              <tr><td><strong>金・宝石</strong></td><td>金・貴金属、宝石・ジュエリーが買取品目に掲載。「金買取強化」「宝石買取強化」</td></tr>
              <tr><td><strong>買取強化ブランド</strong></td><td>ロレックス・オメガ・パテック フィリップ・オーデマ ピゲ・ヴァシュロン・コンスタンタン、エルメス・シャネル・ルイ・ヴィトン・ディオール・グッチ、カルティエ・ティファニーなど</td></tr>
              <tr><td><strong>壊れた品</strong></td><td>店舗のよくある質問に「歪んだり切れたりした指輪やネックレスでも、金やプラチナ素材であれば状態に関わらず査定可能」「ブランド品や時計も壊れていても価値がある」</td></tr>
              <tr><td><strong>その他</strong></td><td>お酒・切手・金券・記念コイン・古銭・カメラ・スマホなども買取品目に掲載（お酒は一部取り扱わない店舗あり）</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>ブランド品をもう1店で比べたい場合</strong>は、名鉄で1駅の名鉄名古屋駅へ出ると、<strong>KOMEHYO 名駅店</strong>（中村区名駅4丁目8-24／10:30〜19:30）があります。ミッドランドスクエアとスパイラルタワーズの間の建物で、地下からはサンロードの「S5」出口が案内されています。買取は2階で、店舗ページの取扱はジュエリー・時計・ブランドバッグ・ブランド衣料です（金・地金の買取可否はこの店舗ページには記載がないため、金はなんぼや サンロード店などで）。<a href="https://komehyo.jp/kaitori/shop/meieki" target="_blank" rel="noopener noreferrer nofollow">出典：KOMEHYO 名駅店</a>（2026年10月22日確認）</p>
        <p><Link href="/articles/sako-eki-kin-kaitori/" className="text-accent-dark underline">→ 栄生駅の金買取（実在店舗・道順・営業時間）</Link></p>

        <h3 id="kintetsu-nagoya">近鉄名古屋駅・名鉄名古屋駅・名古屋駅（名駅）の金買取</h3>
        <p><strong>近鉄名古屋駅からいちばん近いのは、なんぼや 名古屋サンロード店です。</strong>公式の店舗ページの表記は「近鉄名古屋駅 正面出口より徒歩1分」で、地下街サンロードの中にあるため地上に出ずに行けます。営業は10:00〜20:00（施設に準ずる）、金・プラチナ・貴金属に対応しています（2026年10月23日確認）。</p>
        <p>なお、買取比較サイトには近鉄名古屋駅直結の「おたからや 近鉄パッセ店」が今も載っていることがありますが、2026年10月22日に確認したところ、おたからや公式の同店ページ（/shop/kintetsu-passe/）は名古屋本店のページへ転送されており、営業中の店舗として確認できないため掲載していません。おたからやを使うなら、矢場町駅の<strong>おたからや 名古屋本店</strong>（<a href="#sakae" className="text-accent-dark underline">下記</a>）です。</p>
        <p>「名駅（めいえき）」は名古屋駅周辺の通称（地名は中村区名駅）で、<strong>「名駅」という名前の駅はありません</strong>。JR・地下鉄の名古屋駅、名鉄名古屋駅、近鉄名古屋駅、あおなみ線の名古屋駅がこのエリアの駅です。下の店はどの駅からも地下街・駅前で歩けます。</p>
        <p>名駅は地下街に大手が直結しており、名鉄・JR・近鉄いずれの利用でも徒歩圏です。<strong>なんぼや 名古屋サンロード店</strong>（ナゴヤ地下街サンロード／中村区名駅4-7-25先）は、公式表記で<strong>近鉄名古屋駅 正面出口より徒歩1分・名鉄名古屋駅 中央改札口より徒歩3分</strong>、営業10:00〜20:00です。JR側なら<strong>なんぼや 名古屋エスカ店</strong>（中村区椿町6-9 エスカ地下街／JR名古屋駅 中央口より徒歩1分程度・10:00〜20:00）。金・プラチナ・貴金属に対応しています（2026年10月11日確認・サンロード店とエスカ店は10月23日再確認）。<a href="https://nanboya.com/gold-kaitori/shop/nagoya-brandshop/" target="_blank" rel="noopener noreferrer nofollow">出典：なんぼや公式</a></p>
        <p>2軒目の相見積もり先には、JR側の<strong>バイセル KITTE名古屋店</strong>（JPタワー名古屋 KITTE名古屋 2階／JR名古屋駅 桜通口・地下鉄名古屋駅 中改札北口から各徒歩5分／10:00〜20:00・1月1日休）があります。公式店舗ページの買取実績にはK18ネックレス・K22の帯留めのほか、ティファニーのリング・ロレックス・グッチのバッグなどブランド品も並んでおり、<strong>金とブランド品をまとめて査定に出せます</strong>（<a href="https://buysell-kaitori.com/store/kitte-nagoya/" target="_blank" rel="noopener noreferrer nofollow">出典：バイセル公式</a>・2026年10月14日確認）。</p>

        <h3 id="honjin-sasashima">ささしまライブ駅・本陣駅の金・ブランド・宝石買取</h3>
        <p><strong>ささしまライブ駅</strong>は、2026年10月27日の再確認で<strong>おたからや マックスバリュ太閤店</strong>（名古屋市中村区太閤1丁目19-42 マックスバリュ太閤店1F／10:00〜19:00・年中無休）が見つかりました。駅からは<strong>直線で約470m</strong>です（国土地理院の住所検索で求めた店の位置と、Wikipediaの駅の座標から算出。公式のアクセス表記は「名古屋駅より徒歩4分」「入口はマックスバリュの外側」）。店舗ページの買取可能商品に<strong>金、宝石・ダイヤ、ブランド、ブランド時計</strong>が載っているので、「ささしまライブ駅 金 買取」「ささしまライブ駅 ブランド 買取」「ささしまライブ駅 宝石 買取」のどれでもここが最寄りの候補です（電話 052-526-9888）。<a href="https://www.otakaraya-shop.jp/taiko/" target="_blank" rel="noopener noreferrer nofollow">出典：おたからや マックスバリュ太閤店</a>（2026年11月7日確認・11月20日再確認）／<a href="https://www.otakaraya.jp/shop/aichi/nagoya_shi/" target="_blank" rel="noopener noreferrer nofollow">おたからや 名古屋市の店舗一覧</a>（2026年10月27日確認）</p>
        <p><strong>本陣駅</strong>から歩ける店は<strong>エコリング 名古屋中村店</strong>（名古屋市中村区鳥居通3-35／11:00〜18:30・毎週水曜定休）です。公式のアクセス表記は<strong>「本陣駅から徒歩6分（430m）」</strong>（隣の中村日赤駅からは徒歩4分・260m）。店舗ページでは、ルイ・ヴィトン・シャネル・エルメス・ロレックスなどのバッグ・財布・時計に加え、ノーブランドの貴金属や宝石も買い取ると案内しており、<strong>「本陣駅 ブランド 買取」「本陣駅 宝石 買取」「本陣駅 金 買取」のどれでもここが最寄り</strong>です。予約の客が優先で、予約なしだと順番が前後することがあります（14時30分以降は予約不要・来店順）。<a href="https://www.eco-ring.com/shop/aichi/nagoya-nakamura/nagoyanakamura" target="_blank" rel="noopener noreferrer nofollow">出典：エコリング 名古屋中村店</a>（2026年11月20日確認）。なお、10月の確認では、なんぼや・おたからやの名古屋市の店舗一覧だけを見ていたため、この店を見落としていました（おたからやで中村区内に近いのは中村公園駅前店で、本陣駅から直線約1.5km）。</p>
        <p className="text-sm"><span className="text-xs text-warm-gray mr-1">PR</span><a href="https://www.tcs-asp.net/alink?AC=C139536&LC=ECO1&SQ=23&isq=100" target="_blank" rel="noopener nofollow sponsored" className="text-accent-dark underline font-bold">エコリング</a>の公式サイト（名古屋中村店・名古屋本山店を運営する買取会社）</p>
        <p><strong>本陣駅からもう1店比べたい場合</strong>は、東山線で2駅の名古屋駅が近道です。金とブランド品をまとめて出すなら、東山線 名古屋駅 南改札から徒歩1分程度の<strong>なんぼや 名古屋サンロード店</strong>（10:00〜20:00・公式ではブランド買取店として掲載）。ブランドバッグ・時計・ジュエリーをもう1店で比べるなら、サンロードの「S5」出口が案内されている<strong>KOMEHYO 名駅店</strong>（中村区名駅4丁目8-24／10:30〜19:30・買取は2階・取扱はジュエリー・時計・バッグ・ブランド衣料）です。<a href="https://komehyo.jp/kaitori/shop/meieki" target="_blank" rel="noopener noreferrer nofollow">出典：KOMEHYO 名駅店</a>（2026年10月27日再確認）</p>
        <p>エコリングが定休の水曜や、ほかの店とも比べたい場合の選択肢は次の2つです。<strong>①名駅へ移動する</strong>——本陣駅からは東山線で2駅（亀島の次が名古屋）です（ささしまライブ駅からもあおなみ線で1駅）。名駅なら上の早見表のとおり、なんぼや（サンロード・エスカ）が駅直結の地下街で10:00〜20:00営業です。<strong>②無料の出張買取・宅配買取を使う</strong>——ウリエルは公式の出張対応エリアに愛知県を含めています（一部対応できない市町村あり）。宅配買取なら全国から利用できます。重量のある地金やデリケートな品は、むしろ出張の方が安全です。<a href="/articles/tentou-vs-takuhai/" className="text-accent-dark underline">店頭・出張・宅配の違いはこちら</a></p>

        <h3 id="hisayaodori">久屋大通駅</h3>
        <p>久屋大通駅は駅直下のセントラルパーク地下街に<strong>バイセル 名古屋栄セントラルパーク店</strong>（南改札より徒歩1分・月〜土は21時まで）があります。道順・営業時間・周辺の選択肢は専用記事にまとめています。同じセントラルパーク地下街には<strong>バイセル 栄セントラルパーク2号店</strong>（久屋大通駅 南改札口より徒歩5分・11:00〜20:00）もあり、地下街の中だけで2軒を比べられます。別の会社では<strong>質屋かんてい局 名古屋栄錦三丁目店</strong>（4番出口より徒歩約2分・13:00〜22:00・日曜定休）があり、貴金属買取の公式ページにK18の買取実例が載っています。近くでは<strong>買取大吉 名古屋錦店</strong>（桜通線 丸の内駅より徒歩4分・10:00〜19:00・年中無休）も使えます。</p>
        <p><Link href="/articles/hisayaodori-eki-kin-kaitori/" className="text-accent-dark underline font-bold">→ 久屋大通駅の金・ブランド買取はこちら（南改札徒歩1分・21時まで）</Link></p>

        <h3 id="sakae">栄駅・栄町駅・矢場町駅</h3>
        <p><strong>なんぼや メルサ栄店</strong>（栄駅 S7a・S7b出口より徒歩1分程度／中区栄3-4-5 メルサ栄本店4F／10:00〜20:00）、<strong>大黒屋 質名古屋栄買取センター</strong>（栄駅8番出口 徒歩3分／中区栄3-7-9 新鏡栄ビル2F／10:30〜19:30）、栄地下街の<strong>堀田商事 栄地下店</strong>（栄駅 南改札口・中改札口すぐ／10:00〜19:00・年中無休）が代表です。ブランド品が中心なら、栄駅 中改札を出てすぐの<strong>KOMEHYO買取センター 栄森の地下街</strong>（10:00〜19:00・公式の取扱にカルティエ・ティファニーなどのジュエリー、時計、バッグ、貴金属製品）もあります（10月14日確認）。栄町駅（名鉄瀬戸線）からは、セントラルパーク地下街の<strong>バイセル 栄セントラルパーク2号店</strong>が公式表記で徒歩5分です。矢場町駅側には<strong>おたからや 名古屋本店</strong>（矢場町駅5出入口より徒歩4分／10:00〜19:00）もあります（2026年10月11日確認）。ブランドジュエリーは素材＋ブランドの二重評価が期待できます。<a href="https://nanboya.com/gold-kaitori/shop/melsa-sakae-brandshop/" target="_blank" rel="noopener noreferrer nofollow">出典：なんぼや公式</a></p>

        <h3 id="nagoya-daigaku">名古屋大学駅・本山駅・八事駅（千種区・昭和区）</h3>
        <p>名古屋大学駅（名城線）は、駅の目の前に買取店がある駅ではありません。公式の店舗ページで<strong>名古屋大学駅からの徒歩分を書いている店は、エコリング 名古屋本山店（名古屋大学駅から徒歩11分・870m）</strong>でした。本山駅からは徒歩5分（350m）で、営業は11:00〜18:30・毎週水曜定休です。公式の買取品目に「金・貴金属」があり、店頭のほか出張・宅配買取も案内しています。<a href="https://www.eco-ring.com/shop/aichi/nagoya-chikusa/nagoyamotoyama" target="_blank" rel="noopener noreferrer nofollow">出典：エコリング公式</a></p>
        <p>名城線で1駅の<strong>本山駅</strong>には、<strong>おたからや 本山店</strong>（千種区猫洞通5-31-2／地下鉄本山駅より徒歩2分／10:00〜18:00・日曜定休、事前予約があれば日曜も営業。おたからや公式の店舗一覧の表記は「日曜日・祝日」）があり、金・貴金属の買取を掲げています。この店の情報は、おたからや加盟店（株式会社Grow up）の店舗サイトの表記です。<a href="https://motoyamaten.originality-otakaraya.net/" target="_blank" rel="noopener noreferrer nofollow">出典：おたからや本山店</a></p>
        <p>2駅先の<strong>八事駅</strong>なら、<strong>KOMEHYO買取センター八事</strong>（クルールテラス八事1階／名城線・鶴舞線 八事駅 2番出口より徒歩1分／10:00〜19:00）があり、公式の取扱ブランドに「ノーブランドジュエリー」「貴金属製品」があります（金・地金を買い取るとの明記は店舗ページにありません）。<a href="https://komehyo.jp/kaitori/shop/kc-yagoto" target="_blank" rel="noopener noreferrer nofollow">出典：KOMEHYO公式</a>（3店とも2026年11月7日再確認）</p>
        <p>2店とも公式表記で本山駅から徒歩5分以内なので、<strong>本山駅で降りて2店で見積もりを比べる</strong>のが、名古屋大学駅の周辺ではいちばん手間の少ない方法です。水曜はエコリング、日曜はおたからやが休みなので、2店とも開いているのは月・火・木・金・土曜です。祝日は本山店の表記が割れているので、店舗へご確認ください。</p>

        <h3 id="osu">大須（大須観音駅・上前津駅）</h3>
        <p>大須商店街のエリア。<strong>なんぼや 名古屋大須店</strong>（大須観音駅 徒歩5分／中区大須2-30-6）、<strong>大黒屋ブランド館 名古屋大須店</strong>（上前津駅 徒歩4分／中区大須3-26-40）が徒歩圏です。<a href="https://kaitori.e-daikoku.com/metal/gold-nagoya/" target="_blank" rel="noopener noreferrer nofollow">出典：大黒屋公式</a></p>

        <h3 id="kanayama">金山駅</h3>
        <p>金山駅は総合駅で、大手チェーンの駅至近店は確認できませんでしたが、地場の買取専門店<strong>「さてい屋」（金山総合駅 東口 徒歩2分）</strong>が金・プラチナの買取に対応しています。査定料・手数料は無料、予約不要で身分証を持参すれば来店買取が可能です。所在地は熱田区波寄町21-2、営業時間は平日12:00〜17:00、土曜・祝日の営業日は12:00〜16:00で、日曜・水曜が休み（不定休・臨時休業あり。営業日は<a href="http://www.sateiya.net/" target="_blank" rel="noopener noreferrer nofollow">公式サイト</a>の営業カレンダーで確認してください。2026年11月10日確認）。より多くの業者を比較したい場合は、栄・大須の大手店舗へ足を延ばすか、下記の<strong>出張・宅配買取</strong>で相見積もりを取るのが確実です。</p>

        <h3 id="hotta">堀田駅・妙音通駅（瑞穂区・名古屋市南部）</h3>
        <p>堀田駅（名鉄名古屋本線・地下鉄名城線）と妙音通駅（名城線）の周辺は住宅エリアで、駅の徒歩圏に金買取店は確認できませんでした（2026年10月11日確認）。なお店名が似ている<strong>堀田商事 瑞穂本店</strong>（瑞穂区玉水町2-22-2／質・買取10:00〜19:00・日曜定休）は、公式に最寄駅の記載がなく、堀田駅から歩ける距離かは確認できませんでした。来店する場合は地図で道のりを確かめてください。<a href="https://horita78.co.jp/company/shop/" target="_blank" rel="noopener noreferrer nofollow">出典：堀田商事 店舗案内</a></p>
        <p>駅から出る場合は、堀田駅から名鉄で2駅（神宮前の次）の<strong>金山駅</strong>、または名城線で<strong>矢場町（おたからや 名古屋本店）・栄</strong>まで出るのが現実的です。移動が難しい場合は、ウリエル（公式の出張対応エリアに愛知県を含む・一部対応できない市町村あり）などの出張買取や宅配買取が使えます。地金・インゴットなど重量物は特に出張が安全です。</p>


        <p>名古屋は中部地方最大の金買取マーケットです。名駅（名古屋駅周辺）・栄・大須を中心に多くの買取業者が集まり、<strong>東京・大阪に次ぐ激戦区</strong>として知られています。</p>

        <p>「名古屋で金を売るならどこがいい？」「大須と栄どちらが高く買い取ってもらえる？」「名古屋の買取相場は東京と差がある？」——この記事では、名古屋での金買取に特化した<strong>エリア別・業者別の情報</strong>をご紹介します。</p>

        <p>この記事では、以下の内容をご説明します。</p>
        <ul>
          <li>名古屋の金買取マーケットの特徴</li>
          <li>名駅・栄・大須のエリア別おすすめ買取業者</li>
          <li>名古屋で金を高く売るためのコツ</li>
          <li>店頭・出張・宅配の方法別メリット</li>
          <li>名古屋の金買取で注意すべきポイント</li>
        </ul>

        <h2>名古屋の金買取市場の特徴</h2>

        <p>名古屋は日本三大都市の一つであり、金・貴金属の買取市場も活発です。以下のような特徴があります。</p>

        <h3>東京・大阪に次ぐ第3の買取マーケット</h3>

        <p>名古屋は買取業者の数が多く、特に<strong>名駅・栄・大須の3大エリア</strong>に集中しています。業者間の競争が激しいため、利用者にとっては<strong>価格交渉がしやすい</strong>環境です。</p>

        <p>また、名古屋は東海地方一円（愛知・岐阜・三重・静岡）の中心都市であるため、周辺県からの利用者も多く、買取量が大きいぶん業者も積極的な価格提示をする傾向にあります。</p>

        <h3>名古屋ならではの「大須」エリア</h3>

        <p>名古屋の大須は、秋葉原（東京）・日本橋（大阪）と並ぶ日本三大電気街の一つですが、<strong>宝石・貴金属の専門店も多数集まるエリア</strong>です。</p>

        <h3>名古屋の金買取相場（毎日自動更新）</h3>

        <PurityPriceTable />

        <p>名古屋の買取相場は東京・大阪とほぼ同水準です。金の買取価格は国際相場（ロンドン金価格）と為替レートに連動するため、地域差はほとんどありません。ただし、<strong>業者ごとのマージン（手数料）の差</strong>によって数百円程度の違いが出ます。</p>

        <LocalStores citySlug="nagoya-kin-kaitori" cityLabel="名古屋" pref="愛知県" />

        <CtaBox />

        <h2>名古屋のエリア別おすすめ金買取業者</h2>

        <h3>名駅エリア（名古屋駅周辺）</h3>

        <p>名古屋駅周辺は<strong>大手買取チェーンが密集</strong>しているエリアです。アクセスが良く、仕事帰りやショッピングのついでに立ち寄れる利便性が魅力です。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>大手チェーンが集中、比較がしやすい</td></tr>
              <tr><td><strong>アクセス</strong></td><td>JR・名鉄・近鉄・地下鉄が集まるターミナル</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>大手の標準的な買取価格</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>駅近で手軽に査定したい人</td></tr>
            </tbody>
          </table>
        </div>

        <p>名駅エリアでは、なんぼやが地下街に名古屋サンロード店（東山線 名古屋駅 南改札より徒歩1分程度）と名古屋エスカ店の2店舗を構えています（下の駅別早見表）。大黒屋の愛知県内の店舗は大須・栄・豊田の3店で、名古屋駅周辺にはありません（<a href="https://shichi.e-daikoku.com/shop/" target="_blank" rel="noopener noreferrer nofollow">大黒屋公式の店舗一覧</a>・2026年10月12日確認）。</p>

        <h3>栄エリア</h3>

        <p>栄は名古屋最大の繁華街であり、<strong>百貨店やブランドショップが立ち並ぶ</strong>エリアです。ブランドジュエリーの買取に強い業者が多いのが特徴です。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>ブランド買取に強い業者が多い</td></tr>
              <tr><td><strong>アクセス</strong></td><td>地下鉄栄駅・矢場町駅から徒歩圏内</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>ブランドジュエリーはプラス査定が期待できる</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>ティファニーやカルティエなどのブランド金製品を売りたい人</td></tr>
            </tbody>
          </table>
        </div>

        <p>ブランド品と貴金属の両方を扱う大手のうち、<strong>KOMEHYO 名古屋本店 本館</strong>（中区大須3-25-31／10:30〜19:00）と<strong>ブランドオフ 名古屋大須店</strong>（中区大須3-24-44 大須セントラルスクウェア B1F/1F／大須観音駅 徒歩5分／10:30〜19:30・定休日なし）は、どちらも栄ではなく大須にあります。ブランドオフに「名古屋栄店」はなく、愛知県内の店舗は名古屋大須店とタスクール吹上店の2店です（<a href="https://komehyo.jp/kaitori/shop/kc-nagoya-honkan" target="_blank" rel="noopener noreferrer nofollow">KOMEHYO公式</a>／<a href="https://kaitori.brandoff.co.jp/shop/tokai/aichi/" target="_blank" rel="noopener noreferrer nofollow">ブランドオフ公式の店舗一覧</a>・2026年10月14日確認）。栄駅の近くなら、下の駅別早見表のなんぼや メルサ栄店・大黒屋 質名古屋栄買取センターが候補です。K18やプラチナのブランドジュエリーは、素材価値に加えてブランド価値も上乗せされるため、ブランド買取に強い業者に見積もりを取ることが重要です。</p>

        <h3>大須エリア</h3>

        <p>大須は名古屋の下町的な商店街で、<strong>貴金属の専門店や質屋が多い</strong>のが特徴です。地金（インゴット・金貨）の売買に慣れた業者が多く、<strong>素材買取で最高値</strong>が出やすいエリアです。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>貴金属専門店が多く、相場に近い価格で買取</td></tr>
              <tr><td><strong>アクセス</strong></td><td>地下鉄大須観音駅・上前津駅から徒歩圏内</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>素材買取では名古屋市内最高値の可能性</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>地金・インゴット・重量のある金製品を売りたい人</td></tr>
            </tbody>
          </table>
        </div>

        <p>地場の貴金属店・質屋の池田商店と質ウエダは、大須ではなく栄にあります。<strong>宝石貴金属 池田商店</strong>（1886年創業・徳力本店の金地金取扱店）は中区栄2-5-13、地下鉄伏見駅4番出口から徒歩5分・栄駅8番出口から徒歩7分、営業時間10:00〜18:00・火曜定休です。地金・コインの取引は平日10:00〜16:00のみで、土日・祝日は受け付けていません（<a href="https://xn--tor2a0ir56a086d4ng.net/shop" target="_blank" rel="noopener noreferrer nofollow">池田商店公式 店舗のご案内</a>／<a href="https://www.ikeda-shouten.co.jp/company" target="_blank" rel="noopener noreferrer nofollow">会社情報</a>）。<strong>質ウエダ 栄店</strong>は中区栄3-31-18 アルティメイトウエダ1〜3F、地下鉄矢場町駅4番出口から徒歩約30秒、営業時間10:00〜20:00・年中無休です（名古屋市内4店で、大須に店舗はありません。<a href="https://ueda78.co.jp/shops" target="_blank" rel="noopener noreferrer nofollow">質ウエダ公式 店舗紹介</a>）。いずれも2026年11月9日確認。買取価格は店ごとに異なるため、複数店で見積もりを取って比べてください。</p>

        <h2>名古屋で金を高く売る5つのコツ</h2>

        <ol>
          <li>
            <strong>最低3社に見積もりを取る</strong>
            <p>名古屋は名駅・栄・大須に買取業者が密集しているため、1日で複数店舗を回ることが可能です。同じ金製品でも業者によって1gあたり数百円の差が出ます。30gのK18ネックレスなら数千円〜1万円以上の差になり得ます。</p>
          </li>
          <li>
            <strong>大須の専門店にも見積もりを取る</strong>
            <p>大手チェーンだけでなく、大須エリアの貴金属専門店にも査定を依頼することをおすすめします。特に重量のあるインゴットや喜平チェーンなど地金系の製品は、専門店の方が高値をつける傾向があります。</p>
          </li>
          <li>
            <strong>ブランドジュエリーは栄のブランド買取店にも持ち込む</strong>
            <p>ティファニー、カルティエ、ブルガリなどのK18ジュエリーは、金の素材価値に加えてブランド価値が上乗せされます。栄エリアのブランド買取専門店と金買取専門店の両方で見積もりを取り、高い方に売却することをおすすめします。</p>
          </li>
          <li>
            <strong>付属品を揃えて持参する</strong>
            <p>保証書、鑑定書、専用ケース、購入レシートがあれば、特にブランド品の場合に査定額が上がる場合があります。ギャランティカードの有無で買取価格が数万円変わることもあります。</p>
          </li>
          <li>
            <strong>相場が高いときに売る</strong>
            <p>{LP_DATE}時点、金価格は歴史的な高値水準にあります。K24で1gあたり約{LP_K24}円、K18で約{LP_K18}円です（田中貴金属の公表値をもとに純度換算した目安・毎朝自動更新）。価格に納得できるなら、今が売却を検討しやすい時期といえます。</p>
          </li>
        </ol>

        <CtaBox />

        <h2>名古屋の金買取 — 方法別比較</h2>

        <p>名古屋での金買取は、店頭・出張・宅配・一括査定の4つの方法があります。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>方法</th>
                <th>即日現金化</th>
                <th>自宅完結</th>
                <th>価格交渉</th>
                <th>おすすめ業者</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>店頭買取</strong></td><td>可能</td><td>不可</td><td>しやすい</td><td>買取大吉、おたからや</td></tr>
              <tr><td><strong>出張買取</strong></td><td>可能（当日〜翌日）</td><td>可能</td><td>対面で可能</td><td>ウリエル</td></tr>
              <tr><td><strong>宅配買取</strong></td><td>不可（数日〜1週間）</td><td>可能</td><td>難しい</td><td>—（ティファナは一時停止中）</td></tr>
              <tr><td><strong>一括査定</strong></td><td>不可</td><td>可能</td><td>複数社比較で高値</td><td>ヒカカク！</td></tr>
            </tbody>
          </table>
        </div>

        <h3>名古屋で店頭買取するなら</h3>

        <p>名古屋市内には買取大吉、おたからや、大黒屋、なんぼやなど大手チェーンが多数出店しています。<strong>名駅・栄・大須の3エリアを1日で回る</strong>ことも十分可能な距離感なので、店頭買取で複数店を比較するのに適した都市です。</p>

        <h3>名古屋で出張買取を利用するなら</h3>

        <p>ウリエルは公式の出張対応エリアに愛知県を含めています（一部対応できない市町村あり）。ティファナの出張エリアは東京・埼玉・神奈川・千葉の一部地域のため、愛知県は対象外です。出張費・査定料・キャンセル料はすべて無料です。「大量の金製品がある」「重くて持ち運びが大変」「忙しくて店舗に行く時間がない」という方には出張買取がおすすめです。</p>

        <h2>名古屋の金買取で注意すべきポイント</h2>

        <h3>悪質な訪問買取に注意</h3>

        <p>「不用品を買い取ります」と突然訪問してくる業者には注意が必要です。不用品の回収を名目に訪問し、「金やアクセサリーはありませんか？」と貴金属を相場より大幅に安い価格で買い取ろうとする悪質なケースが報告されています。</p>

        <p>名古屋市消費生活センターも「なごや見守り情報」（令和6年10月25日）で、不用品の買い取りの電話に応じたところ、来訪した業者に「貴金属はないか」と言われて指輪やネックレスまで買い取られた事例を紹介し、同様の相談が後を絶たないとしています（<a href="https://www.kaigo-wel.city.nagoya.jp/view/kaigo/docs/2024111500028/file_contents/nagoyamimamorijyouhou_huyouhin.pdf" target="_blank" rel="noopener noreferrer">名古屋市消費生活センター「不用品を処分するつもりが、貴金属まで買い取られた！」PDF</a>・2026年10月9日確認）。もし訪問買取で取引してしまった場合は、<strong>クーリング・オフ制度</strong>（法律で決められた書面を受け取った日から8日以内。自分で出張買取を頼んだ場合も対象）を利用して契約を解除できます。</p>

        <h3>手数料の確認</h3>

        <p>一部の業者では「査定料」「手数料」「精錬加工費」などの名目で買取金額から差し引くケースがあります。買取大吉・ウリエル・ティファナは<strong>査定料・手数料無料</strong>を公式に明記しています。ヒカカク！は一括査定の利用が無料で、手数料・返送料は申し込み先の業者ごとにご確認ください。</p>

        <h3>200万円超の取引は支払調書が必要</h3>

        <p>1回の取引で金地金・インゴットの売却額が200万円を超える場合、業者は税務署に支払調書を提出する義務があります。マイナンバーの提示も必要ですので、事前に準備しておくことをおすすめします。</p>

        <h2>4社比較 — 名古屋で金買取におすすめの業者</h2>

        <ServiceCaptureGrid />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>業者名</th>
                <th>方式</th>
                <th>名古屋エリアの特徴</th>
                <th>おすすめの方</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>ヒカカク！</strong></td>
                <td>一括査定</td>
                <td>名古屋を含む全国の買取業者を一括比較。最高値が簡単にわかる</td>
                <td>最高値で売りたい</td>
              </tr>
              <tr>
                <td><strong>買取大吉</strong></td>
                <td>店頭買取</td>
                <td>名古屋市内に複数店舗。名駅・栄エリアでアクセス良好</td>
                <td>即現金化したい</td>
              </tr>
              <tr>
                <td><strong>ウリエル</strong></td>
                <td>出張買取</td>
                <td>愛知県は出張対応エリア（一部市町村を除く）。出張費・査定料すべて無料</td>
                <td>自宅で完結したい</td>
              </tr>
              <tr>
                <td><strong>ティファナ</strong></td>
                <td>—（宅配は一時停止中）</td>
                <td>愛知県は出張エリア外で店舗もなし（出張は東京・埼玉・神奈川・千葉の一部、店舗は東京・埼玉のみ）。ティファナの宅配買取は公式サイトで「システムリニューアルのため一時停止」と案内されています（2026年12月23日確認）</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CtaBox />

        <h2>名古屋の金買取 よくある質問</h2>

        <div className="space-y-3 not-prose">
          {[
            {
              q: "名古屋で金買取の価格が高いエリアはどこですか？",
              a: "名駅・栄・大須の3エリアが名古屋の金買取激戦区です。特に大須は貴金属専門店が集まるエリアで、相場に近い価格での買取が期待できます。ただし店舗ごとに差があるため、3エリアを回って比較することをおすすめします。",
            },
            {
              q: "名古屋の金買取で即日現金化できますか？",
              a: "はい、店頭買取であればその場で現金を受け取れます。買取大吉やおたからやなど大手チェーンは名古屋市内に多数の店舗があり、予約不要で即日対応しています。出張買取も当日〜翌日の現金化が可能です。",
            },
            {
              q: "名古屋と東京で金の買取価格に差はありますか？",
              a: "基本的に大きな差はありません。金の買取価格は国際相場に連動しているため、名古屋でも東京でもほぼ同じ水準です。ただし買取価格は業者ごとに異なるため、複数の店で見積もりを取って比べてください。",
            },
            {
              q: "名古屋で出張買取に対応している業者はありますか？",
              a: "ウリエルは公式の出張対応エリアに愛知県を含めています（一部対応できない市町村あり）。ティファナの出張エリアは東京・埼玉・神奈川・千葉の一部地域のため、愛知県は対象外です。出張費・査定料・キャンセル料はすべて無料です。",
            },
            {
              q: "名古屋で金を売る際に必要な持ち物は？",
              a: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必要です。古物営業法は買取額1万円以上の取引で本人確認を義務付けています（1万円未満は原則免除。警視庁の古物商向けチェック表）。マイナンバーが必要になるのは、金地金・白金地金・金貨・白金貨を200万円超で売るときです（業者が税務署へ支払調書を出すため。国税庁）。",
            },
            {
              q: "名鉄名古屋駅や久屋大通駅の近くに金買取店はありますか？",
              a: "名鉄名古屋駅は地下街サンロード・エスカに「なんぼや」が直結しています。久屋大通駅は直下のセントラルパーク地下街に「バイセル」が徒歩1分です。栄・大須にも大手が集中しており、名駅・栄・久屋大通・大須のいずれも駅近で比較できます。",
            },
            {
              q: "名古屋大学駅の近くに金買取店はありますか？",
              a: "名古屋大学駅（名城線）の目の前には見当たりませんが、エコリング 名古屋本山店が公式表記で名古屋大学駅から徒歩11分（本山駅から徒歩5分）です。営業は11:00〜18:30・毎週水曜定休。名城線で1駅の本山駅にはおたからや 本山店（本山駅より徒歩2分・10:00〜18:00・日曜定休。おたからや公式の店舗一覧の表記は日曜日・祝日）、2駅先の八事駅には KOMEHYO買取センター八事（2番出口より徒歩1分・10:00〜19:00）があります（2026年11月7日に各店の店舗ページで再確認）。",
            },
            {
              q: "栄生駅の近くでブランド品も買い取ってもらえますか？",
              a: "買取大吉 中村栄生店（名鉄名古屋本線 栄生駅より徒歩5分・10:00〜18:00・年中無休〔お盆・年末年始除く〕）は、公式の買取品目に時計・バッグ・財布・服と金・貴金属、宝石・ジュエリーを掲載しており、金とブランド品をまとめて査定に出せます。買取強化ブランドはロレックス・オメガ・エルメス・シャネル・ルイ・ヴィトン・カルティエ・ティファニーなどです（2026年10月22日確認）。もう1店比べるなら、名鉄で1駅の名鉄名古屋駅側にKOMEHYO 名駅店（10:30〜19:30・取扱はジュエリー・時計・ブランドバッグ・ブランド衣料）があります。",
            },
            {
              q: "近鉄名古屋駅の近くに金買取店はありますか？",
              a: "あります。なんぼや 名古屋サンロード店（ナゴヤ地下街サンロード／中村区名駅4-7-25先）が、公式表記で近鉄名古屋駅 正面出口より徒歩1分です。営業は10:00〜20:00（施設に準ずる）で、金・プラチナ・貴金属に対応しています（2026年10月23日確認）。比較サイトに載っている「おたからや 近鉄パッセ店」は、公式の店舗ページが名古屋本店へ転送されており、営業を確認できませんでした（2026年10月22日確認）。",
            },
            {
              q: "栄生駅の近くに金買取店はありますか？",
              a: "あります。買取大吉 中村栄生店が名鉄名古屋本線 栄生駅より徒歩5分（名古屋市中村区佐古前町2番49号）で、営業時間は10:00〜18:00・年中無休（お盆・年末年始を除く）です。金・貴金属に加え宝石・ジュエリーも買取品目にあり、公式にはエルメス・シャネル・ルイ・ヴィトン・カルティエ・ティファニーなどが買取強化ブランドとして掲載されています（2026年10月11日に公式店舗ページで確認）。",
            },
            {
              q: "本陣駅・ささしまライブ駅・堀田駅の近くに金買取店はありますか？",
              a: "ささしまライブ駅は、おたからや マックスバリュ太閤店（名古屋市中村区太閤1丁目19-42・10:00〜19:00・年中無休）が駅から直線で約470mです（公式のアクセス表記は「名古屋駅より徒歩4分」・2026年10月27日確認）。本陣駅は、エコリング 名古屋中村店（名古屋市中村区鳥居通3-35・11:00〜18:30・毎週水曜定休）が公式表記で本陣駅から徒歩6分（430m）です（2026年11月20日確認）。東山線で2駅の名古屋駅に出れば、なんぼや 名古屋サンロード店（東山線 名古屋駅 南改札より徒歩1分程度・10:00〜20:00）なども使えます。堀田駅は、駅からの徒歩圏に金買取店を確認できませんでした。堀田駅からは名鉄で金山、名城線で矢場町・栄へ。移動が難しければ無料の出張買取・宅配買取で自宅から売れます。",
            },
            {
              q: "ささしまライブ駅・本陣駅でブランド品や宝石を売るならどこですか？",
              a: "ささしまライブ駅なら、駅から直線約470mのおたからや マックスバリュ太閤店です。店舗ページの買取可能商品に金、宝石・ダイヤ、ブランド、ブランド時計が載っています（2026年11月20日確認）。本陣駅なら、駅から徒歩6分（430m）のエコリング 名古屋中村店（11:00〜18:30・毎週水曜定休）で、店舗ページにブランドのバッグ・財布・時計と貴金属・宝石の買取が載っています（2026年11月20日確認）。もう1店比べるなら東山線で2駅の名古屋駅へ。金とブランド品をまとめて出すならなんぼや 名古屋サンロード店、ブランドバッグ・時計・ジュエリーを比べるならサンロードS5出口のKOMEHYO 名駅店（10:30〜19:30・買取は2階）です（2026年10月27日確認）。",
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
        <NearbyAreas pref="愛知県" areas={[{ slug: "aichi-ken-kin-kaitori", label: "愛知県" }, { slug: "anjo-kin-kaitori", label: "安城" }, { slug: "handa-kin-kaitori", label: "半田" }, { slug: "ichinomiya-kin-kaitori", label: "一宮" }, { slug: "kariya-kin-kaitori", label: "刈谷" }, { slug: "kasugai-kin-kaitori", label: "春日井" }, { slug: "komaki-kin-kaitori", label: "小牧" }, { slug: "nagoya-sakae-kin-kaitori", label: "名古屋・栄" }]} />
        <RelatedArticles
          currentSlug="nagoya-kin-kaitori"
          relatedSlugs={["osaka-kin-kaitori", "kyoto-kin-kaitori", "tokyo-kin-kaitori", "sendai-kin-kaitori", "k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "daikichi-vs-nanboya", "kin-kaitori-sagi", "toyokawa-kin-kaitori"]}
        />

        <h2>まとめ</h2>

        <p>名古屋は名駅・栄・大須の3大エリアに買取業者が集中しており、<strong>1日で複数店舗を回って比較できる</strong>利便性の高い都市です。</p>

        <p>{LP_DATE}時点、金価格は歴史的な高値水準にあり、K24（純金）で1gあたり約{LP_K24}円前後です（田中貴金属の公表値をもとに純度換算した目安・毎朝自動更新）。売却を検討している方にとっては売却を検討しやすい時期といえます。</p>

        <p>名古屋で金を高く売るためのポイントをまとめます。</p>

        <ol>
          <li><strong>名駅・栄・大須の3エリアで最低3社に見積もりを取る</strong></li>
          <li><strong>地金系は大須の専門店、ブランド品は栄のブランド買取店にも見積もりを取る</strong></li>
          <li><strong>手数料無料の大手業者を選び、悪質な訪問買取には応じない</strong></li>
        </ol>

        <p>まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で名古屋の買取業者の価格を比較してみてください。査定は無料です。</p>
      </article>
    </div>
    </>
  );
}
