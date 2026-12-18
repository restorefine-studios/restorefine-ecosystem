import { SeoLocationPage, seoLocationMetadata } from "@/blocks/seo-location";

export const metadata = seoLocationMetadata("aberdeen");

export default function SeoAberdeen() {
  return <SeoLocationPage city="aberdeen" />;
}
