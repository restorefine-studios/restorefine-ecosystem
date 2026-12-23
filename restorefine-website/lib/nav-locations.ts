/**
 * The locations shown in the navbar, mobile menu and footer. Only our main ones: /locations
 * lists every location page, so new cities go in lib/location-groups.ts, not here.
 */
export const navLocations = [
  {
    title: "Growth marketing",
    links: [
      { name: "Growth Marketing Glasgow", place: "Glasgow", href: "/growth-marketing-agency-glasgow" },
      { name: "Growth Marketing Edinburgh", place: "Edinburgh", href: "/growth-marketing-agency-edinburgh" },
      { name: "Growth Marketing Scotland", place: "Scotland", href: "/growth-marketing-agency-scotland" },
    ],
  },
  {
    title: "SEO",
    links: [
      { name: "SEO Glasgow", place: "Glasgow", href: "/seo-glasgow" },
      { name: "SEO Edinburgh", place: "Edinburgh", href: "/seo-edinburgh" },
      { name: "SEO Scotland", place: "Scotland", href: "/seo-scotland" },
    ],
  },
];

export const ALL_AREAS = { name: "All areas we serve", href: "/locations" };
