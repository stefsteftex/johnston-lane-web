import type { Block } from "@/data/terms";
import type { PBlock } from "@/data/privacy";

/** Turns [text](href) into a link. Only web, email and phone addresses and pages on this site match; anything else stays as text. */
function Links({ text }: { text: string }) {
  // split() with two groups gives: text, label, href, text, label, href, text
  const parts = text.split(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/(?!\/))[^)\s]+)\)/g);
  return <>{parts.map((part, i) => (i % 3 === 0 ? part : i % 3 === 1 ? <a key={i} className="link break-words" href={parts[i + 1]}>{part}</a> : null))}</>;
}

/** Shows **marked** words in bold and [text](href) as links, including links inside bold. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-medium"><Links text={part} /></strong> : <Links key={i} text={part} />))}</>;
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full min-w-[34rem] text-left text-[0.95rem]">
        <thead><tr>{head.map((h) => <th key={h} scope="col" className="border-b border-brass/60 py-3 pr-5 font-normal text-brass-deep">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-ink/10">{r.map((c, j) => <td key={j} className="py-3 pr-5 align-top"><Rich text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function LegalBlock({ b }: { b: Block | PBlock }) {
  switch (b.k) {
    case "p": return <p className="my-4"><Rich text={b.text} /></p>;
    case "h3": return <h3 className="display mt-8 text-2xl">{b.text}</h3>;
    case "callout": return <p className="my-5 border-l-2 border-olive bg-olive/10 p-5"><Rich text={b.text} /></p>;
    case "warn": return <p className="my-5 bg-ink p-5 font-medium text-ivory"><Rich text={b.text} /></p>;
    case "ul": return <ul className="my-4 space-y-2">{b.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-brass" /><span><Rich text={i} /></span></li>)}</ul>;
    case "table": return <Table head={b.head} rows={b.rows} />;
    default: return null;
  }
}
