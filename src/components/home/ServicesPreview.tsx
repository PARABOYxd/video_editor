import Link from "next/link";
import { PACKAGE_INQUIRY } from "@/config/services";
import type { Service } from "@/lib/types";
import { groupPriceLabel, groupServices } from "@/lib/service-details";
import ServiceIcon from "@/components/services/ServiceIcon";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

/** One card per service group: the first three services, "+N more", a price once set, and a link to that group on /services. */
export default function ServicesPreview({ services }: { services: Service[] }) {
  const groups = groupServices(services);
  if (!groups.length) return null;
  return (
    <Section bleed aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        title="What we do"
        description={`${services.length} services in five areas. Pick one, or let us handle all of it.`}
        cta={{ href: "/services", label: "See all services" }}
      />
      <ul data-reveal-group className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ group, services: items }) => {
          const price = groupPriceLabel(group);
          const more = items.length - 3;
          return (
            <li key={group.slug} className="flex flex-col rounded-lg bg-surface p-6 ring-1 ring-line md:p-7">
              <ServiceIcon group={group.slug} className="h-7 w-7 text-accent" />
              <h3 className="t-h3 mt-5">{group.title}</h3>
              <p className="mt-2 text-body text-secondary">{group.intro}</p>
              <ul className="mt-5 space-y-1.5 text-body text-ink">
                {items.slice(0, 3).map((s) => (
                  <li key={s.id} className="flex gap-2.5">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {s.title}
                  </li>
                ))}
              </ul>
              {more > 0 && (
                <Link
                  href={`/services#${group.slug}`}
                  className="mt-1 inline-flex min-h-11 items-center self-start text-body-sm font-semibold text-brand underline decoration-1 underline-offset-4"
                  aria-label={`${more} more ${group.title} services`}
                >
                  +{more} more
                </Link>
              )}
              <div className="mt-auto pt-6">
                {price && <p className="text-body-sm font-semibold">{price}</p>}
                <Link href={`/services#${group.slug}`} className="link-arrow mt-1 text-accent">
                  {group.cta}
                </Link>
              </div>
            </li>
          );
        })}
        <li data-tone="dark" className="flex flex-col rounded-lg bg-brand p-6 text-on-dark md:p-7">
          <h3 className="t-h3">Need more than one?</h3>
          <p className="mt-2 text-body text-on-brand-soft">
            Most businesses need a website, social media and ads to work together. Tell us your goal and we&apos;ll suggest a monthly plan.
          </p>
          <div className="mt-auto pt-6">
            <Link href={`/contact?type=${encodeURIComponent(PACKAGE_INQUIRY)}`} className="link-arrow">
              Ask for a package
            </Link>
          </div>
        </li>
      </ul>
    </Section>
  );
}
