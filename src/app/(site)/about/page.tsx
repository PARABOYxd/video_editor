import Link from "next/link";
import { VALUES } from "@/config/content";
import { showWhatsApp, whatsappHref } from "@/config/contact";
import SoftwareList from "@/components/about/SoftwareList";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Img from "@/components/ui/Img";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { getProfile } from "@/lib/content";
import { hasWork } from "@/lib/work";
import { pageMetadata, peopleJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata() {
  return pageMetadata({
    title: "About Us: Rishab Jain & Kunal Gophane, Founders",
    description:
      "Rytora Studio is a digital marketing agency in Pune founded by Rishab Jain and Kunal Gophane. Meet the founders and see how we work with local businesses.",
    path: "/about",
    og: "about",
  });
}

export default async function AboutPage() {
  const [profile, showWork] = await Promise.all([getProfile(), hasWork()]);
  const whatsapp = whatsappHref();

  return (
    <>
      <JsonLd data={peopleJsonLd(profile)} />
      <Container as="header" className="pt-6">
        <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
        <h1 className="t-h1 mt-8 max-w-headline-lg">Rishab Jain &amp; Kunal Gophane, founders of Rytora Studio, Pune</h1>
        <p className="t-lead mt-6 max-w-2xl text-secondary">{profile.difference}</p>
      </Container>

      <Section id="team" aria-labelledby="team-title">
        <h2 id="team-title" className="sr-only">
          The founders
        </h2>
        <ul data-reveal-group className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-16">
          {profile.team.map((m, i) => (
            <li key={m.name} id={`founder-${i + 1}`}>
              <div className="relative aspect-portrait overflow-hidden rounded-md bg-line">
                {m.photoUrl && (
                  <Img
                    src={m.photoUrl}
                    alt={`Portrait of ${m.name}, ${m.role}`}
                    fill
                    preload={i === 0}
                    sizes="(min-width: 1408px) 600px, (min-width: 768px) 44vw, 92vw"
                    className="object-cover"
                  />
                )}
              </div>
              <h3 className="t-h3 mt-6">{m.name}</h3>
              <p className="mt-1 text-body font-medium text-accent-hover">{m.role}</p>
              {m.bio && <p className="mt-3 max-w-md text-body text-secondary">{m.bio}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="story" bleed className="bg-surface" innerClassName="grid-12 gap-y-8" aria-labelledby="story-title">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="story-title" className="t-h2">
            Why we started
          </h2>
        </div>
        <div className="t-prose col-span-12 space-y-4 text-secondary lg:col-span-7 lg:col-start-6">
          {profile.experience && <p className="text-ink">{profile.experience}</p>}
          {profile.philosophy && <p>{profile.philosophy}</p>}
          <p>
            See{" "}
            {showWork && (
              <>
                <Link href="/work" className="tap-target link-u text-ink">
                  our work
                </Link>{" "}
                or{" "}
              </>
            )}
            the full list of{" "}
            <Link href="/services" className="tap-target link-u text-ink">
              services
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section id="values" aria-labelledby="values-title">
        <SectionHeader id="values-title" title="How we work with you" description={profile.approach} />
        <ul data-reveal-group className="mt-12 grid gap-4 md:grid-cols-3">
          {VALUES.map((value) => (
            <li key={value.title} className="rounded-md bg-surface p-6">
              <h3 className="t-h4">{value.title}</h3>
              <p className="mt-2 text-body-sm text-secondary">{value.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {profile.software.length > 0 && (
        <Section id="tools" bleed className="bg-surface" aria-labelledby="tools-title">
          <SectionHeader id="tools-title" title="Tools we use" />
          <div className="mt-10">
            <SoftwareList software={profile.software} />
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="accent" arrow>
              Get a free quote
            </Button>
            {/* Phones already have the floating WhatsApp button. */}
            {showWhatsApp && (
              <Button
                href={whatsapp}
                {...(whatsapp.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                variant="secondary"
                className="hidden md:inline-flex"
              >
                WhatsApp us
              </Button>
            )}
          </div>
        </Section>
      )}
    </>
  );
}
