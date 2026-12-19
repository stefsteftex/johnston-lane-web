// Titles and descriptions for pages without a data-driven head, carried over from the Lovable site's head() calls.
// Lovable dropped " | Johnston Lane" from titles over 65 characters; here the cut is at 60.
import { fitTitle } from "../lib/seo.ts";
import { SAMPLE_HOMES } from "./homes.ts";
import { MGMT_DESCRIPTION, MGMT_TITLE } from "./owners.ts";

type Meta = { title: string; description: string };
const m = (title: string, description: string): Meta => ({ title: fitTitle(title), description });

export const STATIC_META = {
  "/": m("Galveston, Crystal Beach & Smoky Mountains Vacation Rentals | Johnston Lane", "Hand-picked beach houses and cabins in Galveston, Crystal Beach, Jamaica Beach, the Smoky Mountains and Broken Bow, run by a local, owner-founded team."),
  "/stays": m("Vacation Rentals in Galveston, Crystal Beach & the Smokies | Johnston Lane", `All ${SAMPLE_HOMES.length} Johnston Lane residences: Galveston, Crystal Beach, Jamaica Beach, the Smoky Mountains and Broken Bow.`),
  "/destinations": m("Destinations: Gulf Coast, Smoky Mountains & Broken Bow | Johnston Lane", "Johnston Lane destinations: the Gulf Coast, the Smoky Mountains and Broken Bow."),
  "/about": m("Our Story: Owner-Founded Vacation Rental Management | Johnston Lane", "How two Galveston owners built Southern Sands and became Johnston Lane: the story, how we keep homes, and how to reach a person."),
  "/team": m("Meet the Johnston Lane Team | Galveston & Crystal Beach", "The hosts behind Johnston Lane: leadership, homeowner support, guest experience, field operations, finance, growth and onboarding."),
  "/welcome": m("Southern Sands is now Johnston Lane", "Southern Sands has a new name. Same people, same homes, same written standard."),
  "/guide": m("Local Guides: Galveston, Crystal Beach & the Smokies | Johnston Lane", "Local guides for Galveston, Crystal Beach, the Smoky Mountains and Broken Bow: where to eat, what to do, the ferry and 24/7 concierge."),
  "/notes": m("Journal: Notes from Our Homes on the Gulf Coast | Johnston Lane", "What the listing leaves out: notes from Johnston Lane hosts and inspectors on the Gulf Coast, in the Smoky Mountains and in Broken Bow."),
  "/the-lane": m("The Lane: An Illustrated Map of Our Destinations | Johnston Lane", "An illustrated map of Johnston Lane: Gulf Coast, Smoky Mountains, Broken Bow, with The Guide, the Journal and owner services along the way."),
  "/owners": m("Vacation Rental Management in Galveston & Crystal Beach | Johnston Lane", "Full-service vacation rental management in Galveston, Crystal Beach and the Smoky Mountains from a local, owner-founded team. Ask for a free revenue estimate."),
  "/owners/management": m(MGMT_TITLE, MGMT_DESCRIPTION),
  "/owners/pricing": m("Vacation Rental Management Fees & Pricing | Johnston Lane", "What full-service vacation rental management with Johnston Lane costs and includes, how pricing is set, and the Realtor referral program."),
  "/owners/case-studies": m("Vacation Rental Management Case Studies | Johnston Lane", "Annual gross revenue before and after Johnston Lane management, home by home, from our published owner case studies."),
  "/privacy": m("Privacy policy | Johnston Lane", "How Johnston Lane (Southern Sands Property Management Group, LLC) collects, uses, shares and protects personal information."),
  "/terms": m("Terms & conditions | Johnston Lane", "The full Southern Sands Guest Rental Agreement that every Johnston Lane guest signs before arrival."),
} satisfies Record<string, Meta>;
export type StaticPath = keyof typeof STATIC_META;
