/** The SEO location pages (/seo-<city>), keyed by the slug after "seo-" */
import { birminghamSeo } from "./birmingham";
import { edinburghSeo } from "./edinburgh";
import { glasgowSeo } from "./glasgow";
import { liverpoolSeo } from "./liverpool";
import { londonSeo } from "./london";
import { manchesterSeo } from "./manchester";
import { newcastleSeo } from "./newcastle";

export type * from "./types";

export const SEO_LOCATIONS = {
  birmingham: birminghamSeo,
  edinburgh: edinburghSeo,
  glasgow: glasgowSeo,
  liverpool: liverpoolSeo,
  london: londonSeo,
  manchester: manchesterSeo,
  newcastle: newcastleSeo,
};

export type SeoCity = keyof typeof SEO_LOCATIONS;
