import { api } from "@/lib/api";

export async function fetchAllPosts(): Promise<BlogPost[]> {
  return api.list<BlogPost>("blog_posts", "id,slug,title,date,published,created_at,thumbnail,thumbnail_alt,excerpt");
}

export async function fetchPost(slug: string): Promise<BlogPost> {
  return api.get<BlogPost>("blog_posts", slug);
}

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

export interface BlogPost {
  id?: string;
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
  meta_title?: string;
  meta_description?: string;
  noindex?: boolean;
  seo_keyphrase?: string;
  cta_heading?: string;
  cta_body?: string;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}
