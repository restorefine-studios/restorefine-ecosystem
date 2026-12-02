// Portfolio projects from the site database. Server only.
import { db } from "@/lib/server/db";
import type { PortfolioItem } from "@/lib/portfolio";
import { hydrate, toPortfolioItem, type PortfolioProject } from "@/lib/portfolio-cms";

/** Published projects, newest first. Returns [] rather than throwing if the database is unreachable. */
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    const { rows } = await db.query<PortfolioProject>("SELECT * FROM portfolio_projects WHERE published ORDER BY project_date DESC");
    return rows.map(hydrate);
  } catch (e) {
    console.error("[portfolio] could not load projects", (e as Error).message);
    return [];
  }
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  try {
    const { rows } = await db.query<PortfolioProject>("SELECT * FROM portfolio_projects WHERE slug = $1 AND published", [slug]);
    return rows[0] ? hydrate(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function getPortfolioSlugs(): Promise<string[]> {
  try {
    const { rows } = await db.query<{ slug: string }>("SELECT slug FROM portfolio_projects WHERE published");
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}

/** Any project, published or not, for signed-in previews. */
export async function getAnyPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  const { rows } = await db.query<PortfolioProject>("SELECT * FROM portfolio_projects WHERE slug = $1", [slug]);
  return rows[0] ? hydrate(rows[0]) : null;
}

/**
 * Published CMS projects as portfolio items, for the service-page case-study
 * strips. Returns [] when the database is unreachable, so a service page never
 * fails to render over a missing case study.
 */
export async function getCmsCaseStudies(): Promise<PortfolioItem[]> {
  const projects = await getPortfolioProjects();
  return projects.map(toPortfolioItem);
}
