"use client";

import "mapbox-gl/dist/mapbox-gl.css";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Map, { Layer, Marker, Popup, Source, type MapRef } from "react-map-gl/mapbox";
import type { Home } from "@/data/homes";
import { money, specs } from "@/lib/format";
import { Photo } from "./Photo";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const STYLE = process.env.NEXT_PUBLIC_MAPBOX_STYLE || "mapbox://styles/mapbox/light-v11";
export type Bounds = { west: number; south: number; east: number; north: number };

/** Split-view map: numbered clusters when zoomed out, rate pins up close, in step with the list beside it. */
export default function MapView({ homes, hovered, query, onBounds }: { homes: Home[]; hovered: string | null; query: string; onBounds?: (b: Bounds) => void }) {
  const ref = useRef<MapRef>(null);
  const [visible, setVisible] = useState<string[]>([]);
  const [open, setOpen] = useState<Home | null>(null);
  // Listings without coordinates are left off so the map never breaks.
  const placed = useMemo(() => homes.filter((h) => Number.isFinite(h.lat) && Number.isFinite(h.lng)), [homes]);
  const bySlug = useMemo(() => Object.fromEntries(placed.map((h) => [h.slug, h])), [placed]);
  const data = useMemo(() => ({
    type: "FeatureCollection" as const,
    features: placed.map((h) => ({ type: "Feature" as const, properties: { slug: h.slug }, geometry: { type: "Point" as const, coordinates: [h.lng!, h.lat!] } })),
  }), [placed]);

  const fit = useCallback(() => {
    const map = ref.current;
    if (!map || !placed.length) return;
    const lngs = placed.map((h) => h.lng!), lats = placed.map((h) => h.lat!);
    map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 70, maxZoom: 13, duration: 1400 });
  }, [placed]);
  const key = placed.map((h) => h.slug).join("|");
  const fitted = useRef("");
  useEffect(() => { if (fitted.current !== key && ref.current?.isStyleLoaded()) { fitted.current = key; fit(); } }, [key, fit]);

  const refresh = useCallback(() => {
    const map = ref.current?.getMap();
    if (!map || !map.getSource("homes")) return;
    const found = map.querySourceFeatures("homes", { filter: ["!", ["has", "point_count"]] });
    setVisible([...new Set(found.map((f) => String((f as unknown as { properties?: { slug?: string } }).properties?.slug)))].slice(0, 80));
  }, []);

  if (!TOKEN) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-stone p-10 text-center">
        <p className="display text-4xl">The map appears here.</p>
        <p className="max-w-sm text-olive">Add the Mapbox token to the site settings and this panel shows every residence, with clusters and nightly-rate pins.</p>
      </div>
    );
  }
  return (
    <Map ref={ref} mapboxAccessToken={TOKEN} mapStyle={STYLE} initialViewState={{ longitude: -90, latitude: 32.5, zoom: 4.2 }}
      style={{ width: "100%", height: "100%" }} attributionControl={false} reuseMaps
      onLoad={() => { fitted.current = key; fit(); }}
      onIdle={refresh}
      onMoveEnd={(e) => { if (!e.originalEvent) return; const b = e.target.getBounds(); if (b) onBounds?.({ west: b.getWest(), south: b.getSouth(), east: b.getEast(), north: b.getNorth() }); }}
      interactiveLayerIds={["clusters"]}
      onClick={(e) => {
        const f = e.features?.[0] as unknown as { geometry?: { type: string; coordinates: [number, number] } } | undefined;
        if (!f?.geometry || f.geometry.type !== "Point") return;
        ref.current?.easeTo({ center: f.geometry.coordinates, zoom: (ref.current.getZoom() ?? 6) + 2, duration: 900 });
      }}>
      <Source id="homes" type="geojson" data={data} cluster clusterRadius={46} clusterMaxZoom={11}>
        <Layer id="clusters" type="circle" filter={["has", "point_count"]}
          paint={{ "circle-color": "#1c1b18", "circle-radius": ["step", ["get", "point_count"], 18, 10, 23, 40, 29], "circle-stroke-width": 1.5, "circle-stroke-color": "#cdb07a" }} />
        <Layer id="cluster-count" type="symbol" filter={["has", "point_count"]}
          layout={{ "text-field": ["get", "point_count_abbreviated"], "text-size": 13, "text-font": ["DIN Pro Medium", "Arial Unicode MS Bold"] }} paint={{ "text-color": "#f4efe6" }} />
        <Layer id="points" type="circle" filter={["!", ["has", "point_count"]]} paint={{ "circle-radius": 1, "circle-opacity": 0 }} />
      </Source>
      {visible.map((slug) => {
        const h = bySlug[slug];
        if (!h) return null;
        const on = hovered === slug || open?.slug === slug;
        return (
          <Marker key={slug} longitude={h.lng!} latitude={h.lat!} anchor="bottom" style={{ zIndex: on ? 5 : 1 }}>
            <button type="button" aria-label={`${h.name}, ${h.place}`} onClick={(e) => { e.stopPropagation(); setOpen(h); }}
              className={`rounded-full px-3 py-1 text-[0.8rem] font-normal shadow-[0_8px_18px_-8px_rgb(18_18_16/0.7)] transition-all duration-300 ${on ? "scale-125 bg-brass text-ivory" : "bg-ivory text-ink ring-1 ring-brass/60 hover:bg-ink hover:text-ivory"}`}>
              {h.from != null ? money(h.from) : `${h.bedrooms} BR`}
            </button>
          </Marker>
        );
      })}
      {open && (
        <Popup longitude={open.lng!} latitude={open.lat!} anchor="bottom" offset={34} closeOnClick={false} onClose={() => setOpen(null)} maxWidth="260px">
          <Link href={`/stays/${open.slug}${query}`} className="block w-[240px] bg-ivory text-ink">
            <Photo src={open.photos[0]?.replace("/w_1200,", "/w_480,")} alt={open.name} className="aspect-[3/2] w-full" />
            <span className="block p-4">
              <span className="display block text-2xl leading-tight">{open.name}</span>
              <span className="mt-1 block text-sm text-olive">{specs(open)}</span>
              {open.from != null && <span className="mt-1 block text-sm">from {money(open.from)} a night</span>}
            </span>
          </Link>
        </Popup>
      )}
    </Map>
  );
}
