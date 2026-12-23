import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryCta } from "@/blocks/enquiry-cta";
import { V2Shell } from "@/blocks/home-v2";
import { EnquireAction } from "@/blocks/home-v2/actions";
import { CountUp } from "@/blocks/home-v2/count-up";
import { DualTone } from "@/blocks/home-v2/dual-tone";
import { LocationFinder } from "@/blocks/locations/finder";
import { Footer } from "@/components/footer";
import { GoogleG } from "@/components/google-reviews";
import { homeContent } from "@/lib/homepageData";
import { countries, places } from "@/lib/location-groups";
import { UK_MAP } from "@/lib/uk-map";

const BASE_URL = "https://www.restorefine.co.uk";
const URL = `${BASE_URL}/locations`;
const TITLE = "Areas We Serve Across the UK | RestoRefine";
const DESCRIPTION =
  "Find RestoRefine's growth marketing and SEO services by location, from Glasgow, Edinburgh and Aberdeen to London, Manchester and Birmingham.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "CollectionPage", name: TITLE, description: DESCRIPTION, url: URL },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Areas we serve", item: URL },
      ],
    },
  ],
};

const { services } = homeContent;
const stats = [
  { figure: String(places.length), label: ["Locations", "covered"] },
  { figure: String(services.core.length + services.more.length), label: ["Services under", "one roof"] },
  { figure: "5.0", label: ["Google", "rating"], google: true },
  { figure: "2024", label: ["Founded", "in Glasgow"] },
];

/* The UK outline behind the pins. The viewBox matches VIEW in the finder; the rest of
 * the coastline spills past it, up behind the heading. */
const map = (
  <svg key="map" viewBox="-100 300 1000 490" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
    <path d={UK_MAP.ireland} className="fill-white/50" />
    <path d={UK_MAP.uk} className="fill-white stroke-zinc-300" strokeWidth={1} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    {/* Fades the north coast out where it runs behind the heading (zinc-100, the card's colour) */}
    <defs>
      <linearGradient id="map-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0.6" stopColor="#f4f4f5" />
        <stop offset="1" stopColor="#f4f4f5" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="-1000" y="-100" width="3000" height="430" fill="url(#map-fade)" />
  </svg>
);

export default function LocationsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <V2Shell>
        <section className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="relative isolate overflow-clip rounded-[1.75rem] bg-zinc-100 px-4 pb-4 pt-28 text-center sm:rounded-[2rem] sm:px-6 lg:px-0 lg:pb-10 lg:pt-40">
            <div className="relative z-10 lg:px-6">
              <Breadcrumbs items={[{ name: "Areas we serve", path: "/locations" }]} className="mb-8 justify-center" />
              <h1 className="v2-display mx-auto max-w-[19ch] text-[clamp(2.5rem,5vw,4.75rem)] text-zinc-950">
                Growth Marketing and SEO Services{" "}
                <span className="text-zinc-400">Across the UK</span>
              </h1>
              <p className="v2-lead mx-auto mt-6 max-w-[48ch] text-zinc-600 [text-wrap:balance]">
                We&apos;re based in Glasgow and work with businesses across Scotland and England. Pick your location to see how we can help.
              </p>
            </div>
            <div className="relative z-[2]">
              <LocationFinder places={places} countries={countries} map={map} />
            </div>
          </div>
        </section>

        <section aria-label="RestoRefine at a glance" className="v2-wrap">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-zinc-200 py-12 lg:grid-cols-4 lg:py-16">
            {stats.map((s) => (
              <li key={s.label.join(" ")} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4 lg:justify-center">
                <span className="v2-title-xl flex items-center gap-3 tabular-nums text-zinc-950">
                  {/* The year counts from 2000, as on the homepage */}
                  <CountUp value={s.figure} from={s.figure.length === 4 ? 2000 : 0} />
                  {s.google && <GoogleG className="h-6 w-6 shrink-0" />}
                </span>
                <span className="text-sm leading-snug text-zinc-500">
                  {s.label[0]} <br className="hidden sm:block" />
                  {s.label[1]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="v2-wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="v2-h2 max-w-[14ch] text-zinc-950">
                <DualTone text="Every Location, Every Service" tail="Every Service" />
              </h2>
              <p className="v2-body mt-7 max-w-[46ch] text-zinc-600">
                Go straight to the page for your city. Each one covers how we work with businesses there, the services available and answers to common questions.
              </p>
              <div className="mt-9">
                <EnquireAction label="Enquire Now" href="/enquire-now" />
              </div>
            </div>
          </div>
          <div className="grid gap-14 lg:col-span-7">
            {countries.map((country) => (
              <section key={country} id={country.toLowerCase()} aria-labelledby={`${country}-heading`} className="scroll-mt-28">
                <h3 id={`${country}-heading`} className="text-base font-medium text-red-600">
                  {country}
                </h3>
                <ul className="mt-4 border-b border-zinc-200">
                  {places
                    .filter((p) => p.country === country)
                    .map((p) => (
                      <li key={p.slug} className="flex flex-col gap-3 border-t border-zinc-200 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="v2-title-xl text-zinc-950">{p.slug === "scotland" ? "All of Scotland" : p.name}</h4>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { label: "Growth marketing", href: p.growthHref },
                            { label: "SEO services", href: p.seoHref },
                          ].map((s) => (
                            <Link
                              key={s.href}
                              href={s.href}
                              className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-950 no-underline transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                            >
                              {s.label}
                              <span className="sr-only"> in {p.name}</span>
                            </Link>
                          ))}
                        </div>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <EnquiryCta heading={homeContent.finalCta.heading} body={homeContent.finalCta.body} />
      </V2Shell>
      <Footer />
    </main>
  );
}
