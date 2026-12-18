import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("scotland");

export default function SeoScotland() {
  return <SeoLocationPage city="scotland" />;
}
