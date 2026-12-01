import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";

/* kwexp-20261201: 「貴金属 鑑定士」。出典: 厚生労働省「技能検定制度について」（133職種・令和8年3月3日時点・合格で「技能士」）・「技能検定職種一覧表」PDF 001294212
   （貴金属・装身具関係＝時計修理・貴金属装身具製作）、中央職業能力開発協会「技能検定の職種・作業内容」（貴金属装身具製作作業の内容・1級/2級/3級のレベル）、
   日本ジュエリー協会「ジュエリーコーディネーターとは」（1997年創設）・「検定試験のご案内」（3級年2回・2級/1級年1回、受験資格、登録3年19,000円、第53回3級 2027-03-03・申込 2026-12-01〜2027-01-12）、
   e-Gov 古物営業法 3条・12条・15条、田中貴金属 RE:TANAKA「お買取りができるもの／できないもの」（パーツごとに品位を特定・貴金属以外の価値は評価しない）。確認日 2026-12-01。
   資格・制度の比較表は当サイトが各出典を同じ項目でそろえたもの */
const TITLE = "貴金属鑑定士という資格はある？国の技能検定・ジュエリーコーディネーター・古物商許可の違いを公式資料で比較";
const URL = "https://gold-biyori.com/articles/kikinzoku-kanteishi/";
const DESC = "「貴金属鑑定士」は国の技能検定（133職種）にはありません。貴金属に関わる国家検定「貴金属装身具製作」、日本ジュエリー協会のジュエリーコーディネーター検定、古物商許可の違いを厚生労働省・協会・法令の公式資料で比較し、金の査定で確かめられる点をまとめました。";

const FAQS = [
  { q: "貴金属鑑定士は国家資格ですか？", a: "厚生労働省の技能検定（133職種・令和8年3月3日時点）の職種一覧に「貴金属鑑定」の職種はなく、貴金属・装身具関係の職種は「時計修理」と「貴金属装身具製作」です。当サイトでは、国の資格・検定として「貴金属鑑定士」を確認できませんでした。" },
  { q: "金の買取店で査定する人に資格は必要ですか？", a: "古物営業法は、古物の売買を営む者に都道府県公安委員会の許可（古物商許可）を求めていますが、これは営業の許可で、査定する人の資格ではありません。当サイトでは、金の査定を担当する人に必須の資格を定めた制度を確認できませんでした。" },
  { q: "ジュエリーコーディネーターはどんな資格ですか？", a: "日本ジュエリー協会が1997年に創設した民間の検定です。3級は年2回、2級・1級は年1回実施され、合格後に申請すると協会認定の資格者として登録されます（有効期間3年・登録料19,000円）。" },
  { q: "鑑定士がいる店といない店で、金の買取価格は変わりますか？", a: "金の買取価格は、品位（純度）・重さ・その日の1gあたりの価格で計算されます。資格の有無よりも、品位をどう確認したか、何gで計算したか、1gいくらで買い取るかが示されるかを確認します。" },
];

function Schemas() {
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "貴金属鑑定士という資格", item: URL },
  ] };
  const art = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, datePublished: "2026-12-01", dateModified: "2026-12-01",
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

export default function KikinzokuKanteishiPage() {
  return (<><Schemas />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-nisemono.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-nisemono-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">貴金属鑑定士という資格</span></li>
        </ol>
      </nav>
      <div className="article-hero mb-8">
        <Image src="/images/article-hero-howto.png" alt="貴金属の査定と資格の解説のイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
        <div className="article-hero-overlay rounded-xl" />
      </div>
      <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">貴金属鑑定士という資格はあるか — 国の技能検定・民間検定・古物商許可の違い</h1>
        <p className="text-warm-gray text-sm mb-8">公開: 2026年12月1日／厚生労働省・中央職業能力開発協会・日本ジュエリー協会・e-Gov法令検索の公式資料で2026年12月1日に確認</p>

        <p>厚生労働省の技能検定（国家検定・<strong>133職種</strong>・令和8年3月3日時点）の職種一覧に、「貴金属鑑定」という職種はありません。貴金属・装身具関係の職種は<strong>「時計修理」と「貴金属装身具製作」</strong>の2つで、貴金属装身具製作はジュエリーを作る技能の検定です。当サイトでは、国の資格・検定として「貴金属鑑定士」を確認できませんでした。買取店で見かける「鑑定士」は、店舗や団体が独自に使う呼び名と考えられるため、どの検定・研修にもとづく名称かを店舗に確認します。</p>

        <h2>貴金属に関わる資格・制度の比較</h2>
        <p>「鑑定士」と混同されやすい制度を、各出典の記載を同じ項目でそろえて比較しました。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>名称</th><th>根拠・実施</th><th>種類</th><th>内容</th><th>金の査定との関係</th></tr></thead>
            <tbody>
              <tr><td>技能検定「貴金属装身具製作」</td><td>職業能力開発促進法にもとづく技能検定（厚生労働省）</td><td>国家検定（1級・2級・3級）。合格すると「技能士」と名乗れる</td><td>糸のこ・やすりがけ・ろう付け・研磨・石留めの技能と、貴金属・宝石・デザイン製図などの知識</td><td>製作の技能の検定で、買取の査定を対象とした検定ではない</td></tr>
              <tr><td>技能検定「時計修理」</td><td>同上</td><td>国家検定</td><td>時計の修理の技能</td><td>修理の技能の検定で、買取の査定を対象とした検定ではない</td></tr>
              <tr><td>ジュエリーコーディネーター</td><td>日本ジュエリー協会（1997年創設）</td><td>民間の検定（3級・2級・1級）。登録制・有効期間3年</td><td>協会は、ジュエリーを「安心、安全に購入するために、豊富な知識や丁寧なコーディネートで対応」する資格者と説明</td><td>購入する人に対応する資格者として説明されており、買取の査定の資格としては説明されていない</td></tr>
              <tr><td>古物商許可</td><td>古物営業法3条（都道府県公安委員会）</td><td>営業の許可（個人の資格ではない）</td><td>古物の売買・交換を営むための許可。標識の掲示、取引相手の確認などの義務がある</td><td>中古の貴金属を買い取る事業者に必要な許可</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-warm-gray">出典: 厚生労働省「技能検定制度について」「技能検定職種一覧表」、中央職業能力開発協会「技能検定の職種・作業内容」、日本ジュエリー協会「ジュエリーコーディネーターとは」「検定試験のご案内」、e-Gov法令検索「古物営業法」（いずれも2026年12月1日確認）。比較の項目立ては当サイトによるものです。</p>

        <h2>技能検定「貴金属装身具製作」の内容</h2>
        <p>中央職業能力開発協会によると、貴金属装身具は金・白金（プラチナ）・銀などの貴金属と、ダイヤモンド・真珠などの宝石類を用いたリング・ペンダント・ブローチなどの装身具（ジュエリー）で、この検定は<strong>製作に必要な技能・知識</strong>を対象としています。1級は高度技能者、2級は中級技能者、3級は初級技能者のレベルとされています。学科には貴金属・金属や材料、宝石の知識も含まれますが、検定の目的はジュエリーを作る技能の評価です。</p>

        <h2>ジュエリーコーディネーター検定の受験と登録</h2>
        <ul>
          <li><strong>実施回数</strong>: 3級は年2回、2級・1級は年1回。</li>
          <li><strong>受験資格</strong>: 学歴・年齢・性別・国籍の制限はなく、日本国内に連絡可能な住所が必要です。2級は3級の資格登録者、1級は2級の資格登録者が受験できます。</li>
          <li><strong>登録</strong>: 合格後の申請で日本ジュエリー協会認定の資格者として登録されます。有効期間は3年、登録料は19,000円（登録事務費4,000円＋登録管理費5,000円×3年）です。</li>
          <li><strong>次回の3級</strong>: 第53回は2027年3月3日（水）、試験地は札幌・仙台・東京・甲府・名古屋・大阪・広島・福岡。申込期間は2026年12月1日〜2027年1月12日です。</li>
        </ul>

        <h2>金の買取で実際に確かめられること</h2>
        <p>金の買取価格は、品位（純度）・重さ・1gあたりの価格で決まります。資格の名称よりも、次の点が示されるかを確認します。</p>
        <ul>
          <li><strong>古物商許可番号</strong>: 古物営業法12条は、営業所ごとの標識の掲示と、ホームページでの氏名・許可した公安委員会の名称・許可証の番号の表示を定めています（規模が著しく小さい場合などを除く）。</li>
          <li><strong>本人確認</strong>: 同法15条は、古物を買い受けるときに相手方の住所・氏名・職業・年齢の確認などを古物商に求めています。持ち物は<Link href="/articles/kin-kaitori-tetsuzuki-guide/">金買取の手続きガイド</Link>をご覧ください。</li>
          <li><strong>品位の確認方法</strong>: 刻印の読み方は<Link href="/articles/kin-jundo-mikata/">金の純度の見方</Link>、比重・機器による判定は<Link href="/articles/kin-nisemono-mikata/">金の偽物の見分け方</Link>にまとめています。田中貴金属の貴金属製品買取（RE:TANAKA）は、複数の品位を組み合わせた製品（例：Pt850/K18のリング）もパーツごとに品位を特定し、デザイン・ブランド・歴史的価値・石の価値など貴金属以外の価値は評価しないと明記しています。</li>
          <li><strong>計算の内訳</strong>: 何g・何%の品位・1gいくらで計算したかを確認します。計算の仕組みは<Link href="/articles/kin-gram-keisan/">金買取のグラム計算</Link>をご覧ください。</li>
        </ul>
        <p>ダイヤモンドなど宝石の評価は貴金属とは別の評価になります。宝石付きの製品は<Link href="/articles/diamond-kaitori/">ダイヤモンドの買取</Link>もあわせてご覧ください。</p>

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
          <li>厚生労働省「技能検定制度について」<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/ginoukentei/index.html" target="_blank" rel="noopener noreferrer">mhlw.go.jp</a>・「技能検定職種一覧表（133職種）」<a href="https://www.mhlw.go.jp/content/001294212.pdf" target="_blank" rel="noopener noreferrer">mhlw.go.jp（PDF）</a></li>
          <li>中央職業能力開発協会「技能検定の職種・作業内容」<a href="https://www.javada.or.jp/jigyou/gino/sagyou_naiyou.html" target="_blank" rel="noopener noreferrer">javada.or.jp</a></li>
          <li>日本ジュエリー協会「ジュエリーコーディネーターとは」<a href="https://jja.ne.jp/coordinator/aboutjc02/" target="_blank" rel="noopener noreferrer">jja.ne.jp</a>・「検定試験のご案内」<a href="https://jja.ne.jp/coordinator/jctest/" target="_blank" rel="noopener noreferrer">jja.ne.jp</a></li>
          <li>e-Gov法令検索「古物営業法」<a href="https://laws.e-gov.go.jp/law/324AC0000000108" target="_blank" rel="noopener noreferrer">laws.e-gov.go.jp</a></li>
          <li>田中貴金属工業 RE:TANAKA「お買取りができるもの／できないもの」<a href="https://gold.tanaka.co.jp/retanaka/service/" target="_blank" rel="noopener noreferrer">gold.tanaka.co.jp</a></li>
        </ul>
        <p className="text-sm text-warm-gray">確認日: 2026年12月1日。制度・試験日程は変更される場合があります。受験・お取引の前に、各機関の最新情報をご確認ください。</p>

        <RelatedArticles currentSlug="kikinzoku-kanteishi" relatedSlugs={["kin-nisemono-mikata", "kin-jundo-mikata", "kin-gram-keisan", "kin-kaitori-tetsuzuki-guide", "kin-kaitori-sagi"]} />
      </article>
    </div>
  </>);
}
