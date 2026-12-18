/** The SEO location pages (/seo-<city>), keyed by the slug after "seo-" */
import { aberdeenSeo } from "./aberdeen";
import { birminghamSeo } from "./birmingham";
import { cambridgeSeo } from "./cambridge";
import { dundeeSeo } from "./dundee";
import { edinburghSeo } from "./edinburgh";
import { glasgowSeo } from "./glasgow";
import { liverpoolSeo } from "./liverpool";
import { londonSeo } from "./london";
import { manchesterSeo } from "./manchester";
import { newcastleSeo } from "./newcastle";
import { oxfordSeo } from "./oxford";
import { scotlandSeo } from "./scotland";

export type * from "./types";

export const SEO_LOCATIONS = {
  aberdeen: aberdeenSeo,
  birmingham: birminghamSeo,
  cambridge: cambridgeSeo,
  dundee: dundeeSeo,
  edinburgh: edinburghSeo,
  glasgow: glasgowSeo,
  liverpool: liverpoolSeo,
  london: londonSeo,
  manchester: manchesterSeo,
  newcastle: newcastleSeo,
  oxford: oxfordSeo,
  scotland: scotlandSeo,
};

export type SeoCity = keyof typeof SEO_LOCATIONS;
