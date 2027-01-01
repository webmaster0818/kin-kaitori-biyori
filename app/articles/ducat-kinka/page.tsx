import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-04: 「ダカット金貨」。出典: オーストリア造幣局（Münze Österreich）「Dukaten」/anlegen/anlagemuenzen/dukaten・
   「Einfach Dukaten Gold」/produkte/einfach-dukaten-gold（1-fach／4-fach、Feingehalt 986/1000＝金98.6% 銅1.4%、
   Gesamtgewicht 3,49 g／13,96 g、Feingewicht 3,44 g／13,77 g、Durchmesser 19,75 mm／39,5 mm、年号 1915＝最後のオリジナル年の後鋳、
   「1-fach/4-fach は額面ではなく重さの倍数」「ウィーン・フィルと異なり法定通貨ではない」）。確認日 2026-12-07。
   金の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "ダカット金貨とは — オーストリアの1ダカット・4ダカットの重さと品位、含まれる金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/ducat-kinka/";
const DESC = "オーストリア造幣局が鋳造するダカット金貨（1ダカット・4ダカット）の品位・総重量・純金量・直径を造幣局の公式で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const SIZES = [
  { name: "1ダカット（1-fach）", gross: 3.49, fine: 3.44, d: "19.75mm" },
  { name: "4ダカット（4-fach）", gross: 13.96, fine: 13.77, d: "39.5mm" },
];
const v1 = 3.44 * AU_B;
const v4 = 13.77 * AU_B;
const OZ_TENTH = 31.1035 / 10;

const FAQS = [
  { q: "ダカット金貨の金の純度は？", a: "オーストリア造幣局の公式では、品位986/1000（金98.6%・銅1.4%）です。ウィーン・フィルハーモニー金貨の999.9より低く、「ダカット金」と呼ばれる品位です。" },
  { q: "1ダカット金貨に含まれる金の値は？", a: `純金量3.44gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(v1)}円です。4ダカットは純金量13.77gで約${yen(v4)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "1915年の金貨は古いものですか？", a: "現在オーストリア造幣局が鋳造しているダカット金貨は、すべて1915年の年号を刻んだ後鋳（あとちゅう）です。1915年は元のダカット金貨の最後の発行年で、年号は鋳造した年を表していません。" },
  { q: "「4ダカット」は額面ですか？", a: "額面ではありません。造幣局の説明では、1-fach・4-fach は法定通貨としての額面ではなく重さの倍数を示しています。ダカット金貨は、ウィーン・フィルハーモニー金貨と異なり、現在は法定通貨ではありません。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ダカット金貨とは", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-07", dateModified: "2026-12-07",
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

export default function DucatKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ダカット金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="ダカット金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ダカット金貨とは — 1ダカット・4ダカットの重さと品位、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日にオーストリア造幣局の公式で確認</p>

        <p>ダカット（ドゥカート）金貨は、13世紀からヨーロッパで使われた交易用の金貨です。現在、オーストリア造幣局（Münze Österreich）が<strong>1ダカット・4ダカット</strong>の2種類を、皇帝フランツ・ヨーゼフと双頭の鷲の図柄、<strong>1915年の年号</strong>で後鋳しています。品位は<strong>986/1000（金98.6%）</strong>で、1ダカットに含まれる純金3.44gの値は、田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(v1)}円</strong>です。</p>

        <h2>1ダカット・4ダカットの規格（オーストリア造幣局の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>品位</th><th>総重量</th><th>純金量</th><th>直径</th><th>金の値（今日）</th></tr></thead>
            <tbody>
              {SIZES.map((s) => (
                <tr key={s.name}><td>{s.name}</td><td>986/1000</td><td>{s.gross}g</td><td>{s.fine}g</td><td>{s.d}</td><td>約{yen(s.fine * AU_B)}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: Münze Österreich「Dukaten」「Einfach Dukaten Gold」（2026年12月7日確認）。純金量は造幣局の公表値（Feingewicht）、金の値は「純金量×田中貴金属の金の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。縁はギザ付きです。</p>

        <h2>ウィーン・フィル金貨との違い</h2>
        <p>同じオーストリア造幣局の金貨でも、<Link href="/articles/vienna-kinka-kaitori/">ウィーン・フィルハーモニー金貨</Link>とダカット金貨は性格が異なります。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>項目</th><th>ダカット金貨</th><th>ウィーン・フィル金貨</th></tr></thead>
            <tbody>
              <tr><td>品位</td><td>986/1000（金98.6%・銅1.4%）</td><td>999.9/1000</td></tr>
              <tr><td>法定通貨か</td><td>現在は法定通貨ではない</td><td>法定通貨（額面あり）</td></tr>
              <tr><td>サイズの呼び方</td><td>1-fach・4-fach（重さの倍数）</td><td>オンス単位</td></tr>
              <tr><td>年号</td><td>すべて1915年（後鋳）</td><td>鋳造年</td></tr>
            </tbody>
          </table>
        </div>
        <p>1ダカットの純金量3.44gは、1/10オンス（約{OZ_TENTH.toFixed(2)}g）に近い量です。造幣局は、ダカット金貨をウィーン・フィル金貨を小さい単位で補う金貨として紹介しています。ただし、ダカット金貨は金98.6%のため、同じ総重量で比べると含まれる金はウィーン・フィル金貨より少なくなります。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>「1ダカット」か「4ダカット」か</strong>: 直径が19.75mmと39.5mmで大きく違います。純金量は約4倍の差です。</li>
          <li><strong>年号が1915年でも後鋳がある</strong>: オーストリア造幣局が現在鋳造しているダカット金貨は、すべて1915年の年号です。年号だけで古いものと判断できません。</li>
          <li><strong>品位を伝える</strong>: 986/1000 は日本の K24（999.9）より低い品位です。見積もりで、品位をいくつとして計算したかを確認します。金の純度の表し方は<Link href="/articles/kin-jundo-mikata/">金の純度の見方</Link>をご覧ください。</li>
          <li><strong>オーストリア以外のダカット金貨</strong>: ダカットの名前の金貨はほかの国でも鋳造されてきました。このページの規格は、オーストリア造幣局の現行の後鋳だけを対象にしています。金貨全般の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>で解説しています。</li>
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
          <li>Münze Österreich「Dukaten」<a href="https://www.muenzeoesterreich.at/anlegen/anlagemuenzen/dukaten" target="_blank" rel="noopener noreferrer">muenzeoesterreich.at</a>・「Einfach Dukaten Gold」<a href="https://www.muenzeoesterreich.at/produkte/einfach-dukaten-gold" target="_blank" rel="noopener noreferrer">muenzeoesterreich.at</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="ducat-kinka" relatedSlugs={["vienna-kinka-kaitori", "maria-theresia-taler", "kinka-kaitori-guide", "britannia-kinka", "kin-jundo-mikata", "ounce-gram"]} />
      </article>
    </div>
  </>);
}
