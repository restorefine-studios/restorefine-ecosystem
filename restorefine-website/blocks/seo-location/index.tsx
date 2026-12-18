import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Bot,
  ChartColumn,
  ChevronRight,
  Compass,
  Eye,
  FileText,
  Gauge,
  LayoutGrid,
  Link2,
  Map as MapIcon,
  MapPin,
  MapPinned,
  Megaphone,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  Network,
  PenLine,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Sprout,
  TrendingUp,
  TriangleAlert,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { getClientReviews } from "@/blocks/home/get-client-reviews";
import { FaqAccordion } from "@/blocks/home/faq-accordion";
import { ResourcesTabs } from "@/blocks/home/resources-tabs";
import { INDUSTRY_IMAGES, Logos, Reviews, V2Shell, getLatestPosts } from "@/blocks/home-v2";
import { EnquireAction, WhatsAppAction } from "@/blocks/home-v2/actions";
import { DualTone } from "@/blocks/home-v2/dual-tone";
import { PhotoCard, PhotoRail, PhotoRailItem } from "@/blocks/home-v2/photo-card";
import { ProcessSteps } from "@/blocks/home-v2/process-steps";
import { ServicesShowcase, type ShowcaseItem } from "@/blocks/home-v2/services-showcase";
import { KnowAboutGlobe } from "@/blocks/location-v2";
import { Footer } from "@/components/footer";
import { homeContent, type PageContent } from "@/lib/homepageData";
import { aberdeenExtras } from "@/lib/locations/aberdeen";
import { birminghamExtras } from "@/lib/locations/birmingham";
import { cambridgeExtras } from "@/lib/locations/cambridge";
import { dundeeExtras } from "@/lib/locations/dundee";
import { londonExtras, type LocationExtras } from "@/lib/locations/london";
import { manchesterExtras } from "@/lib/locations/manchester";
import { newcastleExtras } from "@/lib/locations/newcastle";
import { oxfordExtras } from "@/lib/locations/oxford";
import { scotlandExtras } from "@/lib/locations/scotland";
import { SEO_LOCATIONS, type Cta, type Section, type SeoCity, type SeoLocation } from "@/lib/seo-locations";
import { SearchPreview } from "./search-preview";
import { EnquiryCta } from "@/blocks/enquiry-cta";

const BASE_URL = "https://www.restorefine.co.uk";

/* Map pins for the places that have a "Know About" or "Search Landscape" section, from their growth pages */
const MAP_PLACES: Partial<Record<SeoCity, LocationExtras["knowAbout"]>> = {
  aberdeen: aberdeenExtras.knowAbout,
  birmingham: birminghamExtras.knowAbout,
  cambridge: cambridgeExtras.knowAbout,
  dundee: dundeeExtras.knowAbout,
  london: londonExtras.knowAbout,
  manchester: manchesterExtras.knowAbout,
  newcastle: newcastleExtras.knowAbout,
  oxford: oxfordExtras.knowAbout,
  scotland: scotlandExtras.knowAbout,
};

/* An icon per SEO service, picked from its name */
const SERVICE_ICONS: [RegExp, LucideIcon][] = [
  [/local/i, MapPin],
  [/technical/i, Gauge],
  [/on-page/i, FileText],
  [/topical/i, Network],
  [/content/i, PenLine],
  [/off-page|link/i, Link2],
  [/ai\b|ai search/i, Bot],
  [/strategy/i, Compass],
];
const iconFor = (title: string) => SERVICE_ICONS.find(([re]) => re.test(title))?.[1] ?? BadgeCheck;

/* An icon per benefit, picked from its wording; the first match wins, so the specific ones come first */
const BENEFIT_ICONS: [RegExp, LucideIcon][] = [
  [/ai search/i, Sparkles],
  [/google maps|local business discovery/i, MapPinned],
  [/service areas|coverage/i, MapIcon],
  [/paid advertising/i, Megaphone],
  [/cost/i, PiggyBank],
  [/compet/i, Trophy],
  [/credib|trust|confidence/i, ShieldCheck],
  [/measur|investment|performance/i, ChartColumn],
  [/website experience/i, MonitorSmartphone],
  [/conversion/i, MousePointerClick],
  [/enquir|leads/i, MessageSquareText],
  [/traffic|visits/i, TrendingUp],
  [/long-term|longer-term|sustainable/i, Sprout],
  [/individual services|discovery of business services/i, LayoutGrid],
  [/local/i, MapPin],
  [/visibility/i, Eye],
];
const benefitIcon = (title: string) => BENEFIT_ICONS.find(([re]) => re.test(title))?.[1] ?? BadgeCheck;

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Shared bits ---------- */

/** The buttons the brief places at this spot */
function Actions({ ctas, dark = false, className = "" }: { ctas: Cta[]; dark?: boolean; className?: string }) {
  if (ctas.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {ctas.map((c, i) =>
        c.kind === "whatsapp" ? (
          <WhatsAppAction key={c.label} label={c.label} href={c.href} tone={dark ? "white" : "outline"} />
        ) : (
          <EnquireAction key={c.label} label={c.label} href={c.href} tone={i === 0 ? "red" : dark ? "outlineLight" : "outline"} />
        ),
      )}
    </div>
  );
}

/** Section title (h2) with its intro, in the homepage's heading grid */
function Head({ s, dark = false, className = "" }: { s: Section; dark?: boolean; className?: string }) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <h2 className={`v2-h2 max-w-[20ch] lg:col-span-8 ${dark ? "" : "text-zinc-950"}`}>
        <DualTone text={s.heading} dark={dark} />
      </h2>
      {s.body.map((p) => (
        <p key={p} className={`v2-body lg:col-span-12 ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
          {p}
        </p>
      ))}
    </div>
  );
}

const Paras = ({ text, className }: { text: string[]; className: string }) => (
  <>
    {text.map((p) => (
      <p key={p} className={className}>
        {p}
      </p>
    ))}
  </>
);

/* ---------- Hero ---------- */

/* Light, copy on the left and a results page on the right, rather than the homepage's photo card.
 * Its height follows its content (nothing sized to the screen), so tall render windows
 * (Google's Rich Results / URL Inspection screenshots) show it at its natural size. */
function Hero({ loc, services }: { loc: SeoLocation; services?: Section }) {
  const cityAt = loc.h1.lastIndexOf(loc.city);
  return (
    <section className="v2-wrap pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="flex">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
              <li>
                <Link href="/" className="no-underline transition-colors hover:text-zinc-950">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-zinc-950">
                SEO {loc.city}
              </li>
            </ol>
          </nav>

          <h1 className="v2-display mt-8 max-w-[14ch] text-[clamp(2.75rem,5.6vw,5.5rem)] text-zinc-950">
            {cityAt > 0 ? (
              <>
                {loc.h1.slice(0, cityAt).trimEnd()} <span className="text-zinc-400">{loc.h1.slice(cityAt)}</span>
              </>
            ) : (
              loc.h1
            )}
          </h1>
          <p className="v2-lead mt-8 max-w-[60ch] text-zinc-700">{loc.intro[0]}</p>
          <Paras text={loc.intro.slice(1)} className="v2-body mt-4 max-w-[60ch] text-zinc-500" />
          <Actions ctas={loc.introCtas} className="mt-9" />
        </div>
        <div className="mx-auto w-full max-w-[32rem] lg:col-span-5 lg:mr-0">
          <SearchPreview query={`seo services ${loc.city.toLowerCase()}`} title={loc.title} description={loc.description} path={loc.path} />
        </div>
      </div>

      {/* The services, each a jump to the section below */}
      {services && services.items.length > 0 && (
        <ul aria-label="Our SEO services" className="mt-14 flex flex-wrap gap-2 border-t border-zinc-200 pt-6">
          {services.items.map((item) => {
            const Icon = iconFor(item.title);
            return (
              <li key={item.title}>
                <a
                  href={`#${services.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2 text-sm text-zinc-700 no-underline transition-colors hover:border-zinc-950 hover:text-zinc-950"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-red-600" strokeWidth={1.75} />
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/* ---------- Services: the homepage's featured showcase ---------- */

/* Existing site photos, matched to each SEO service by name */
const SERVICE_PHOTOS: [RegExp, { src: string; alt: string }][] = [
  [/local/i, { src: "/restorefine-growth-marketing-desk.webp", alt: "A laptop showing a performance chart on a desk by a window overlooking Glasgow tenements" }],
  [/technical/i, { src: "/services/seo.webp", alt: "A laptop glowing with a search interface in a dark studio" }],
  [/on-page/i, { src: "/restorefine-natural-marketing-workspace.webp", alt: "A laptop showing a web page beside printed reports and a notebook" }],
  [/topical|content/i, { src: "/restorefine-growth-marketing-studio.webp", alt: "Three people planning content around printed layouts and a laptop" }],
  [/off-page|link/i, { src: "/restorefine-growth-marketing-team.webp", alt: "A team meeting around a table in a bright office with arched windows" }],
  [/ai\b|ai search/i, { src: "/services/paid-ads-growth.webp", alt: "A monitor and phone showing a rising green performance chart in a dark studio" }],
  [/strategy/i, { src: "/restorefine-growth-marketing-workspace.webp", alt: "A laptop, sketches and red notebooks laid out for planning on a studio desk" }],
];
const photoFor = (title: string) => SERVICE_PHOTOS.find(([re]) => re.test(title))?.[1] ?? SERVICE_PHOTOS[1][1];

function Services({ s }: { s: Section }) {
  const items: ShowcaseItem[] = s.items.map((item) => ({
    id: slug(item.title),
    title: item.title,
    description: item.body.join(" "),
    items: [],
    details: item.points.map((p) => ({ title: p.title, body: p.body.join(" ") })),
    image: photoFor(item.title),
  }));
  return (
    <section id={s.id} className="mt-3 scroll-mt-24 px-2 sm:px-3">
      <div data-nav-dark className="rounded-[1.75rem] bg-zinc-950 py-20 text-white sm:rounded-[2rem] lg:py-28">
        <div className="v2-wrap">
          <Head s={s} dark />
          <div className="mb-12 mt-16">
            <ServicesShowcase items={items} />
          </div>
          <Actions ctas={s.ctas} dark />
        </div>
      </div>
    </section>
  );
}

/* ---------- Challenges: a grid of cards, the warning beside each title ---------- */

function Challenges({ s }: { s: Section }) {
  return (
    <section id={s.id} className="v2-wrap scroll-mt-24 py-24 lg:py-32">
      <Head s={s} />
      <ul className="mt-14 grid gap-3 md:grid-cols-2">
        {s.items.map((item, i) => (
          <li
            key={item.title}
            className={`rounded-[1.5rem] border border-zinc-200 p-7 transition-colors duration-300 hover:border-zinc-950 sm:p-8 ${i === s.items.length - 1 && s.items.length % 2 ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50">
                <TriangleAlert aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-red-600" strokeWidth={1.75} />
              </span>
              <h3 className="v2-h3 pt-1 text-zinc-950">{item.title}</h3>
            </div>
            <Paras text={item.body} className="v2-small mt-5 max-w-[62ch] text-zinc-600" />
          </li>
        ))}
      </ul>
      <Actions ctas={s.ctas} className="mt-12" />
    </section>
  );
}

/* ---------- Benefits: a bento of outcomes ---------- */

function Benefits({ s }: { s: Section }) {
  const n = s.items.length;
  // Wide tiles fill the last row of the three-column grid
  const extra = (3 - (n % 3)) % 3;
  return (
    <section id={s.id} className="scroll-mt-24 px-2 sm:px-3">
      <div className="rounded-[1.75rem] bg-zinc-100 py-20 sm:rounded-[2rem] lg:py-28">
        <div className="v2-wrap">
          <Head s={s} />
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map((item, i) => {
              const featured = i === 0;
              const wide = (i === 0 && extra >= 1) || (i === n - 1 && extra >= 2);
              const Icon = benefitIcon(item.title);
              return (
                <li
                  key={item.title}
                  className={`flex flex-col rounded-[1.5rem] p-7 sm:p-8 ${wide ? "lg:col-span-2" : ""} ${featured ? "bg-zinc-950 text-white sm:col-span-2 lg:col-span-2" : "bg-white"}`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full ${featured ? "bg-red-600" : "bg-red-50"}`}>
                    <Icon aria-hidden="true" className={`h-5 w-5 ${featured ? "text-white" : "text-red-600"}`} strokeWidth={1.75} />
                  </span>
                  <h3 className={`mt-8 ${featured ? "v2-title-xl" : "v2-h3 text-zinc-950"}`}>{item.title}</h3>
                  <Paras text={item.body} className={`v2-small mt-3 ${featured ? "max-w-[60ch] text-zinc-400" : "text-zinc-600"}`} />
                </li>
              );
            })}
          </ul>
          <Actions ctas={s.ctas} className="mt-12" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Process: the RESTO steps, as on the homepage ---------- */

function Process({ s }: { s: Section }) {
  const steps = s.items.map((item, i) => ({ number: pad(i + 1), title: item.title, description: item.body.join(" ") }));
  return (
    <section id={s.id} className="v2-wrap scroll-mt-24 pb-12 pt-24 lg:pb-16 lg:pt-32">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="v2-h2 max-w-[20ch] text-zinc-950 lg:col-span-8">
          <DualTone text={s.heading} />
        </h2>
        {s.body.map((p) => {
          const parts = p.split("RESTO");
          return (
            <p key={p} className="v2-body text-zinc-600 lg:col-span-12">
              {parts.length === 2 ? (
                <>
                  {parts[0]}
                  <span className="font-semibold tracking-[0.02em] text-red-600">RESTO</span>
                  {parts[1]}
                </>
              ) : (
                p
              )}
            </p>
          );
        })}
      </div>
      <ProcessSteps steps={steps} />
      <Actions ctas={s.ctas} className="mt-14" />
    </section>
  );
}

/* ---------- Why choose: sticky statement beside numbered reasons ---------- */

function WhyChoose({ s }: { s: Section }) {
  return (
    <section id={s.id} className="v2-wrap scroll-mt-24 py-24 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="v2-h2 text-zinc-950">
              <DualTone text={s.heading} />
            </h2>
            <Paras text={s.body} className="v2-body mt-7 text-zinc-600" />
            <Actions ctas={s.ctas} className="mt-9" />
          </div>
        </div>
        <ol className="lg:col-span-7">
          {s.items.map((item, i) => (
            <li key={item.title} className="v2-dash grid gap-3 py-8 text-zinc-300 first:pt-0 first:[border-top:0] sm:grid-cols-[4rem_1fr]">
              <span className="v2-title-xl tabular-nums text-red-600">{pad(i + 1)}</span>
              <div>
                <h3 className="v2-h3 text-zinc-950">{item.title}</h3>
                <Paras text={item.body} className="v2-small mt-3 max-w-[60ch] text-zinc-600" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Industries: photo rail, as on the homepage ---------- */

function Industries({ s }: { s: Section }) {
  return (
    <section id={s.id} className="scroll-mt-24 py-24 lg:py-32">
      <Head s={s} className="v2-wrap" />
      <div className="mt-14">
        <PhotoRail label={s.heading}>
          {s.items.map((item, i) => (
            <PhotoRailItem key={item.title}>
              <PhotoCard
                src={INDUSTRY_IMAGES[i % INDUSTRY_IMAGES.length].src}
                alt={INDUSTRY_IMAGES[i % INDUSTRY_IMAGES.length].alt}
                title={item.title}
                titleAs="h3"
                description={item.body.join(" ")}
              />
            </PhotoRailItem>
          ))}
        </PhotoRail>
      </div>
      <Actions ctas={s.ctas} className="v2-wrap mt-12" />
    </section>
  );
}

/* ---------- Growth stages: a meter that fills stage by stage ---------- */

function Stages({ s }: { s: Section }) {
  const total = s.items.length;
  return (
    <section id={s.id} className="scroll-mt-24 px-2 sm:px-3">
      <div data-nav-dark className="rounded-[1.75rem] bg-zinc-950 py-20 text-white sm:rounded-[2rem] lg:py-28">
        <div className="v2-wrap">
          <Head s={s} dark />
          <ol className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-3">
            {s.items.map((item, i) => (
              <li key={item.title}>
                <div aria-hidden="true" className="flex gap-1.5">
                  {Array.from({ length: total }, (_, k) => (
                    <span key={k} className={`h-1.5 flex-1 rounded-full ${k <= i ? "bg-red-600" : "bg-white/10"}`} />
                  ))}
                </div>
                <h3 className="v2-title-xl mt-8">{item.title}</h3>
                <Paras text={item.body} className="v2-body mt-4 max-w-[46ch] text-zinc-400" />
              </li>
            ))}
          </ol>
          <Actions ctas={s.ctas} dark className="mt-12" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Know about: the city on the homepage globe ---------- */

/** Items under the map (Scotland's kinds of market), each an h3; its points are place names */
function KnowItems({ items }: { items: Section["items"] }) {
  return (
    <ul className="v2-wrap grid gap-x-8 gap-y-12 pb-24 sm:grid-cols-2 lg:pb-32">
      {items.map((item, i) => (
        <li key={item.title} className={`v2-dash pt-6 text-zinc-300 ${i === items.length - 1 && items.length % 2 ? "sm:col-span-2" : ""}`}>
          <h3 className="v2-h3 text-zinc-950">{item.title}</h3>
          <Paras text={item.body} className="v2-small mt-3 max-w-[62ch] text-zinc-600" />
          {item.points.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.points.map((p) => (
                <li key={p.title} className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2 text-sm text-zinc-700">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-red-600" strokeWidth={1.75} />
                  {p.title}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

function KnowAbout({ s, city }: { s: Section; city: SeoCity }) {
  const map = MAP_PLACES[city];
  if (map)
    return (
      <>
        <KnowAboutGlobe knowAbout={{ ...map, heading: s.heading, body: s.body.join(" ") }} />
        {s.items.length > 0 && <KnowItems items={s.items} />}
      </>
    );
  return (
    <section id={s.id} className="v2-wrap scroll-mt-24 py-24 lg:py-32">
      <h2 className="v2-h2 max-w-[20ch] text-zinc-950">
        <DualTone text={s.heading} />
      </h2>
      <Paras text={s.body} className="v2-statement mt-10 max-w-[40ch] text-zinc-950" />
    </section>
  );
}

/* ---------- FAQs (with schema) and resources ---------- */

function FaqSchema({ s }: { s: Section }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

const faqItems = (s: Section) => s.faqs.map((f) => ({ question: f.question, answer: f.answer })) as unknown as PageContent["faqs"]["items"];

/** "Frequently Asked Questions": heading pinned beside the accordion, like the homepage */
function Faq({ s }: { s: Section }) {
  return (
    <section id={s.id} className="v2-wrap v2-reuse grid scroll-mt-28 gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
      <FaqSchema s={s} />
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <h2 className="v2-h2 text-zinc-950">
            <DualTone text={s.heading} />
          </h2>
          <Actions ctas={s.ctas} className="mt-9" />
        </div>
      </div>
      <div className="lg:col-span-8">
        <FaqAccordion items={faqItems(s)} />
      </div>
    </section>
  );
}

/** "SEO Resources": the FAQs when the brief puts them here, then blogs and case studies */
async function Resources({ s }: { s: Section }) {
  const posts = await getLatestPosts(4);
  const resources = { ...homeContent.resources, heading: s.heading };
  return (
    <section id={s.id} className="v2-wrap v2-reuse scroll-mt-24 py-24 lg:py-32">
      {s.faqs.length > 0 && <FaqSchema s={s} />}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="v2-h2 text-zinc-950 lg:col-span-8">
          <DualTone text={s.heading} tail="Resources" />
        </h2>
        <p className="v2-body text-zinc-600 lg:col-span-12">{s.body[0] ?? homeContent.resources.body}</p>
      </div>
      {s.faqs.length > 0 && (
        <div className="mt-14">
          <FaqAccordion items={faqItems(s)} />
        </div>
      )}
      <ResourcesTabs posts={posts} resources={resources} caseStudies={homeContent.clientSpotlight} />
      <Actions ctas={s.ctas} className="mt-12" />
    </section>
  );
}

/* ---------- Closing enquiry card ---------- */

function Start({ heading, body, asH2 }: { heading: string; body: string[]; asH2: boolean }) {
  return <EnquiryCta heading={heading} body={body.length ? body : homeContent.finalCta.body} headingAs={asH2 ? "h2" : "p"} />;
}

/* Plain section for any heading the layouts above don't cover */
function Other({ s }: { s: Section }) {
  return (
    <section id={s.id} className="v2-wrap scroll-mt-24 py-24 lg:py-32">
      <Head s={s} />
      {s.items.length > 0 && (
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item) => (
            <li key={item.title} className="v2-dash pt-6 text-zinc-300">
              <h3 className="v2-h3 text-zinc-950">{item.title}</h3>
              <Paras text={item.body} className="v2-small mt-3 text-zinc-600" />
            </li>
          ))}
        </ul>
      )}
      <Actions ctas={s.ctas} className="mt-12" />
    </section>
  );
}

/* ---------- Page ---------- */

export function seoLocationMetadata(city: SeoCity): Metadata {
  const loc = SEO_LOCATIONS[city];
  return {
    title: { absolute: loc.title },
    description: loc.description,
    alternates: { canonical: loc.canonical },
    openGraph: { title: loc.title, description: loc.description, url: loc.canonical },
    twitter: { title: loc.title, description: loc.description },
  };
}

function pageSchema(loc: SeoLocation) {
  const services = loc.sections.find((s) => s.kind === "services");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: loc.h1,
        serviceType: "Search engine optimisation",
        description: loc.description,
        url: loc.canonical,
        provider: { "@type": "Organization", name: "RestoRefine", url: BASE_URL },
        areaServed: { "@type": loc.slug === "scotland" ? "Country" : "City", name: loc.city },
        ...(services && {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: services.heading,
            itemListElement: services.items.map((i) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: i.title, description: i.body.join(" ") },
            })),
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: `SEO ${loc.city}`, item: loc.canonical },
        ],
      },
    ],
  };
}

/** One SEO location page: an h1 hero, then every h2 section in the order the brief sets */
export async function SeoLocationPage({ city }: { city: SeoCity }) {
  const loc = SEO_LOCATIONS[city];
  const { reviews } = await getClientReviews();
  const services = loc.sections.find((s) => s.kind === "services");

  const render = (s: Section) => {
    switch (s.kind) {
      case "services":
        return <Services s={s} />;
      case "challenges":
        return <Challenges s={s} />;
      case "benefits":
        return <Benefits s={s} />;
      case "process":
        return <Process s={s} />;
      case "reviews": {
        const wa = s.ctas.find((c) => c.kind === "whatsapp");
        const c = wa ? ({ ...homeContent, reviewsCta: { label: wa.label, href: wa.href } } as PageContent) : homeContent;
        return <Reviews reviews={reviews} c={c} heading={s.heading} />;
      }
      case "why":
        return <WhyChoose s={s} />;
      case "industries":
        return <Industries s={s} />;
      case "stages":
        return <Stages s={s} />;
      case "know":
        return <KnowAbout s={s} city={city} />;
      case "resources":
        return <Resources s={s} />;
      case "faq":
        return <Faq s={s} />;
      case "start":
        return <Start heading={s.heading} body={s.body} asH2 />;
      default:
        return <Other s={s} />;
    }
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema(loc)) }} />
      <V2Shell>
        <Hero loc={loc} services={services} />
        <Logos />
        {loc.sections.map((s) => (
          <Fragment key={s.id}>{render(s)}</Fragment>
        ))}
        {loc.closingCtas.length > 0 && <Start heading={loc.closingCtas[0].label} body={[]} asH2={false} />}
      </V2Shell>
      <Footer />
    </main>
  );
}
