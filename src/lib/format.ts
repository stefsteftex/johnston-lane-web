import type { Home } from "@/data/homes";

export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
export const fmt = (n: number, currency = "USD") => new Intl.NumberFormat("en-US", { style: "currency", currency }).format(n);
export const specs = (h: Pick<Home, "bedrooms" | "bathrooms" | "sleeps">) =>
  [h.bedrooms ? `${h.bedrooms} bedrooms` : "", h.bathrooms ? `${h.bathrooms} baths` : "", h.sleeps ? `Sleeps ${h.sleeps}` : ""].filter(Boolean).join(", ");

export const residences = (n: number) => `${n} ${n === 1 ? "residence" : "residences"}`;
