import Link from "next/link";
import { CONTACT, showPhone, showWhatsApp, telHref, whatsappHref } from "@/config/contact";
import { groupServices } from "@/lib/service-details";
import type { Profile, Service } from "@/lib/types";
import Container from "@/components/ui/Container";
import BackToTop from "./BackToTop";
import Logo from "./Logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

// 44px tall rows on every screen.
const LINK = "inline-flex min-h-11 min-w-11 items-center";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <p className="text-body-sm font-semibold">{title}</p>
      <ul className="mt-2 text-body-sm text-secondary">{children}</ul>
    </>
  );
}

export default function Footer({ profile, services, showWork = true }: { profile: Profile; services: Service[]; showWork?: boolean }) {
  const nav = showWork ? NAV : NAV.filter((n) => n.href !== "/work");
  return (
    <footer data-behind-menu className="border-t border-line">
      <Container className="grid-12 gap-y-10 py-16">
        <div className="col-span-12 lg:col-span-4">
          <Logo size="lg" />
          <p className="mt-3 max-w-sm text-body-sm text-secondary">{profile.footerBlurb}</p>
          <address className="mt-4 text-body-sm not-italic text-secondary">
            {[CONTACT.address.street, CONTACT.address.locality, CONTACT.address.city, CONTACT.address.postalCode].filter(Boolean).join(", ")}
            <br />
            {CONTACT.hoursLabel}
          </address>
        </div>

        <nav aria-label="Footer" className="col-span-5 md:col-span-3 lg:col-span-2">
          <Column title="Pages">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} prefetch={false} className={LINK}>
                  <span className="link-u">{n.label}</span>
                </Link>
              </li>
            ))}
          </Column>
        </nav>

        <nav aria-label="Services" className="col-span-7 md:col-span-4 lg:col-span-3">
          <Column title="Services">
            {groupServices(services).map(({ group }) => (
              <li key={group.slug}>
                <Link href={`/services#${group.slug}`} prefetch={false} className={LINK}>
                  <span className="link-u">{group.title}</span>
                </Link>
              </li>
            ))}
          </Column>
        </nav>

        {/* Full width on phones, so the email never breaks mid-word. */}
        <div className="col-span-12 md:col-span-5 lg:col-span-3">
          <Column title="Contact & social">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className={LINK}>
                  <span className="link-u [overflow-wrap:anywhere]">{profile.email}</span>
                </a>
              </li>
            )}
            {showWhatsApp && (
              <li>
                <a href={whatsappHref()} {...(whatsappHref().startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={LINK}>
                  <span className="link-u">WhatsApp</span>
                </a>
              </li>
            )}
            {showPhone && (
              <li>
                <a href={telHref} className={LINK}>
                  <span className="link-u">{CONTACT.phone}</span>
                </a>
              </li>
            )}
            {profile.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                  <span className="link-u">{s.label}</span>
                </a>
              </li>
            ))}
          </Column>
        </div>
      </Container>

      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pb-24 pt-5 text-body-sm text-secondary md:py-5">
          <p>
            © {new Date().getFullYear()} {profile.brandName}
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
