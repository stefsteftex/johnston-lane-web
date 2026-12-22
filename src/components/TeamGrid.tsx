"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Dept, Person } from "@/data/site";
import { Photo } from "./Photo";

const initials = (n: string) => n.split(" ").map((w) => w[0] ?? "").join("").slice(0, 2);

/** A portrait that spins round to the person's bio. Works by click, tap, Enter or Space. */
function Card({ p, dept }: { p: Person; dept: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flip" data-open={open}>
      <div className="flip-inner relative aspect-[4/5]">
        <button type="button" aria-expanded={open} aria-label={`${p.name}, ${p.title}. Show bio`} onClick={() => setOpen(true)} tabIndex={open ? -1 : 0}
          className="flip-face lift group absolute inset-0 overflow-hidden bg-stone text-left">
          {p.photo
            ? <Photo src={p.photo} alt={p.name} className="h-full w-full transition-transform duration-[1600ms] group-hover:scale-105" />
            : (
              <span aria-hidden="true" className="flex h-full flex-col items-center justify-center bg-[radial-gradient(120%_90%_at_50%_20%,#2d2b26,#141412)] pb-16">
                <span className="flex h-36 w-36 items-center justify-center rounded-full ring-1 ring-brass/60">
                  <span className="display text-6xl tracking-[0.06em] text-brass-light">{initials(p.name)}</span>
                </span>
              </span>
            )}
          <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgb(18_18_16/0.85))] p-5 pt-16 text-ivory">
            <span className="display block text-3xl leading-tight">{p.name}</span>
            <span className="mt-1 block text-[0.9rem] text-mist">{p.title}</span>
          </span>
          <span aria-hidden="true" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-night/60 text-ivory backdrop-blur transition-transform duration-500 group-hover:rotate-180">↻</span>
        </button>
        <div className="flip-face flip-back lift absolute inset-0 flex flex-col bg-ink p-6 text-ivory" aria-hidden={!open}>
          <p className="text-[0.85rem] text-brass-light">{dept}</p>
          <p className="display mt-2 text-3xl leading-tight">{p.name}</p>
          <p className="mt-4 flex-1 overflow-auto text-[0.95rem] text-mist">{p.bio}</p>
          <a href={`mailto:${p.email}`} tabIndex={open ? 0 : -1} className="link mt-4 self-start break-all text-[0.9rem]">{p.email}</a>
          <button type="button" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="mt-4 self-start text-[0.85rem] text-brass-light">Back to portrait</button>
        </div>
      </div>
    </div>
  );
}

export function TeamGrid({ team, depts }: { team: Person[]; depts: Dept[] }) {
  const [dept, setDept] = useState("all");
  const list = dept === "all" ? team : team.filter((p) => p.dept === dept);
  const filters = [{ key: "all", name: "Everyone" }, ...depts];
  return (
    <>
      <div role="group" aria-label="Departments" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={dept === f.key} onClick={() => setDept(f.key)}
            className={`min-h-11 px-5 text-[0.9rem] transition-colors duration-300 ${dept === f.key ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`}>{f.name}</button>
        ))}
      </div>
      <p className="mt-6 text-[0.95rem] text-olive" aria-live="polite">{list.length} {list.length === 1 ? "person" : "people"}. Select a portrait to read the bio.</p>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li key={p.email + p.name} layout initial={{ opacity: 0, rotateY: -35 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.7, delay: Math.min(i, 8) * 0.05, ease: [0.22, 0.8, 0.2, 1] }} style={{ transformPerspective: 1200 }}>
              <Card p={p} dept={depts.find((d) => d.key === p.dept)?.name ?? ""} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
