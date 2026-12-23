"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import type { Place } from "@/lib/location-groups";

/* The part of the UK map (lib/uk-map units) the stage shows. Phones see only the
 * middle of it: the "world" is widened and shifted so the pins keep their positions. */
export const VIEW = { x: -100, y: 300, w: 1000, h: 490 };
/** Where the connector meets the docked card, in map units */
const DOCK = { left: 200, right: 600 };

const left = (x: number) => ((x - VIEW.x) / VIEW.w) * 100;
const top = (y: number) => ((y - VIEW.y) / VIEW.h) * 100;

function Field({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <label className="relative block flex-1 rounded-2xl px-5 py-2.5 text-left transition-colors focus-within:bg-zinc-100 hover:bg-zinc-50 sm:rounded-full">
      <span className="block text-xs text-zinc-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-base font-medium text-zinc-950 outline-none"
      >
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-5 h-4 w-4 text-zinc-500" />
    </label>
  );
}

/** The search bar and the map, sharing one selected place. `map` is the server-drawn UK outline. */
export function LocationFinder({ places, countries, map }: { places: Place[]; countries: string[]; map: ReactNode }) {
  const [country, setCountry] = useState("all");
  const [slug, setSlug] = useState<string>("glasgow");
  const [service, setService] = useState("growth");

  const inCountry = (p: Place) => country === "all" || p.country === country;
  const shown = places.filter(inCountry);
  const place = places.find((p) => p.slug === slug) ?? places[0];
  const serviceName = service === "seo" ? "SEO services" : "Growth marketing";

  const changeCountry = (next: string) => {
    setCountry(next);
    if (next !== "all" && place.country !== next) setSlug(places.find((p) => p.country === next)?.slug ?? slug);
  };

  return (
    <>
      <div className="relative z-20 mx-auto mt-9 flex w-full max-w-[46rem] flex-col gap-1 rounded-[1.75rem] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] sm:flex-row sm:items-center sm:rounded-full">
        <Field label="Country" value={country} onChange={changeCountry}>
          <option value="all">All</option>
          {countries.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Field>
        <Field label="Location" value={slug} onChange={setSlug}>
          {shown.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </Field>
        <Field label="Service" value={service} onChange={setService}>
          <option value="growth">Growth marketing</option>
          <option value="seo">SEO</option>
        </Field>
        <Link
          href={service === "seo" ? place.seoHref : place.growthHref}
          aria-label={`View ${serviceName} in ${place.name}`}
          className="group flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 text-base font-medium text-white no-underline transition-colors hover:bg-red-500 sm:h-14 sm:w-14"
        >
          <span className="sm:hidden">View page</span>
          <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="relative mt-6">
        <div className="relative aspect-[360/490] w-full lg:aspect-[1000/490]">
          {/* 1000/360 wide, shifted so map units 230 to 590 fill a phone */}
          <div className="absolute inset-y-0 left-[-91.67%] w-[277.78%] lg:left-0 lg:w-full">
            {map}
            <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
              <line
                x1={place.point.x}
                x2={DOCK[place.dock]}
                y1={place.point.y}
                y2={place.point.y}
                className="stroke-zinc-950"
                strokeWidth={1.25}
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {places.map((p) => {
              const active = p.slug === place.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  aria-pressed={active}
                  aria-label={`Show ${p.name}`}
                  onClick={() => {
                    if (!inCountry(p)) setCountry("all");
                    setSlug(p.slug);
                  }}
                  style={{ left: `${left(p.point.x)}%`, top: `${top(p.point.y)}%` }}
                  className={`group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none transition-opacity ${
                    active ? "z-10" : inCountry(p) ? "" : "opacity-30"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center rounded-full transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-red-600/40 ${
                      active ? "h-10 w-10 shrink-0 bg-zinc-950 shadow-lg" : "h-4 w-4 border-[3px] border-white bg-red-600 shadow-md group-hover:scale-125"
                    }`}
                  >
                    {active && <MapPin aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-white" strokeWidth={2} />}
                  </span>
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-medium text-zinc-700 group-hover:text-red-600 lg:text-sm ${
                      p.label === "left" ? "right-full" : "left-full"
                    } ${active ? "hidden" : ""}`}
                  >
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* The selected place: below the map on phones, docked beside it on desktop */}
        <div
          aria-live="polite"
          style={{ "--y": `${top(place.point.y)}%` } as CSSProperties}
          className={`relative z-10 mx-auto mt-3 w-full max-w-[22rem] pb-6 lg:mt-0 lg:absolute lg:top-[clamp(12rem,var(--y),calc(100%-11.5rem))] lg:w-[18rem] lg:-translate-y-1/2 lg:pb-0 ${
            place.dock === "left" ? "lg:right-[70%]" : "lg:left-[70%]"
          }`}
        >
          <div key={place.slug} className="rounded-[1.5rem] bg-white p-2.5 text-left shadow-[0_30px_70px_-24px_rgba(0,0,0,0.3)] duration-300 animate-in fade-in motion-reduce:animate-none">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.125rem] bg-zinc-200">
              <Image src="/restorefine-hero.webp" alt="" fill sizes="500px" className="origin-[100%_25%] scale-[1.4] object-cover" />
            </div>
            <div className="px-2.5 pb-1 pt-4">
              <p className="v2-h3 text-zinc-950">{place.name}</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-500">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-red-600" />
                {place.slug === "scotland" ? "Nationwide" : place.country}
              </p>
              <ul className="mt-3">
                {[
                  { label: "Growth marketing", href: place.growthHref },
                  { label: "SEO services", href: place.seoHref },
                ].map((s) => (
                  <li key={s.href} className="border-t border-zinc-200">
                    <Link href={s.href} className="group flex items-center justify-between py-3 text-[0.9375rem] font-medium text-zinc-950 !no-underline transition-colors hover:text-red-600">
                      <span>
                        {s.label}
                        <span className="sr-only"> in {place.name}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-red-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
