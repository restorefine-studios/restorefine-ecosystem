"use client";

import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { pushGTMEvent } from "@/lib/gtm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/homepageData";
import { OPENING_HOURS_TEXT } from "@/lib/organization-schema";
import { ContactSplit } from "./contact-split";

const OFFICE_ADDRESS = "(Unit 54) 24 Fairley Street, Glasgow, G51 2SN, Scotland";
const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE_ADDRESS)}&output=embed`;
const MAPS_DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_ADDRESS)}`;

const detail = "group flex items-start gap-3 text-[0.9375rem] text-zinc-200 no-underline transition-colors hover:text-white";
const detailIcon = "mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-red-500";

export function ContactSection() {
  return (
    <section className="v2-wrap pb-24 pt-28 sm:pt-32 lg:pb-32">
      <ContactSplit
        heading="Let's Build Something Great"
        body="Whether you need a brand, a menu, a website, or all three, we'd love to hear about your project."
      >
        {/* How to reach us, under the copy in the dark panel */}
        <ul className="mt-10 space-y-4">
          <li>
            <a href="mailto:hello@restorefine.com" onClick={() => pushGTMEvent("email_click", { location: "contact" })} className={detail}>
              <Mail aria-hidden="true" className={detailIcon} strokeWidth={1.75} />
              hello@restorefine.com
            </a>
          </li>
          <li>
            <a href={PHONE_HREF} onClick={() => pushGTMEvent("phone_click", { location: "contact" })} className={detail}>
              <Phone aria-hidden="true" className={detailIcon} strokeWidth={1.75} />
              {PHONE_DISPLAY}
            </a>
          </li>
          <li className="flex items-start gap-3 text-[0.9375rem] text-zinc-200">
            <MapPin aria-hidden="true" className={detailIcon} strokeWidth={1.75} />
            <span>
              (Unit 54) 24 Fairley Street
              <br />
              Glasgow, G51 2SN, Scotland
            </span>
          </li>
          <li className="flex items-start gap-3 text-[0.9375rem] text-zinc-200">
            <Clock aria-hidden="true" className={detailIcon} strokeWidth={1.75} />
            {OPENING_HOURS_TEXT}
          </li>
        </ul>
      </ContactSplit>

      {/* Map: pins the office location */}
      <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-zinc-100 sm:aspect-[21/9] sm:rounded-[2rem]">
        <iframe
          src={MAPS_EMBED_SRC}
          title="RestoRefine office location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[15%]"
        />
        {/* Address card, floats over the map */}
        <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-start gap-3 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-sm sm:right-auto sm:max-w-xs">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-600">
            <MapPin aria-hidden="true" className="h-4 w-4 text-white" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-medium text-zinc-950">RestoRefine Studio</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              (Unit 54) 24 Fairley Street
              <br />
              Glasgow, G51 2SN, Scotland
            </p>
            <a
              href={MAPS_DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushGTMEvent("directions_click")}
              className="pointer-events-auto mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-600 transition-colors hover:text-red-500"
            >
              Get Directions <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
