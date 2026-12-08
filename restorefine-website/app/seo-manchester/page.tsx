import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("manchester");

export default function SeoManchester() {
  return <SeoLocationPage city="manchester" />;
}
