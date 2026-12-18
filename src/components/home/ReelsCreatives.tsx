import type { Creative, Reel } from "@/lib/showcase";
import { SampleBadge } from "@/components/portfolio/CaseStudies";
import Img from "@/components/ui/Img";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ReelCard from "./ReelCard";

/**
 * Reels (a swipeable row of 9:16 videos, tap to play) and ad creatives / posts
 * (a grid). Data: src/content/showcase.json. Either part hides when empty; the
 * whole section hides when both are.
 */
export default function ReelsCreatives({ reels, creatives }: { reels: Reel[]; creatives: Creative[] }) {
  if (!reels.length && !creatives.length) return null;
  const sample = [...reels, ...creatives].some((i) => i.sample);

  return (
    <Section id="reels" aria-labelledby="reels-title">
      <SectionHeader
        id="reels-title"
        title={
          <>
            Reels &amp; creatives {sample && <SampleBadge className="ml-2 align-middle" />}
          </>
        }
        description="Short videos, ads and posts we make for our clients' Instagram, Facebook and YouTube."
        cta={{ href: "/services#video-production-and-content", label: "See video services" }}
      />

      {reels.length > 0 && (
        <div className="mt-10 md:mt-12">
          <h3 className="t-h4">Reels</h3>
          <ul aria-label="Reels (swipe for more)" className="snap-row -mx-gutter mt-4 flex gap-3 px-gutter sm:gap-4">
            {reels.map((r, i) => (
              <li key={r.poster} className={`${i >= 4 ? "max-md:hidden " : ""}w-[62%] max-w-60 shrink-0 snap-start sm:w-[34%] lg:w-[calc((100%-5*1rem)/6)]`}>
                <ReelCard title={r.title} poster={r.poster} mp4={r.mp4 || undefined} webm={r.webm || undefined} />
                <p className="mt-3 text-body-sm font-semibold leading-snug text-ink">{r.title}</p>
                <p className="text-body-sm text-secondary">
                  {r.client} · {r.industry}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {creatives.length > 0 && (
        <div className="mt-12 md:mt-14">
          <h3 className="t-h4">Ads &amp; posts</h3>
          <ul data-reveal-group className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {creatives.map((c, i) => (
              <li key={c.image} className={`group ${i >= 4 ? "max-md:hidden" : ""}`}>
                <div className="relative aspect-portrait overflow-hidden rounded-lg bg-line">
                  <Img
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1408px) 420px, (min-width: 768px) 30vw, 46vw"
                    className="object-cover transition-[scale] duration-slower ease-out-soft md:group-hover:scale-(--zoom-media)"
                  />
                </div>
                <p className="mt-2.5 text-body-sm font-semibold leading-snug text-ink">{c.title}</p>
                <p className="text-body-sm text-secondary">
                  {c.format} · {c.client}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
