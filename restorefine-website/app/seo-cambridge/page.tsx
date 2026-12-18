import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("cambridge");

export default function SeoCambridge() {
  return <SeoLocationPage city="cambridge" />;
}
