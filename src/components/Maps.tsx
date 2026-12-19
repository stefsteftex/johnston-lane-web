"use client";

import dynamic from "next/dynamic";
import type { Home } from "@/data/homes";
import type { Bounds } from "./MapView";

// Google Maps draws the maps once NEXT_PUBLIC_GOOGLE_MAPS_KEY is set; until then Mapbox does, so nothing goes blank.
const GOOGLE = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY);
const loading = () => <div className="h-full w-full animate-pulse bg-stone" />;
const MapboxView = dynamic(() => import("./MapView"), { ssr: false, loading });
const GoogleView = dynamic(() => import("./GoogleMapView"), { ssr: false, loading });
const MapboxHome = dynamic(() => import("./HomeMap"), { ssr: false, loading });
const GoogleHome = dynamic(() => import("./GoogleHomeMap"), { ssr: false, loading });

/** The residences map, from whichever map service is switched on. */
export function ResidencesMap(props: { homes: Home[]; hovered: string | null; query: string; onBounds?: (b: Bounds) => void; fitAll?: boolean }) {
  return GOOGLE ? <GoogleView {...props} /> : <MapboxView {...props} />;
}

/** Every residence in one destination, opened on that destination. */
export function AreaMap({ homes, query = "" }: { homes: Home[]; query?: string }) {
  return <div className="lift relative h-[70svh] min-h-[26rem] overflow-hidden"><ResidencesMap homes={homes} hovered={null} query={query} fitAll /></div>;
}

/** Where one residence is. */
export function HomeMap({ home }: { home: Pick<Home, "name" | "lat" | "lng" | "approximate" | "place"> }) {
  if (!Number.isFinite(home.lat) || !Number.isFinite(home.lng)) return null;
  const Inner = GOOGLE ? GoogleHome : MapboxHome;
  return <div className="lift h-[28rem] overflow-hidden"><Inner name={home.name} lat={home.lat!} lng={home.lng!} approximate={home.approximate} /></div>;
}
