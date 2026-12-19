"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.22, 0.8, 0.2, 1] as const;

/** A photograph uncovered by a wipe as it enters view, settling from a slight zoom. */
export function Unveil({ children, className = "", from = "bottom" }: { children: ReactNode; className?: string; from?: "bottom" | "left" }) {
  const reduce = useReducedMotion();
  const hidden = from === "bottom" ? "inset(100% 0 0 0)" : "inset(0 100% 0 0)";
  return (
    <motion.div className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: hidden }} whileInView={{ clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.1, ease: EASE }}>
      <motion.div className="h-full w-full" initial={reduce ? false : { scale: 1.18 }} whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.6, ease: EASE }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Content that moves a little slower than the page. */
export function Parallax({ children, className = "", amount = 60 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  return <div ref={ref} className={className}><motion.div style={reduce ? undefined : { y }} className="h-full w-full">{children}</motion.div></div>;
}

/** Lines of a headline rising into place, one after another. */
export function Rise({ lines, className = "", as: Tag = "h2", delay = 0 }: { lines: string[]; className?: string; as?: "h1" | "h2" | "p"; delay?: number }) {
  const reduce = useReducedMotion();
  // Watch the heading itself: the moving lines start outside their clipping box, so they cannot report being seen.
  const ref = useRef<HTMLHeadingElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <Tag ref={ref as never} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.14em]">
          <motion.span className="block" initial={reduce ? false : { y: "115%" }} animate={seen || reduce ? { y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.12 }}>{line}{i < lines.length - 1 ? " " : ""}</motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** A card that leans toward the cursor and catches a moving highlight. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const gx = useMotionValue(50), gy = useMotionValue(50);
  const glow = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, rgb(226 204 155 / 0.28), transparent 60%)`);
  if (reduce) return <div className={`relative ${className}`}>{children}</div>;
  return (
    <motion.div className={`relative ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 7); rx.set((0.5 - py) * 7); gx.set(px * 100); gy.set(py * 100);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glow }} />
    </motion.div>
  );
}

/** A figure that counts up once when it comes into view. The real figure is in the page itself (for search engines,
 * link previews and anyone without scripts); it drops to zero only while it is still below the screen. */
export function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);
  const armed = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    // Only arm the count when the figure starts out below the screen, so nobody sees it jump back to zero.
    if (el.getBoundingClientRect().top > window.innerHeight) { armed.current = true; const f = requestAnimationFrame(() => setValue(0)); return () => cancelAnimationFrame(f); }
  }, [reduce]);
  useEffect(() => {
    if (!seen || reduce || !armed.current) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to, reduce]);
  return <span ref={ref}>{prefix}{value.toLocaleString("en-US")}{suffix}</span>;
}

/** A brass rule that draws across as it enters view. */
export function DrawRule({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div aria-hidden="true" className={`hairline origin-left ${className}`} initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />;
}
