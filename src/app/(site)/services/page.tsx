import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { PACKAGE_INQUIRY } from "@/config/services";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import ServiceIcon from "@/components/services/ServiceIcon";
import ServiceTabs from "@/components/services/ServiceTabs";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { getProfile, getProjects, getServices } from "@/lib/content";
import { pageMetadata, servicesJsonLd } from "@/lib/seo";
import { groupPriceLabel, groupServices } from "@/lib/service-details";

export const revalidate = 3600;

export async function generateMetadata() {
  return pageMetadata({
    title: "Services: Website Development, SEO, Social Media & Ads in Pune",
    absolute: true,
    description:
      "Website development, SEO, social media marketing, Google & Meta ads, logo design, Reels, YouTube editing, CRM and WhatsApp Business setup in Pune. See what's included.",
    path: "/services",
    og: "services",
  });
}

export default async function ServicesPage() {
  const [rows, profile, projects] = await Promise.all([getServices(), getProfile(), getProjects()]);
  const groups = groupServices(rows);
  const hasWork = (category: string | null) => Boolean(category) && projects.some((p) => p.categorySlug === category);

  return (
    <>
      <JsonLd data={servicesJsonLd(groups.flatMap((g) => g.services), profile)} />
      <Container className="pt-6">
        <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
        <div className="mt-8">
          <SectionHeader
            as="h1"
            title="Services for small businesses in Pune"
            description={
              <>
                Marketing, websites, branding, video and business tools from one team. Take one service, or{" "}
                <Link href={`/contact?type=${encodeURIComponent(PACKAGE_INQUIRY)}`} className="tap-target link-u text-ink">
                  ask for a package
                </Link>{" "}
                that combines a few.
              </>
            }
          />
        </div>
      </Container>

      {/* The tabs stick (on phones) only while the groups are on screen. */}
      <div className="mt-8 md:mt-12">
        <ServiceTabs groups={groups.map(({ group }) => ({ slug: group.slug, title: group.title, tab: group.tab }))} />

        {groups.map(({ group, services }, gi) => {
          const price = groupPriceLabel(group);
          return (
            <Section
              key={group.slug}
              id={group.slug}
              bleed
              aria-labelledby={`${group.slug}-title`}
              // Lands below the header and the sticky tabs.
              className={`scroll-mt-32 md:scroll-mt-24 ${gi % 2 === 0 ? "bg-surface" : ""}`}
              innerClassName="grid-12 gap-y-6 py-10! md:gap-y-10 md:py-section!"
            >
              <header data-reveal className="col-span-12 lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-center gap-3 lg:block">
                    <ServiceIcon group={group.slug} className="h-7 w-7 shrink-0 text-brand lg:h-8 lg:w-8" />
                    <h2 id={`${group.slug}-title`} className="font-display text-h3 leading-h3 font-bold tracking-heading text-balance lg:mt-5 lg:text-h2 lg:leading-h2">
                      {group.title}
                    </h2>
                  </div>
                  <p className="mt-3 max-w-md text-body text-secondary lg:mt-4">{group.intro}</p>
                  {price && <p className="mt-4 text-body font-semibold text-ink">{price}</p>}
                  <Button
                    href={`/contact?type=${encodeURIComponent(services[0]?.inquiryType ?? "")}`}
                    variant="accent"
                    arrow
                    className="mt-6 hidden lg:inline-flex"
                  >
                    Get a quote
                  </Button>
                </div>
              </header>

              <ul data-reveal-group className="col-span-12 grid gap-3 sm:grid-cols-2 md:gap-4 lg:col-span-8">
                {services.map((s) => {
                  const details = (
                    [
                      ["How it's different", s.difference],
                      ["What you get", s.deliverables],
                      ["Ideal for", s.idealFor],
                      ["How it works", s.process],
                      ["Turnaround", s.turnaround],
                      ["Price", s.priceLabel],
                    ] as const
                  ).filter(([, value]) => value);
                  return (
                    <li
                      key={s.id}
                      id={s.slug}
                      data-service
                      className={`flex scroll-mt-32 flex-col rounded-lg p-4 ring-1 ring-line sm:p-6 md:scroll-mt-24 ${gi % 2 === 0 ? "bg-paper" : "bg-surface"}`}
                    >
                      <h3 className="font-display text-body-lg font-bold leading-snug text-ink md:text-h4 md:leading-h4 md:font-semibold">{s.title}</h3>
                      <p className="mt-0.5 text-body text-secondary">{s.tagline}</p>

                      {s.included.length > 0 && (
                        <ul className="mt-3 grid gap-1 md:mt-4 md:gap-1.5">
                          {s.included.slice(0, 4).map((item) => (
                            <li key={item} className="flex items-start gap-2 text-body leading-snug text-ink">
                              <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* The quote link sits on the summary row, outside <summary> (no links inside a toggle). */}
                      <div className="relative mt-auto pt-2 md:pt-3">
                      <Link
                        href={`/contact?type=${encodeURIComponent(s.inquiryType)}`}
                        className="absolute left-0 top-2 z-1 inline-flex min-h-11 items-center text-body-sm font-semibold text-accent underline decoration-1 underline-offset-4 md:top-3"
                      >
                        Get a quote<span className="sr-only"> for {s.title}</span>
                      </Link>
                      <details className="group/details">
                        <summary className="ml-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-body-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                          See details<span className="sr-only"> of {s.title}</span>
                          <ChevronDown aria-hidden className="h-4 w-4 transition-transform duration-base group-open/details:rotate-180" />
                        </summary>
                        <div className="pb-1 pt-2">
                          <p className="text-body text-secondary">{s.description}</p>
                          {details.length > 0 && (
                            <dl className="mt-3 grid gap-3">
                              {details.map(([label, value]) => (
                                <div key={label} className="border-t border-line pt-3">
                                  <dt className="text-body-sm font-semibold text-ink">{label}</dt>
                                  <dd className="mt-0.5 text-body text-secondary">{value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}
                          {hasWork(s.category) && (
                            <Button href={`/work?category=${s.category}`} variant="link" className="mt-2">
                              Related work
                            </Button>
                          )}
                        </div>
                      </details>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Section>
          );
        })}
      </div>

      <Section aria-labelledby="package-title" className="hidden md:block">
        <div data-reveal data-tone="dark" className="flex flex-col gap-6 rounded-lg bg-brand p-6 text-on-dark md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h2 id="package-title" className="t-h3">
              Need more than one?
            </h2>
            <p className="mt-3 text-body text-on-brand-soft">
              Most businesses do. Tell us where you are and what you want, and we&apos;ll put together one plan and one monthly price.
            </p>
          </div>
          <Button href={`/contact?type=${encodeURIComponent(PACKAGE_INQUIRY)}`} variant="light" arrow className="shrink-0 self-start md:self-center">
            Ask for a package
          </Button>
        </div>
      </Section>
    </>
  );
}
