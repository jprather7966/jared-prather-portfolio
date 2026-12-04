"use client";

import "leaflet/dist/leaflet.css";

import type { Location } from "@/lib/schemas";
import { isDarkTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Map as LeafletMap, TileLayer } from "leaflet";
import { MapPin, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Card } from "./ui/Card";

// CARTO basemaps (OpenStreetMap data): Positron for Latte, Dark Matter for
// the dark flavors. Needs a CARTO key; the credit line must stay visible.
const CARTO_KEY = process.env.NEXT_PUBLIC_CARTO_API_KEY;

const tileUrl = (dark: boolean) =>
  `https://{s}.basemaps.cartocdn.com/${dark ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png` +
  (CARTO_KEY ? `?key=${encodeURIComponent(CARTO_KEY)}` : "");

const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

/** Current time, ticking each second. null until mounted (avoids a hydration mismatch). */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}

export default function LocationCard({ location }: { location: Location }) {
  const { city, timeZone, latitude, longitude, zoom } = location;

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const tilesRef = useRef<TileLayer | null>(null);
  const [loaded, setLoaded] = useState(false);

  const { resolvedTheme } = useTheme();
  const dark = isDarkTheme(resolvedTheme);
  const darkRef = useRef(dark);

  // Leaflet touches `window`, so it is imported only in the browser.
  useEffect(() => {
    let cancelled = false;

    import("leaflet").then(({ default: L }) => {
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [latitude, longitude],
        zoom,
        zoomControl: false,
        scrollWheelZoom: false, // don't hijack page scrolling
        dragging: !L.Browser.mobile, // let touch users scroll past the map
      });
      map.attributionControl.setPrefix(false);

      const tiles = L.tileLayer(tileUrl(darkRef.current), {
        attribution: ATTRIBUTION,
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);
      tiles.once("load", () => setLoaded(true));

      mapRef.current = map;
      tilesRef.current = tiles;
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      tilesRef.current = null;
    };
  }, [latitude, longitude, zoom]);

  // Swap light/dark tiles when the flavor changes.
  useEffect(() => {
    darkRef.current = dark;
    tilesRef.current?.setUrl(tileUrl(dark));
  }, [dark]);

  const recenter = useCallback(() => {
    mapRef.current?.setView([latitude, longitude], zoom, { animate: true });
  }, [latitude, longitude, zoom]);

  const now = useNow();
  const timeFormat = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "short",
      }),
    [timeZone],
  );
  const hourFormat = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "numeric",
        hourCycle: "h23",
      }),
    [timeZone],
  );

  const hour = now
    ? Number(
        hourFormat.formatToParts(now).find((p) => p.type === "hour")?.value,
      )
    : null;
  const isDaytime = hour !== null && hour >= 6 && hour < 21;

  return (
    <Card className="p-4">
      <button
        type="button"
        onClick={recenter}
        className="mb-3 flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary"
      >
        <MapPin className="size-4 text-primary" />
        Currently based in
      </button>

      {/* `isolate` keeps Leaflet's z-indexed panes below the sticky header. */}
      <div className="relative isolate h-56 overflow-hidden rounded-lg bg-muted">
        <div
          ref={containerRef}
          role="region"
          aria-label={`Map of ${city}`}
          className="location-map size-full"
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 z-[1000] flex items-center justify-center bg-muted text-xs text-muted-foreground transition-opacity duration-500",
            loaded && "opacity-0",
          )}
        >
          Loading map…
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={recenter}
          className="whitespace-nowrap text-muted-foreground transition-colors hover:text-primary"
        >
          {city}
        </button>
        <span className="flex items-center gap-1.5 whitespace-nowrap font-mono text-primary">
          {now &&
            (isDaytime ? (
              <Sun
                aria-label="Daytime"
                className="size-3 text-[hsl(var(--ctp-yellow))]"
              />
            ) : (
              <Moon
                aria-label="Nighttime"
                className="size-3 text-[hsl(var(--ctp-blue))]"
              />
            ))}
          <time dateTime={now?.toISOString()}>
            {now ? timeFormat.format(now) : " "}
          </time>
        </span>
      </div>
    </Card>
  );
}
