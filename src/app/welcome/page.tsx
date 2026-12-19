import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Rise } from "@/components/motion";

export const metadata: Metadata = { title: "Southern Sands is now Johnston Lane", description: "Southern Sands has a new name. Same people, same homes, same written standard.", alternates: { canonical: "/welcome" } };

export default function WelcomePage() {
  return (
    <section className="flex min-h-[100svh] items-center bg-night text-ivory">
      <div className="wrap py-40 text-center">
        <div className="flex justify-center text-brass-light"><Logo /></div>
        <Rise as="h1" lines={["Southern Sands is now", "Johnston Lane."]} className="display mx-auto mt-12 text-[clamp(2.8rem,8vw,7rem)]" delay={0.2} />
        <p className="mx-auto mt-8 max-w-xl text-xl text-mist">Two names on the door: Jason Johnston and Mark Lane. Same people, same written standard, and a name that says who stands behind every home.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/stays" className="btn btn-brass sheen">Find a stay</Link>
          <Link href="/about" className="btn shadow-[inset_0_0_0_1px_rgb(244_239_230/0.6)] hover:bg-ivory hover:text-ink">Read our story</Link>
        </div>
      </div>
    </section>
  );
}
