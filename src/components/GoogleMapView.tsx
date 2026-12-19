"use client";

import { APIProvider, AdvancedMarker, InfoWindow, Map, useMap } from "@vis.gl/react-google-maps";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Supercluster from "supercluster";
import type { Home } from "@/data/homes";
import { money, specs } from "@/lib/format";
import { HouseIcon } from "./HouseIcon";
import { Photo } from "./Photo";
import type { Bounds } from "./MapView";

export const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
// Custom pins need a Map ID from the Google Cloud console; Google's demo ID works until one is set.
export const GOOGLE_MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAP_ID || "DEMO_MAP_ID";

type Props = { homes: Home[]; hovered: string | null; query: string; onBounds?: (b: Bounds) => void; fitAll?: boolean };
type Box = { west: number; south: number; east: number; north: number };
const boxOf = (list: Home[]): Box => ({ west: Math.min(...list.map((h) => h.lng!)), east: Math.max(...list.map((h) => h.lng!)), south: Math.min(...list.map((h) => h.lat!)), north: Math.max(...list.map((h) => h.lat!)) });

function Pins({ homes, hovered, query, onBounds, fitAll = false }: Props) {
  const map = useMap();
  const [view, setView] = useState<{ box: Box; zoom: number } | null>(null);
  const [open, setOpen] = useState<Home | null>(null);
  const [wide, setWide] = useState(false);
  const placed = useMemo(() => homes.filter((h) => Number.isFinite(h.lat) && Number.isFinite(h.lng)), [homes]);
  const bySlug = useMemo(() => Object.fromEntries(placed.map((h) => [h.slug, h])), [placed]);
  const index = useMemo(() => {
    const sc = new Supercluster<{ slug: string }>({ radius: 110, maxZoom: 11 });
    sc.load(placed.map((h) => ({ type: "Feature" as const, properties: { slug: h.slug }, geometry: { type: "Point" as const, coordinates: [h.lng!, h.lat!] } })));
    return sc;
  }, [placed]);

  // Opens on the place with the most homes instead of the whole country; "All destinations" zooms out to everything.
  const fit = useCallback((everything = fitAll) => {
    if (!map || !placed.length) return;
    let list = placed;
    if (!everything) {
      const mid = (v: number[]) => [...v].sort((x, y) => x - y)[Math.floor(v.length / 2)]!;
      const lng = mid(placed.map((h) => h.lng!)), lat = mid(placed.map((h) => h.lat!));
      const near = placed.filter((h) => Math.abs(h.lng! - lng) < 0.9 && Math.abs(h.lat! - lat) < 0.9);
      if (near.length) list = near;
    }
    setWide(everything || list.length === placed.length);
    map.fitBounds(boxOf(list), 60);
    // One home, or homes on the same spot, would otherwise zoom right down to the rooftop.
    const once = map.addListener("idle", () => { once.remove(); if ((map.getZoom() ?? 0) > 13) map.setZoom(13); });
  }, [map, placed, fitAll]);
  const key = placed.map((h) => h.slug).join("|");
  const fitted = useRef("");
  useEffect(() => { if (map && fitted.current !== key) { fitted.current = key; fit(); } }, [map, key, fit]);

  // The map cannot be dragged away from where the homes are.
  useEffect(() => {
    if (!map || !placed.length) return;
    const b = boxOf(placed);
    map.setOptions({ restriction: { latLngBounds: { west: b.west - 2.5, east: b.east + 2.5, south: b.south - 2, north: b.north + 2 }, strictBounds: false } });
  }, [map, placed]);

  // Keeps the pins in step with what is on screen, and tells the list when a person (not the page) moved the map.
  const moved = useRef(false);
  useEffect(() => {
    if (!map) return;
    const read = () => {
      const b = map.getBounds()?.toJSON();
      if (!b) return;
      setView({ box: b, zoom: Math.floor(map.getZoom() ?? 6) });
      if (moved.current) { moved.current = false; onBounds?.(b); }
    };
    const idle = map.addListener("idle", read);
    const drag = map.addListener("dragend", () => { moved.current = true; });
    read();
    return () => { idle.remove(); drag.remove(); };
  }, [map, onBounds]);

  const shown = useMemo(() => (view ? index.getClusters([view.box.west, view.box.south, view.box.east, view.box.north], view.zoom) : []), [index, view]);
  return (
    <>
      {shown.map((f) => {
        const [lng, lat] = f.geometry.coordinates as [number, number];
        const props = f.properties as { cluster?: boolean; cluster_id?: number; point_count?: number; slug?: string };
        if (props.cluster) {
          return (
            <AdvancedMarker key={`c${props.cluster_id}`} position={{ lat, lng }} onClick={() => { map?.panTo({ lat, lng }); map?.setZoom(Math.min(14, index.getClusterExpansionZoom(props.cluster_id!))); }}>
              <span className={`flex items-center justify-center rounded-full bg-ink text-[0.85rem] text-ivory ring-2 ring-brass-light shadow-[0_8px_18px_-8px_rgb(18_18_16/0.7)] ${(props.point_count ?? 0) >= 20 ? "h-12 w-12" : "h-10 w-10"}`}>{props.point_count}</span>
            </AdvancedMarker>
          );
        }
        const h = bySlug[props.slug ?? ""];
        if (!h) return null;
        const on = hovered === h.slug || open?.slug === h.slug;
        return (
          <AdvancedMarker key={h.slug} position={{ lat, lng }} zIndex={on ? 5 : 1} title={`${h.name}, ${h.place}`} onClick={() => setOpen(h)}>
            <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8rem] shadow-[0_8px_18px_-8px_rgb(18_18_16/0.7)] transition-all duration-300 ${on ? "scale-125 bg-brass text-ivory" : "bg-ink text-ivory ring-1 ring-brass-light hover:bg-brass"}`}>
              <HouseIcon className="h-3.5 w-3.5 shrink-0" />{h.from != null ? money(h.from) : `${h.bedrooms} BR`}
            </span>
          </AdvancedMarker>
        );
      })}
      {open && (
        <InfoWindow position={{ lat: open.lat!, lng: open.lng! }} pixelOffset={[0, -30]} onCloseClick={() => setOpen(null)} maxWidth={260} headerDisabled={false}>
          <Link href={`/stays/${open.slug}${query}`} className="block w-[230px] bg-ivory text-ink">
            <Photo src={open.photos[0]?.replace("/w_1200,", "/w_480,")} alt={open.name} className="aspect-[3/2] w-full" />
            <span className="block p-3">
              <span className="display block text-2xl leading-tight">{open.name}</span>
              <span className="mt-1 block text-sm text-olive">{specs(open)}</span>
              {open.from != null && <span className="mt-1 block text-sm">from {money(open.from)} a night</span>}
            </span>
          </Link>
        </InfoWindow>
      )}
      {!wide && <button type="button" onClick={() => fit(true)} className="absolute bottom-6 left-3 bg-ivory px-4 py-2 text-[0.85rem] shadow-[0_8px_18px_-8px_rgb(18_18_16/0.7)] ring-1 ring-brass/60 hover:bg-ink hover:text-ivory">All destinations</button>}
    </>
  );
}

/** The same split-view map as MapView, drawn by Google Maps. */
export default function GoogleMapView(props: Props) {
  if (!GOOGLE_KEY) return null;
  return (
    <APIProvider apiKey={GOOGLE_KEY}>
      {/* Steady handling: no tilt or rotation, and scrolling the page does not zoom the map (Ctrl or Command plus scroll does). */}
      <Map mapId={GOOGLE_MAP_ID} defaultCenter={{ lat: 29.4, lng: -94.7 }} defaultZoom={9} minZoom={4} gestureHandling="cooperative" disableDefaultUI zoomControl clickableIcons={false}
        tilt={0} rotateControl={false} style={{ width: "100%", height: "100%" }} reuseMaps>
        <Pins {...props} />
      </Map>
    </APIProvider>
  );
}
