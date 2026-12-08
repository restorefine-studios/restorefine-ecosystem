import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("liverpool");

export default function SeoLiverpool() {
  return <SeoLocationPage city="liverpool" />;
}
