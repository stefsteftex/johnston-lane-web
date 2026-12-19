import { STATIC_META } from "@/data/meta";
import { Contents, Inline, Table } from "@/components/seo/Legal";
import { PageHead } from "@/components/seo/Parts";
import { PRIVACY_DATES, PRIVACY_TITLE, parsePrivacy, type PBlock } from "@/data/privacy";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/privacy"], path: "/privacy" });

function Block({ b }: { b: PBlock }) {
  if (b.k === "p") return <p><Inline text={b.text} /></p>;
  if (b.k === "ul") return <ul className="list-disc space-y-3 pl-6 marker:text-brass">{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
  return <Table head={b.head} rows={b.rows} />;
}

export default function Privacy() {
  const sections = parsePrivacy();
  return (
    <>
      <PageHead eyebrow={PRIVACY_TITLE} title="Privacy policy." lead={PRIVACY_DATES} />
      <div className="wrap mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 pb-28 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Contents sections={sections} />
        <article className="max-w-3xl space-y-14 text-olive">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-32 space-y-5">
              <h2 id={`${s.id}-h`} className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-ink"><span className="text-brass">{String(s.n).padStart(2, "0")}</span> {s.title}</h2>
              {s.blocks.map((b, i) => <Block key={i} b={b} />)}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
