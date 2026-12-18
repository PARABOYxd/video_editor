import "server-only";
import { DEFAULT_SERVICE, SERVICE_DIFFERENCE, SERVICE_EXTRAS, SERVICE_TAGLINES, SERVICE_TURNAROUND, TURNAROUND_FALLBACK } from "@/config/content";
import { INQUIRY_GROUPS, OTHER_GROUP, OTHER_INQUIRY, SERVICE_GROUPS, type ServiceGroup } from "@/config/services";
import { slugify } from "./db";
import type { Service } from "./types";

const INQUIRY_OPTIONS = new Set(INQUIRY_GROUPS.flatMap((g) => g.options));

/** The catalogue group a service title belongs to; unknown titles go to "More services". */
export function groupOf(title: string): ServiceGroup {
  const slug = slugify(title);
  return SERVICE_GROUPS.find((g) => g.services.some((t) => slugify(t) === slug)) ?? OTHER_GROUP;
}

/** A service from the admin joined with its extras from src/config/content.ts. */
export function serviceDetails(service: Service) {
  const slug = slugify(service.title);
  const extra = SERVICE_EXTRAS[slug] ?? DEFAULT_SERVICE;
  return {
    ...service,
    ...extra,
    slug,
    tagline: SERVICE_TAGLINES[slug] ?? service.description,
    turnaround: extra.turnaround ?? SERVICE_TURNAROUND[slug] ?? TURNAROUND_FALLBACK,
    difference: SERVICE_DIFFERENCE[slug] ?? null,
    group: groupOf(service.title),
    /** Pre-selected option on the contact form. */
    inquiryType: INQUIRY_OPTIONS.has(service.title) ? service.title : OTHER_INQUIRY,
    priceLabel: extra.startingPrice === null ? null : `Starting from ₹${extra.startingPrice.toLocaleString("en-IN")}`,
  };
}

export type ServiceDetails = ReturnType<typeof serviceDetails>;

/** Services grouped in catalogue order; empty groups are left out. */
export function groupServices(services: Service[]) {
  const details = services.map(serviceDetails);
  return [...SERVICE_GROUPS, OTHER_GROUP]
    .map((group) => {
      // Catalogue order within a group; admin-added services keep their admin order, last.
      const rank = (title: string) => {
        const i = group.services.findIndex((t) => slugify(t) === slugify(title));
        return i === -1 ? Number.MAX_SAFE_INTEGER : i;
      };
      const items = details.filter((s) => s.group.slug === group.slug);
      return { group, services: items.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s.title) - rank(b.s.title) || a.i - b.i).map(({ s }) => s) };
    })
    .filter((g) => g.services.length > 0);
}

/**
 * "Starting from ₹15,000/month" for a group, or null (nothing is shown) until
 * a real price is set in src/config/services.ts.
 */
export function groupPriceLabel(group: ServiceGroup): string | null {
  if (group.startingFrom === null || !(group.startingFrom > 0)) return null;
  return `Starting from ₹${group.startingFrom.toLocaleString("en-IN")}${group.priceUnit}`;
}
