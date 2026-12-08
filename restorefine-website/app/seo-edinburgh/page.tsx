import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("edinburgh");

export default function SeoEdinburgh() {
  return <SeoLocationPage city="edinburgh" />;
}
