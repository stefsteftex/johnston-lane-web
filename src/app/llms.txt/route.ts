import { absolute } from "@/lib/seo";

// Plain-text summary for language models, carried over from the Lovable site's public/llms.txt with links on the primary host.
export const dynamic = "force-static";

export function GET() {
  const l = (path: string) => absolute(path);
  const body = `# Johnston Lane

> Johnston Lane is a local, owner-founded vacation rental brand with private residences on the Texas Gulf Coast (Galveston, Crystal Beach, Jamaica Beach), in the Smoky Mountains (Tennessee) and Broken Bow (Oklahoma). It also offers full-service short-term rental property management to homeowners in Galveston, Crystal Beach and the Smoky Mountains.

## Guests
- [All residences](${l("/stays")}): every home, with live availability
- [Destinations](${l("/destinations")}): Gulf Coast, Smoky Mountains and Broken Bow
- [The Guide](${l("/guide")}): local guides

## Homeowners
- [Property management](${l("/owners")}): overview and free revenue estimate
- [What management includes](${l("/owners/management")}): pricing, listings, guests, cleaning, maintenance and owner reporting
- [Fees & pricing](${l("/owners/pricing")})
- [Case studies](${l("/owners/case-studies")})
- [Galveston management](${l("/owners/galveston")})
- [Crystal Beach management](${l("/owners/crystal-beach")})
- [Smoky Mountains management](${l("/owners/smoky-mountains")})

## Company
- [Our story](${l("/about")})
- [Team](${l("/team")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
