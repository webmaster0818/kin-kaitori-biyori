import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "金買取の詐欺・トラブル対策", item: "https://gold-biyori.com/articles/kin-kaitori-sagi/" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

// 本文の FAQ と FAQPage は同じ配列から出す（2027-01-01：文が食い違っていたため統一）
const FAQS = [
  { q: "金買取ではどのような手口の相談が多いですか？", a: "国民生活センターには、業者が自宅に来て買い取る「訪問購入」の相談が2025年度に7,523件寄せられています（2026年5月31日現在の集計）。「不用品や和服の買い取りのはずが貴金属を買い取られた」といった内容です。" },
  { q: "訪問買取で売ってしまった場合、取り消せますか？", a: "はい、自宅などに来てもらって売った場合（訪問購入）は、自分で業者を呼んだときも含めてクーリング・オフの対象です。法律で決められた書面を受け取った日から数えて8日以内なら、書面または電子メール等の電磁的記録で契約を解除でき、品物の返却は業者の負担で行われます。金・貴金属は対象外の品目に入っていません。" },
  { q: "金買取業者が信頼できるか見分ける方法は？", a: "古物商許可番号を提示しているか、査定料・手数料が明確か、買取価格の根拠を説明してくれるかをご確認ください。会社の規模だけで判断せず、複数の業者の条件を比べることをおすすめします。" },
  { q: "金の買取価格が相場より安いと感じたらどうすべき？", a: "その場で売却せず、複数の業者に見積もりを取ることをおすすめします。田中貴金属など地金商のWebサイトで当日の相場を確認し、純度と重量から計算した金額と提示額の差について、業者に理由を確かめてください。" },
  { q: "宅配買取で確認しておくことは？", a: "査定額に納得できず返却してもらうときの送料を、申し込む前にご確認ください。たとえばティファナは返却の送料を自社で負担すると案内していますが、取扱対象外の品物の返送は利用者の負担です（2027年1月1日確認）。宅配買取は、訪問購入のクーリング・オフの対象外です。" },
];

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

function ArticleSchema() {
  const d = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】金買取の詐欺・トラブル完全対策ガイド — 悪質手口と対処法", datePublished: "2026-04-24", dateModified: "2027-01-01", author: { "@type": "Organization", name: "金買取びより" }, publisher: { "@type": "Organization", name: "金買取びより", url: "https://kin-kaitori-biyori.pages.dev" } };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

const [_py, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `${_py}年${_pm}月${_pd}日`;

export const metadata: Metadata = { title: "【2026年最新】金買取の詐欺・トラブル完全対策ガイド — 悪質手口と対処法", description: "金買取でよくある詐欺の手口7選と対処法。訪問買取の押し買い、不当な安値査定、偽の純度判定など悪質業者の見分け方とクーリング・オフの手順を解説します。", alternates: { canonical: "https://gold-biyori.com/articles/kin-kaitori-sagi/" } };

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">安心・安全な買取業者はこちら</h3>
      <p className="text-sm text-warm-gray text-center mb-4">買取大吉・ティファナ・ウリエルは査定料・手数料の無料を公式に明記。ヒカカク！は一括査定の利用が無料で、手数料は申し込み先の業者ごとにご確認ください。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function KinKaitoriSagiPage() {
  return (<><FaqSchema />
      <BreadcrumbSchema /><ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-sagi.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-sagi-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6"><ol className="flex items-center gap-1"><li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li><li className="breadcrumb-sep" /><li><span className="text-foreground">金買取の詐欺・トラブル対策</span></li></ol></nav>

      <div className="article-hero mb-8">
          <Image src="/images/article-hero-howto.png" alt="金買取ガイドイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">【2026年最新】金買取の詐欺・トラブル完全対策ガイド</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>

        <p>国民生活センターには、業者が自宅に来て買い取る「訪問購入」の相談が<strong>2025年度に7,523件</strong>寄せられています（2026年5月31日現在の集計）。「不用品や和服の買い取りのはずが貴金属を買い取られた」といった内容で、金製品も対象になっています。</p>

        <p>この記事では、<strong>金買取で注意したい手口と対策</strong>、売ってしまった後のクーリング・オフの手順、相談窓口を、消費者庁と国民生活センターの公表情報をもとに解説します。</p>

        <h2>金買取でよくある詐欺・トラブル7選</h2>

        <h3>1. 突然の訪問買取（押し買い）</h3>
        <p>「不用品を買い取ります」と電話や訪問で接触し、自宅に入った後で「貴金属はあるか」と売却を迫る手口です。国民生活センターは、次のような相談事例を公表しています。</p>
        <ul>
          <li>「不用品を引き取る」と電話があり来訪を承諾したところ、貴金属や宝石はないかとしつこく聞かれ、貴金属を強引に買い取られた</li>
          <li>古本の買い取りを依頼したら、玄関先に置いていた貴金属を安価で買い取られた</li>
          <li>高齢の母の高額なアクセサリーを、家に来た業者が持ち去ったようだ。書面も代金も受け取っていない</li>
        </ul>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>年度</th><th>訪問購入の相談件数</th></tr></thead>
            <tbody>
              <tr><td>2023年度</td><td>8,623件</td></tr>
              <tr><td>2024年度</td><td>7,909件</td></tr>
              <tr><td>2025年度</td><td>7,523件</td></tr>
              <tr><td>2026年度（5月31日まで）</td><td>826件（前年同期823件）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">出典：<a href="https://www.kokusen.go.jp/soudan_topics/data/doorstep_purchase.html" target="_blank" rel="noopener noreferrer">国民生活センター「訪問購入」</a>（2026年7月31日更新・2027年1月1日確認）。全国の消費生活センター等に寄せられた相談の登録件数で、貴金属以外の品物の相談も含みます。事例は当サイトが要約しました。</p>
        <p>特定商取引法では、訪問購入の勧誘を頼んでいない人の自宅で勧誘することや、査定だけを頼んだ人に査定を超えて勧誘することは禁止されています。業者は勧誘の前に、会社名と買い取る物品の種類を告げなければなりません（<a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer">消費者庁「特定商取引法ガイド 訪問購入」</a>）。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>突然の訪問買取には応じない</li>
            <li>業者を家に入れない。インターホン越しに断る</li>
            <li>頼んでいない貴金属の売却を迫られたら、はっきり断る</li>
            <li>訪問を承諾する場合は、一人で対応しない</li>
          </ul>
        </div>

        <h3>2. 不当な安値査定</h3>
        <p><strong>相場を大幅に下回る価格を提示</strong>する手口です。「この金は品質が悪い」「傷があるから安い」など、もっともらしい理由をつけて安値を正当化します。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>事前に田中貴金属のWebサイト等で当日の金相場を確認する</li>
            <li>純度と重量から計算した金額と提示額を比べ、差の理由を確認する</li>
            <li>必ず複数業者で比較する</li>
          </ul>
        </div>

        <h3>3. 偽の純度判定</h3>
        <p>「この金は偽物です」「K18ではなくK14です」と嘘の純度判定を行い、安く買い取る手口です。悪質な業者は貴金属テスターを使って「反応が出なかった」と偽る場合もあります。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>刻印を自分で確認してから持ち込む</li>
            <li>X線蛍光分析装置（XRF）で分析してくれる業者を選ぶ</li>
            <li>1社の判定を鵜呑みにせず、別の業者でも確認する</li>
          </ul>
        </div>

        <h3>4. 手数料・精錬費の名目で差し引き</h3>
        <p>「査定料」「手数料」「精錬加工費」「分析費」などの名目で、<strong>買取金額から差し引く</strong>手口です。事前に説明せず、契約書にのみ小さく記載しているケースもあります。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>「手数料はかかりますか？」と事前に確認する</li>
            <li>査定料・手数料無料を明言している業者を選ぶ</li>
            <li>契約書の内容をよく読んでからサインする</li>
          </ul>
        </div>

        <h3>5. 宅配買取でのキャンセル料トラブル</h3>
        <p>宅配買取で送った後に安い査定額を提示され、キャンセルしようとすると<strong>返送料やキャンセル料を求められる</strong>ケースです。返送の費用を誰が負担するかは、業者や品物によって異なります。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>キャンセル時の返送料が無料かどうかを事前に確認する</li>
            <li>キャンセル料が発生する業者は利用しない</li>
          </ul>
        </div>

        <h3>6. 即決を迫るプレッシャー</h3>
        <p>「今日だけの特別価格です」「今売らないと明日は下がります」と<strong>考える時間を与えず即決を迫る</strong>手口です。冷静に判断できない状況を作り出します。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>契約を急がせる業者とは取引しない</li>
            <li>「検討します」と言って持ち帰る</li>
            <li>信頼できる業者は即決を迫らない</li>
          </ul>
        </div>

        <h3>7. 金投資詐欺（買取とは別の詐欺）</h3>
        <p>「金を買えば必ず値上がりする」「年利20%保証」など、金への投資を持ちかける詐欺です。これは買取の詐欺ではなく、投資詐欺にあたります。</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4 not-prose">
          <p className="text-sm font-bold text-red-800 mb-2">対策</p>
          <ul className="text-sm text-red-700 space-y-1 list-disc pl-4">
            <li>「元本保証」「高利回り保証」は詐欺のサイン</li>
            <li>金融庁の登録業者かどうかを確認する</li>
            <li>勧誘された場合は消費者ホットライン（188）に相談</li>
          </ul>
        </div>

        <CtaBox />
          <p>一括査定サービスそのものの評判や注意点（キャンセル方法・電話連絡・個人情報）は <Link href="/articles/hikakaku-kin-kaitori-kuchikomi/">ヒカカクの金買取 口コミ・評判</Link> で公式クチコミの傾向を出典付きで整理しています。</p>

        <h2>信頼できる買取業者の見分け方</h2>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>チェックポイント</th><th>信頼できる業者</th><th>注意が必要な業者</th></tr></thead>
            <tbody>
              <tr><td><strong>古物商許可番号</strong></td><td>Webサイトや店頭に明示</td><td>表示がない</td></tr>
              <tr><td><strong>手数料</strong></td><td>査定料・出張費・キャンセル料すべて無料</td><td>手数料が不明瞭</td></tr>
              <tr><td><strong>価格の根拠</strong></td><td>純度・重量・当日相場を基に説明</td><td>金額だけ提示して根拠を示さない</td></tr>
              <tr><td><strong>即決の要求</strong></td><td>「検討してください」と余裕を持たせる</td><td>「今日だけ」「今すぐ」と急かす</td></tr>
              <tr><td><strong>身分証の提示</strong></td><td>出張時に社員証・古物商許可証を提示</td><td>身分を明かさない</td></tr>
              <tr><td><strong>口コミ・評判</strong></td><td>Google口コミ等で確認できる</td><td>口コミが一切ない</td></tr>
            </tbody>
          </table>
        </div>

        <h2>被害に遭ったときの対処法</h2>

        <h3>クーリング・オフ（訪問買取の場合）</h3>
        <p>自宅などに来てもらって売った場合（特定商取引法の「訪問購入」）は、<strong>法律で決められた書面を受け取った日から数えて8日以内</strong>であればクーリング・オフができます。<strong>自分でネットや電話で出張買取を頼んだ場合も対象</strong>です。法律の適用除外は、営業として売る場合や、引っ越しなどで住居を退去する際に自分から取引を持ちかけた場合などに限られ、「自分で呼んだかどうか」では外れません（消費者庁「特定商取引法ガイド 訪問購入」）。国民生活センターにも、ネットで探した出張買取業者に金のネックレスを売り、クーリング・オフできるかという相談が寄せられています。</p>
        <p>対象外になるのは品目で、<strong>自動車（二輪を除く）・家電（持ち運びが容易なものを除く）・家具・書籍・有価証券・CD/DVD/ゲームソフト</strong>などは政令で訪問購入のルールから除かれています。<strong>金・貴金属・宝石は除外品目に入っていない</strong>ので、出張買取で売った金製品は対象です。店頭に自分で持ち込んだ買取と、宅配買取は訪問購入に当たらず対象外です。書面を受け取っていない場合や、業者がうそを言ったり脅したりしてクーリング・オフを妨げた場合は、8日を過ぎても可能です。</p>
        <ol>
          <li>受け取った書面に記載された業者宛に、<strong>書面（特定記録郵便・簡易書留・内容証明郵便など）または電子メール等の電磁的記録</strong>で通知する（送った証拠を残す）</li>
          <li>書面には「契約を解除します」と明記し、契約日・品名・金額を記載する</li>
          <li>業者の負担で品物が返され、受け取った代金は返す（利息・違約金は不要）</li>
          <li>クーリング・オフ期間中は<strong>品物の引き渡しを拒める</strong>。業者が期間中に第三者へ渡したときは売り手に通知する義務があり、解除の効果は原則としてその第三者にも及ぶ</li>
        </ol>

        <p className="text-xs text-warm-gray">出典（2027年1月1日確認）：<a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer">消費者庁「特定商取引法ガイド 訪問購入」</a>（定義・適用除外・クーリング・オフ・引渡しの拒絶）／<a href="https://www.no-trouble.caa.go.jp/pdf/20230421la02_10.pdf" target="_blank" rel="noopener noreferrer">消費者庁「特定商取引に関する法律施行令第34条で規定する物品の具体例」</a>（対象外の品目）／<a href="https://www.kokusen.go.jp/soudan_topics/data/doorstep_purchase.html" target="_blank" rel="noopener noreferrer">国民生活センター「訪問購入（各種相談の件数や傾向）」</a>（相談事例）</p>

        <h3>相談窓口</h3>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>相談先</th><th>電話番号</th><th>対応内容</th></tr></thead>
            <tbody>
              <tr><td><strong>消費者ホットライン</strong></td><td>188（局番なし）</td><td>消費生活全般の相談</td></tr>
              <tr><td><strong>警察相談ダイヤル</strong></td><td>#9110</td><td>緊急でない警察への相談（発信地を管轄する警察本部等の窓口につながる）</td></tr>
              <tr><td><strong>国民生活センター（バックアップ相談）</strong></td><td>03-3446-0999</td><td>最寄りの相談窓口につながらない場合の相談。平日10時〜16時（土日祝日・年末年始を除く）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">出典（2027年1月1日確認）：<a href="https://www.kokusen.go.jp/map/index.html" target="_blank" rel="noopener noreferrer">国民生活センター「全国の消費生活センター等」</a>（電話番号は2025年12月3日に変更）／<a href="https://www.kokusen.go.jp/news/data/n-20240918_1.html" target="_blank" rel="noopener noreferrer">国民生活センター「訪問購入の注意喚起（2024年9月18日）」</a>（#9110の案内）。消費者ホットラインは、年末年始などつながらない期間があります。</p>

        <h2>金買取 詐欺・トラブルに関するFAQ</h2>
        <div className="space-y-3 not-prose">
          {FAQS.map((faq) => (
            <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 font-medium text-sm"><span>{faq.q}</span><svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>

        <GoldPriceTrend />
        <ExpertQA category="howto" />
        <ServiceCaptureGrid label="当サイトで比較している買取サービス4社の公式サイト" />
        <RelatedArticles
          currentSlug="kin-kaitori-sagi"
          relatedSlugs={["houmon-kaitori-ihou", "hikakaku-kin-kaitori-kuchikomi", "k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "tentou-vs-takuhai", "kin-kaitori-hajimete", "line-satei-seido", "kin-takaku-uru", "kin-kaitori-souba", "kaitori-houhou-hikaku", "daikichi-vs-nanboya", "tokyo-kin-kaitori", "kin-necklace-kaitori"]}
        />

        <h2>まとめ</h2>
        <p>金買取の詐欺・トラブルは、<strong>事前の準備でリスクを減らせます</strong>。売却の前に、以下の3つをご確認ください。</p>
        <ol>
          <li><strong>突然の訪問買取には応じない</strong></li>
          <li><strong>事前に相場を確認し、複数業者で比較する</strong></li>
          <li><strong>手数料無料・査定根拠を説明してくれる業者を選ぶ</strong></li>
        </ol>
        <p>安心・安全に金を売却するなら、<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で複数の業者を比較する方法もあります。査定は無料です。</p>
      </article>
    </div>
  </>);
}
