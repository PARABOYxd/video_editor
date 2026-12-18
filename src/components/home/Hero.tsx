import { Clock, MapPin, MessageCircle } from "lucide-react";
import { showWhatsApp } from "@/config/contact";
import type { Profile } from "@/lib/types";
import type { Creative, HeroReel, HeroStat } from "@/lib/showcase";
import { SampleBadge } from "@/components/portfolio/CaseStudies";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Img from "@/components/ui/Img";
import AmbientVideo from "./AmbientVideo";

const external = (href: string) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

type Props = {
  profile: Profile;
  whatsapp: string;
  stats: HeroStat[];
  reel: HeroReel | null;
  creatives: Creative[];
};

/**
 * Big promise on the left; on the right, the work itself: the showreel loop
 * when there is one, else a collage of ad creatives, else the two founders.
 * Stat chips appear only once all three real numbers are published.
 */
export default function Hero({
  profile,
  whatsapp,
  stats,
  reel,
  creatives,
}: Props) {
  const founders = profile.team.slice(0, 2);
  const collage = creatives.slice(0, 4);

  return (
    <section aria-labelledby="hero-title" className="bg-surface">
      <Container className="pb-14 pt-8 md:pb-20 md:pt-14 lg:pb-24">
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p className="t-meta inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-body-sm font-semibold text-brand">
              {profile.heroLabel}
            </p>
            <h1 id="hero-title" className="t-display mt-5 max-w-headline">
              {profile.heroHeadline}
            </h1>
            <p className="t-lead mt-6 max-w-xl text-secondary">
              {profile.heroText}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/contact" variant="accent" size="lg" arrow>
                Get a free quote
              </Button>
              {/* Phones have the floating WhatsApp button: one WhatsApp action per screen. */}
              {showWhatsApp && (
                <Button
                  href={whatsapp}
                  {...external(whatsapp)}
                  variant="secondary"
                  size="lg"
                  icon={<MessageCircle aria-hidden className="h-5 w-5" />}
                  className="hidden md:inline-flex"
                >
                  WhatsApp us
                </Button>
              )}
            </div>

            {stats.length === 3 && (
              <ul
                className="mt-8 flex flex-wrap gap-2.5"
                aria-label="In numbers"
              >
                {stats.map((s) => (
                  <li
                    key={s.label}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-body-sm text-ink"
                  >
                    <strong className="font-display text-body-lg font-extrabold text-brand">
                      {s.value}
                    </strong>{" "}
                    {s.label}
                  </li>
                ))}
                {stats.some((s) => s.sample) && (
                  <li className="inline-flex items-center">
                    <SampleBadge />
                  </li>
                )}
              </ul>
            )}

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-body-sm text-secondary">
              {(reel || collage.length === 4) && founders.length === 2 && (
                <li className="flex items-center gap-3">
                  <span className="flex -space-x-3">
                    {founders.map((m) =>
                      m.photoUrl ? (
                        <span
                          key={m.name}
                          className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-surface"
                        >
                          <Img
                            src={m.photoUrl}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                          />
                        </span>
                      ) : null,
                    )}
                  </span>
                  Run by {founders.map((m) => m.name.split(" ")[0]).join(" & ")}
                </li>
              )}
              <li className="flex items-center gap-2">
                <MapPin aria-hidden className="h-4 w-4 text-accent" />
                Pune, working across India
              </li>
              <li className="flex items-center gap-2">
                <Clock aria-hidden className="h-4 w-4 text-accent" />
                Reply within 24 hours
              </li>
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-5">
            {reel ? (
              <figure className="relative mx-auto aspect-portrait max-w-md overflow-hidden rounded-lg bg-media lg:max-w-none">
                <Img
                  src={reel.poster}
                  alt={reel.alt}
                  fill
                  preload
                  sizes="(min-width: 1408px) 540px, (min-width: 1024px) 38vw, (min-width: 448px) 448px, 92vw"
                  className="object-cover"
                />
                <AmbientVideo
                  mp4={reel.mp4 || undefined}
                  webm={reel.webm || undefined}
                  label="showreel"
                />
                {reel.sample && (
                  <SampleBadge className="absolute left-3 top-3" />
                )}
              </figure>
            ) : collage.length === 4 ? (
              <ul
                className="grid grid-cols-2 gap-3 sm:gap-4"
                aria-label="Recent ads and posts"
              >
                {collage.map((c, i) => (
                  <li
                    key={c.image}
                    className={`relative aspect-portrait overflow-hidden rounded-lg bg-line ${i % 2 === 1 ? "translate-y-8" : ""}`}
                  >
                    <Img
                      src={c.image}
                      alt={c.alt}
                      fill
                      preload={i === 0}
                      sizes="(min-width: 1408px) 260px, (min-width: 1024px) 19vw, 46vw"
                      className="object-cover"
                    />
                    {c.sample && i === 0 && (
                      <SampleBadge className="absolute left-2 top-2" />
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <figure>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {founders.map((m, i) => (
                    <div
                      key={m.name}
                      className={`relative aspect-portrait overflow-hidden rounded-lg bg-line ${i === 1 ? "mt-10 sm:mt-14" : ""}`}
                    >
                      {m.photoUrl && (
                        <Img
                          src={m.photoUrl}
                          alt={`${m.name}, ${m.role.split("·")[0].trim()} of ${profile.brandName}`}
                          fill
                          preload={i === 0}
                          sizes="(min-width: 1408px) 270px, (min-width: 1024px) 19vw, 46vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <figcaption className="mt-4 text-body-sm text-secondary">
                  {founders.map((m) => m.name).join(" and ")}, founders
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
