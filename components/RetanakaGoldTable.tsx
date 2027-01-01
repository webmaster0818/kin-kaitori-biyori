import goldData from "@/data/gold-spot-prices.json";

/* RE:TANAKA（田中貴金属の貴金属製品買取）の金製品リサイクル価格。日次の fetch-tanaka-gold-prices.py が保存。
   取れない日は null になり、表ごと出さない */
const URL = "https://gold.tanaka.co.jp/retanaka/price/";
const ROWS: [string, string][] = [["k24", "K24"], ["k22", "K22"], ["k18", "K18（18金）"], ["k14", "K14"], ["k10", "K10（10金）"], ["k9", "K9"]];

export function RetanakaGoldTable() {
  const d = goldData as Record<string, unknown>;
  const au = d.retanaka_au_recycle_per_g as Record<string, number> | null | undefined;
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}:\d{2})$/.exec(String(d.retanaka_published_at ?? ""));
  if (!au || !m) return null;
  const pub = `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日 ${m[4]}発表`;
  const yen = (n: number) => Math.round(n).toLocaleString();
  return (
    <section className="my-6">
      <p className="font-bold !mb-2">田中貴金属が公表している金製品の買取価格（{pub}）</p>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>品位</th><th>1gの買取価格（税込）</th><th>10gの場合</th></tr></thead>
          <tbody>
            {ROWS.map(([k, label]) => (
              <tr key={k}><td>{label}</td><td>{yen(au[k])}円</td><td>{yen(au[k] * 10)}円</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-warm-gray">
        出典: <a href={URL} target="_blank" rel="noopener noreferrer">RE:TANAKA「リサイクル価格」</a>。ネックレスや指輪などの製品を田中貴金属に売る場合の価格で、鑑定料・手数料を含むため別途の手数料はかかりません。上の「買取相場」は地金の店頭買取価格から当サイトが計算した目安のため、金額が異なります。10gの金額は当サイトの計算です。当サイトは毎朝取得しており、休業日は直前の発表値を表示します。
      </p>
    </section>
  );
}
