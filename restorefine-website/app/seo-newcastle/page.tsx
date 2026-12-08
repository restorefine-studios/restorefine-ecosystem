import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("newcastle");

export default function SeoNewcastle() {
  return <SeoLocationPage city="newcastle" />;
}
