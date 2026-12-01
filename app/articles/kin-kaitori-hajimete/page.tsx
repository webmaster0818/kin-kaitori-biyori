import type { Metadata } from "next";
import goldData from "@/data/gold-spot-prices.json";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import { GoldPriceTrend } from "@/components/GoldPriceTrend";
import { ExpertQA } from "@/components/ExpertQA";
import Image from "next/image";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";
/* live-price-consts */
const _LPP = goldData.purity_buyback_estimate_per_g as Record<string, number>;
const _LPT = goldData.tanaka_official as Record<string, number>;
const LP_DATE = `${Number(goldData.date.split("-")[1])}月${Number(goldData.date.split("-")[2])}日`;
const LP_K10 = Math.round(_LPP.k10).toLocaleString();
const LP_K14 = Math.round(_LPP.k14).toLocaleString();
const LP_K18 = Math.round(_LPP.k18).toLocaleString();
const LP_K24 = Math.round(_LPP.k24).toLocaleString();
const LP_PT900 = Math.round(_LPT.pt_buyback_per_g * 0.9).toLocaleString();

function BreadcrumbSchema() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gold-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gold-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "金買取に必要なもの", item: "https://gold-biyori.com/articles/kin-kaitori-hajimete/" },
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
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: "金を売るのに必要なものは何ですか？", acceptedAnswer: { "@type": "Answer", text: `本人確認書類（運転免許証・マイナンバーカード・パスポートのいずれか1点）が必要です。古物営業法は買取額1万円以上の取引で本人確認を義務付けており、K18は${LP_DATE}の目安で1g約${LP_K18}円なので、ほとんどの金買取があてはまります。マイナンバーが必要になるのは、金地金・白金地金・金貨・白金貨を200万円超で売るときです（業者が税務署へ出す支払調書に記載するため）。` } },
    { "@type": "Question", name: "金の買取でマイナンバーは必要ですか？", acceptedAnswer: { "@type": "Answer", text: "必要になるのは、買取業者が金地金・白金地金・金貨・白金貨の対価として200万円超を支払うときです。業者は税務署へ支払調書を出す義務があり、その様式に個人番号の欄があります（国税庁）。国税庁の説明で挙げられているのはこの4種で、ネックレスや指輪などのジュエリーは挙がっていないため、ジュエリーを高額で売るときは売却先に確認してください。" } },
    { "@type": "Question", name: "金買取の流れはどうなりますか？", acceptedAnswer: { "@type": "Answer", text: "店頭買取の場合、来店→受付→純度測定（X線分析）→重量計量→買取価格提示→承諾→本人確認→現金受け取り、という流れです。所要時間は15〜30分程度です。" } },
    { "@type": "Question", name: "壊れたアクセサリーや刻印がない金でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、壊れていても、刻印がなくても買取可能です。金の買取は素材価値がベースなので、チェーン切れや変色があっても金としての価値は変わりません。刻印がない場合はX線分析で純度を判定します。" } },
    { "@type": "Question", name: "金買取に手数料はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "買取大吉・ティファナ・ウリエルの3社は、公式サイトで査定料・出張費・キャンセル料の無料を明記しています。ヒカカク！は一括査定の利用が無料ですが、査定・買取は申し込み先の各業者が行い、キャンセルも業者へ直接連絡する仕組みです。手数料・返送料は申し込み先の業者ごとに確認し、手数料がかかる業者は避けることをおすすめします。" } },
    { "@type": "Question", name: "金を売った場合、税金はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "売却益が年間50万円を超えると譲渡所得として課税対象になります。ただし50万円以内なら実質非課税です。また、保有5年超なら課税額が半減します。" } },
  ]};
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

const [, _pm, _pd] = goldData.date.split("-").map(Number);
const priceDateJa = `2026年${_pm}月${_pd}日`;

function ArticleSchema() {
  const d = { "@context": "https://schema.org", "@type": "Article", headline: `金買取に必要なものは？本人確認書類と当日の流れ・注意点【${priceDateJa}更新】`, datePublished: "2026-04-24", dateModified: goldData.date, author: { "@type": "Organization", name: "金買取びより" }, publisher: { "@type": "Organization", name: "金買取びより", url: "https://kin-kaitori-biyori.pages.dev" } };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}


export const metadata: Metadata = { title: "金買取に必要なものは？本人確認書類と当日の流れ・注意点【初めてガイド2026】", description: "金を売るのが初めての方向けに、必要な本人確認書類、マイナンバーが要るとき（金地金・金貨などを200万円超で売る場合）、買取の流れ、注意点、おすすめの買取業者を解説します。", alternates: { canonical: "https://gold-biyori.com/articles/kin-kaitori-hajimete/" } };

function CtaBox() {
  return (
    <div className="bg-gold-bg border-2 border-accent/30 rounded-xl p-6 my-8">
      <h3 className="font-bold text-base mb-3 text-center">初めての方向けの無料査定のご案内</h3>
      <p className="text-sm text-warm-gray text-center mb-4">査定は無料、キャンセルも無料。まずは価値を知ることから始めることをおすすめします。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="block bg-accent text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-accent-dark transition-colors">一括査定で最高値を調べる（ヒカカク！）</a>
        <a href="https://kaitori-daikichi.jp" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy text-white text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">近くの店舗で査定する（買取大吉）</a>
        <a href="https://uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer nofollow" className="block gold-cta text-center text-sm font-medium py-3 rounded-lg transition-colors">出張買取を申し込む（ウリエル）</a>
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="block bg-navy border border-accent/50 text-accent text-center text-sm font-medium py-3 rounded-lg hover:bg-navy-light transition-colors">好きな方法で査定する（ティファナ）</a>
      </div>
    </div>
  );
}

export default function KinKaitoriHajimetePage() {
  return (<><FaqSchema />
      <BreadcrumbSchema /><ArticleSchema />
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-16" style={{ ["--subhero" as string]: "url(/images/subhero/topic-hajimete.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-hajimete-m.webp)" }}>
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6"><ol className="flex items-center gap-1"><li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li><li className="breadcrumb-sep" /><li><span className="text-foreground">金買取に必要なもの</span></li></ol></nav>
      <div className="article-hero mb-8">
          <Image src="/images/article-hero-howto.png" alt="金買取ガイドイメージ" width={1200} height={400} className="w-full h-[200px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 !border-none !pb-0 !mt-0">金買取に必要なものは？本人確認書類と当日の流れ</h1>
        <p className="text-warm-gray text-sm mb-8">最終更新: {priceDateJa}（相場は毎朝自動更新）</p>
        <div className="bg-gold-bg border-2 border-accent/40 rounded-xl p-5 my-6 not-prose">
          <p className="font-bold text-base mb-2">必要なものは「本人確認書類1点」と「売却する金製品」です</p>
          <ul className="text-sm leading-relaxed space-y-1 list-disc pl-5">
            <li><strong>必須</strong>：有効期限内の本人確認書類1点（運転免許証／マイナンバーカード／パスポート／在留カード）</li>
            <li><strong>マイナンバーが要るとき</strong>：金地金・白金地金・金貨・白金貨を200万円超で売るとき（業者が税務署へ支払調書を出すため。<a href="#mynumber" className="text-accent underline">詳しく</a>）</li>
            <li><strong>あると有利</strong>：保証書・鑑定書・箱・購入時のレシート（無くても売れます）</li>
            <li><strong>不要</strong>：印鑑・通帳・手数料（買取大吉・ティファナ・ウリエルは査定・出張・キャンセルすべて無料と公式に明記。ヒカカク！経由の場合は申し込み先の業者の条件を確認）</li>
          </ul>
          <p className="text-xs text-warm-gray mt-3">本人確認は古物営業法による義務です（買取額1万円以上。K18は{LP_DATE}の目安で1g約{LP_K18}円なので、ほとんどの金買取があてはまります）。1万円以上の買取で求めてこない業者は避けてください。<Link href="/articles/kin-kaitori-tetsuzuki-guide/" className="text-accent underline">未成年の可否・予約の要否はこちら</Link></p>
        </div>

        <p>「金を売りたいけど、何から始めればいいの？」「どんな準備が必要？」「騙されない？」——金を売るのが初めての方は不安が多いものです。この記事では<strong>買取の流れ・必要なもの・注意点</strong>をステップごとに解説します。</p>

        <h2>金買取の全体の流れ（5ステップ）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>ステップ</th><th>内容</th><th>所要時間の目安</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 準備</strong></td><td>売りたい金製品と身分証を用意</td><td>10分</td></tr>
              <tr><td><strong>2. 査定依頼</strong></td><td>業者に査定を依頼（店頭/出張/宅配）</td><td>5分〜</td></tr>
              <tr><td><strong>3. 査定</strong></td><td>純度・重量の測定、価格提示</td><td>10〜20分</td></tr>
              <tr><td><strong>4. 売却の判断</strong></td><td>価格に納得すれば売却。納得できなければキャンセル（無料）</td><td>5分</td></tr>
              <tr><td><strong>5. 現金受け取り</strong></td><td>本人確認後、現金を受け取る</td><td>5分</td></tr>
            </tbody>
          </table>
        </div>
        <p>店頭買取の場合、来店から現金受け取りまで<strong>約30分</strong>で完了します。</p>

        <h2>ステップ1：準備するもの</h2>
        <h3>必須：本人確認書類</h3>
        <p>古物営業法により、<strong>買取額が1万円以上なら本人確認</strong>が必要です（<a href="https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutsu_sekoukisoku.files/antique.pdf" target="_blank" rel="noopener noreferrer nofollow">警視庁のチェック表</a>。1万円未満は原則免除）。K18は{LP_DATE}の目安で1g約{LP_K18}円なので、ほとんどの金買取があてはまります。以下のいずれか1点を持参してください。</p>
        <ul>
          <li>運転免許証</li>
          <li>マイナンバーカード（通知カードは不可）</li>
          <li>パスポート</li>
          <li>在留カード</li>
          <li>住民基本台帳カード（写真付き）</li>
        </ul>
        <p><strong>有効期限が切れているものは使えません。</strong>事前にご確認ください。</p>

        <h3 id="mynumber">マイナンバーが必要なとき：金地金・金貨などを200万円超で売る場合</h3>
        <p>業者が金地金・白金地金・金貨・白金貨の対価として<strong>200万円超を支払うとき</strong>は、税務署へ支払調書を出す義務があります（<a href="https://www.nta.go.jp/information/release/kokuzeicho/2015/shotoku_shohi/sanko04_05.htm" target="_blank" rel="noopener noreferrer nofollow">国税庁</a>）。<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/h31/1251-01.pdf" target="_blank" rel="noopener noreferrer nofollow">調書の様式</a>に個人番号の欄があるため、売る人はマイナンバーを伝えることになります。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>売るもの・金額</th><th>本人確認書類</th><th>マイナンバー</th></tr></thead>
            <tbody>
              <tr><td>買取額1万円未満</td><td>法律上は原則免除（店の扱いは売却先へ）</td><td>支払調書の対象外</td></tr>
              <tr><td>買取額1万円以上・200万円以下</td><td>必要</td><td>支払調書の対象外</td></tr>
              <tr><td><strong>金地金・白金地金・金貨・白金貨で200万円超</strong></td><td>必要</td><td><strong>必要</strong></td></tr>
              <tr><td>ネックレスや指輪などのジュエリーで200万円超</td><td>必要</td><td>国税庁の説明の4種に挙がっていないため、売却先に確認</td></tr>
            </tbody>
          </table>
        </div>
        <p>マイナンバーカードがあれば1枚で済みます。無ければ、番号の確認に番号付きの住民票の写しなど、身元の確認に運転免許証やパスポートなどの写真付き身分証を使います（<a href="https://www.nta.go.jp/taxes/tetsuzuki/mynumberinfo/honninkakunin/shorui.htm" target="_blank" rel="noopener noreferrer nofollow">国税庁の主な本人確認書類</a>。通知カードは<a href="https://www.nta.go.jp/taxes/tetsuzuki/mynumberinfo/FAQ/honninkakunin_qa.htm" target="_blank" rel="noopener noreferrer nofollow">氏名・住所などが住民票と一致する場合に限り</a>番号の確認に使えます）。店ごとの必要書類は売却前に確認してください。税金や分割売却の考え方は<Link href="/articles/kin-baikyaku-mynumber/">金の売却とマイナンバー</Link>で解説しています。</p>
        <p>現金で200万円を超える代金を受け取る売買では、犯罪収益移転防止法の取引時確認（氏名・住居・生年月日のほか、取引の目的や職業など）もあります（<a href="https://www.npa.go.jp/sosikihanzai/jafic/hourei/data/hougaiyou20240401.pdf" target="_blank" rel="noopener noreferrer nofollow">警察庁 JAFIC の法令概要</a>）。</p>
        <p className="text-xs text-warm-gray">確認日：2026年11月7日。</p>

        <h3>査定額に影響する付属品</h3>
        <ul>
          <li>保証書・ギャランティカード</li>
          <li>鑑定書・鑑別書</li>
          <li>専用ケース・箱</li>
          <li>購入時のレシート・領収書</li>
        </ul>

        <h2>ステップ2：買取方法を選ぶ</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>方法</th><th>メリット</th><th>デメリット</th><th>初心者おすすめ度</th></tr></thead>
            <tbody>
              <tr><td><strong>店頭買取</strong></td><td>即日現金化、目の前で査定</td><td>来店の手間</td><td>最もおすすめ</td></tr>
              <tr><td><strong>出張買取</strong></td><td>自宅完結、持ち運び不要</td><td>日程調整が必要</td><td>おすすめ</td></tr>
              <tr><td><strong>宅配買取</strong></td><td>完全非対面</td><td>現金化まで数日</td><td>普通</td></tr>
              <tr><td><strong>一括査定</strong></td><td>複数業者を比較</td><td>即日売却は不可</td><td>高値重視の方に</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>初めての方には店頭買取がおすすめです。</strong>目の前で純度測定・重量計量・価格計算のすべてを見ることができるため、安心感があります。</p>

        <h2>ステップ3：査定の流れ</h2>
        <ol>
          <li><strong>受付：</strong>売りたい金製品を渡す</li>
          <li><strong>純度判定：</strong>X線蛍光分析装置（XRF）で純度を測定。K18、K24などの純度が正確にわかる</li>
          <li><strong>重量計量：</strong>電子天秤で0.01g単位まで正確に計量</li>
          <li><strong>価格計算：</strong>当日の相場 x 純度 x 重量 で買取価格を算出</li>
          <li><strong>価格提示：</strong>「今日の相場は○○円/gで、お品物は○g、K18なので○○円です」と説明</li>
        </ol>
        <p>信頼できる業者は、計算の根拠を<strong>すべて説明</strong>してくれます。根拠を示さず金額だけ提示する業者は避けることをおすすめします。</p>

        <CtaBox />
          <p>一括査定サービスそのものの評判や注意点（キャンセル方法・電話連絡・個人情報）は <Link href="/articles/hikakaku-kin-kaitori-kuchikomi/">ヒカカクの金買取 口コミ・評判</Link> で公式クチコミの傾向を出典付きで整理しています。</p>

        <h2>ステップ4：売却の判断</h2>
        <h3>売る場合</h3>
        <p>価格に納得できれば、身分証の確認後に売買契約書にサインし、現金を受け取ります。</p>
        <h3>売らない場合</h3>
        <p>価格に納得できなければ、<strong>キャンセルすることも可能です</strong>。信頼できる業者はキャンセル料を請求しません。「他の業者にも見積もりを取りたい」とお伝えいただいて問題ありません。</p>

        <h2>初心者がやりがちな5つの失敗</h2>
        <ol>
          <li><strong>1社だけで売ってしまう：</strong>最低3社に見積もりを取ることをおすすめします。同じ金製品でも業者間で10〜30%の差が出ることがあります。</li>
          <li><strong>相場を確認せずに売る：</strong>田中貴金属のWebサイト等で当日の金相場を確認してから来店することをおすすめします。</li>
          <li><strong>突然の訪問買取に応じる：</strong>突然訪問してくる買取業者は相場の10分の1以下の価格を提示することがあります。応じないようご注意ください。</li>
          <li><strong>手数料を確認しない：</strong>「査定料3,000円」「精錬費5%」など、手数料を後から差し引く業者があります。事前にご確認ください。</li>
          <li><strong>付属品を捨ててしまう：</strong>保証書やケースがあれば査定額がアップします。捨てずに一緒に持参することをおすすめします。</li>
        </ol>

        <h2>金の買取価格の相場（{LP_DATE}時点）</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>純度</th><th>1gあたり買取価格（目安）</th><th>10gの場合</th></tr></thead>
            <tbody>
              <tr><td><strong>K24（純金）</strong></td><td>約{LP_K24}円</td><td>約{Math.round(_LPP.k24 * 10).toLocaleString()}円</td></tr>
              <tr><td><strong>K18（18金）</strong></td><td>約{LP_K18}円</td><td>約{Math.round(_LPP.k18 * 10).toLocaleString()}円</td></tr>
              <tr><td><strong>K14（14金）</strong></td><td>約{LP_K14}円</td><td>約{Math.round(_LPP.k14 * 10).toLocaleString()}円</td></tr>
              <tr><td><strong>K10（10金）</strong></td><td>約{LP_K10}円</td><td>約{Math.round(_LPP.k10 * 10).toLocaleString()}円</td></tr>
              <tr><td><strong>Pt900</strong></td><td>約{LP_PT900}円</td><td>約{Math.round(_LPT.pt_buyback_per_g * 0.9 * 10).toLocaleString()}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">※田中貴金属の公表する買取参考価格をもとに純度換算した目安で、毎朝自動更新しています。実際の査定額は業者の手数料・状態により目安を下回ることが一般的です。</p>

        <h2>4社比較 — 初心者におすすめの買取業者</h2>

        <ServiceCaptureGrid />
        <div className="table-wrapper">
          <table>
            <thead><tr><th>業者名</th><th>方式</th><th>初心者へのおすすめポイント</th></tr></thead>
            <tbody>
              <tr><td><strong>ヒカカク！</strong></td><td>一括査定</td><td>複数業者を比較できるので初めての方でも比較しやすい</td></tr>
              <tr><td><strong>買取大吉</strong></td><td>店頭買取</td><td>全国2,500店舗以上（公式表記・2026年10月確認）。予約不要で店頭査定</td></tr>
              <tr><td><strong>ウリエル</strong></td><td>出張買取</td><td>自宅で対面査定。持ち運びの心配なし</td></tr>
              <tr><td><strong>ティファナ</strong></td><td>店頭/出張（宅配は一時停止中）</td><td>店頭・出張に対応（宅配買取は一時停止中・公式 2026年10月29日確認）</td></tr>
            </tbody>
          </table>
        </div>

        <CtaBox />

        <h2>初めての金買取 よくある質問</h2>
        <div className="space-y-3 not-prose">
          {[
            { q: "金を売るのに必要なものは？", a: `有効期限内の本人確認書類1点（運転免許証・マイナンバーカード・パスポート・在留カード）と、売りたい金製品だけです。古物営業法は買取額1万円以上の取引で本人確認を義務付けており、K18は${LP_DATE}の目安で1g約${LP_K18}円なので、ほとんどの金買取があてはまります。金地金・白金地金・金貨・白金貨を200万円超で売るときはマイナンバーも必要です。印鑑や通帳は不要です。` },
            { q: "金の買取でマイナンバーは必要ですか？", a: "必要になるのは、買取業者が金地金・白金地金・金貨・白金貨の対価として200万円超を支払うときです。業者は税務署へ支払調書を出す義務があり、その様式に個人番号の欄があります（国税庁）。国税庁の説明で挙げられているのはこの4種で、ネックレスや指輪などのジュエリーは挙がっていないため、ジュエリーを高額で売るときは売却先に確認してください。" },
            { q: "本人確認書類はコピーでもいいですか？", a: "店頭では原本が必要です。宅配買取のみ、コピーの同封で受け付ける方式が一般的です。有効期限が切れた書類は使えません。" },
            { q: "壊れたアクセサリーでも売れますか？", a: "はい、壊れていても刻印がなくても買取可能です。金は素材価値で評価されるため、状態は問いません。" },
            { q: "手数料はかかりますか？", a: "買取大吉・ティファナ・ウリエルは査定料・出張費・キャンセル料すべて無料と公式に明記しています。ヒカカク！は一括査定の利用が無料で、査定・買取・キャンセルは申し込み先の各業者とのやり取りになるため、手数料や返送料はその業者の条件をご確認ください。" },
            { q: "税金はかかりますか？", a: "売却益が年間50万円超で譲渡所得として課税対象です。50万円以内なら実質非課税です。" },
            { q: "どのくらい時間がかかりますか？", a: "店頭買取の場合、来店から現金受け取りまで約30分です。" },
          ].map((faq) => (
            <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 font-medium text-sm"><span>{faq.q}</span><svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>

        <GoldPriceTrend />
        <ExpertQA category="howto" />
        <RelatedArticles
          currentSlug="kin-kaitori-hajimete"
          relatedSlugs={["kikinzoku-kanteishi", "hikakaku-kin-kaitori-kuchikomi", "k24-kaitori", "kinseido-kaitori-guide", "k22-kaitori", "kin-takaku-uru", "kaitori-houhou-hikaku", "kin-kaitori-sagi", "kin-kaitori-souba", "daikichi-vs-nanboya", "tentou-vs-takuhai", "tokyo-kin-kaitori", "kin-necklace-kaitori", "kin-yubiwa-kaitori", "kin-bracelet-kaitori", "ueda-kin-kaitori"]}
        />

        <h2>まとめ</h2>
        <p>金を売るのが初めてでも心配いりません。<strong>身分証1つ持って買取店に行くだけ</strong>で、約30分で現金化できます。</p>
        <ol>
          <li><strong>身分証を持って大手の買取店に行く</strong></li>
          <li><strong>最低3社に見積もりを取る</strong></li>
          <li><strong>納得できる価格なら売る、できなければキャンセル（無料）</strong></li>
        </ol>
        <p>まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ヒカカク！の一括査定</a>で金の価値を確認してみてください。査定は無料です。</p>
      </article>
    </div>
  </>);
}
