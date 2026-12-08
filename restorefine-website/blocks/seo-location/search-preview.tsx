"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin, Search } from "lucide-react";
import { useStill } from "@/lib/use-still";

const PINS = [
  { letter: "A", x: "38%", y: "20%" },
  { letter: "B", x: "70%", y: "42%" },
  { letter: "C", x: "20%", y: "58%" },
];

const TABS = ["All", "Maps", "Images", "News"];

/**
 * Decorative results page for the hero: the query types itself in, then this page's own
 * listing (its real title and description) lands first, with the local map pack under it.
 * Hidden from assistive tech: the same title and description are the page's real metadata.
 * Server HTML and screenshot tools (Rich Results, Lighthouse) get the finished results page;
 * real visitors see it replay once the page has loaded.
 */
export function SearchPreview({ query, title, description, path }: { query: string; title: string; description: string; path: string }) {
  const still = useStill();
  const [typed, setTyped] = useState(query.length);

  useEffect(() => {
    if (still) {
      setTyped(query.length);
      return;
    }
    setTyped(0);
    let i = 0;
    let timer = setTimeout(function tick() {
      i += 1;
      setTyped(i);
      if (i < query.length) timer = setTimeout(tick, 55 + Math.random() * 60);
    }, 600);
    return () => clearTimeout(timer);
  }, [query, still]);

  const done = typed >= query.length;
  /** Fades and lifts a block in once the query is typed, `delay` ms after */
  const rise = (delay: number) => ({
    style: { transitionDelay: `${delay}ms` },
    className: done ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:transition-none" : "translate-y-2 opacity-0",
  });

  return (
    <div aria-hidden="true" className="select-none rounded-[1.75rem] bg-zinc-100 p-2 sm:rounded-[2rem] sm:p-3">
      <div className="rounded-[1.375rem] bg-white p-4 text-left text-zinc-950 sm:rounded-[1.625rem] sm:p-5">
        {/* Search bar */}
        <div className="flex items-center gap-3 rounded-full border border-zinc-200 px-5 py-3.5 shadow-[0_2px_10px_rgba(32,33,36,0.10)]">
          <Search className="h-[1.125rem] w-[1.125rem] shrink-0 text-zinc-400" strokeWidth={2} />
          <span className="min-w-0 flex-1 truncate text-base">
            {query.slice(0, typed)}
            <span className={`ml-px inline-block h-[1.1em] w-px translate-y-[0.15em] bg-zinc-950 ${done ? "animate-pulse" : ""}`} />
          </span>
        </div>

        {/* Result tabs */}
        <div className="mt-4 flex gap-5 border-b border-zinc-100 px-2 text-sm text-zinc-500">
          {TABS.map((t, i) => (
            <span key={t} className={`-mb-px pb-2.5 ${i === 0 ? "border-b-2 border-zinc-950 font-medium text-zinc-950" : ""}`}>
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <div style={rise(0).style} className={`${rise(0).className} rounded-2xl bg-red-50/70 p-4 ring-1 ring-inset ring-red-600/20 sm:p-5`}>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-950">
                <Image src="/restorefine-logowhite.svg" alt="" width={14} height={14} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-sm font-medium">RestoRefine</span>
                <span className="block truncate text-xs text-zinc-500">restorefine.co.uk › {path.replace(/^\//, "")}</span>
              </span>
            </div>
            <p className="mt-2.5 text-lg leading-snug text-[#1a0dab]">{title}</p>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-600">{description}</p>
          </div>

          {/* Local map pack: pins drop onto the map one after another, a listing for each */}
          <div style={rise(150).style} className={`${rise(150).className} overflow-hidden rounded-2xl border border-zinc-200`}>
            <div className="relative h-28 bg-zinc-100">
              <svg viewBox="0 0 300 144" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path d="M0 92 C 60 76, 110 116, 170 88 S 260 62, 300 72" fill="none" stroke="white" strokeWidth="8" />
                <path d="M92 0 L 120 144 M 212 0 L 196 144 M 0 34 L 300 44" fill="none" stroke="white" strokeWidth="4" />
                <path d="M238 104 h 50 v 32 h -50 z M 18 8 h 56 v 18 h -56 z" className="fill-zinc-200/80" />
              </svg>
              {PINS.map((pin, i) => (
                <span
                  key={pin.letter}
                  style={{ left: pin.x, top: pin.y, transitionDelay: `${600 + i * 220}ms` }}
                  className={`absolute -translate-x-1/2 ${done ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-500 ease-out-expo motion-reduce:transition-none" : "-translate-y-3 opacity-0"}`}
                >
                  <MapPin className={`h-7 w-7 drop-shadow-sm ${i === 0 ? "fill-red-600 text-white" : "fill-zinc-500 text-white"}`} strokeWidth={1.5} />
                </span>
              ))}
            </div>
            <ul className="divide-y divide-zinc-100">
              {PINS.map((pin, i) => (
                <li
                  key={pin.letter}
                  style={{ transitionDelay: `${700 + i * 220}ms` }}
                  className={`flex items-center gap-3 px-4 py-3 ${done ? "opacity-100 transition-opacity duration-500 motion-reduce:transition-none" : "opacity-0"}`}
                >
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.625rem] font-semibold text-white ${i === 0 ? "bg-red-600" : "bg-zinc-400"}`}>
                    {pin.letter}
                  </span>
                  <span className="flex-1 space-y-1.5">
                    <span className={`block h-2.5 rounded-full ${i === 0 ? "w-1/3 bg-zinc-300" : "w-2/5 bg-zinc-200"}`} />
                    <span className="block h-2 w-3/5 rounded-full bg-zinc-100" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
