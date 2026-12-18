import type { ShowcaseTestimonial } from "@/lib/showcase";
import type { Testimonial } from "@/lib/types";
import { SampleBadge } from "@/components/portfolio/CaseStudies";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Img from "../ui/Img";

/** Quotes published in /admin/testimonials, then those in src/content/testimonials.json. Hidden when there are none. */
export default function Testimonials({ items, extra }: { items: Testimonial[]; extra: ShowcaseTestimonial[] }) {
  const quotes = [
    ...items.map((t) => ({ quote: t.quote, name: t.name, role: t.role, photo: t.photoUrl, sample: false })),
    ...extra,
  ];
  if (!quotes.length) return null;

  return (
    <Section id="testimonials" aria-labelledby="testimonials-title">
      <SectionHeader id="testimonials-title" title="What our clients say" />
      <ul data-reveal-group className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {quotes.map((t, i) => (
          <li key={i} className={i >= 2 ? "max-md:hidden" : undefined}>
            <figure className="flex h-full flex-col rounded-md bg-surface p-6 md:p-7">
              {t.sample && <SampleBadge className="mb-4 self-start" />}
              <span aria-hidden className="font-display text-h2 leading-none text-accent">
                &ldquo;
              </span>
              <blockquote className="mt-2 text-body-lg text-ink">{t.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-line font-semibold text-ink">
                  {t.photo ? <Img src={t.photo} alt="" fill sizes="44px" className="object-cover" /> : <span aria-hidden>{t.name.trim()[0]}</span>}
                </span>
                <span>
                  <span className="block text-body-sm font-semibold">{t.name}</span>
                  {t.role && <span className="block text-small text-secondary">{t.role}</span>}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
