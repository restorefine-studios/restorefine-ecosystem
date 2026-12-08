/**
 * Shapes for the SEO location pages (/seo-<city>), one data file per city in this folder.
 *
 * How the brief's structure maps to the page's headings:
 *   h1        SeoLocation.h1, the page's only <h1>
 *   sections  each one an <h2>; `kind` picks its layout
 *   items     each one an <h3> (services, challenges, benefits, steps, reasons...)
 *   points    each one an <h4> under its item (Newcastle's service details)
 *   faqs      questions as <h3> in an accordion, with FAQPage schema
 *   ctas      the buttons shown at that spot; `form` asks for the enquiry form
 *   placeholders  where the brief asks for a site component (reviews, blogs, case studies)
 */

export type Cta = { kind: "enquire" | "whatsapp" | "link"; label: string; href: string };
export type Point = { title: string; body: string[] };
export type Item = { title: string; body: string[]; points: Point[] };
export type Faq = { question: string; answer: string[] };

export type SectionKind =
  "services" | "challenges" | "benefits" | "process" | "reviews" | "why" | "industries" | "stages" | "know" | "resources" | "faq" | "start" | "other";

export type Section = {
  kind: SectionKind;
  heading: string;
  /** Anchor id, from the heading */
  id: string;
  body: string[];
  items: Item[];
  faqs: Faq[];
  ctas: Cta[];
  form: boolean;
  placeholders: string[];
};

export type SeoLocation = {
  slug: string;
  city: string;
  path: string;
  canonical: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  introCtas: Cta[];
  sections: Section[];
  /** CTAs after the last section with no section of their own (Liverpool) */
  closingCtas: Cta[];
};
