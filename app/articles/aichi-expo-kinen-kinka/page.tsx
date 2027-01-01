import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261207-20: 「愛知万博 1万円金貨」（同じ意図の「愛知万博 記念金貨」「愛知万博 記念硬貨 価値」もこのページで答える）。
   出典: 造幣局 popup/data_kinen_page46（2005年日本国際博覧会記念10,000円金貨幣：地球とその自然と地球にすまう生命（コノハズク）／博覧会シンボルマークと大地・金・純金・15.6g・26mm・平成16年）
   ・47（1,000円銀貨幣：地球とそれをとりまく若木・純銀・31.1g・40mm・平成16年）・48（500円ニッケル黄銅貨幣：地球と世界地図、愛称ロゴタイプ・銅720亜鉛200ニッケル80・7.0g・26.5mm・平成17年）、
   財務省「記念貨幣一覧（2026.12.1現在）」（発行枚数 金貨7万枚・銀貨7万枚・500円824.1万枚、販売価格 金貨40,000円・銀貨6,000円、販売申込 平成16年10月14日〜10月27日、500円 引換開始 平成17年2月14日、
   2025年万博 第一次 千円銀貨13,800円・第三次 1万円金貨268,000円）、田中貴金属「年次金価格推移」（2004年 参考小売価格・税抜 年平均1,472円/g）。確認日 2026-12-07。
   金・銀の値は当サイトの計算（gold-spot-prices.json・毎朝更新） */
const TITLE = "愛知万博（2005年日本国際博覧会）記念1万円金貨の価値 — 金貨・銀貨・500円の規格と、今日の金・銀の値【毎朝更新】";
const URL = "https://gold-biyori.com/articles/aichi-expo-kinen-kinka/";
const DESC = "愛知万博（2005年日本国際博覧会）記念の1万円金貨（純金15.6g）・千円銀貨（純銀31.1g）・500円ニッケル黄銅貨の規格・発行枚数・販売価格を造幣局と財務省の公式で確認し、含まれる金・銀の値を田中貴金属の価格で毎朝計算しています。";

const T = goldData.tanaka_official;
const AU_B = T.au_buyback_per_g as number;
const AG_B = T.ag_buyback_per_g as number;
const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const pubLabel = `${_py}年${_pm}月${_pd}日取得`;
const yen = (n: number) => Math.round(n).toLocaleString();

const goldValue = 15.6 * AU_B;
const silverValue = 31.1 * AG_B;
const AVG2004 = 1472; // 田中 参考小売価格（税抜）2004年平均 円/g
const gold2004 = 15.6 * AVG2004;

const FAQS = [
  { q: "愛知万博の記念金貨はどんな規格ですか？", a: "造幣局によると、2005年日本国際博覧会記念10,000円金貨幣は純金・15.6グラム・直径26mmで、発行年は平成16年です。表面は「地球とその自然と地球にすまう生命（コノハズク）」、裏面は博覧会シンボルマークと大地の図柄です。" },
  { q: "愛知万博の1万円金貨に含まれる金の値は？", a: `純金15.6gを田中貴金属の金の店頭買取価格（${pubLabel}・1g ${AU_B.toLocaleString()}円）で計算すると約${yen(goldValue)}円です。発行時の販売価格は40,000円でした（当サイトの計算・買取価格そのものではありません）。` },
  { q: "千円銀貨はいくらになりますか？", a: `千円銀貨は純銀31.1gで、田中貴金属の銀の店頭買取価格で計算すると約${yen(silverValue)}円です。発行時の販売価格は6,000円でした（当サイトの計算）。記念貨幣としての評価は店によって異なります。` },
  { q: "500円の記念硬貨に金や銀は入っていますか？", a: "入っていません。造幣局によると、500円ニッケル黄銅貨幣は銅720・亜鉛200・ニッケル80（千分中）で、7.0グラム・直径26.5mmです。額面の500円として使えます。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "愛知万博記念1万円金貨の価値", item: URL },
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

export default function AichiExpoKinenKinkaPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kinka.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kinka-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">愛知万博記念1万円金貨の価値</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-souba.png" alt="愛知万博記念金貨の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">愛知万博（2005年日本国際博覧会）記念1万円金貨の価値 — 3種類の規格と、今日の金・銀の値</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月7日／価格: {pubLabel}の田中貴金属の公表値（毎朝自動更新）／規格は2026年12月7日に造幣局・財務省の公式で確認</p>

        <p>愛知万博（2005年日本国際博覧会）の記念貨幣は、<strong>10,000円金貨・1,000円銀貨・500円ニッケル黄銅貨</strong>の3種類です。1万円金貨は純金15.6gで、最新の田中貴金属の金の店頭買取価格（{pubLabel}）で計算すると、含まれる金の値は<strong>約{yen(goldValue)}円</strong>です。平成16年の発行時の販売価格40,000円の約{(goldValue / 40000).toFixed(1)}倍にあたります。千円銀貨（純銀31.1g）の銀の値は約{yen(silverValue)}円です。</p>

        <h2>3種類の規格（造幣局・財務省の公式）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>種類</th><th>素材・品位</th><th>重さ・直径</th><th>表面の図柄</th><th>発行枚数</th><th>販売価格</th><th>含まれる金属の値</th></tr></thead>
            <tbody>
              <tr><td>10,000円金貨</td><td>純金</td><td>15.6g・26mm</td><td>地球とその自然と地球にすまう生命（コノハズク）</td><td>7万枚</td><td>40,000円</td><td>金 約{yen(goldValue)}円</td></tr>
              <tr><td>1,000円銀貨</td><td>純銀</td><td>31.1g・40mm</td><td>地球とそれをとりまく若木</td><td>7万枚</td><td>6,000円</td><td>銀 約{yen(silverValue)}円</td></tr>
              <tr><td>500円ニッケル黄銅貨</td><td>銅720・亜鉛200・ニッケル80（千分中）</td><td>7.0g・26.5mm</td><td>地球と世界地図、愛称ロゴタイプ</td><td>824.1万枚</td><td>（額面で引換）</td><td>貴金属なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 造幣局「2005年日本国際博覧会記念」各貨幣のページ・財務省「記念貨幣一覧（2026.12.1現在）」（2026年12月7日確認）。裏面はいずれも「博覧会シンボルマークと大地（5本のストライプが国内5回目の国際博覧会開催および大地を表す）」です。金貨・銀貨の販売申込期間は平成16年10月14日〜10月27日、500円の引換開始は平成17年2月14日です。金属の値は「重さ×田中貴金属の店頭買取価格」による当サイトの計算で、買取価格そのものではありません。</p>

        <h2>発行時と今の金の値の比較</h2>
        <p>田中貴金属の年次金価格推移では、2004年の金の参考小売価格（税抜）の年平均は1g {AVG2004.toLocaleString()}円でした。この値で15.6gを計算すると約{yen(gold2004)}円で、販売価格40,000円は当時の金の値の約{(40000 / gold2004).toFixed(1)}倍でした。今日の金の値（約{yen(goldValue)}円）は、販売価格を大きく上回っています（いずれも当サイトの計算）。</p>

        <h2>2025年の大阪・関西万博の記念貨幣との違い</h2>
        <p>2025年日本国際博覧会（大阪・関西万博）の記念1万円金貨も、愛知万博と同じ<strong>純金15.6g・直径26mm</strong>です。財務省の一覧の販売価格は、愛知万博の金貨が40,000円、大阪・関西万博の金貨（第三次発行）が268,000円です。千円銀貨はどちらも純銀31.1gで、販売価格は愛知万博が6,000円、大阪・関西万博（第一次発行）が13,800円です。金・銀の量が同じため、今日の金属の値は両者で同じです。大阪・関西万博の記念貨幣は<Link href="/articles/myakumyaku-kinka/">ミャクミャクの金貨</Link>で解説しています。</p>

        <h2>売るときに確認しておくこと</h2>
        <ul>
          <li><strong>扱わない買取窓口もある</strong>: 田中貴金属の貴金属製品の買取サービス RE:TANAKA は、「円表記のある法定通貨」を買取できないものに挙げています（田中貴金属が販売したメダル・コインを除く・2026年12月7日確認）。持ち込む前に、記念貨幣を扱うかを確認します。</li>
          <li><strong>額面でも使える</strong>: 記念貨幣も法律上の貨幣で、額面価格の20倍までを限り法貨として通用します（通貨の単位及び貨幣の発行等に関する法律7条）。金貨・銀貨は額面より金属の値の方が高いため、売る場合は金属の値を下限の目安にします。</li>
          <li><strong>ケース・証明書を揃える</strong>: 記念貨幣としての評価は、ケースの有無や状態で店ごとに異なります。金貨の売り方は<Link href="/articles/kinka-kaitori-guide/">金貨買取ガイド</Link>、税金は<Link href="/articles/kin-kaitori-zeikin/">金買取と税金</Link>をご覧ください。</li>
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
          <li>造幣局「2005年日本国際博覧会記念10,000円金貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page46.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「1,000円銀貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page47.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a>・「500円ニッケル黄銅貨幣」<a href="https://www.mint.go.jp/popup/data_kinen_page48.html" target="_blank" rel="noopener noreferrer">mint.go.jp</a></li>
          <li>財務省「記念貨幣一覧」<a href="https://www.mof.go.jp/policy/currency/coin/commemorative_coin/kinenkaitiran.pdf" target="_blank" rel="noopener noreferrer">mof.go.jp</a></li>
          <li>e-Gov法令検索「通貨の単位及び貨幣の発行等に関する法律」<a href="https://laws.e-gov.go.jp/law/362AC0000000042" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業「年次金価格推移」<a href="https://gold.tanaka.co.jp/commodity/souba/y-gold.php" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a>・「本日の貴金属価格」<a href="https://gold.tanaka.co.jp/commodity/souba/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月7日。価格は毎日変動します。お取引の前に、各社の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="aichi-expo-kinen-kinka" relatedSlugs={["myakumyaku-kinka", "hana-banpaku-kinen-kouka", "fifa2002-kinen-kinka", "nagano-olympic-kinen-kouka", "kinka-kaitori-guide", "silver-kaitori", "kin-kaitori-zeikin"]} />
      </article>
    </div>
  </>);
}
