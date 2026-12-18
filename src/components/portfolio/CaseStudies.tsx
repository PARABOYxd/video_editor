import type { CaseStudy } from "@/lib/showcase";
import Img from "@/components/ui/Img";

/** Unpublished entries carry this badge (they only ever show in development). */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded bg-warning-soft px-2 py-0.5 text-label font-semibold text-warning ${className}`}>Sample</span>
  );
}

/**
 * Case-study cards: picture, the result as a big number, client, what we did.
 * A grid on tablet and desktop; with `carousel`, a swipeable row on phones.
 * Data: src/content/case-studies.json.
 */
export default function CaseStudies({
  items,
  headingLevel = "h3",
  carousel = false,
}: {
  items: CaseStudy[];
  headingLevel?: "h2" | "h3";
  carousel?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <ul
      data-reveal-group
      aria-label={carousel ? "Case studies (swipe for more)" : undefined}
      className={
        carousel
          ? "snap-row -mx-gutter flex gap-4 px-gutter md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
          : "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      }
    >
      {items.map((c, i) => {
        const body = (
          <article className="flex h-full flex-col overflow-hidden rounded-lg bg-surface ring-1 ring-line">
            <div className="relative aspect-classic overflow-hidden bg-line">
              <Img
                src={c.image}
                alt={c.imageAlt}
                fill
                sizes="(min-width: 1408px) 420px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 82vw"
                className="object-cover transition-[scale] duration-slower ease-out-soft md:group-hover:scale-(--zoom-media)"
              />
              {c.sample && <SampleBadge className="absolute left-3 top-3" />}
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <p className="font-display text-stat font-extrabold leading-none tracking-tight text-brand">{c.resultValue}</p>
              <p className="mt-2 text-body font-semibold text-ink">{c.resultLabel}</p>
              <Heading className="mt-5 border-t border-line pt-4 text-body-lg font-semibold leading-snug">{c.title}</Heading>
              <p className="mt-1 text-body-sm text-secondary">
                {c.client} · {c.industry}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Services">
                {c.services.map((s) => (
                  <li key={s} className="rounded-full bg-paper px-2.5 py-1 text-label text-ink md:text-body-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
        return (
          <li key={c.title} className={`group ${carousel ? `w-[82%] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none ${i >= 3 ? "max-md:hidden" : ""}` : ""}`}>
            {c.link ? (
              <a href={c.link} className="block h-full" {...(c.link.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}
