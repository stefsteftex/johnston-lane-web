// Search titles and descriptions for the pages whose text does not come from data. Titles stay within 60 characters
// and no two pages share one; tests/seo.test.ts checks both.
import type { Metadata } from "next";
import { pageMeta } from "../lib/seo.ts";
import { MGMT_DESCRIPTION } from "./owner-management.ts";

export const STATIC_META = {
  "/": { title: "Johnston Lane | Galveston & Crystal Beach Vacation Rentals", description: "Hand-picked beach houses and cabins in Galveston, Crystal Beach, Jamaica Beach, the Smoky Mountains and Broken Bow, run by a local, owner-founded team." },
  "/stays": { title: "All Vacation Rentals: Gulf Coast, Smokies & Broken Bow", description: "Every Johnston Lane residence in Galveston, Crystal Beach, Jamaica Beach, the Smoky Mountains and Broken Bow. Search by place, dates and guests." },
  "/destinations": { title: "Our Destinations | Johnston Lane", description: "Where Johnston Lane keeps vacation rentals: the Texas Gulf Coast, the Smoky Mountains and Broken Bow, with Austin, Blue Ridge and Nashville to come." },
  "/about": { title: "Our Story | Johnston Lane, Formerly Southern Sands", description: "How two Galveston owners built Southern Sands and became Johnston Lane: the story, the partners, and how to reach a person." },
  "/team": { title: "Meet the Team | Johnston Lane", description: "The hosts behind Johnston Lane: leadership, homeowner support, guest experience, field operations, finance, growth and onboarding." },
  "/welcome": { title: "Southern Sands is now Johnston Lane", description: "Southern Sands Property Management Group has a new name, Johnston Lane. Same people, same homes, same written standard." },
  "/guide": { title: "Galveston & Crystal Beach Local Guides | Johnston Lane", description: "Local guides for Galveston, Crystal Beach, the Smoky Mountains and Broken Bow: where to eat, what to do, and concierge services." },
  "/notes": { title: "Journal: Notes from Our Homes | Johnston Lane", description: "What the listing leaves out: notes from Johnston Lane hosts and inspectors on the Gulf Coast, in the Smoky Mountains and in Broken Bow." },
  "/owners": { title: "Vacation Rental Management in Galveston | Johnston Lane", description: "Owner-founded vacation rental management in Galveston, Crystal Beach and the Smoky Mountains. Get an instant rental projection." },
  "/owners/management": { title: "Full-Service Property Management | Johnston Lane", description: MGMT_DESCRIPTION },
  "/owners/projector": { title: "Instant Property Rental Projection | Johnston Lane", description: "See a range of what your vacation rental could earn with Johnston Lane, and which amenities move it toward the top of that range." },
  "/owners/pricing": { title: "Vacation Rental Management Fees | Johnston Lane", description: "What vacation rental management with Johnston Lane costs, what it covers, and how our referral program pays." },
  "/owners/case-studies": { title: "Owner Case Studies | Johnston Lane", description: "Annual gross revenue before and after Johnston Lane management, home by home, from our own owner case studies." },
  "/privacy": { title: "Privacy Policy | Johnston Lane", description: "How Johnston Lane collects, uses, shares and protects the personal information of guests, owners and visitors to this site." },
  "/terms": { title: "Guest Rental Agreement | Johnston Lane", description: "The full guest rental agreement every Johnston Lane guest signs before arrival, including cancellation, pets, fees and house rules." },
} satisfies Record<string, { title: string; description: string }>;
export type StaticPath = keyof typeof STATIC_META;

export const staticMeta = (path: StaticPath): Metadata => pageMeta({ ...STATIC_META[path], path });
