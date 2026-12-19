"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { LivingPhoto, type PhotoMotion } from "./LivingPhoto";

/** A full-width photograph that pushes in slowly and slides as the page moves past it. */
export function Cinema({ src, alt, children, height = "min-h-[92svh]", align = "end", motion: tune, scrim = false }: { src?: string | null; alt: string; children?: ReactNode; height?: string; align?: "end" | "center"; motion?: PhotoMotion; scrim?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.28]);
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <section ref={ref} className={`relative flex overflow-hidden bg-night text-ivory ${height} ${align === "end" ? "items-end" : "items-center"}`}>
      <motion.div aria-hidden={!alt} className="absolute inset-[-10%_0]" style={reduce ? undefined : { scale, y }}>
        <LivingPhoto src={src} alt={alt} eager motion={tune} className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.45)_0%,rgb(18_18_16/0.05)_35%,rgb(18_18_16/0.3)_60%,rgb(18_18_16/0.88)_100%)]" />
      {/* For centred words over a busy photograph: a soft dark pool behind them. */}
      {scrim && <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgb(18_18_16/0.7),rgb(18_18_16/0.25)_70%,transparent)]" />}
      {children && <div className="wrap relative py-16 [text-shadow:0_2px_28px_rgb(0_0_0/0.6)] md:py-24">{children}</div>}
    </section>
  );
}

export type Frame = { src: string; label: string; href: string };

/** Two rows of large photographs sliding past each other as the page scrolls. */
export function Filmstrip({ frames }: { frames: Frame[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["2%", "-34%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-34%", "2%"]);
  const half = Math.ceil(frames.length / 2);
  const rows = [frames.slice(0, half), frames.slice(half)];
  return (
    <div ref={ref} className="space-y-5 overflow-hidden py-4" aria-label="Residences">
      {rows.map((row, r) => (
        <motion.ul key={r} className="flex w-max gap-5" style={reduce ? undefined : { x: r === 0 ? left : right }}>
          {row.map((f) => (
            <li key={f.href} className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[34vw]">
              <Link href={f.href} className="group lift relative block aspect-[3/2] overflow-hidden bg-stone">
                <LivingPhoto src={f.src} alt={f.label} className="h-full w-full transition-transform duration-[2200ms] ease-out group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgb(18_18_16/0.8))] p-5 pt-14 text-ivory">
                  <span className="display text-2xl">{f.label}</span>
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>
      ))}
    </div>
  );
}
