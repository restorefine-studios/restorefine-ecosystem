import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("dundee");

export default function SeoDundee() {
  return <SeoLocationPage city="dundee" />;
}
