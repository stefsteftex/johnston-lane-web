import type { Metadata } from "next";
import { Rise } from "@/components/motion";
import { Projector } from "@/components/Projector";

export const metadata: Metadata = { title: "Revenue projector", description: "See a range of what your vacation rental could earn with Johnston Lane, and which amenities move it toward the top of that range.", alternates: { canonical: "/owners/projector" } };

export default function ProjectorPage() {
  return (
    <section className="wrap py-20 md:py-28">
      <Rise as="h1" lines={["What could your", "home earn?"]} className="display text-[clamp(3rem,8vw,7rem)]" />
      <p className="mt-6 max-w-2xl text-xl text-olive">Choose the market, the bedrooms and what the home already has. You will see a range, where your home sits in it, and what would move it higher.</p>
      <div className="mt-16"><Projector /></div>
    </section>
  );
}
