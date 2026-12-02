// The content that used to come from Contentful, saved once into the site
// (data/contentful.json, images in public/content). Nothing here calls
// Contentful any more; edit the JSON to change this content.
import snapshot from "@/data/contentful.json";

export interface ContentfulEntry {
  sys: {
    id: string;
    contentType: {
      sys: {
        id: string;
      };
    };
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fields: Record<string, any>;
}

const entries = snapshot as unknown as ContentfulEntry[];

export async function getEntries(contentType?: string, limit?: number): Promise<ContentfulEntry[]> {
  const list = contentType ? entries.filter((e) => e.sys.contentType.sys.id === contentType) : entries;
  return limit ? list.slice(0, limit) : list;
}

export async function getEntry(entryId: string): Promise<ContentfulEntry | null> {
  return entries.find((e) => e.sys.id === entryId) ?? null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getEntriesByField(contentType: string, field: string, value: any): Promise<ContentfulEntry[]> {
  return entries.filter((e) => e.sys.contentType.sys.id === contentType && e.fields?.[field] === value);
}
