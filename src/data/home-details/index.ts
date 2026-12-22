// Per-home details carried over word for word from the Lovable site (src/data/homeDetails) on Dec 19, 2026.
// tag = intro line, ab = about the house, beds = sleeping arrangements, hl = highlights,
// nb = nearby (place — time), pf = good for, no = things to know, ba = bathrooms. Never edited or extended here.
import part0 from "./part0.ts";
import part1 from "./part1.ts";
import part2 from "./part2.ts";
import part3 from "./part3.ts";
import part4 from "./part4.ts";
import type { HomeDetail } from "./types.ts";
import { RETIRED } from "../inventory.ts";
import type { Home } from "../homes.ts";

export type { HomeDetail };
const details: Record<string, HomeDetail> = { ...part0, ...part1, ...part2, ...part3, ...part4 };
const blocked = ["·", "Guests field", "![", "http"];

/** The same clean-up the Lovable site applied before showing a detail. */
export function cleanDetail(detail: HomeDetail): HomeDetail {
  const result = { ...detail };
  for (const key of ["no", "hl", "pf", "nb"] as const) {
    const values = result[key]?.filter((value) => !blocked.some((text) => value.includes(text)));
    if (values?.length) result[key] = values;
    else delete result[key];
  }
  for (const key of ["beds", "ph"] as const) if (result[key]?.length === 0) delete result[key];
  return result;
}

export function getDetail(slug: string): HomeDetail | undefined {
  if (RETIRED.has(slug)) return undefined;
  const detail = details[slug];
  return detail ? cleanDetail(detail) : undefined;
}

/** Host's notes on three homes (Lovable src/data/homes.ts TIPS). */
export const TIPS: Record<string, string> = {
  "beachfront-elegance": "The SwimSpa is heated year-round: pool at noon, hot tub after sunset.",
  "the-elissa-house": "The 1877 tall ship Elissa is docked downtown, about 25 minutes east. Go early, before the Strand fills up.",
  "clouds-and-mountains-lodge": "Give the morning fog an hour before heading to the Parkway.",
};

const NUMBERS: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
/** False when a carried-over sentence gives a bedroom or guest count that differs from the home's own record. */
export function agrees(home: Pick<Home, "bedrooms" | "sleeps">, text: string) {
  for (const m of text.matchAll(/([a-z]+|\d+)[- ]?bedroom/gi)) {
    const n = NUMBERS[m[1]!.toLowerCase()] ?? Number(m[1]);
    if (n > 1 && n !== home.bedrooms) return false;
  }
  for (const m of text.matchAll(/(?:sleeps|accommodates|up to)(?: up to)? (\d+)/gi)) if (Number(m[1]) !== home.sleeps) return false;
  return true;
}

/** The carried-over details for a home, without any line that contradicts its bedroom or guest count. */
export function detailFor(home: Pick<Home, "slug" | "bedrooms" | "sleeps">): HomeDetail | undefined {
  const detail = getDetail(home.slug);
  if (!detail) return undefined;
  const { tag, ab, hl, ...rest } = detail;
  const lines = hl?.filter((line) => agrees(home, line));
  return { ...rest, ...(tag && agrees(home, tag) ? { tag } : {}), ...(ab && agrees(home, ab) ? { ab } : {}), ...(lines?.length ? { hl: lines } : {}) };
}
