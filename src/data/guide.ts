// Carried over word for word from the Lovable site (src/data/guide.ts) on Dec 19, 2026.
export type Place = { name: string; addr: string; phone: string };
export type Guide = { key: string; name: string; color: string; intro: string; eat: Place[] | null; do: string[] | null; know?: string; events?: [string, string, string][] };

const P = (name: string, addr: string, phone: string): Place => ({ name, addr, phone });

export const GUIDES: Guide[] = [
  { key: "galveston", name: "Galveston", color: "var(--teal)", intro: "An island of beaches, Victorian streets and seafood. Our first edition, and still home.",
    eat: [P("Rudy & Paco", "2028 Postoffice St", "(409) 762-3696"), P("Waterman Restaurant", "14302 Stewart Rd", "(409) 632-0233"), P("Vargas Cut & Catch", "2102 Post Office St", "(409) 762-2101"), P("Number 13", "7809 Broadway St", "(409) 572-2650"), P("Gaido's", "3802 Seawall Blvd", "(409) 761-5500"), P("Jimmy's on the Pier", "9001 Seawall Blvd", "(409) 974-4726"), P("Shrimp N Stuff", "2506 Avenue H", "(409) 974-4609"), P("Mama Teresa's Flying Pizza", "416 21st St", "(409) 765-6262"), P("Shucks Oyster Bar", "414 21st St", "(409) 444-1700"), P("MOD Coffeehouse", "2126 Postoffice St", "(409) 765-5659"), P("Katie's Seafood House", "2000 Wharf Rd", "(409) 765-5688")],
    do: ["Historic Pleasure Pier: rides, midway games, food and shops over the Gulf.", "Moody Gardens: the Rainforest and Aquarium Pyramids, 3D/4D theaters and the Discovery Museum.", "Schlitterbahn waterpark.", "Magic Carpet Golf: two 18-hole courses.", "The Strand: historic shopping and dining."],
    know: "Hurricane season runs June through November." },
  { key: "crystal-beach", name: "Crystal Beach", color: "var(--sand)", intro: "The Bolivar Peninsula: wide beaches, birding and easy days, a free ferry ride from Galveston.",
    eat: [P("Tia Juanita's Fish Camp Ocean Grill", "2275 TX-87 #15", "(409) 684-5006"), P("Stingaree Restaurant", "1295 N Stingaree Dr", "(409) 684-2731"), P("Fins Bar & Grill at Margaritaville", "796 TX-87", "(409) 263-8114"), P("Jose's Cantina", "1021 State Hwy 87", "(409) 684-1180"), P("Hardheads", "1035 State Hwy 87", "(409) 684-1177")],
    do: ["Point Bolivar Light, built 1852.", "Bolivar Flats: a Globally Important Bird Area and Western Hemisphere Shorebird Reserve site.", "Bolivar Beach Club: resort pool, swim-up bars, cabanas and a 5-acre food park.", "Funspot Waterslide, a favorite for 36 years.", "Fun Town Water Park: two slides and a lazy river.", "A Shore Venture: paddleboard and surf rentals, (409) 926-2914.", "Bolivar Peninsula Waterslides & Inflatables, (409) 789-0289."],
    events: [["Feb", "Mardi Gras! Galveston", "Two weekends of parades and balcony parties."], ["Spring break", "Build-a-Dream Sandcastle Contest", ""], ["Easter", "Easter Sunrise Service", "On the beachfront."], ["Apr", "Watermelon Crawl", "Golf cart and Jeep poker run for Peninsula Sports Park."], ["May", "Jeep Weekend", ""], ["Aug", "Golf Cart Poker Run", ""]] },
  { key: "smokies", name: "Smoky Mountains", color: "var(--sage)", intro: "Pigeon Forge, Gatlinburg and the national park.",
    eat: null, do: ["Great Smoky Mountains National Park and the Parkway."],
    know: "Mountain roads are steep and winding. Morning fog usually lifts within an hour. Bring light bags for cabins with stairs." },
  { key: "bow", name: "Broken Bow", color: "var(--blue)", intro: "Hochatown, the lake and the pines.",
    eat: null, do: ["Broken Bow Lake and Beavers Bend State Park."],
    know: "Cell signal can drop in the pines. Download your directions before you go." },
];

export const CONCIERGE: [string, string][] = [
  ["Groceries", "Picked up, delivered and stocked before you arrive."],
  ["Beach bonfire", "Set up with 10 blankets and wood. We light it, tend it and clean up. Book one week ahead."],
  ["Birthday cakes", "Designed and delivered."],
  ["Liquor delivery", "Ask us and we'll arrange it."],
  ["Ice delivery", "Ask us and we'll arrange it."],
  ["Babysitting", "Ask us and we'll arrange it."],
  ["House freshen-up", "We remake beds, sweep, mop, straighten the kitchen and start the dishwasher."],
  ["Designated driver", "Up to 4 passengers."],
  ["Honeymoon or romantic suite", "Set up before you walk in."],
];
