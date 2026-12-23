import type { Crumb } from "@/components/breadcrumbs";

/** One source for the case study breadcrumb on the page and the one in its schema */
export const caseStudyCrumbs = (name: string, slug: string): Crumb[] => [
  { name: "Portfolio", path: "/portfolio" },
  { name, path: `/portfolio/${slug}` },
];
