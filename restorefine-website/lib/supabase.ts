// Blog posts from the site database. Server only: client components may
// import the types, never the functions.
import { db } from "@/lib/server/db";

export interface FeatureItem {
  icon?: string;
  title?: string;
  description?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ContentBlock =
  | { type: "paragraph"; content: string }
  | { type: "heading"; content: string }
  | { type: "image"; src: string; alt?: string; caption?: string }
  | { type: "features"; heading?: string; description?: string; footerDescription?: string; items: FeatureItem[] }
  | { type: "section"; heading: string; content: string }
  | { type: "faq"; heading?: string; faqs: FaqItem[] };

export interface SupaBlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  thumbnail: string;
  thumbnail_alt?: string;
  author: string;
  author_image: string;
  date: string;
  excerpt: string;
  content: ContentBlock[];
  cta_heading?: string;
  cta_body?: string;
  post_type: "blog" | "case-study" | "simple";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  structured_data?: any;
  meta_title?: string;
  meta_description?: string;
  noindex?: boolean;
  published: boolean;
  created_at: string;
}

export async function getSupaPosts(): Promise<SupaBlogPost[]> {
  try {
    const { rows } = await db.query<SupaBlogPost>("SELECT * FROM blog_posts WHERE published ORDER BY date DESC");
    return rows;
  } catch (e) {
    console.error("[blog] could not load posts", (e as Error).message);
    return [];
  }
}

export async function getSupaPost(slug: string): Promise<SupaBlogPost | null> {
  try {
    const { rows } = await db.query<SupaBlogPost>("SELECT * FROM blog_posts WHERE slug = $1 AND published", [slug]);
    return rows[0] ?? null;
  } catch (e) {
    console.error("[blog] could not load a post", (e as Error).message);
    return null;
  }
}

export async function getAllSupaSlugs(): Promise<string[]> {
  try {
    const { rows } = await db.query<{ slug: string }>("SELECT slug FROM blog_posts WHERE published");
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}

/** Any post, published or not, for signed-in previews. */
export async function getAnyPost(slug: string): Promise<SupaBlogPost | null> {
  const { rows } = await db.query<SupaBlogPost>("SELECT * FROM blog_posts WHERE slug = $1", [slug]);
  return rows[0] ?? null;
}
