import type { Block } from "@/data/terms";
import type { PBlock } from "@/data/privacy";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full min-w-[34rem] text-left text-[0.95rem]">
        <thead><tr>{head.map((h) => <th key={h} scope="col" className="border-b border-brass/60 py-3 pr-5 font-normal text-brass-deep">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-ink/10">{r.map((c, j) => <td key={j} className="py-3 pr-5 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function LegalBlock({ b }: { b: Block | PBlock }) {
  switch (b.k) {
    case "p": return <p className="my-4">{b.text}</p>;
    case "h3": return <h3 className="display mt-8 text-2xl">{b.text}</h3>;
    case "callout": return <p className="my-5 border-l-2 border-brass bg-stone/60 p-5">{b.text}</p>;
    case "warn": return <p className="my-5 border-l-2 border-ink bg-stone p-5 font-medium">{b.text}</p>;
    case "ul": return <ul className="my-4 space-y-2">{b.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-brass" /><span>{i}</span></li>)}</ul>;
    case "table": return <Table head={b.head} rows={b.rows} />;
    default: return null;
  }
}
