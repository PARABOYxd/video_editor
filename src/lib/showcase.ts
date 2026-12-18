import "server-only";
import caseStudiesFile from "@/content/case-studies.json";
import clientsFile from "@/content/clients.json";
import showcaseFile from "@/content/showcase.json";
import testimonialsFile from "@/content/testimonials.json";

/*
 * Everything that is proof (case studies, quotes, logos, stats, reels,
 * creatives) is edited as JSON in src/content.
 *
 * The live site shows an entry only when it has "published": true AND none of
 * its text still contains "___". Anything else is a sample, hidden everywhere
 * (development too) unless SHOW_SAMPLE_CONTENT=true is set, to preview the
 * layout with a "Sample" badge on each. So no invented client, quote, number
 * or result can reach production by accident, and a section with nothing
 * published disappears.
 */

export const showSamples = process.env.SHOW_SAMPLE_CONTENT === "true";

type Flag = { published?: boolean };
type Sample = { sample: boolean };

const hasBlank = (v: unknown): boolean =>
  typeof v === "string" ? v.includes("___") : Array.isArray(v) ? v.some(hasBlank) : v && typeof v === "object" ? Object.values(v).some(hasBlank) : false;

/** Ready for the live site: published, and no "___" left anywhere in it. */
export const isLive = (item: Flag) => item.published === true && !hasBlank(item);

function visible<T extends Flag>(items: T[]): (T & Sample)[] {
  return items.map((i) => ({ ...i, sample: !isLive(i) })).filter((i) => showSamples || !i.sample);
}

export type CaseStudy = Sample & {
  title: string;
  client: string;
  industry: string;
  services: string[];
  resultValue: string;
  resultLabel: string;
  image: string;
  imageAlt: string;
  link?: string;
};
export type ShowcaseTestimonial = Sample & { quote: string; name: string; role: string; photo: string };
export type ClientLogo = Sample & { name: string; logo: string };
export type HeroStat = Sample & { value: string; label: string };
export type Reel = Sample & { title: string; client: string; industry: string; mp4: string; webm: string; poster: string };
export type Creative = Sample & { title: string; client: string; format: string; image: string; alt: string };
export type HeroReel = Sample & { mp4: string; webm: string; poster: string; alt: string };

export const getCaseStudies = (): CaseStudy[] => visible(caseStudiesFile.items as (Flag & Omit<CaseStudy, "sample">)[]).filter((c) => c.title && c.image);

export const getShowcaseTestimonials = (): ShowcaseTestimonial[] =>
  visible(testimonialsFile.items as (Flag & Omit<ShowcaseTestimonial, "sample">)[]).filter((t) => t.quote.trim() && t.name.trim());

export const getClientLogos = (): ClientLogo[] => visible(clientsFile.items as (Flag & Omit<ClientLogo, "sample">)[]).filter((c) => c.name.trim());

/** The three hero numbers: all three, or none (two chips and a gap look unfinished). */
export function getHeroStats(): HeroStat[] {
  const stats = visible(showcaseFile.stats as (Flag & Omit<HeroStat, "sample">)[]).filter((s) => s.value.trim() && s.label.trim());
  return stats.length === 3 ? stats : [];
}

export function getHeroReel(): HeroReel | null {
  const [reel] = visible([showcaseFile.heroReel as Flag & Omit<HeroReel, "sample">]);
  return reel && (reel.mp4 || reel.webm) && reel.poster ? reel : null;
}

export const getReels = (): Reel[] => visible(showcaseFile.reels as (Flag & Omit<Reel, "sample">)[]).filter((r) => (r.mp4 || r.webm) && r.poster);

export const getCreatives = (): Creative[] => visible(showcaseFile.creatives as (Flag & Omit<Creative, "sample">)[]).filter((c) => c.image);
