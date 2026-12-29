import { TANAKA_MEMBER_TEXT } from "@/data/tanaka-member";

/* 田中貴金属 直営店の会員登録の必須化（2027-01-04〜）の案内。文面は data/tanaka-member.ts。出典リンク付き */
export default function TanakaMemberNote({ className }: { className?: string }) {
  return (
    <p className={className}>
      {TANAKA_MEMBER_TEXT}出典：田中貴金属工業のお知らせ「<a href="https://gold.tanaka.co.jp/topics/topics_detail.php?id=397" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">会員登録を必須化</a>」（2026年10月19日）・「<a href="https://gold.tanaka.co.jp/topics/topics_detail.php?id=405" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">本人確認方法および必要書類について</a>」（2026年12月17日）
    </p>
  );
}
