import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("oxford");

export default function SeoOxford() {
  return <SeoLocationPage city="oxford" />;
}
