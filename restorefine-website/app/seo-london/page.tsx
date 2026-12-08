import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("london");

export default function SeoLondon() {
  return <SeoLocationPage city="london" />;
}
