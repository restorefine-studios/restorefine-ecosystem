import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("birmingham");

export default function SeoBirmingham() {
  return <SeoLocationPage city="birmingham" />;
}
