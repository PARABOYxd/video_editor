import type { Profile } from "@/lib/types";
import Button from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import Section from "@/components/ui/Section";

/** Who you'll deal with: the two founders and what each of them does. */
export default function AboutPreview({ profile }: { profile: Profile }) {
  return (
    <Section
      id="about"
      bleed
      className="bg-surface"
      innerClassName="grid-12 gap-y-10"
      aria-labelledby="about-title"
    >
      <div data-reveal className="col-span-12 lg:col-span-5">
        <h2 id="about-title" className="t-h2">
          You&apos;ll work with the founders
        </h2>
        <p className="t-lead mt-5 text-secondary">
          Two founders who plan, make and run your work themselves. We started
          as video editors; today we also build websites, run ads and set up the
          tools behind them.
        </p>
        <Button href="/about" variant="link" className="mt-6">
          Read our story
        </Button>
      </div>
      <ul
        data-reveal-group
        className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7"
      >
        {profile.team.map((m) => (
          <li
            key={m.name}
            className="overflow-hidden rounded-lg bg-paper ring-1 ring-line"
          >
            {/* Tablet and up: a large portrait. Phones: a small one beside the name (keeps the page short). */}
            {m.photoUrl && (
              <div className="relative hidden aspect-portrait bg-line sm:block">
                <Img
                  src={m.photoUrl}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1408px) 330px, (min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-center gap-4">
                {m.photoUrl && (
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-line sm:hidden">
                    <Img
                      src={m.photoUrl}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="t-h4">{m.name}</h3>
                  <p className="mt-1 text-body-sm font-medium text-brand">
                    {m.role}
                  </p>
                </div>
              </div>
              {m.bio && (
                <p className="mt-4 text-body text-secondary">{m.bio}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
