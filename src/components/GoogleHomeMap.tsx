"use client";

import { APIProvider, AdvancedMarker, Map } from "@vis.gl/react-google-maps";
import { GOOGLE_KEY, GOOGLE_MAP_ID } from "./GoogleMapView";
import { HouseIcon } from "./HouseIcon";

/** One residence on Google Maps. When only the area is known, it shows a soft ring rather than a pin on a rooftop. */
export default function GoogleHomeMap({ name, lat, lng, approximate }: { name: string; lat: number; lng: number; approximate: boolean }) {
  if (!GOOGLE_KEY) return null;
  return (
    <APIProvider apiKey={GOOGLE_KEY}>
      <Map mapId={GOOGLE_MAP_ID} defaultCenter={{ lat, lng }} defaultZoom={approximate ? 12 : 14} minZoom={8} gestureHandling="cooperative" disableDefaultUI zoomControl clickableIcons={false} tilt={0}
        restriction={{ latLngBounds: { west: lng - 1.2, east: lng + 1.2, south: lat - 1, north: lat + 1 }, strictBounds: false }} style={{ width: "100%", height: "100%" }}>
        <AdvancedMarker position={{ lat, lng }} title={approximate ? `${name}: approximate area` : name} anchorLeft="-50%" anchorTop={approximate ? "-50%" : "-100%"}>
          {approximate ? (
            <span className="flex h-32 w-32 items-center justify-center rounded-full bg-brass/25 ring-2 ring-brass">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-brass-light shadow-[0_8px_18px_-6px_rgb(18_18_16/0.8)] ring-2 ring-ivory"><HouseIcon className="h-5 w-5" /></span>
            </span>
          ) : (
            <span className="flex flex-col items-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-brass-light shadow-[0_8px_18px_-6px_rgb(18_18_16/0.8)] ring-2 ring-ivory"><HouseIcon className="h-6 w-6" /></span>
              <span className="-mt-1 h-3 w-3 rotate-45 bg-ink" />
            </span>
          )}
        </AdvancedMarker>
      </Map>
    </APIProvider>
  );
}
