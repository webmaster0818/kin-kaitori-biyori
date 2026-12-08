import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { PurityPriceTable } from "@/components/PurityPriceTable";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { NearbyAreas } from "@/components/NearbyAreas";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";
/* live-price-consts */
const _LPP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const _LPT = goldData.tanaka_official as Record<string, number>;
const LP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const LP_K24 = Math.round(_LPP.k24).toLocaleString();

function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "横浜の金買取おすすめ", item: "https://gold-biyori.com/articles/yokohama-kin-kaitori/" },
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
      { "@type": "Question", name: "横浜で金買取の価格が高いエリアはどこですか？", acceptedAnswer: { "@type": "Answer", text: "横浜駅周辺・元町中華街エリアが横浜の金買取激戦区です。横浜駅周辺は大手買取チェーンが集中しており、元町エリアにはジュエリー専門店が多く、ブランド買取に強い業者も揃っています。" } },
      { "@type": "Question", name: "横浜の金買取で即日現金化できますか？", acceptedAnswer: { "@type": "Answer", text: "はい、店頭買取であればその場で現金を受け取れます。横浜駅周辺にはゴールドプラザ横浜店（JR横浜駅東口より徒歩2分。当面の間は毎週水曜定休）やおたからや横浜本店（横浜駅西口より徒歩5分）があります（2026年10月12日 公式確認）。" } },
      { "@type": "Question", name: "横浜と東京で金の買取価格に差はありますか？", acceptedAnswer: { "@type": "Answer", text: "ほぼ同じです。金の買取価格は国際相場に連動しているため地域差はほとんどありません。横浜は東京に近いため、都内の業者との競争もあり、価格水準は東京と遜色ありません。" } },
      { "@type": "Question", name: "横浜で出張買取に対応している業者はありますか？", acceptedAnswer: { "@type": "Answer", text: "ウリエル（公式の出張対応エリアに神奈川県を含む。一部対応できない市町村あり）やティファナ（出張エリアは東京・埼玉・神奈川・千葉の一部地域）が出張買取に対応しています。出張費・査定料は無料です。" } },
      { "@type": "Question", name: "横浜の金買取で必要な持ち物は？", acceptedAnswer: { "@type": "Answer", text: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必須です。古物営業法により買取時の身分証提示は義務です。" } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

function ArticleSchema() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "横浜の金買取はどこがいい？横浜駅・関内・元町の9店を公式情報で比較【2026年10月】",
    datePublished: "2026-04-24",
    dateModified: "2026-11-19",
    author: { "@type": "Organization", name: "金買取びより" },
    publisher: { "@type": "Organization", name: "金買取びより", url: "https://kin-kaitori-biyori.pages.dev" },
    description: "横浜で金を売るならどこがいい？横浜駅西口・東口・関内・元町の金買取9店を、住所・駅からの徒歩分・営業時間・定休日（日曜休・水曜休の店あり）で比較。選び方の4つの基準と今日の金相場（毎朝更新）も掲載。",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />;
}

const [, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `2026年${_pm}月${_pd}日`;

export const metadata: Metadata = {
  title: "横浜の金買取はどこがいい？横浜駅・関内・元町の9店を公式情報で比較【2026年10月】",
  description:
    "横浜で金を売るならどこがいい？横浜駅西口・東口・関内・元町の金買取9店を、住所・駅からの徒歩分・営業時間・定休日（日曜休・水曜休の店あり）で比較。選び方の4つの基準と今日の金相場（毎朝更新）も掲載。",
  alternates: { canonical: "https://gold-biyori.com/articles/yokohama-kin-kaitori/" },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">横浜で金の無料査定はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">横浜には多くの買取業者があります。複数社の査定額を比較することをおすすめします。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function YokohamaKinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <BreadcrumbSchema />
      <ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/region-kanagawa-b.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-kanagawa-b-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">横浜の金買取おすすめ</span></li>
        </ol>
      </nav>

      <div className="article-hero mb-8">
          <Image src="/images/article-hero-area.png" alt="地域の金買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">横浜の金買取はどこがいい？横浜駅・関内・元町の9店を公式情報で比較【2026年10月】</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

        <div className="bg-white border-2 border-accent/30 rounded-xl p-5 md:p-6 mb-6 not-prose">
          <p className="font-bold text-navy text-lg mb-3">駅別の早見表：歩いて行ける金買取店</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-accent/30 text-left"><th className="py-2 pr-3">駅</th><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">駅から</th><th className="py-2">営業時間</th></tr>
              </thead>
              <tbody>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3" rowSpan={4}><strong>関内駅</strong></td><td className="py-2 pr-3">おたからや イセザキモール1丁目店</td><td className="py-2 pr-3">JR北口 徒歩2分</td><td className="py-2">11:00〜20:00・年中無休</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3">大黒屋 質関内買取センター</td><td className="py-2 pr-3">徒歩4分</td><td className="py-2">10:30〜19:30・年中無休（年末年始除く）</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3">バイセル 関内伊勢佐木モール店</td><td className="py-2 pr-3">北口 徒歩6分</td><td className="py-2">10:00〜19:00</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3">ロデオドライブ 横浜関内店（買取は3F）</td><td className="py-2 pr-3">JR北口改札 徒歩1分</td><td className="py-2">11:00〜19:00・休業日は公式のお知らせで案内</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3" rowSpan={3}><strong>元町・中華街駅</strong></td><td className="py-2 pr-3">なんぼや 横浜元町プラザ店</td><td className="py-2 pr-3">5番出口 徒歩1分程度</td><td className="py-2">10:00〜18:00</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3">バイセル 横浜元町店</td><td className="py-2 pr-3">5番出口 徒歩1分</td><td className="py-2">店舗情報は10:00〜19:00、同じページのQ&amp;Aは10:30〜19:00（電話で確認を）</td></tr>
                <tr className="border-b border-accent/10"><td className="py-2 pr-3">ブランドオフ 横浜元町店</td><td className="py-2 pr-3">元町口 徒歩2分</td><td className="py-2">11:00〜18:30・<strong>水曜定休</strong></td></tr>
                <tr><td className="py-2 pr-3"><strong>横浜駅</strong></td><td className="py-2 pr-3" colSpan={3}>西口・みなみ西口・東口の7店は<a href="#compare" className="text-accent-dark underline">下の比較表</a>へ（なんぼや 横浜西口駅前店は西口 徒歩30秒）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-3">各社の公式店舗ページの表記（2026年11月19日確認）。関内のおたからや・バイセル・ロデオドライブと元町のバイセル・ブランドオフは、下の9店の比較表とは別に追加で確認した店です（ロデオドライブ・ブランドオフは公式の買取品目に金・貴金属あり。2026年11月19日追加）。出典：<a href="https://www.otakaraya.jp/shop/iseichi/" target="_blank" rel="noopener noreferrer nofollow" className="underline">おたからや イセザキモール1丁目店</a>／<a href="https://shop.e-daikoku.com/info/spot/detail?code=0000000338" target="_blank" rel="noopener noreferrer nofollow" className="underline">大黒屋 質関内買取センター</a>／<a href="https://buysell-kaitori.com/store/yokohama-isezakimall/" target="_blank" rel="noopener noreferrer nofollow" className="underline">バイセル 関内伊勢佐木モール店</a>／<a href="https://nanboya.com/gold-kaitori/shop/yokohama-motomachi-plaza-brandshop/" target="_blank" rel="noopener noreferrer nofollow" className="underline">なんぼや 横浜元町プラザ店</a>／<a href="https://buysell-kaitori.com/store/yokohama/" target="_blank" rel="noopener noreferrer nofollow" className="underline">バイセル 横浜元町店</a>／<a href="https://kaitori.rodeodrive.co.jp/store/yokohama-kannai/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ロデオドライブ 横浜関内店</a>／<a href="https://kaitori.brandoff.co.jp/shop/kanto/kanagawa/12493/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ブランドオフ 横浜元町店</a></p>
        </div>

        <p>横浜駅周辺から元町・関内エリアまで、多くの買取業者が営業しています。</p>

        <p>「横浜で金を売るならどこがいい？」「横浜駅と元町どちらが高い？」「東京まで行かなくても高く売れる？」——この記事では、横浜での金買取に特化した<strong>エリア別・業者別の情報</strong>をご紹介します。</p>

        <p>この記事では、以下の内容をご説明します。</p>
        <ul>
          <li>横浜の金買取マーケットの特徴と東京との比較</li>
          <li>横浜駅・元町・関内のエリア別おすすめ買取業者</li>
          <li>横浜で金を高く売るためのコツ</li>
          <li>店頭・出張・宅配の方法別メリット</li>
          <li>横浜の金買取で注意すべきポイント</li>
        </ul>

        <h2 id="compare">横浜で金買取はどこがいい？駅別9店の比較表</h2>
        <p>横浜駅・関内・元町で、<strong>公式の店舗ページに金・貴金属の買取が書かれている店</strong>を一覧にしました。住所・駅からのアクセス・営業時間・定休日は各社公式の表記のままです（<strong>2026年11月6日確認</strong>）。祝日や施設の休館日で変わることがあるため、来店前に公式ページでもご確認ください。</p>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>エリア</th>
                <th>店舗（住所）</th>
                <th>駅からのアクセス（公式表記）</th>
                <th>営業時間・定休日</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>横浜駅 西口</strong></td><td>なんぼや 横浜西口駅前店（西区南幸1-2-4 濱角HAMAKADO 3F）</td><td>JR横浜駅西口 徒歩30秒</td><td>10:00〜20:00（最終受付19:30）／定休日なし</td></tr>
              <tr><td><strong>横浜駅 西口</strong></td><td>買取大吉 横浜駅西口店（西区南幸1-14-8）</td><td>相模鉄道本線 横浜駅みなみ西口より徒歩2分</td><td>10:00〜19:00／<strong>日曜定休</strong></td></tr>
              <tr><td><strong>横浜駅 西口</strong></td><td>おたからや 横浜本店（神奈川区鶴屋町3-33-7 若葉ビル1階）</td><td>横浜駅 西口より徒歩5分</td><td>10:00〜19:00／年中無休（年末年始除く）</td></tr>
              <tr><td><strong>横浜駅 西口</strong></td><td>なんぼや 横浜店（西区南幸2-18-2）</td><td>JR横浜駅 9番出口より徒歩7分程度</td><td>10:00〜20:00／定休日なし</td></tr>
              <tr><td><strong>横浜駅 西口</strong></td><td>大黒屋 質横浜モアーズ前店（西区南幸1-2-3 共立ビル2F）</td><td>横浜駅 きた西口より徒歩約1分／西口より徒歩約3分</td><td>10:00〜19:00／年中無休（年末年始除く）</td></tr>
              <tr><td><strong>横浜駅 みなみ西口</strong></td><td>大黒屋 質横浜買取センター（西区岡野1-12-13 千代田ビル1F）</td><td>JR横浜駅 みなみ西口から（公式に道順あり・分数の記載なし）</td><td>10:30〜19:30／年中無休（年末年始除く）</td></tr>
              <tr><td><strong>横浜駅 東口</strong></td><td>ゴールドプラザ 横浜店（西区高島2-14-13 エストビル6F）</td><td>JR横浜駅 東口より徒歩2分</td><td>10:00〜19:00／<strong>当面の間 毎週水曜定休</strong></td></tr>
              <tr><td><strong>関内・伊勢佐木町</strong></td><td>大黒屋 質関内買取センター（中区伊勢佐木町1-4-7 マリヤビル1F）</td><td>関内駅から徒歩4分</td><td>10:30〜19:30／年中無休（年末年始除く）</td></tr>
              <tr><td><strong>元町・中華街</strong></td><td>なんぼや 横浜元町プラザ店（中区元町1-13 元町プラザ1F）</td><td>みなとみらい線 元町・中華街駅 5番出口より徒歩1分程度</td><td>10:00〜18:00</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">出典（いずれも2026年11月6日確認）：<a href="https://nanboya.com/gold-kaitori/shop/yokohama-nishiguchi-brandshop/" target="_blank" rel="noopener noreferrer nofollow">なんぼや 横浜西口駅前店</a>／<a href="https://www.kaitori-daikichi.jp/store/yokohama-nishi/" target="_blank" rel="noopener noreferrer nofollow">買取大吉 横浜駅西口店</a>／<a href="https://www.otakaraya.jp/shop/yokohama-honten/" target="_blank" rel="noopener noreferrer nofollow">おたからや 横浜本店</a>／<a href="https://nanboya.com/gold-kaitori/shop/yokohama-brandshop/" target="_blank" rel="noopener noreferrer nofollow">なんぼや 横浜店</a>／<a href="https://shop.e-daikoku.com/info/spot/detail?code=0000000012" target="_blank" rel="noopener noreferrer nofollow">大黒屋 質横浜モアーズ前店</a>／<a href="https://shop.e-daikoku.com/info/spot/detail?code=0000000293" target="_blank" rel="noopener noreferrer nofollow">大黒屋 質横浜買取センター</a>／<a href="https://goldplaza.jp/shop/yokohama/" target="_blank" rel="noopener noreferrer nofollow">ゴールドプラザ 横浜店</a>／<a href="https://shop.e-daikoku.com/info/spot/detail?code=0000000338" target="_blank" rel="noopener noreferrer nofollow">大黒屋 質関内買取センター</a>／<a href="https://nanboya.com/gold-kaitori/shop/yokohama-motomachi-plaza-brandshop/" target="_blank" rel="noopener noreferrer nofollow">なんぼや 横浜元町プラザ店</a></p>

        <h3>横浜で金買取店を選ぶ4つの基準</h3>
        <ol>
          <li><strong>金・貴金属を買取品目として公式に掲げているか</strong>——上の表は全店が該当します。ブランドのジュエリーや時計も一緒に売るなら、ブランド品も扱う店でまとめて査定に出すと手間が減ります。</li>
          <li><strong>行く日に開いているか</strong>——横浜駅周辺でも<strong>買取大吉 横浜駅西口店は日曜定休、ゴールドプラザ 横浜店は当面の間 水曜定休</strong>です。仕事帰りなら、表の中で20時まで開いているのはなんぼやの2店（横浜西口駅前店は最終受付19:30）。</li>
          <li><strong>同じ日に2〜3店を回れるか</strong>——金の買取額は、その日の相場×純度×重さから各店の差し引きで決まります。相場は毎日動くので、<strong>別の日の見積もりを比べても差が分かりません</strong>。横浜駅西口なら、なんぼや（西口徒歩30秒）→買取大吉（みなみ西口徒歩2分）→おたからや（西口徒歩5分）と歩いて回れます。{LP_DATE}時点のK24の目安は1gあたり約{LP_K24}円です（田中貴金属の公表値をもとに純度換算・毎朝更新）。</li>
          <li><strong>持って行けないときの手段があるか</strong>——重い地金や量が多いときは出張買取が安全です。ウリエルは公式の出張対応エリアに神奈川県を含み（一部対応できない市町村あり）、ティファナは出張が東京・埼玉・神奈川・千葉の一部地域です。店が遠い場合は宅配買取も使えます（ティファナの宅配買取は一時停止中・公式 2026年10月29日確認）。</li>
        </ol>
        <p><strong>目的別に言うと</strong>、日曜に売りたい→大吉以外の横浜駅の店／水曜に売りたい→ゴールドプラザ以外／20時近くまで→なんぼや 横浜店・横浜西口駅前店／関内・伊勢佐木町で→大黒屋 質関内買取センター（10:30〜19:30）のほか冒頭の早見表の3店／元町・中華街で→なんぼや 横浜元町プラザ店（18時まで）か冒頭の早見表のバイセル・ブランドオフ（水曜定休）です。表のうち7店は横浜駅の徒歩圏で、西口・みなみ西口側だけで6店あります。</p>

        <h2>横浜の金買取市場の特徴</h2>

        <h3>東京に近いメリットを活かせる</h3>

        <p>横浜は東京まで電車で約30分という好立地にあります。このため、<strong>東京の業者との競争にもさらされており</strong>、横浜の買取業者も東京に負けない価格を提示する傾向があります。</p>

        <p>また、横浜に住んでいる方は横浜市内の業者に加えて、東京の業者にも宅配買取や一括査定で見積もりを取ることができます。<strong>地理的に選択肢が広い</strong>のが横浜の強みです。</p>

        <h3>横浜駅周辺の充実した買取インフラ</h3>

        <p>横浜駅はJR・私鉄・地下鉄が乗り入れる巨大ターミナルで、駅周辺にはゴールドプラザ横浜店（JR横浜駅東口より徒歩2分）やおたからや横浜本店（横浜駅西口より徒歩5分）など、<strong>駅から歩ける買取店</strong>があります。</p>

        <h3>横浜の金買取相場（毎日自動更新）</h3>

        <PurityPriceTable />

        <p>横浜の買取相場は東京とほぼ同水準です。わざわざ東京まで行かなくても、横浜市内で十分に高値での売却が可能です。</p>

        <CtaBox />

        <h2>横浜のエリア別おすすめ金買取業者</h2>

        <h3>横浜駅周辺エリア</h3>

        <p>横浜駅周辺は<strong>横浜で最も買取業者が集中</strong>しているエリアです。ゴールドプラザ横浜店（横浜市西区高島2-14-13 エストビル6F）はJR横浜駅東口から徒歩2分、営業時間は10:00〜19:00で、当面の間は毎週水曜が定休日です。おたからや横浜本店は横浜駅西口から徒歩5分、営業時間10:00〜19:00・年中無休（年末年始を除く）です（2026年11月6日再確認）。</p>
        <p className="text-xs text-warm-gray">出典：<a href="https://goldplaza.jp/shop/yokohama/" target="_blank" rel="noopener noreferrer nofollow">ゴールドプラザ 横浜店</a>／<a href="https://www.otakaraya.jp/shop/yokohama-honten/" target="_blank" rel="noopener noreferrer nofollow">おたからや 横浜本店</a></p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>大手チェーン密集、アクセス抜群</td></tr>
              <tr><td><strong>アクセス</strong></td><td>JR・私鉄・地下鉄横浜駅から徒歩圏内</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>競争が激しく高値が出やすい</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>効率よく複数店舗を回りたい人</td></tr>
            </tbody>
          </table>
        </div>

        <h3>元町・中華街エリア</h3>

        <p>元町はジュエリーショップが多いエリアとして知られています。ブランドジュエリーの買取に強い業者が多く、<strong>K18やプラチナのブランドジュエリー</strong>を売りたい方に適しています。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>ジュエリー専門店が多い、ブランド買取に強い</td></tr>
              <tr><td><strong>アクセス</strong></td><td>みなとみらい線元町・中華街駅から徒歩圏内</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>ブランドジュエリーでプラス査定が期待できる</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>ブランドジュエリーを売りたい人</td></tr>
            </tbody>
          </table>
        </div>

        <h3>関内・伊勢佐木町エリア</h3>

        <p>関内・伊勢佐木町エリアには地元密着型の買取店や質屋が点在しています。<strong>昔ながらの質屋</strong>で個別対応してもらえるのが特徴です。</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>特徴</th>
                <th>詳細</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>エリアの強み</strong></td><td>地元密着型の質屋・専門店がある</td></tr>
              <tr><td><strong>アクセス</strong></td><td>JR関内駅・地下鉄伊勢佐木長者町駅から徒歩圏内</td></tr>
              <tr><td><strong>価格傾向</strong></td><td>大手と比較することで好条件を引き出せる</td></tr>
              <tr><td><strong>おすすめの方</strong></td><td>個別に相談しながら売りたい人</td></tr>
            </tbody>
          </table>
        </div>

        <h2>横浜で金を高く売る5つのコツ</h2>

        <ol>
          <li>
            <strong>横浜駅周辺で最低3社に見積もりを取る</strong>
            <p>横浜駅周辺は買取業者が密集しているため、徒歩圏内で効率よく複数社の査定を受けられます。同じ金製品でも業者によって1gあたり数百円の差が出ます。</p>
          </li>
          <li>
            <strong>東京の業者にも宅配買取で見積もりを取る</strong>
            <p>横浜は東京に近いため、東京の業者に宅配買取で見積もりを取ることも容易です。ヒカカク！の一括査定なら横浜と東京の業者を同時に比較できます。</p>
          </li>
          <li>
            <strong>ブランドジュエリーは元町エリアも検討する</strong>
            <p>ティファニー、カルティエなどのK18ジュエリーは、元町エリアのジュエリー専門店で高値がつくことがあります。</p>
          </li>
          <li>
            <strong>付属品を揃えて持参する</strong>
            <p>保証書、鑑定書、専用ケースを揃えることで査定額がアップします。</p>
          </li>
          <li>
            <strong>相場が高いときに売る</strong>
            <p>{LP_DATE}時点、K24で1gあたり約{LP_K24}円と歴史的な高値水準です（田中貴金属の公表値をもとに純度換算した目安・毎朝自動更新）。</p>
          </li>
        </ol>

        <CtaBox />

        <h2>横浜の金買取 — 方法別比較</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>方法</th>
                <th>即日現金化</th>
                <th>自宅完結</th>
                <th>おすすめ業者</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>店頭買取</strong></td><td>可能</td><td>不可</td><td>買取大吉、ゴールドプラザ</td></tr>
              <tr><td><strong>出張買取</strong></td><td>可能（当日〜翌日）</td><td>可能</td><td>ウリエル、ティファナ</td></tr>
              <tr><td><strong>宅配買取</strong></td><td>不可（数日〜1週間）</td><td>可能</td><td>—（ティファナは一時停止中）</td></tr>
              <tr><td><strong>一括査定</strong></td><td>不可</td><td>可能</td><td>ヒカカク！</td></tr>
            </tbody>
          </table>
        </div>

        <h2>4社比較 — 横浜で金買取におすすめの業者</h2>

        <ServiceCaptureGrid />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>業者名</th>
                <th>方式</th>
                <th>横浜エリアの特徴</th>
                <th>おすすめの方</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>ヒカカク！</strong></td>
                <td>一括査定</td>
                <td>横浜・東京の業者を一括比較。最高値を効率的に探せる</td>
                <td>最高値で売りたい</td>
              </tr>
              <tr>
                <td><strong>買取大吉</strong></td>
                <td>店頭買取</td>
                <td>横浜駅西口店（相鉄 横浜駅みなみ西口より徒歩2分・日曜定休）など。店頭ならその場で現金化</td>
                <td>即現金化したい</td>
              </tr>
              <tr>
                <td><strong>ウリエル</strong></td>
                <td>出張買取</td>
                <td>神奈川県は出張対応エリア（一部市町村を除く）。出張費無料</td>
                <td>自宅で完結したい</td>
              </tr>
              <tr>
                <td><strong>ティファナ</strong></td>
                <td>出張（宅配は一時停止中）</td>
                <td>出張は東京・埼玉・神奈川・千葉の一部地域。店舗は東京・埼玉のみ。宅配買取は一時停止中（公式 2026年10月29日確認）</td>
                <td>方法を選びたい</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CtaBox />

        <h2>横浜の金買取 よくある質問</h2>

        <div className="space-y-3 not-prose">
          {[
            {
              q: "横浜で金買取の価格が高いエリアはどこですか？",
              a: "横浜駅周辺が最も買取業者が密集しており、競争による高値が期待できます。元町エリアには、ブランドジュエリーの買取に強みを持つ業者が多く集まっています。",
            },
            {
              q: "横浜と東京で金の買取価格に差はありますか？",
              a: "ほぼ同じです。金の買取価格は国際相場に連動するため地域差はほとんどありません。横浜から東京の業者に宅配で送ることも可能なので、両方を比較することをおすすめします。",
            },
            {
              q: "横浜で出張買取に対応している業者はありますか？",
              a: "ウリエル（公式の出張対応エリアに神奈川県を含む。一部対応できない市町村あり）やティファナ（出張エリアは東京・埼玉・神奈川・千葉の一部地域）が出張買取に対応しています。出張費・査定料・キャンセル料はすべて無料です。",
            },
            {
              q: "横浜の金買取で即日現金化できますか？",
              a: "はい、店頭買取であればその場で現金を受け取れます。横浜駅周辺にはゴールドプラザ横浜店（JR横浜駅東口より徒歩2分。当面の間は毎週水曜定休）やおたからや横浜本店（横浜駅西口より徒歩5分）があります（2026年10月12日 公式確認）。",
            },
            {
              q: "横浜で金を売る際に必要なものは？",
              a: "本人確認書類（運転免許証・マイナンバーカード等）が必須です。マイナンバーの告知も必要になるのは、金地金・白金地金・金貨・白金貨を売って200万円超の代金を受け取るときです（業者が税務署へ支払調書を出すため。国税庁）。ジュエリーの扱いは売却先にご確認ください。",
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
        <NearbyAreas pref="神奈川県" areas={[{ slug: "atsugi-kin-kaitori", label: "厚木" }, { slug: "chigasaki-kin-kaitori", label: "茅ヶ崎" }, { slug: "ebina-kin-kaitori", label: "海老名" }, { slug: "fujisawa-kin-kaitori", label: "藤沢" }, { slug: "hadano-kin-kaitori", label: "秦野" }, { slug: "hiratsuka-kin-kaitori", label: "平塚" }, { slug: "isehara-kin-kaitori", label: "伊勢原" }, { slug: "kamakura-kin-kaitori", label: "鎌倉" }]} />
        <RelatedArticles
          currentSlug="yokohama-kin-kaitori"
          relatedSlugs={["totsuka-kin-kaitori", "kamiooka-kin-kaitori", "tokyo-kin-kaitori", "chiba-kin-kaitori", "ginza-kin-kaitori", "omiya-kin-kaitori", "k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "daikichi-vs-nanboya", "kin-kaitori-sagi"]}
        />

        <h2>まとめ</h2>

        <p>横浜は東京に次ぐ人口を持つ大都市であり、金買取の選択肢も豊富です。<strong>横浜駅周辺で複数業者を比較</strong>するのが最も効率的な方法です。</p>

        <p>さらに東京に近い地の利を活かし、一括査定で東京の業者とも比較すれば、より高値での売却が実現できます。</p>

        <ol>
          <li><strong>横浜駅周辺で最低3社に見積もりを取る</strong></li>
          <li><strong>一括査定で東京の業者とも比較する</strong></li>
          <li><strong>ブランド品は元町エリアのジュエリー専門店にも見積もりを取る</strong></li>
        </ol>

        <p>まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で横浜・東京の買取業者の価格を比較してみてください。査定は無料です。</p>
      </article>
    </div>
    </>
  );
}
