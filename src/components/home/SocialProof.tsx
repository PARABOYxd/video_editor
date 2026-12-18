import Image from "next/image";
import type { ClientLogo } from "@/lib/showcase";
import { SampleBadge } from "@/components/portfolio/CaseStudies";
import Container from "@/components/ui/Container";

/**
 * A static strip of client logos (src/content/clients.json). It wraps onto
 * more lines on small screens instead of clipping. Without a logo file, the
 * client's name is set as text. Nothing published: no strip.
 */
export default function SocialProof({ logos }: { logos: ClientLogo[] }) {
  if (!logos.length) return null;
  const sample = logos.some((l) => l.sample);

  return (
    <section aria-label="Clients" className="border-y border-line bg-surface py-8 md:py-10">
      <Container className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-12">
        <p className="flex shrink-0 items-center gap-2 text-body-sm font-medium text-secondary">
          Businesses we work with {sample && <SampleBadge />}
        </p>
        <ul className="flex min-w-0 flex-wrap items-center gap-x-8 gap-y-4 md:gap-x-10">
          {logos.map((l) =>
            l.logo ? (
              <li key={l.name}>
                <Image src={l.logo} alt={l.name} width={160} height={48} unoptimized={l.logo.endsWith(".svg")} className="h-8 w-auto max-w-[9rem] object-contain" />
              </li>
            ) : (
              <li key={l.name} className="font-display text-body-lg font-bold text-ink">
                {l.name}
              </li>
            )
          )}
        </ul>
      </Container>
    </section>
  );
}
