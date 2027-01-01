import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-04: 「明治金貨」（旧5円金貨も同じページで扱う）。出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」PDF
   （新貨条例の旧金貨 20円〜1円・貨幣法の新金貨 20円/10円/5円：品位 金90 銅10、直径、重量、発行開始年、通用期限 昭和63.3.31、
   「明治30年以降額面の２倍に通用」）。確認日 2026-12-07。金の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "明治金貨とは — 旧金貨・新金貨8種類の重さと品位、含まれる金の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/meiji-kinka/";
const DESC = "明治の旧金貨（20円・10円・5円・2円・1円）と新金貨（20円・10円・5円）の品位・直径・重さ・通用期限を日本銀行貨幣博物館の資料で確認し、含まれる金の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 品位はすべて金90・銅10（千分比 900） */
const OLD = [
  { name: "旧二十円金貨", d: "35.06", g: 33.3, start: "明治4年（1871）" },
  { name: "旧十円金貨", d: "29.42／29.39", g: 16.7, start: "明治4年・明治9年（縮小）" },
  { name: "旧五円金貨", d: "23.84／21.81", g: 8.33, start: "明治4年・明治5年（縮小）" },
  { name: "旧二円金貨", d: "17.48／16.96", g: 3.33, start: "明治4年・明治9年（縮小）" },
  { name: "旧一円金貨", d: "13.51／12.12", g: 1.66, start: "明治5年・明治7年（縮小）" },
];
const NEW = [
  { name: "新二十円金貨", d: "28.78", g: 16.7, start: "明治30年（1897）" },
  { name: "新十円金貨", d: "21.21", g: 8.33, start: "明治30年（1897）" },
  { name: "新五円金貨", d: "16.96", g: 4.16, start: "明治30年（1897）" },
];
const pure = (g: number) => g * 0.9;
const val = (g: number) => pure(g) * AU_B;

const FAQS = [
  { q: "明治金貨に含まれる金の量は？", a: `日本銀行貨幣博物館の資料では、明治の金貨はすべて金90%・銅10%です。旧二十円金貨（33.3g）なら金は約${pure(33.3).toFixed(2)}g、田中貴金属の金の店頭買取価格（${pubLabel}）で計算すると約${yen(val(33.3))}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "旧五円金貨と新五円金貨の違いは？", a: `旧五円金貨は明治4年発行・8.33g（明治5年から直径を21.81mmに縮小）、新五円金貨は明治30年の貨幣法による発行で4.16gです。品位は同じ金90%で、含まれる金は旧が約${pure(8.33).toFixed(2)}g、新が約${pure(4.16).toFixed(2)}gと約2倍の差があります。` },
  { q: "明治金貨は今もお金として使えますか？", a: "使えません。日本銀行貨幣博物館の資料では、明治の旧金貨・新金貨の通用期限はいずれも昭和63年（1988年）3月31日です。現在は貨幣としてではなく、金の量や古銭としての評価で取引されます。" },
  { q: "なぜ旧金貨は額面の2倍で通用したのですか？", a: "資料の備考に「明治30年以降額面の２倍に通用」とあります。明治30年の貨幣法で金本位制の基準が変わり、同じ額面の新金貨が旧金貨の約半分の重さになったためです（旧二十円 33.3g→新二十円 16.7g）。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "明治金貨とは", item: URL },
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

export default function MeijiKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">明治金貨とは</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="明治金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">明治金貨とは — 旧金貨・新金貨8種類の重さと品位、含まれる金の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に日本銀行貨幣博物館の資料で確認</p>

        <p>明治時代の金貨には、明治4年（1871年）の新貨条例で発行された<strong>旧金貨5種類</strong>（20円・10円・5円・2円・1円）と、明治30年（1897年）の貨幣法で発行された<strong>新金貨3種類</strong>（20円・10円・5円）があります。品位はすべて<strong>金90%・銅10%</strong>です。最も重い旧二十円金貨（33.3g）に含まれる金は約{pure(33.3).toFixed(2)}gで、田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(val(33.3))}円</strong>になります。</p>

        <h2>旧金貨（新貨条例・明治4年〜）の規格</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>名称</th><th>直径（mm）</th><th>重さ</th><th>含まれる金</th><th>発行開始</th><th>金の値（今日）</th></tr></thead>
            <tbody>
              {OLD.map((r) => (
                <tr key={r.name}><td>{r.name}</td><td>{r.d}</td><td>{r.g}g</td><td>約{pure(r.g).toFixed(2)}g</td><td>{r.start}</td><td>約{yen(val(r.g))}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">直径が2つあるものは、発行の途中で直径を小さくした（重さは同じ）ものです。図柄はいずれも表が龍（一円は「一圓」）、裏が錦旗・旭日です。</p>

        <h2>新金貨（貨幣法・明治30年〜）の規格</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>名称</th><th>直径（mm）</th><th>重さ</th><th>含まれる金</th><th>発行開始</th><th>金の値（今日）</th></tr></thead>
            <tbody>
              {NEW.map((r) => (
                <tr key={r.name}><td>{r.name}</td><td>{r.d}</td><td>{r.g}g</td><td>約{pure(r.g).toFixed(2)}g</td><td>{r.start}</td><td>約{yen(val(r.g))}円</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 日本銀行金融研究所 貨幣博物館「明治以降の貨幣（2022年8月現在）」（2026年12月7日確認）。含まれる金は「重さ×0.9」、金の値は「含まれる金×田中貴金属の金の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>旧金貨と新金貨で重さが半分になった理由</h2>
        <p>表を並べると、同じ「二十円」でも旧金貨は33.3g、新金貨は16.7gで、ほぼ半分です。十円・五円も同じ関係（旧十円16.7g→新十円8.33g、旧五円8.33g→新五円4.16g）になっています。貨幣博物館の資料は、旧金貨について「明治30年以降額面の２倍に通用」と記しています。つまり旧二十円金貨は、明治30年以降は40円として扱われました。</p>
        <p>金の量で見ると、旧五円金貨と新十円金貨、旧十円金貨と新二十円金貨は同じ重さです。古い金貨ほど額面に対して金が多く含まれているため、額面だけで価値を比べると判断を誤ります。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>通用期限は過ぎている</strong>: 明治の金貨の通用期限は、旧金貨・新金貨とも昭和63年（1988年）3月31日です。通貨の単位及び貨幣の発行等に関する法律の附則3〜6条では、旧金貨幣を昭和63年4月1日から同年9月30日までに日本銀行で額面価格（旧貨幣法15条で通用を認められた金貨は額面の2倍）で引き換える手続が定められていました。現在は貨幣として使えないため、金の量と古銭としての評価で値段が決まります。</li>
          <li><strong>金の値は下限の目安</strong>: 上の表の金の値は、金90%として計算した目安です。発行年・状態・真贋の確認によって、古銭としての評価は店ごとに異なります。</li>
          <li><strong>本物かどうかの確認</strong>: 明治金貨は複製品も出回っています。重さと直径が上の規格と合うかは、見分けの手がかりの一つです。見分け方の一般論は<Link href="/articles/kin-nisemono-mikata/">金の偽物の見分け方</Link>をご覧ください。</li>
          <li><strong>金貨全般の売り方</strong>: 地金型金貨・記念金貨を含めた売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、江戸時代の金貨は<Link href="/articles/koban-kachi/">小判の価値</Link>、同じ時代の銀貨は<Link href="/articles/ichien-ginka/">一円銀貨</Link>で解説しています。</li>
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
          <li>日本銀行金融研究所 貨幣博物館「明治以降の貨幣」<a href="https://www.imes.boj.or.jp/cm/history/haifu/mod/meijiiko_kahei.pdf" target="_blank" rel="noopener noreferrer">imes.boj.or.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」附則3〜7条<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="meiji-kinka" relatedSlugs={["koban-kachi", "ichien-ginka", "kindai-tsuka150-kinen-kouka", "meiji150-kinen-kouka", "kinka-kaitori-guide", "kin-nisemono-mikata", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
