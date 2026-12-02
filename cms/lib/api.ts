// The CMS screens talk only to the CMS's own server, which checks the login.

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    credentials: "same-origin",
    headers: init?.body && !(init.body instanceof FormData) ? { "Content-Type": "application/json" } : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && typeof window !== "undefined") window.location.assign("/login");
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Request failed (${res.status})`);
  return data as T;
}

export type CmsTable = "blog_posts" | "portfolio_projects";
const at = (table: CmsTable, slug?: string) => `/api/cms/${table}${slug !== undefined ? "/" + encodeURIComponent(slug) : ""}`;

export const api = {
  list: <T>(table: CmsTable, fields?: string) => call<T[]>(at(table) + (fields ? `?fields=${encodeURIComponent(fields)}` : "")),
  count: (table: CmsTable) => call<{ count: number }>(at(table) + "?count=1").then((r) => r.count),
  get: <T>(table: CmsTable, slug: string) => call<T>(at(table, slug)),
  insert: (table: CmsTable, row: object) => call(at(table), { method: "POST", body: JSON.stringify(row) }),
  update: (table: CmsTable, slug: string, fields: object) => call(at(table, slug), { method: "PATCH", body: JSON.stringify(fields) }),
  remove: (table: CmsTable, slug: string) => call(at(table, slug), { method: "DELETE" }),
  upload: (file: Blob, bucket: string, path: string) => {
    const form = new FormData();
    form.append("file", file);
    form.append("bucket", bucket);
    form.append("path", path);
    return call<{ url: string }>("/api/upload", { method: "POST", body: form });
  },
  login: (email: string, password: string) => call("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  logout: () => call("/api/auth/logout", { method: "POST" }),
};
