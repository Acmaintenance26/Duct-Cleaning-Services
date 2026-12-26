/** Renders plain text blocks: "## " is a subheading, consecutive "- " lines become a list. */
export function Prose({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: number) => {
    if (!list.length) return;
    out.push(<ul key={`l${key}`} className="list-disc space-y-2 pl-6 text-steel">{list.map((t) => <li key={t}>{t}</li>)}</ul>);
    list = [];
  };
  blocks.forEach((t, i) => {
    if (t.startsWith("- ")) return void list.push(t.slice(2));
    flush(i);
    out.push(t.startsWith("## ") ? <h2 key={i} className="pt-4 text-3xl">{t.slice(3)}</h2> : <p key={i} className="text-steel">{t}</p>);
  });
  flush(blocks.length);
  return <>{out}</>;
}
