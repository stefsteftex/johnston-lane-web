"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Home } from "@/data/homes";

const loading = () => <div className="h-full w-full animate-pulse bg-stone" />;
const MapView = dynamic(() => import("./MapView"), { ssr: false, loading });
const HomeMapInner = dynamic(() => import("./HomeMap"), { ssr: false, loading });

// A way to compare map services: add ?map=google to a page's address to see Google's map in place of ours.
// It is Google's plain embedded map, so it has no residence pins, rates or house icons.
function useGoogle() { return useSearchParams().get("map") === "google"; }
function GoogleFrame({ q, zoom, title }: { q: string; zoom: number; title: string }) {
  return <iframe title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed`} />;
}

function Area({ homes, query, label }: { homes: Home[]; query: string; label: string }) {
  const google = useGoogle();
  return <div className="lift h-[70svh] min-h-[26rem] overflow-hidden">{google ? <GoogleFrame q={label} zoom={11} title={`Map of ${label}`} /> : <MapView homes={homes} hovered={null} query={query} fitAll />}</div>;
}
/** Every residence in one destination, opened on that destination. */
export function AreaMap(props: { homes: Home[]; query?: string; label: string }) {
  return <Suspense fallback={<div className="lift h-[70svh] min-h-[26rem] animate-pulse bg-stone" />}><Area query="" {...props} /></Suspense>;
}

type Spot = Pick<Home, "name" | "lat" | "lng" | "approximate" | "place">;
function One({ home }: { home: Spot }) {
  const google = useGoogle();
  return (
    <div className="lift h-[28rem] overflow-hidden">
      {google
        // With only the area known, Google is pointed at the town, not at a spot that would look like the house.
        ? <GoogleFrame q={home.approximate ? home.place : `${home.lat},${home.lng}`} zoom={home.approximate ? 12 : 14} title={`Map of ${home.place}`} />
        : <HomeMapInner name={home.name} lat={home.lat!} lng={home.lng!} approximate={home.approximate} />}
    </div>
  );
}
/** Where one residence is. */
export function HomeMap({ home }: { home: Spot }) {
  if (!Number.isFinite(home.lat) || !Number.isFinite(home.lng)) return null;
  return <Suspense fallback={<div className="lift h-[28rem] animate-pulse bg-stone" />}><One home={home} /></Suspense>;
}
