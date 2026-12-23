import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { jsonLd } from "@/lib/utils";

const BASE_URL = "https://www.restorefine.co.uk";

/** `path` is the page's address on this site, e.g. "/services/brand" */
export type Crumb = { name: string; path: string };

const HOME: Crumb = { name: "Home", path: "/" };

/** The breadcrumb line above a page's h1. Home is added; the last item is the current page. */
export function Breadcrumbs({ items, dark = false, className = "" }: { items: Crumb[]; dark?: boolean; className?: string }) {
  const all = [HOME, ...items];
  return (
    <nav aria-label="Breadcrumb" className={`flex ${className}`}>
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/70" : "text-zinc-500"}`}>
        {all.map((c, i) =>
          i === all.length - 1 ? (
            <li key={c.path} aria-current="page" className={`font-medium ${dark ? "text-white" : "text-zinc-950"}`}>
              {c.name}
            </li>
          ) : (
            <Fragment key={c.path}>
              <li>
                <Link href={c.path} className={`no-underline transition-colors ${dark ? "hover:text-white" : "hover:text-zinc-950"}`}>
                  {c.name}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
            </Fragment>
          ),
        )}
      </ol>
    </nav>
  );
}

/** BreadcrumbList for the same items, so Google's breadcrumb matches the one on the page */
export function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [HOME, ...items].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${BASE_URL}${c.path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />;
}
