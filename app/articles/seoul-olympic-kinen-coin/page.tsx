import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261208-02: 「ソウルオリンピック 記念コイン」。
   出典: 韓国銀行（Bank of Korea）「기념주화」ページの「제24회 서울올림픽대회 기념주화」（1987.2.7 1차・1987.8.24 2차・1988.2.1 3차・1988.7.7 4차＝各回 50,000원 1・25,000원 1・10,000원 1・5,000원 2・2,000원 1・1,000원 1、
   1988.8.29 5차＝10,000원 4／50,000원 Gold92.5 Silver3 Cu4.5・33.626g・35mm、25,000원 同・16.813g・27mm、10,000원 Silver92.5 Cu7.5・33.62g・40mm、5,000원 同・16.81g・32mm、2,000원 Ni100・17.00g・33mm、1,000원 Cu75 Ni25・12.00g・30mm、
   製造 韓国造幣公社／発行量（千枚）金50,000원 120.0・金25,000원 424.4・銀10,000원 1,494.8・銀5,000원（2種）1,932.2・ニッケル2,000원 1,867.2・白銅1,000원 2,123.0／図柄）、
   田中貴金属 RE:TANAKA「お買取りできないもの」（通貨の記載がある外国製コイン）。確認日 2026-12-08。
   金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "ソウルオリンピック（1988年）記念コインの価値 — 金貨・銀貨の規格と発行量、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/seoul-olympic-kinen-coin/";
const DESC = "1988年ソウルオリンピックの記念コイン（5万ウォン・2万5千ウォン金貨、1万ウォン・5千ウォン銀貨ほか全32種）の品位・重さ・発行量を韓国銀行の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

/* 韓国銀行の規格。au/ag は品位（質量比）。value は金＋銀の値 */
const COINS = [
  { face: "50,000ウォン金貨", kinds: "4種（1〜4次）", comp: "金92.5%・銀3%・銅4.5%", g: 33.626, mm: 35, au: 0.925, ag: 0.03, count: "12.0万枚" },
  { face: "25,000ウォン金貨", kinds: "4種（1〜4次）", comp: "金92.5%・銀3%・銅4.5%", g: 16.813, mm: 27, au: 0.925, ag: 0.03, count: "42.44万枚" },
  { face: "10,000ウォン銀貨", kinds: "8種（1〜4次 各1・5次 4）", comp: "銀92.5%・銅7.5%", g: 33.62, mm: 40, au: 0, ag: 0.925, count: "149.48万枚" },
  { face: "5,000ウォン銀貨", kinds: "8種（1〜4次 各2）", comp: "銀92.5%・銅7.5%", g: 16.81, mm: 32, au: 0, ag: 0.925, count: "193.22万枚" },
  { face: "2,000ウォン ニッケル貨", kinds: "4種（1〜4次）", comp: "ニッケル100%", g: 17.0, mm: 33, au: 0, ag: 0, count: "186.72万枚" },
  { face: "1,000ウォン 白銅貨", kinds: "4種（1〜4次）", comp: "銅75%・ニッケル25%", g: 12.0, mm: 30, au: 0, ag: 0, count: "212.3万枚" },
];
const value = (c: (typeof COINS)[number]) => c.g * c.au * AU_B + c.g * c.ag * AG_B;
const AU50 = 33.626 * 0.925; // 31.104g

const ISSUES = [
  { n: "1次", date: "1987年2月7日", g50: "亀甲船（거북선）", g25: "農楽（농악）" },
  { n: "2次", date: "1987年8月24日", g50: "南大門（남대문）", g25: "扇の舞（부채춤）" },
  { n: "3次", date: "1988年2月1日", g50: "騎馬人物像（기마인물상）", g25: "凧揚げ（연날리기）" },
  { n: "4次", date: "1988年7月7日", g50: "多宝塔（다보탑）", g25: "板跳び（널뛰기）" },
  { n: "5次", date: "1988年8月29日", g50: "（金貨なし・1万ウォン銀貨4種のみ）", g25: "—" },
];

const FAQS = [
  { q: "ソウルオリンピックの記念コインは何種類ありますか？", a: "韓国銀行によると、1987年2月〜1988年8月に5回に分けて発行され、1〜4次は各回7種類（5万・2万5千・1万ウォン各1、5千ウォン2、2千・1千ウォン各1）、5次は1万ウォン銀貨4種類で、合計32種類です。金貨は5万ウォンと2万5千ウォンの2つの額面です。" },
  { q: "5万ウォン金貨に含まれる金の量は？", a: `韓国銀行の規格では金92.5%・銀3%・銅4.5%・33.626gで、含まれる金は約${AU50.toFixed(3)}gです。1トロイオンス（約31.1035g）とほぼ同じ量です。田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると、金の値は約${yen(AU50 * AU_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "1万ウォン・5千ウォンの銀貨の価値は？", a: `銀92.5%で、1万ウォン銀貨（33.62g）の銀は約${(33.62 * 0.925).toFixed(2)}g、5千ウォン銀貨（16.81g）は約${(16.81 * 0.925).toFixed(2)}gです。田中貴金属の銀の店頭買取価格で計算すると、それぞれ約${yen(33.62 * 0.925 * AG_B)}円・約${yen(16.81 * 0.925 * AG_B)}円です（当サイトの計算）。` },
  { q: "田中貴金属で売れますか？", a: "田中貴金属の買取サービス RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。ウォンの額面が入った記念コインは、外国コインを扱う店に事前に確認します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ソウルオリンピック記念コインの価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-08", dateModified: "2026-12-08",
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

export default function SeoulOlympicKinenCoinPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ソウルオリンピック記念コインの価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="ソウルオリンピック記念コインの解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">ソウルオリンピック（1988年）記念コインの価値 — 金貨・銀貨の規格と発行量、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月8日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月8日に韓国銀行の公式で確認</p>

        <p>1988年の第24回ソウルオリンピックの記念コインは、韓国銀行が1987年2月から1988年8月まで5回に分けて発行した<strong>全32種類</strong>です。金を含むのは<strong>5万ウォン金貨と2万5千ウォン金貨</strong>（各4種類）で、どちらも金92.5%です。5万ウォン金貨に含まれる金は約{AU50.toFixed(3)}g（ほぼ1トロイオンス）で、最新の田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(AU50 * AU_B)}円</strong>、2万5千ウォン金貨は<strong>約{yen(16.813 * 0.925 * AU_B)}円</strong>です（当サイトの計算）。</p>

        <h2>額面別の規格と発行量（韓国銀行の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>額面</th><th>種類数</th><th>素材（質量比）</th><th>重さ・直径</th><th>発行量（合計）</th><th>含まれる金・銀の値（1枚）</th></tr></thead>
            <tbody>
              {COINS.map((c) => (
                <tr key={c.face}><td>{c.face}</td><td>{c.kinds}</td><td>{c.comp}</td><td>{c.g}g・{c.mm}mm</td><td>{c.count}</td><td>{c.au + c.ag > 0 ? `約${yen(value(c))}円` : "貴金属なし"}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 韓国銀行「기념주화（記念貨幣）」の「제24회 서울올림픽대회 기념주화」（2026年12月8日確認）。製造は韓国造幣公社です。発行量は韓国銀行の「1〜5次 発行量」表（千枚単位）を万枚に換算しました。金貨の値は金92.5%分と銀3%分の合計で、「重さ×品位×田中貴金属の店頭買取価格」による当サイトの計算です。買取価格そのものではありません。</p>

        <h2>発行の回と金貨の図柄</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>回</th><th>発行日</th><th>5万ウォン金貨</th><th>2万5千ウォン金貨</th></tr></thead>
            <tbody>
              {ISSUES.map((i) => (
                <tr key={i.n}><td>{i.n}</td><td>{i.date}</td><td>{i.g50}</td><td>{i.g25}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">裏面はすべて「国家紋章とムクゲ」です（韓国銀行）。銀貨の図柄は、1万ウォンがマラソン・バレーボール・ダイビング・アーチェリーなどの競技、5千ウォンがホドリ（大会マスコット）・主競技場・テコンドー・綱引き・コマ回しなどです。</p>

        <h2>日本の記念金貨との比べ方</h2>
        <p>5万ウォン金貨は金の量が約31.1gで、日本の記念1万円金貨（純金15.6g）のほぼ2倍です。2万5千ウォン金貨の金（約{(16.813 * 0.925).toFixed(2)}g）は、日本の1万円金貨とほぼ同じ量です。ただし品位は92.5%（22金に近い）で、純金の日本の金貨とは異なり、買取では品位ごとの価格で計算されます。同じ量の金を含む純金の金貨の例は<Link href="/articles/fifa2002-kinen-kinka/">日韓ワールドカップ記念金貨</Link>、1オンス金貨の重さの考え方は<Link href="/articles/ounce-gram/">オンスとグラムの換算</Link>をご覧ください。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月8日確認）。外国のコインを扱う店かを先に確認します。</li>
          <li><strong>金を含むのは2つの額面だけ</strong>: 32種類のうち金を含むのは5万ウォン・2万5千ウォンの金貨8種類で、1万・5千ウォンは銀貨、2千・1千ウォンは貴金属を含みません。査定の前に額面ごとに分けておくと、金・銀の値と照らし合わせやすくなります。</li>
          <li><strong>重さで見分ける</strong>: 金貨は33.626g（35mm）と16.813g（27mm）、銀貨は33.62g（40mm）と16.81g（32mm）です。同じくらいの重さでも、直径で金貨と銀貨を見分けられます。</li>
          <li>海外の金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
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
          <li>韓国銀行（Bank of Korea）「기념주화」（第24回ソウルオリンピック大会記念貨幣・1〜5次 発行量）<a href="https://www.bok.or.kr/portal/main/contents.do?menuNo=200368" target="_blank" rel="noopener noreferrer">bok.or.kr</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月8日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="seoul-olympic-kinen-coin" relatedSlugs={["fifa2002-kinen-kinka", "tokyo-olympic-1964-kinen-kouka", "nagano-olympic-kinen-kouka", "doitsu-5mark-ginka", "ounce-gram", "kinka-kaitori-guide", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
