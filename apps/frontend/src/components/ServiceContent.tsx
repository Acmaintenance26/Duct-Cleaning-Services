import Link from "next/link";
import { Fragment } from "react";
import { LOCATIONS } from "@duct/shared-config";
import content from "@/lib/service-content.json";

export type Block =
  | { t: "h2" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] };

export type ServicePage = {
  title: string; description: string; h1: string; answer: string; alt: string; cta: string;
  faqTitle: string; faq: string[][]; blocks: Block[]; linkText: string[]; areaLinks?: string[][];
};

export const SERVICE_PAGES = content as unknown as Record<string, ServicePage>;

/** Area names as written in the copy, longest first so "Jumeirah Lake Towers (JLT)" wins over "Jumeirah". */
const AREA_NAMES: [string, string][] = [
  ...LOCATIONS.map((l): [string, string] => [l.name, l.slug]),
  ["JVC", "jvc"], ["JLT", "jlt"], ["JVT", "jvt"], ["Town Square", "town-square"],
].sort((a, b) => b[0].length - a[0].length) as [string, string][];
const AREA_RE = new RegExp(`(${AREA_NAMES.map(([n]) => n.replace(/[()]/g, "\\$&")).join("|")})`, "g");

function withAreaLinks(text: string) {
  return text.split(AREA_RE).map((part, i) => {
    const slug = i % 2 ? AREA_NAMES.find(([n]) => n === part)?.[1] : undefined;
    return slug ? <Link key={i} href={`/service-areas/${slug}`} className="underline decoration-gold/40 underline-offset-4 hover:text-ivory">{part}</Link> : <Fragment key={i}>{part}</Fragment>;
  });
}

/** "Label. Rest of the sentence" or "Label: rest" with the label highlighted. */
function lead(item: string) {
  const m = item.match(/^([^.:]{3,40}[.:])\s+(.+)$/);
  return m ? <><strong className="text-ivory">{m[1]}</strong> {m[2]}</> : item;
}

export function ServiceContent({ blocks }: { blocks: Block[] }) {
  let areas = false;
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "h2") {
          areas = b.text.includes("Across Dubai") || b.text.includes("Near You");
          return <h2 key={i} className="pt-6 text-2xl sm:text-3xl">{b.text}</h2>;
        }
        if (b.t === "p") return <p key={i} className="text-muted">{areas ? withAreaLinks(b.text) : b.text}</p>;
        if (b.t === "ul") return <ul key={i} className="list-disc space-y-2 pl-5 text-muted">{b.items.map((x) => <li key={x}>{lead(x)}</li>)}</ul>;
        if (b.t === "ol") return (
          <ol key={i} className="space-y-3">
            {b.items.map((x, n) => (
              <li key={x} className="flex gap-4 rounded-2xl border border-gold/20 bg-card p-4">
                <span className="font-display text-2xl text-gold">{n + 1}</span>
                <span className="self-center text-muted">{lead(x)}</span>
              </li>
            ))}
          </ol>
        );
        if (b.t !== "table") return null;
        const [head, ...rows] = b.rows;
        return (
          <table key={i} className="w-full table-fixed border-collapse overflow-hidden rounded-2xl text-sm sm:text-base">
            <thead><tr className="bg-card text-left text-gold">{head.map((h) => <th key={h} scope="col" className="border border-gold/20 p-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="break-words border border-gold/20 p-3 text-left align-top font-medium text-ivory">{r[0]}</th>
                  <td className="break-words border border-gold/20 p-3 align-top text-muted">{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      })}
    </>
  );
}
