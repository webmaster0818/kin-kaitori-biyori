import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import { PurityPriceTable } from "@/components/PurityPriceTable";
import Link from "next/link";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import RelatedArticles from "@/components/RelatedArticles";
import { NearbyAreas } from "@/components/NearbyAreas";
import { LocalStores } from "@/components/LocalStores";
import { getLocalStores } from "@/data/local-stores";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import Image from "next/image";

/* kwexp-20261209（深夜04時の回）: 「戸塚 金買取」。掲載店は各社公式の店舗一覧・店舗ページで 2026-12-09 に確認（data/local-stores.ts の sourceUrl）。
   営業時間の集計（最も遅く閉まる店・定休日の内訳）は当サイトの集計。買取価格の比較・順位付けは行わない */
const SLUG = "totsuka-kin-kaitori";
const URL = `https://gold-biyori.com/articles/${SLUG}/`;
const TITLE = "戸塚の金買取店3店 — 戸塚駅の西口・東口の店舗の営業時間・定休日を公式情報で比較【2026年12月】";
const DESC = "戸塚駅（横浜市戸塚区）周辺で金・貴金属を買い取る3店（なんぼや・おたからや）の営業時間・定休日・駅からのアクセスを、各社の公式店舗情報で比較しました。最も遅くまで営業している店、土曜定休の店、品位別の今日の買取相場の目安も掲載しています。";

const DATA = getLocalStores(SLUG)!;
const STORES = DATA.stores;
const hm = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const openAt = (h?: string) => { const m = h?.match(/^(\d{1,2}:\d{2})/); return m ? hm(m[1]) : null; };
const closeAt = (h?: string) => { const m = h?.match(/[〜～~]\s*(\d{1,2}:\d{2})/); return m ? hm(m[1]) : null; };
const fmt = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
const closes = STORES.map((s) => closeAt(s.hours)).filter((n): n is number => n !== null);
const opens = STORES.map((s) => openAt(s.hours)).filter((n): n is number => n !== null);
const LATEST = Math.max(...closes);
const EARLIEST = Math.min(...opens);
const latestStores = STORES.filter((s) => closeAt(s.hours) === LATEST).map((s) => s.name);
const earliestStores = STORES.filter((s) => openAt(s.hours) === EARLIEST).map((s) => s.name);
const noHoliday = STORES.filter((s) => /年中無休|定休日なし/.test(s.closed ?? "")).length;
const irregular = STORES.filter((s) => /不定休/.test(s.closed ?? "")).length;
const weekly = STORES.filter((s) => /[月火水木金土日]曜/.test(s.closed ?? "")).map((s) => `${s.name}（${s.closed}）`);
const chains = Array.from(new Set(STORES.map((s) => s.chain).filter(Boolean)));

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

const FAQS: { q: string; a: string }[] = [
  { q: "戸塚駅で夜まで営業している金買取店はありますか？", a: "掲載した3店のうち、最も遅くまで営業しているのはなんぼや 東急プラザ戸塚店（10:00〜20:00・最終受付19:30）です。おたからや ラピス戸塚店は19:00まで、おたからや 戸塚店は18:00までです（2026年12月9日に各公式で確認）。" },
  { q: "戸塚で土曜日に金を売れる店はどこですか？", a: "おたからや 戸塚店は土曜日が定休日です。なんぼや 東急プラザ戸塚店は定休日なし（施設に準ずる）、おたからや ラピス戸塚店は年中無休（年末年始を除く）と公式で案内しています。" },
  { q: "戸塚駅の西口と東口、どちらに店がありますか？", a: "公式の表記では、なんぼや 東急プラザ戸塚店が「戸塚駅 西口直結」、おたからや ラピス戸塚店が「JR戸塚駅東口より徒歩1分・地下鉄戸塚駅出口1直結」です。おたからや 戸塚店は「JR戸塚駅から徒歩5分」と案内しています。" },
  { q: "戸塚で金を売るときの持ち物は何ですか？", a: "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必要です。金地金・金貨などで1回200万円を超える取引では、マイナンバーの提示が必要になる場合があります。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "戸塚の金買取", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-09", dateModified: "2026-12-09",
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
  robots: { index: true, follow: true },
  alternates: { canonical: URL },
};

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">戸塚で金の無料査定はこちら</h3>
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

export default function TotsukaKinKaitoriPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/region-kanagawa-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-kanagawa-a-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">戸塚の金買取</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-area.png" alt="戸塚の金買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">戸塚の金買取 — 戸塚駅周辺の3店を公式情報で比較</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月9日／店舗情報の確認日: 2026年12月9日／相場: {priceDateJa}（毎朝自動更新）</p>

        <p>戸塚駅（JR東海道本線・横須賀線、横浜市営地下鉄）の周辺で金・貴金属の買取を受け付けている店舗を、各社の公式店舗情報で確認し、3店（なんぼや1店・おたからや2店）を掲載しています。</p>
        <p>西口側では、なんぼや 東急プラザ戸塚店が公式で「西口直結」と案内しています。東口側のおたからや ラピス戸塚店はラピス戸塚2の1階にあり、地下鉄の出口1と直結しています。おたからや 戸塚店は神保ビルの4階で、公式の表記は「JR戸塚駅から徒歩5分」です。東戸塚駅・上矢部など戸塚区内のほかの店舗は、戸塚駅からの距離が離れるため掲載していません。</p>

        <h2>戸塚の買取店の営業時間・定休日（{STORES.length}店の比較）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>店舗</th><th>駅からのアクセス（公式の表記）</th><th>営業時間</th><th>定休日</th></tr></thead>
            <tbody>
              {STORES.map((s) => (
                <tr key={s.name}><td>{s.name}</td><td>{s.access ?? "公式に記載なし"}</td><td>{s.hours ?? "—"}</td><td>{s.closed ?? "公式の店舗一覧に記載なし"}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 各社の公式店舗一覧・店舗ページ（{DATA.updated}確認）。集計は当サイトによるものです。</p>
        <ul>
          <li>掲載した{STORES.length}店のチェーンは{chains.join("・")}です。</li>
          <li>最も遅くまで営業しているのは{latestStores.join("・")}（{fmt(LATEST)}まで）{earliestStores.length === STORES.length ? `。開店時刻は${STORES.length}店とも${fmt(EARLIEST)}です。` : `、最も早く開くのは${earliestStores.join("・")}（${fmt(EARLIEST)}から）です。`}</li>
          <li>定休日を「年中無休」「定休日なし」としているのは{noHoliday}店{irregular ? `、「不定休」は${irregular}店` : ""}{weekly.length ? `、曜日を決めて休むのは${weekly.join("・")}` : ""}です。</li>
        </ul>
        <p>年末年始の休業は店舗ごとに異なります。ご来店前に、各店舗の公式ページで最新の営業日をご確認ください。</p>

        <LocalStores citySlug="totsuka-kin-kaitori" cityLabel="戸塚" pref="神奈川県" />

        <h2>戸塚の店舗を利用する前の確認事項</h2>
        <ul><li>おたからやは店舗ごとに運営会社が異なります。おたからやの公式店舗一覧では、ラピス戸塚店・戸塚店はいずれも「フランチャイズ店」と表示されており、営業時間・定休日・電話番号も店舗ごとに異なります。</li><li>おたからや 戸塚店は、5,000円以上の買取成立（金券類を除く）で駐車場代500円をキャッシュバックすると公式で案内しています（駐車券か駐車証明書の提示が必要）。</li><li>なんぼやの電話番号（0120-66-1333）は総合案内で、公式の店舗ページに「お電話は、まず総合案内で受付させていただきます」と記載されています。営業時間は東急プラザ戸塚の営業に準じます。</li></ul><p>横浜市内のほかの地域については<Link href="/articles/yokohama-kin-kaitori/">横浜の金買取</Link>・<Link href="/articles/kamiooka-kin-kaitori/">上大岡の金買取</Link>、神奈川県全体は<Link href="/articles/kanagawa-ken-kin-kaitori/">神奈川県の金買取</Link>をご覧ください。</p>

        <CtaBox />

        <h2>戸塚での金の買取相場（毎日自動更新）</h2>
        <p>金の買取額は、品位（K24・K18など）と重さで決まります。店舗の場所による地金の値の違いはなく、提示額の差は各社の買取価格の設定によるものです。{priceDateJa}時点の品位別の目安は次のとおりです。</p>
        <PurityPriceTable />
        <p>売却時は本人確認書類が必要です。金地金・金貨などで1回200万円を超える取引では、業者が税務署に支払調書を提出するため、マイナンバーの提示が必要になる場合があります。詳しくは<Link href="/articles/kin-kaitori-tetsuzuki-guide/">金買取の手続きと必要書類</Link>をご覧ください。店頭・出張・宅配の違いは<Link href="/articles/kaitori-houhou-hikaku/">買取方法の比較</Link>でご説明しています。</p>

        <h2>戸塚の金買取に関するよくある質問</h2>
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

        <GoldPriceTrend />
        <NearbyAreas pref="神奈川県" areas={[{ slug: "yokohama-kin-kaitori", label: "横浜" }, { slug: "kamiooka-kin-kaitori", label: "上大岡" }, { slug: "fujisawa-kin-kaitori", label: "藤沢" }, { slug: "kanagawa-ken-kin-kaitori", label: "神奈川県" }]} />
        <RelatedArticles currentSlug="totsuka-kin-kaitori" relatedSlugs={["yokohama-kin-kaitori", "kamiooka-kin-kaitori", "fujisawa-kin-kaitori", "kin-kaitori-souba", "daikichi-vs-nanboya", "kaitori-houhou-hikaku", "kin-kaitori-sagi"]} />

        <DealerComparisonTable
          heading="戸塚の金買取で利用できる主要サービス比較"
          intro="神奈川県でも利用できる金買取サービスを公式情報で比較しました。"
        />
      </article>
    </div>
  </>);
}
