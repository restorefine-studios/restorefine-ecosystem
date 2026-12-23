import { SEO_LOCATIONS, type SeoCity } from "@/lib/seo-locations";
import { projectToMap } from "@/lib/uk-map";

type Country = "Scotland" | "England";

/** `label`: side of the pin its name sits on. `dock`: side of the map its card opens on. */
type Spot = { country: Country; lat: number; lon: number; label: "left" | "right"; dock: "left" | "right" };

/**
 * Every place on /locations, in display order. Adding a city to SEO_LOCATIONS
 * without listing it here is a type error.
 */
const SPOTS: Record<SeoCity, Spot> = {
  scotland: { country: "Scotland", lat: 56.95, lon: -4.6, label: "right", dock: "left" },
  glasgow: { country: "Scotland", lat: 55.8642, lon: -4.2518, label: "left", dock: "left" },
  edinburgh: { country: "Scotland", lat: 55.9533, lon: -3.1883, label: "right", dock: "right" },
  aberdeen: { country: "Scotland", lat: 57.1497, lon: -2.0943, label: "right", dock: "right" },
  dundee: { country: "Scotland", lat: 56.462, lon: -2.9707, label: "right", dock: "right" },
  london: { country: "England", lat: 51.5074, lon: -0.1278, label: "right", dock: "right" },
  manchester: { country: "England", lat: 53.4808, lon: -2.2426, label: "right", dock: "right" },
  birmingham: { country: "England", lat: 52.4862, lon: -1.8904, label: "left", dock: "left" },
  liverpool: { country: "England", lat: 53.4084, lon: -2.9916, label: "left", dock: "left" },
  newcastle: { country: "England", lat: 54.9783, lon: -1.6178, label: "right", dock: "right" },
  cambridge: { country: "England", lat: 52.2053, lon: 0.1218, label: "right", dock: "right" },
  oxford: { country: "England", lat: 51.752, lon: -1.2577, label: "left", dock: "left" },
};

export const places = (Object.keys(SPOTS) as SeoCity[]).map((slug) => {
  const { lat, lon, ...spot } = SPOTS[slug];
  return {
    ...spot,
    slug,
    name: SEO_LOCATIONS[slug].city,
    point: projectToMap(lat, lon),
    growthHref: `/growth-marketing-agency-${slug}`,
    seoHref: SEO_LOCATIONS[slug].path,
  };
});

export type Place = (typeof places)[number];

export const countries: Country[] = ["Scotland", "England"];
