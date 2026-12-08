import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("glasgow");

export default function SeoGlasgow() {
  return <SeoLocationPage city="glasgow" />;
}
