import { Suspense } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CaseStudies from "@/components/portfolio/CaseStudies";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectGrid, { ProjectGridFallback } from "@/components/portfolio/ProjectGrid";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getCategories, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getCaseStudies } from "@/lib/showcase";
import WorkHeading from "./WorkHeading";

export const revalidate = 3600;

export async function generateMetadata() {
  const empty = !getCaseStudies().length && !(await getProjects()).length;
  return pageMetadata({
    // Nothing to show yet: keep the page out of search results.
    ...(empty && { noindex: true }),
    title: "Our Work: Websites, Ads, Branding & Video in Pune",
    description:
      "Case studies from Rytora Studio, Pune: business websites, Google and Meta ad campaigns, social media, logo and brand design, Reels and dashboards.",
    // Filtered views are canonical to /work.
    path: "/work",
    og: "work",
  });
}

export default async function WorkPage() {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()]);
  const caseStudies = getCaseStudies();
  const columns = Math.min(projects.length, 3);
  const sizes =
    columns >= 3
      ? "(min-width: 1408px) 416px, (min-width: 1024px) 29vw, (min-width: 768px) 44vw, 92vw"
      : "(min-width: 1408px) 624px, (min-width: 768px) 45vw, 92vw";
  const cards = Object.fromEntries(
    projects.map((p, i) => [p.id, <ProjectCard key={p.id} project={p} index={i} sizes={sizes} preload={i === 0 && !caseStudies.length} headingLevel="h3" />])
  );
  // Only categories that have work; a filter for one category is no filter at all.
  const used = categories.filter((c) => projects.some((p) => p.categorySlug === c.slug));
  const grid = { projects: projects.map(({ id, categorySlug }) => ({ id, categorySlug })), categories: used, cards, comingSoon: null };

  return (
    <Container className="pb-page-bottom pt-6">
      <Breadcrumbs items={[{ name: "Work", path: "/work" }]} />
      <WorkHeading empty={!caseStudies.length && !projects.length} />

      {caseStudies.length > 0 && (
        <section aria-labelledby="case-studies" className="mt-12">
          <h2 id="case-studies" className="sr-only">
            Case studies
          </h2>
          <CaseStudies items={caseStudies} />
        </section>
      )}

      {projects.length > 0 && (
        <section aria-labelledby="video-work" className="mt-section">
          <h2 id="video-work" className="t-h2 mb-10">
            Video work
          </h2>
          {/* The fallback is the whole unfiltered grid, so the static HTML works for crawlers and without JS. */}
          <Suspense fallback={<ProjectGridFallback {...grid} />}>
            <ProjectGrid {...grid} />
          </Suspense>
        </section>
      )}

      {!caseStudies.length && !projects.length && (
        <div className="mt-12 max-w-xl rounded-lg bg-surface p-8 ring-1 ring-line">
          <h2 className="t-h3">Case studies are on their way</h2>
          <p className="mt-3 text-body text-secondary">
            We&apos;re writing up recent projects. Tell us what you need and we&apos;ll send examples close to it.
          </p>
          <Button href="/contact" variant="accent" arrow className="mt-6">
            Ask for examples
          </Button>
        </div>
      )}
    </Container>
  );
}
