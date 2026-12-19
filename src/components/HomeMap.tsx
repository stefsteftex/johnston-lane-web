"use client";

import { HouseIcon } from "./HouseIcon";
import "mapbox-gl/dist/mapbox-gl.css";
import Map, { Marker, NavigationControl } from "react-map-gl/mapbox";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const STYLE = process.env.NEXT_PUBLIC_MAPBOX_STYLE || "mapbox://styles/mapbox/outdoors-v12";

/** One residence on the map. When only the area is known, it shows a soft ring rather than a pin on a rooftop. */
export default function HomeMap({ name, lat, lng, approximate }: { name: string; lat: number; lng: number; approximate: boolean }) {
  if (!TOKEN) return <div className="flex h-full items-center justify-center bg-stone p-10 text-center text-olive">The map appears here once the map service is switched on.</div>;
  return (
    <Map mapboxAccessToken={TOKEN} mapStyle={STYLE} initialViewState={{ longitude: lng, latitude: lat, zoom: approximate ? 11.5 : 13.5 }} style={{ width: "100%", height: "100%" }}
      attributionControl={false} dragRotate={false} pitchWithRotate={false} touchPitch={false} cooperativeGestures dragPan={{ maxSpeed: 0, deceleration: 100000 }}
      minZoom={8} maxBounds={[[lng - 1.2, lat - 1], [lng + 1.2, lat + 1]]}>
      <NavigationControl position="bottom-right" showCompass={false} />
      <Marker longitude={lng} latitude={lat} anchor={approximate ? "center" : "bottom"}>
        {approximate ? (
          <span role="img" aria-label={`${name}: approximate area`} className="flex h-32 w-32 items-center justify-center rounded-full bg-brass/25 ring-2 ring-brass">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-brass-light shadow-[0_8px_18px_-6px_rgb(18_18_16/0.8)] ring-2 ring-ivory"><HouseIcon className="h-5 w-5" /></span>
          </span>
        ) : (
          <span role="img" aria-label={name} className="flex flex-col items-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-brass-light shadow-[0_8px_18px_-6px_rgb(18_18_16/0.8)] ring-2 ring-ivory"><HouseIcon className="h-6 w-6" /></span>
            <span className="-mt-1 h-3 w-3 rotate-45 bg-ink" />
          </span>
        )}
      </Marker>
    </Map>
  );
}
