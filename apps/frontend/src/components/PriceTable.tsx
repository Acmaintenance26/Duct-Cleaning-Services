import { PRICE_NOTE, PRICE_ROWS } from "@/lib/prices";

export function PriceTable() {
  return (
    <div>
      <p className="rounded-lg border border-gold bg-card p-4 font-medium text-ivory">{PRICE_NOTE}</p>
      <ul className="mt-4 grid gap-3 sm:hidden">
        {PRICE_ROWS.map((r) => (
          <li key={r.service + r.property} className="rounded-2xl border border-gold/20 bg-card p-4">
            <p className="font-semibold text-ivory">{r.service}</p>
            <p className="text-sm text-muted">{r.property}</p>
            <p className="mt-1 text-lg font-semibold text-ivory">{r.price} <span className="text-xs font-normal text-muted">Estimated price</span></p>
          </li>
        ))}
      </ul>
      <div className="mt-4 hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm sm:text-base">
          <thead>
            <tr className="border-b-2 border-gold/20">
              <th className="py-3 pr-3">Service</th>
              <th className="py-3 pr-3">Property or unit</th>
              <th className="py-3">Estimated price</th>
            </tr>
          </thead>
          <tbody>
            {PRICE_ROWS.map((r) => (
              <tr key={r.service + r.property} className="border-b border-gold/20 align-top">
                <td className="py-3 pr-3">{r.service}</td>
                <td className="py-3 pr-3 text-muted">{r.property}</td>
                <td className="py-3 font-semibold">{r.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
