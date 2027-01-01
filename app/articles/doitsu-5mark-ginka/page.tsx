import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261214-02: 「5マルク 銀貨」＝西ドイツ（ドイツ連邦共和国）の5ドイツマルク銀貨。
   出典: ドイツ連邦銀行（Deutsche Bundesbank）「DM-Umlaufmünzen」（5 Deutsche Mark I. Ausgabe＝Silber-Kupfer-Legierung・29,00mm・2,07mm・11,20g・
   縁 Einigkeit und Recht und Freiheit・Entwurf Albert Holl・1975年8月1日から流通外／II. Ausgabe＝Magnimat 10,00g・1975年から）、
   同「Übersicht über die in der Bundesrepublik Deutschland geprägten Gedenkmünzen zu 5 DM」（2012-12-12・43種の名称・年銘・刻印・発行日・発行枚数、
   29,0mm・2,07mm・11,2g・銀625/銅375、Otto Hahn 以降は 10,0g 白銅ニッケル芯）、
   同「Prägung von DM-Umlaufmünzen von 1948 bis 1959」（5 DM 1951 の製造発注 8,000万枚）、
   同 FAQ「DM-Münzen」（2001年12月31日に法定通貨の効力を失った・ブンデスバンクの支店で交換・1ユーロ＝1.95583マルク・期限なし・2 DM I. Ausgabe を除く）、
   田中貴金属 RE:TANAKA「お買取りできないもの」（通貨の記載がある外国製コイン）。確認日 2026-12-14。
   銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "5マルク銀貨の価値 — 西ドイツの5ドイツマルク銀貨と記念銀貨28種の規格、含まれる銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/doitsu-5mark-ginka/";
const DESC = "西ドイツの5マルク銀貨（1951年からの流通貨と、1952〜1979年の記念銀貨28種）の重さ・品位・発行枚数をドイツ連邦銀行の資料で確認し、含まれる銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const W = 11.2;
const FINE = 0.625;
const AG = W * FINE; // 7.0g
const EUR_RATE = 1.95583;

/* ドイツ連邦銀行「5-DM-Gedenkmünzen」一覧のうち銀貨（11.2g・銀625）の28種 */
const COMMEMS = [
  { name: "ゲルマン国立博物館 100周年", y: 1952, mm: "D", issued: "1953年9月11日", n: 200000 },
  { name: "シラー 没後150年", y: 1955, mm: "F", issued: "1955年5月9日", n: 200000 },
  { name: "バーデン辺境伯ルートヴィヒ・ヴィルヘルム 生誕300年", y: 1955, mm: "G", issued: "1955年11月1日", n: 200000 },
  { name: "アイヒェンドルフ 没後100年", y: 1957, mm: "J", issued: "1957年11月26日", n: 200000 },
  { name: "フィヒテ 没後150年", y: 1964, mm: "J", issued: "1966年3月14日", n: 500000 },
  { name: "ライプニッツ 没後250年", y: 1966, mm: "D", issued: "1967年2月14日", n: 2000000 },
  { name: "フンボルト兄弟（ヴィルヘルム生誕200年）", y: 1967, mm: "F", issued: "1967年12月6日", n: 2000000 },
  { name: "ライファイゼン 生誕150年", y: 1968, mm: "J", issued: "1968年10月17日", n: 4082500 },
  { name: "グーテンベルク 没後500年", y: 1968, mm: "G", issued: "1968年11月11日", n: 3030000 },
  { name: "ペッテンコーファー 生誕150年", y: 1968, mm: "D", issued: "1968年12月18日", n: 3030000 },
  { name: "フォンターネ 生誕150年", y: 1969, mm: "G", issued: "1969年11月17日", n: 3070000 },
  { name: "メルカトル 没後375年", y: 1969, mm: "F", issued: "1970年7月8日", n: 5004000 },
  { name: "ベートーヴェン 生誕200年", y: 1970, mm: "F", issued: "1971年9月7日", n: 5000000 },
  { name: "ドイツ帝国成立 100年", y: 1971, mm: "G", issued: "1971年11月24日", n: 5000000 },
  { name: "デューラー 生誕500年", y: 1971, mm: "D", issued: "1972年12月12日", n: 8000000 },
  { name: "コペルニクス 生誕500年", y: 1973, mm: "J", issued: "1973年5月17日", n: 8000000 },
  { name: "パウロ教会のフランクフルト国民議会 125年", y: 1973, mm: "G", issued: "1973年12月11日", n: 8000000 },
  { name: "基本法 25年", y: 1974, mm: "F", issued: "1974年5月15日", n: 8000000 },
  { name: "カント 生誕250年", y: 1974, mm: "D", issued: "1974年12月4日", n: 8000000 },
  { name: "エーベルト 没後50年", y: 1975, mm: "J", issued: "1975年2月26日", n: 8000000 },
  { name: "ヨーロッパ文化財保護年 1975", y: 1975, mm: "F", issued: "1975年10月22日", n: 8000000 },
  { name: "シュヴァイツァー 生誕100年", y: 1975, mm: "G", issued: "1975年12月3日", n: 8000000 },
  { name: "グリンメルスハウゼン 没後300年", y: 1976, mm: "D", issued: "1976年8月17日", n: 8000000 },
  { name: "ガウス 生誕200年", y: 1977, mm: "J", issued: "1977年4月26日", n: 8000000 },
  { name: "クライスト 生誕200年", y: 1977, mm: "G", issued: "1977年10月18日", n: 8000000 },
  { name: "シュトレーゼマン 生誕100年", y: 1978, mm: "D", issued: "1978年5月10日", n: 8000000 },
  { name: "バルタザール・ノイマン 没後225年", y: 1978, mm: "F", issued: "1978年8月16日", n: 8000000 },
  { name: "ドイツ考古学研究所 150年", y: 1979, mm: "J", issued: "1979年4月18日", n: 8000000 },
];
const TOTAL_N = COMMEMS.reduce((s, c) => s + c.n, 0);
const TOTAL_AG_T = (TOTAL_N * AG) / 1e6; // トン

const FAQS = [
  { q: "5マルク銀貨に含まれる銀は何グラムですか？", a: `ドイツ連邦銀行の記念貨幣一覧では、5マルクの記念銀貨は11.2g・銀625／1000（銅375）で、含まれる銀は${AG.toFixed(1)}gです。田中貴金属の銀の店頭買取価格（${pubLabel}・1g ${AG_B}円）で計算すると約${yen(AG * AG_B)}円です（当サイトの計算・買取価格そのものではありません）。` },
  { q: "流通用の5マルク銀貨と記念銀貨は同じ規格ですか？", a: "ドイツ連邦銀行の資料では、流通用の5マルク（第1次）は銀と銅の合金で直径29.00mm・厚さ2.07mm・11.20g、記念銀貨は直径29.0mm・厚さ2.07mm・11.2g・銀625／1000です。流通用のページには銀の比率の記載がないため、当ページでは同じ寸法・重さの記念銀貨の比率を目安として当てはめています。" },
  { q: "1975年以降の5マルクは銀貨ですか？", a: "流通用の5マルクは1975年から白銅（ニッケル芯の3層材）・10.00gの第2次に替わり、銀貨（第1次）は1975年8月1日に流通から外されました。記念5マルクも「オットー・ハーン」（1979年銘・1980年発行）から白銅・10.0gです。重さが10gなら銀貨ではありません。" },
  { q: "マルクの硬貨はユーロに交換できますか？", a: `ドイツ連邦銀行の案内では、ドイツマルクは2001年12月31日に法定通貨としての効力を失いましたが、連邦銀行の支店で期限なく交換できます（1ユーロ＝${EUR_RATE}マルク）。5マルクは約${(5 / EUR_RATE).toFixed(2)}ユーロです。銀貨の場合、含まれる銀の値と額面の交換額を比べて考えることになります。` },
  { q: "田中貴金属で売れますか？", a: "田中貴金属の買取サービス RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（2026年12月14日確認）。マルクの額面が入った硬貨は、外国コインを扱う店に事前に確認します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "5マルク銀貨の価値", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-14", dateModified: "2026-12-14",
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

export default function Doitsu5MarkGinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">5マルク銀貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="5マルク銀貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">5マルク銀貨の価値 — 西ドイツの5ドイツマルク銀貨と記念銀貨28種の規格、含まれる銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月14日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月14日にドイツ連邦銀行の公式資料で確認</p>

        <p>買取店で「5マルク銀貨」として扱われることが多いのは、<strong>西ドイツ（ドイツ連邦共和国）の5ドイツマルク銀貨</strong>です。流通用（1951年から）と記念用（1952〜1979年の28種）があり、ドイツ連邦銀行の資料ではどちらも<strong>直径29mm・重さ11.2g</strong>、記念銀貨の品位は<strong>銀625／1000</strong>です。1枚に含まれる銀は{AG.toFixed(1)}gで、最新の田中貴金属の銀の店頭買取価格（{pubLabel}）で計算すると<strong>約{yen(AG * AG_B)}円</strong>です（当サイトの計算）。</p>
        <p className="text-sm text-warm-gray">このページは西ドイツの5ドイツマルクを扱います。ドイツ帝国時代の5マルク銀貨や東ドイツの5マルクは発行元・規格が異なるため、このページの数値は当てはまりません。</p>

        <h2>流通用と記念用の規格（ドイツ連邦銀行）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材</th><th>重さ・直径・厚さ</th><th>時期</th><th>含まれる銀の値（1枚）</th></tr></thead>
            <tbody>
              <tr><td>流通用 5マルク 第1次</td><td>銀と銅の合金（比率の記載なし）</td><td>11.20g・29.00mm・2.07mm</td><td>1951年から・1975年8月1日に流通から外れる</td><td>約{yen(AG * AG_B)}円（記念銀貨の比率を当てはめた目安）</td></tr>
              <tr><td>記念 5マルク（ゲルマン国立博物館〜ドイツ考古学研究所の28種）</td><td>銀625・銅375</td><td>11.2g・29.0mm・2.07mm</td><td>1952〜1979年銘</td><td>約{yen(AG * AG_B)}円</td></tr>
              <tr><td>流通用 5マルク 第2次</td><td>白銅（ニッケル芯の3層材）</td><td>10.00g・29.00mm・2.07mm</td><td>1975年から</td><td>銀を含まない</td></tr>
              <tr><td>記念 5マルク（オットー・ハーン以降の15種）</td><td>白銅（ニッケル芯の3層材）</td><td>10.0g</td><td>1979〜1986年銘</td><td>銀を含まない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: ドイツ連邦銀行「DM-Umlaufmünzen」「Übersicht über die in der Bundesrepublik Deutschland geprägten Gedenkmünzen zu 5 DM」（2026年12月14日確認）。流通用第1次の縁には「Einigkeit und Recht und Freiheit（統一と正義と自由）」の文字があり、デザインはアルベルト・ホルです。銀の値は「重さ×品位×田中貴金属の銀の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>記念銀貨28種の一覧と発行枚数</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>名称（記念の内容）</th><th>年銘</th><th>刻印</th><th>発行日</th><th>発行枚数</th></tr></thead>
            <tbody>
              {COMMEMS.map((c) => (
                <tr key={c.name}><td>{c.name}</td><td>{c.y}年</td><td>{c.mm}</td><td>{c.issued}</td><td>{c.n.toLocaleString()}枚</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">刻印はミュンヘン（D）・シュトゥットガルト（F）・カールスルーエ（G）・ハンブルク（J）の造幣所を示します（ドイツ連邦銀行）。28種の発行枚数を合計すると約{(TOTAL_N / 10000).toLocaleString()}万枚で、含まれる銀は合計約{TOTAL_AG_T.toFixed(0)}トンになります（当サイトの計算）。最初の4種は各20万枚と少なく、1973年以降は各800万枚です。</p>

        <h2>重さで銀貨かどうかを見分ける</h2>
        <p>5マルク硬貨は、銀貨も白銅貨も直径29mm・厚さ2.07mmで同じ大きさです。違いは重さで、<strong>銀貨は11.2g、白銅貨は10.0g</strong>です。台所用のはかりでも1gの差は確かめられます。記念用は「ドイツ考古学研究所 150年」（1979年銘）までが銀貨で、同じ1979年銘でも「オットー・ハーン」は白銅貨です。流通用は1975年から白銅の第2次に替わりました。</p>
        <p>発行の規模は、1951年の流通用5マルクの製造発注だけで8,000万枚（ドイツ連邦銀行「Prägung von DM-Umlaufmünzen von 1948 bis 1959」）にのぼります。記念銀貨も1973年以降は各800万枚と、多く発行された銀貨です。</p>

        <h2>銀の値と、マルクとしての交換額</h2>
        <p>ドイツマルクは2001年12月31日に法定通貨としての効力を失いましたが、ドイツ連邦銀行の支店では今も期限なく交換を受け付けています（1ユーロ＝{EUR_RATE}マルク）。5マルクは約{(5 / EUR_RATE).toFixed(2)}ユーロです。一方、銀貨1枚の銀の値は今日の田中貴金属の価格で約{yen(AG * AG_B)}円です。日本国内で手放す場合は、外国コインを扱う店での買取が現実的な選択肢になります。</p>
        <p>日本の銀貨と比べると、5マルク銀貨の銀{AG.toFixed(1)}gは、<Link href="/articles/ichien-ginka/">一円銀貨</Link>（約24.3g）の3割弱、<Link href="/articles/hyakuen-ginka/">100円銀貨</Link>（銀60%・4.8gで約2.9g）の約2.4倍です。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない窓口がある</strong>: 田中貴金属の RE:TANAKA は、「通貨の記載がある外国製コイン」を買取できないものに挙げています（2026年12月14日確認）。外国コインを扱う店かを先に確認します。</li>
          <li><strong>白銅貨が混ざっていないか</strong>: 1975年以降の流通用と、1979年銘「オットー・ハーン」以降の記念用は銀を含みません。重さ（11.2g／10.0g）で分けておきます。</li>
          <li><strong>まとめて量る</strong>: 銀貨1枚の銀の値は小さいため、枚数が多い場合は合計の重さで銀の量を見積もると、査定額と照らし合わせやすくなります。</li>
          <li>銀製品全般の売り方は<Link href="/articles/silver-kaitori/">銀の買取ガイド</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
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
          <li>ドイツ連邦銀行（Deutsche Bundesbank）「DM-Umlaufmünzen」<a href="https://www.bundesbank.de/de/aufgaben/bargeld/dm-banknoten-und-muenzen/dm-umlaufmuenzen-599664" target="_blank" rel="noopener noreferrer">bundesbank.de</a></li>
          <li>ドイツ連邦銀行「Übersicht über die in der Bundesrepublik Deutschland geprägten Gedenkmünzen zu 5 DM」（PDF）<a href="https://www.bundesbank.de/resource/blob/599432/dd4bc58f84db6d9d7d3cb028735dd623/472B63F073F071307366337C94F8C870/gedenkmuenzen-5-dm-data.pdf" target="_blank" rel="noopener noreferrer">bundesbank.de</a></li>
          <li>ドイツ連邦銀行「Prägung von DM-Umlaufmünzen von 1948 bis 1959」（PDF）<a href="https://www.bundesbank.de/resource/blob/639664/ad126961e2e229e83ad1eee8feb0f840/472B63F073F071307366337C94F8C870/praegung-von-dm-umlaufmuenzen-von-1948-bis-1959-data.pdf" target="_blank" rel="noopener noreferrer">bundesbank.de</a></li>
          <li>ドイツ連邦銀行「Häufig gestellte Fragen zu DM-Münzen」<a href="https://www.bundesbank.de/de/aufgaben/bargeld/haeufig-gestellte-fragen-faq-/haeufig-gestellte-fragen-zu-dm-muenzen" target="_blank" rel="noopener noreferrer">bundesbank.de</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月14日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="doitsu-5mark-ginka" relatedSlugs={["maria-theresia-taler", "seoul-olympic-kinen-coin", "ichien-ginka", "hyakuen-ginka", "silver-kaitori", "kinka-kaitori-guide", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
