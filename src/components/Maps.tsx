"use client";

import dynamic from "next/dynamic";
import type { Home } from "@/data/homes";

const loading = () => <div className="h-full w-full animate-pulse bg-stone" />;
const MapView = dynamic(() => import("./MapView"), { ssr: false, loading });
const HomeMapInner = dynamic(() => import("./HomeMap"), { ssr: false, loading });

/** Every residence in one destination, opened on that destination. */
export function AreaMap({ homes, query = "" }: { homes: Home[]; query?: string }) {
  return <div className="lift h-[70svh] min-h-[26rem] overflow-hidden"><MapView homes={homes} hovered={null} query={query} fitAll /></div>;
}

/** Where one residence is. */
export function HomeMap({ home }: { home: Pick<Home, "name" | "lat" | "lng" | "approximate" | "place"> }) {
  if (!Number.isFinite(home.lat) || !Number.isFinite(home.lng)) return null;
  return <div className="lift h-[28rem] overflow-hidden"><HomeMapInner name={home.name} lat={home.lat!} lng={home.lng!} approximate={home.approximate} /></div>;
}
