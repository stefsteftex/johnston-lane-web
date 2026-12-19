import Link from "next/link";
import type { ReactNode } from "react";

/** Renders **bold**, *italic* and [text](href) from the legal texts, which are kept verbatim. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return <>{parts.map((p, i): ReactNode => {
    if (p.startsWith("**")) return <strong key={i} className="font-medium text-ink"><Inline text={p.slice(2, -2)} /></strong>;
    if (p.startsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
    if (m?.[1] && m[2]) {
      if (m[2].startsWith("/")) return <Link key={i} href={m[2]} className="link">{m[1]}</Link>;
      const ext = m[2].startsWith("http");
      return <a key={i} href={m[2]} className="link" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{m[1]}</a>;
    }
    return p;
  })}</>;
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto ring-1 ring-ink/10">
      <table className="w-full min-w-[520px] text-left text-[0.95rem]">
        <thead className="bg-stone/60"><tr>{head.map((h) => <th key={h} scope="col" className="smallcaps px-4 py-3 text-brass-deep">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-ink/10">{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="px-4 py-3 align-top font-normal text-ink">{c}</th> : <td key={i} className="px-4 py-3 align-top"><Inline text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Contents list for a long legal page. */
export function Contents({ sections, title = "Contents" }: { sections: { id: string; n: number; title: string }[]; title?: string }) {
  return (
    <nav aria-label="Table of contents" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
      <p className="smallcaps text-brass-deep">{title}</p>
      <ol className="mt-4 space-y-1 text-[0.95rem]">
        {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="flex min-h-9 items-center gap-2 border-l-2 border-transparent pl-3 text-olive hover:border-brass hover:text-ink"><span className="w-6 shrink-0 text-[0.8rem]">{String(s.n).padStart(2, "0")}</span>{s.title}</a></li>)}
      </ol>
    </nav>
  );
}
