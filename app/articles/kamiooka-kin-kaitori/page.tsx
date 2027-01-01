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

/* kwexp-20261209（深夜02時の回）: 「上大岡 金買取」。掲載店は各社公式の店舗一覧・店舗ページで 2026-12-09 に確認（data/local-stores.ts の sourceUrl）。
   営業時間の集計（最も遅く閉まる店・定休日の内訳）は当サイトの集計。買取価格の比較・順位付けは行わない */
const SLUG = "kamiooka-kin-kaitori";
const URL = `https://gold-biyori.com/articles/${SLUG}/`;
const TITLE = "上大岡の金買取店3店 — 駅直結・駅前の営業時間と定休日を公式情報で比較【2026年12月】";
const DESC = "上大岡駅（京急本線・横浜市営地下鉄ブルーライン）の周辺で金・貴金属を買い取る3店（なんぼや・おたからや）の営業時間・定休日・アクセスを、各社の公式店舗情報で比較しました。品位別の今日の買取相場の目安も掲載しています。";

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
  {
    "q": "上大岡で夜まで営業している金買取店はありますか？",
    "a": "掲載した3店のうち、最も遅くまで営業しているのはなんぼや ウィング上大岡店（10:00〜20:00・最終受付19:30）です。おたからや 上大岡本店と上大岡中央商店街店は10:00〜19:00です（2026年12月9日に各公式で確認）。"
  },
  {
    "q": "上大岡駅から濡れずに行ける金買取店はありますか？",
    "a": "なんぼや ウィング上大岡店は、公式で「京急本線、上大岡駅、出口(3階)から駅直結」と案内しています。横浜市営地下鉄ブルーラインの上大岡駅からは「徒歩3分」の表記です。"
  },
  {
    "q": "上大岡のおたからやは2店ありますが、違いはありますか？",
    "a": "上大岡本店はミオカ1階（上大岡西1丁目18-5）、上大岡中央商店街店は上大岡西1丁目16-15にあります。営業時間（10:00〜19:00）・定休日（年中無休、年末年始は除く）・電話の受付窓口は、公式の表記では同じです。"
  },
  {
    "q": "上大岡で金を売るときの持ち物は何ですか？",
    "a": "本人確認書類（運転免許証・マイナンバーカード・パスポートなど）が必要です。金地金・金貨などで1回200万円を超える取引では、マイナンバーの提示が必要になる場合があります。"
  }
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "上大岡の金買取", item: URL },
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
      <h3 className="font-bold text-base mb-3 text-center">上大岡で金の無料査定はこちら</h3>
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

export default function KamiookaKinKaitoriPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/region-kanagawa-b.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-kanagawa-b-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">上大岡の金買取</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-area.png" alt="上大岡の金買取イメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">上大岡の金買取 — 駅周辺の3店を公式情報で比較</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月9日／店舗情報の確認日: 2026年12月9日／相場: {priceDateJa}（毎朝自動更新）</p>

        <p>上大岡駅（京急本線・横浜市営地下鉄ブルーライン）の周辺で金・貴金属の買取を受け付けている店舗を、各社の公式店舗情報で確認し、3店（なんぼや1店・おたからや2店）を掲載しています。3店とも住所は横浜市港南区上大岡西1丁目です。</p>
        <p>なんぼや ウィング上大岡店はウィング上大岡の3Fにあり、公式で「京急本線、上大岡駅、出口(3階)から駅直結」と案内しています。おたからや 上大岡本店はミオカの1階（「京急線 上大岡駅 西口より徒歩2分」）、おたからや 上大岡中央商店街店は「上大岡駅より徒歩1分」です。</p>

        <h2>上大岡の買取店の営業時間・定休日（{STORES.length}店の比較）</h2>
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

        <LocalStores citySlug="kamiooka-kin-kaitori" cityLabel="上大岡" pref="神奈川県" />

        <h2>上大岡の店舗を利用する前の確認事項</h2>
        <ul><li>おたからやの公式店舗一覧では、上大岡の2店はいずれも「直営店」と表示されています。電話の受付はどちらもフリーダイヤル 0120-555-600（受付 9:00〜19:00）です。</li><li>おたからやの2店は「年中無休（年末年始は除く）」と案内しています。なんぼや ウィング上大岡店は、公式の店舗一覧に定休日の記載がなく、最終受付を19:30としています。</li><li>なんぼやの電話番号（0120-66-1333）は総合案内です。</li></ul><p>横浜駅・関内・元町の店舗は<Link href="/articles/yokohama-kin-kaitori/">横浜の金買取</Link>、神奈川県全体は<Link href="/articles/kanagawa-ken-kin-kaitori/">神奈川県の金買取</Link>でご案内しています。</p>

        <CtaBox />

        <h2>上大岡での金の買取相場（毎日自動更新）</h2>
        <p>金の買取額は、品位（K24・K18など）と重さで決まります。店舗の場所による地金の値の違いはなく、提示額の差は各社の買取価格の設定によるものです。{priceDateJa}時点の品位別の目安は次のとおりです。</p>
        <PurityPriceTable />
        <p>売却時は本人確認書類が必要です。金地金・金貨などで1回200万円を超える取引では、業者が税務署に支払調書を提出するため、マイナンバーの提示が必要になる場合があります。詳しくは<Link href="/articles/kin-kaitori-tetsuzuki-guide/">金買取の手続きと必要書類</Link>をご覧ください。店頭・出張・宅配の違いは<Link href="/articles/kaitori-houhou-hikaku/">買取方法の比較</Link>でご説明しています。</p>

        <h2>上大岡の金買取に関するよくある質問</h2>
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
        <NearbyAreas pref="神奈川県" areas={[{ slug: "yokohama-kin-kaitori", label: "横浜" }, { slug: "yokosuka-kin-kaitori", label: "横須賀" }, { slug: "kamakura-kin-kaitori", label: "鎌倉" }, { slug: "fujisawa-kin-kaitori", label: "藤沢" }, { slug: "kawasaki-kin-kaitori", label: "川崎" }, { slug: "kanagawa-ken-kin-kaitori", label: "神奈川県" }]} />
        <RelatedArticles currentSlug="kamiooka-kin-kaitori" relatedSlugs={["totsuka-kin-kaitori", "yokohama-kin-kaitori", "kanagawa-ken-kin-kaitori", "fujisawa-kin-kaitori", "kin-kaitori-souba", "daikichi-vs-nanboya", "kaitori-houhou-hikaku", "kin-kaitori-sagi"]} />

        <DealerComparisonTable
          heading="上大岡の金買取で利用できる主要サービス比較"
          intro="神奈川県でも利用できる金買取サービスを公式情報で比較しました。"
        />
      </article>
    </div>
  </>);
}
