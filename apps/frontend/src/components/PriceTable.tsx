import { PRICE_NOTE, PRICE_ROWS } from "@/lib/prices";

export function PriceTable() {
  return (
    <div>
      <p className="rounded-lg border border-gold bg-white p-4 font-medium text-obsidian">{PRICE_NOTE}</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm sm:text-base">
          <thead>
            <tr className="border-b-2 border-obsidian/20">
              <th className="py-3 pr-3">Service</th>
              <th className="py-3 pr-3">Property or unit</th>
              <th className="py-3">Estimated price</th>
            </tr>
          </thead>
          <tbody>
            {PRICE_ROWS.map((r) => (
              <tr key={r.service + r.property} className="border-b border-obsidian/10 align-top">
                <td className="py-3 pr-3">{r.service}</td>
                <td className="py-3 pr-3 text-steel">{r.property}</td>
                <td className="py-3 font-semibold">{r.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
