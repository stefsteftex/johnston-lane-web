import type { Metadata } from "next";
import { Rise } from "@/components/motion";
import { TeamGrid } from "@/components/TeamGrid";
import { ALL_ROLES_URL, DEPTS, ROLES, TEAM } from "@/data/site";

export const metadata: Metadata = { title: "Meet the team", description: "The hosts behind Johnston Lane: leadership, homeowner support, guest experience, field operations, finance, growth and onboarding.", alternates: { canonical: "/team" } };

export default function TeamPage() {
  return (
    <>
      <section className="wrap pb-12 pt-44">
        <Rise as="h1" lines={["The people behind", "every home."]} className="display text-[clamp(3.2rem,8vw,7.5rem)]" />
      </section>
      <section className="wrap pb-28"><TeamGrid team={TEAM} depts={DEPTS} /></section>
      <section id="roles" className="bg-ink py-28 text-ivory">
        <div className="wrap">
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">Join the team</h2>
          <ul className="mt-10 divide-y divide-ivory/15 border-y border-ivory/15">
            {ROLES.map((r) => (
              <li key={r.title}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex flex-wrap items-center justify-between gap-4 py-7">
                  <span><span className="display block text-4xl transition-colors duration-300 group-hover:text-brass-light">{r.title}</span><span className="mt-1 block text-[0.95rem] text-mist">{r.where}</span></span>
                  <span className="text-[0.9rem] text-mist">View posting<span className="sr-only"> (opens in a new tab)</span></span>
                </a>
              </li>
            ))}
          </ul>
          <a href={ALL_ROLES_URL} target="_blank" rel="noopener noreferrer" className="btn mt-10 shadow-[inset_0_0_0_1px_#cdb07a] hover:bg-ivory hover:text-ink">All openings<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </section>
    </>
  );
}
