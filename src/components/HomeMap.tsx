"use client";

import "mapbox-gl/dist/mapbox-gl.css";
import Map, { Marker, NavigationControl } from "react-map-gl/mapbox";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const STYLE = process.env.NEXT_PUBLIC_MAPBOX_STYLE || "mapbox://styles/mapbox/light-v11";

/** One residence on the map. When only the area is known, it shows a soft ring rather than a pin on a rooftop. */
export default function HomeMap({ name, lat, lng, approximate }: { name: string; lat: number; lng: number; approximate: boolean }) {
  if (!TOKEN) return <div className="flex h-full items-center justify-center bg-stone p-10 text-center text-olive">The map appears here once the map service is switched on.</div>;
  return (
    <Map mapboxAccessToken={TOKEN} mapStyle={STYLE} initialViewState={{ longitude: lng, latitude: lat, zoom: approximate ? 11.5 : 13.5 }} style={{ width: "100%", height: "100%" }}
      attributionControl={false} dragRotate={false} pitchWithRotate={false} touchPitch={false} cooperativeGestures dragPan={{ maxSpeed: 0, deceleration: 100000 }}
      minZoom={8} maxBounds={[[lng - 1.2, lat - 1], [lng + 1.2, lat + 1]]}>
      <NavigationControl position="bottom-right" showCompass={false} />
      <Marker longitude={lng} latitude={lat} anchor={approximate ? "center" : "bottom"}>
        {approximate
          ? <span role="img" aria-label={`${name}: approximate area`} className="block h-28 w-28 rounded-full bg-brass/25 ring-2 ring-brass" />
          : <span role="img" aria-label={name} className="block rounded-full bg-ink px-4 py-1.5 text-[0.85rem] text-ivory shadow-[0_8px_18px_-8px_rgb(18_18_16/0.7)] ring-1 ring-brass-light">{name}</span>}
      </Marker>
    </Map>
  );
}
