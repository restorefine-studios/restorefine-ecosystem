// Matches the blog route: CMS edits go live without a rebuild.
export const revalidate = 0;

import { notFound } from "next/navigation";
import { portfolioItems } from "@/lib/portfolio";
import { parseTikTokUrl, toPortfolioItem } from "@/lib/portfolio-cms";
import { getPortfolioProject, getPortfolioProjects, getPortfolioSlugs } from "@/lib/portfolio-db";
import { getTikTokViews } from "@/lib/tiktok-videos";
import { CASE_STUDY_FILMS } from "@/lib/case-study-films";
import { PortfolioStoryClient } from "./PortfolioStoryClient";
import { BreadcrumbSchema } from "@/components/breadcrumbs";
import { caseStudyCrumbs } from "@/lib/case-study-crumbs";
import { V2Shell } from "@/blocks/home-v2";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

const BASE = "https://www.restorefine.co.uk";
const BRAND_TITLE = "RestoRefine";

function stripBrandSuffix(title: string) {
  return title.replace(/(?:\s*\|\s*(?:RestoRefine|Restorefine)\s*)+$/i, "").trim();
}

/* A case-study film's lockup frame stands in for the page image (search and link previews) */
function filmImage(slug: string) {
  const film = CASE_STUDY_FILMS[slug];
  return film ? `${BASE}${film.og}` : null;
}

/* VideoObject for a case-study film, so Google indexes it with the lockup as its thumbnail */
function FilmJsonLd({ slug, description }: { slug: string; description: string }) {
  const film = CASE_STUDY_FILMS[slug];
  if (!film) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: film.label,
    description,
    thumbnailUrl: [`${BASE}${film.og}`, `${BASE}${film.cuts.desktop.end}`],
    uploadDate: film.uploadDate,
    duration: `PT${Math.round(film.duration)}S`,
    contentUrl: `${BASE}${film.cuts.desktop.hevc}`,
    embedUrl: `${BASE}/portfolio/${slug}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

function withBrandSuffix(title: string) {
  const cleanTitle = stripBrandSuffix(title);
  return `${cleanTitle} | ${BRAND_TITLE}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `${BASE}/portfolio/${slug}`;
  const project = portfolioItems.find((item) => item.id === slug);
  const film = filmImage(slug);
  const filmOg = film ? [{ url: film, width: 1200, height: 630, alt: CASE_STUDY_FILMS[slug].label }] : null;

  if (project) {
    const title = stripBrandSuffix(project.title ?? project.id);
    const socialTitle = withBrandSuffix(title);

    return {
      title,
      description: project.description
        ? `${project.description}`.slice(0, 160)
        : `See how RestoRefine delivered brand-defining work for ${project.title ?? project.id}.`,
      alternates: { canonical },
      openGraph: {
        title: socialTitle,
        description: project.description
          ? `${project.description}`.slice(0, 160)
          : `Portfolio case study: ${project.title ?? project.id}`,
        url: canonical,
        images:
          filmOg ??
          (project.thumbnail && typeof project.thumbnail === "string"
            ? [{ url: project.thumbnail }]
            : []),
      },
      twitter: {
        card: "summary_large_image",
        title: socialTitle,
        description: project.description
          ? `${project.description}`.slice(0, 160)
          : `Portfolio case study: ${project.title ?? project.id}`,
        images:
          filmOg ??
          (project.thumbnail && typeof project.thumbnail === "string"
            ? [project.thumbnail]
            : []),
      },
    };
  }

  const cms = await getPortfolioProject(slug);
  if (!cms) return {};

  const title = stripBrandSuffix(cms.meta_title || cms.title || cms.client_name);
  const socialTitle = withBrandSuffix(title);
  const description =
    cms.meta_description ||
    (cms.description ? cms.description.slice(0, 160) : `Portfolio case study: ${cms.client_name}`);
  const image = film || cms.hero_image || cms.card_logo;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: !cms.noindex, follow: true },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      type: "article",
      images: filmOg ?? (image ? [{ url: image }] : []),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: filmOg ?? (image ? [image] : []),
    },
  };
}

export async function generateStaticParams() {
  const cmsSlugs = await getPortfolioSlugs();
  return [
    ...portfolioItems.map((item) => ({ slug: item.id })),
    ...cmsSlugs.map((slug) => ({ slug })),
  ];
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Hardcoded projects resolve without touching Supabase
  const project = portfolioItems.find((item) => item.id === slug);

  if (project) {
    const idx = portfolioItems.indexOf(project);
    return (
      <>
        <BreadcrumbSchema items={caseStudyCrumbs(project.clientName, project.id)} />
        <FilmJsonLd slug={slug} description={project.description ? `${project.description}`.slice(0, 300) : CASE_STUDY_FILMS[slug]?.label ?? ""} />
        <V2Shell>
          <PortfolioStoryClient
            project={project}
            prevProject={idx > 0 ? portfolioItems[idx - 1] : null}
            nextProject={idx < portfolioItems.length - 1 ? portfolioItems[idx + 1] : null}
            heroBg={project.heroImage ?? project.thumbnail}
          />
        </V2Shell>
        <Footer />
      </>
    );
  }

  const cms = await getPortfolioProject(slug);
  if (!cms) notFound();

  // CMS projects lead the running order (newest work first), then the curated list
  const cmsProjects = await getPortfolioProjects();
  const merged = [...cmsProjects.map(toPortfolioItem), ...portfolioItems];
  const item = toPortfolioItem(cms);
  const idx = merged.findIndex((m) => m.id === cms.slug);

  // View counts for the TikTok section, read from TikTok here on the server (cached six hours)
  const tiktoks = cms.sections.tiktok.enabled
    ? cms.sections.tiktok.videos.map((v) => parseTikTokUrl(v.url)).filter((v) => v !== null)
    : [];
  const counts = await Promise.all(tiktoks.map((v) => getTikTokViews({ ...v, client: "" })));
  const tiktokViews = Object.fromEntries(tiktoks.map((v, i) => [v.id, counts[i]]));

  return (
    <>
      <BreadcrumbSchema items={caseStudyCrumbs(item.clientName, item.id)} />
      <FilmJsonLd slug={slug} description={cms.meta_description || cms.description?.slice(0, 300) || cms.client_name} />
      <V2Shell>
    <PortfolioStoryClient
          project={item}
          prevProject={idx > 0 ? merged[idx - 1] : null}
          nextProject={idx >= 0 && idx < merged.length - 1 ? merged[idx + 1] : null}
          heroBg={item.heroImage ?? item.thumbnail}
          cmsProject={cms}
          tiktokViews={tiktokViews}
        />
      </V2Shell>
      <Footer />
    </>
  );
}
