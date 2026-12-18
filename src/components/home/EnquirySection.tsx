import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, showPhone, showWhatsApp, telHref } from "@/config/contact";
import Section from "@/components/ui/Section";
import QuickEnquiry from "./QuickEnquiry";

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** The home page's closing block: a short form, with direct channels beside it. */
export default function EnquirySection({ whatsapp }: { whatsapp: string }) {
  const rows = [
    showWhatsApp && { icon: MessageCircle, label: "WhatsApp us", href: whatsapp },
    showPhone && { icon: Phone, label: `Call ${CONTACT.phone}`, href: telHref },
    { icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ].filter((r) => r !== false);
  return (
    <Section id="enquire" className="grid-12 gap-y-10" aria-labelledby="enquire-title">
      <div data-reveal className="col-span-12 lg:col-span-5">
        <h2 id="enquire-title" className="t-h2">
          Tell us what you need
        </h2>
        <p className="t-lead mt-5 text-secondary">Leave your number and we&apos;ll call or WhatsApp you within 24 hours with ideas and a price. No obligation.</p>
        <ul className="mt-8 space-y-1">
          {rows.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a href={href} {...external(href)} className="inline-flex min-h-11 items-center gap-3 text-body font-medium [overflow-wrap:anywhere] hover:text-accent-hover">
                <Icon aria-hidden className="h-5 w-5 shrink-0 text-accent" />
                {label}
              </a>
            </li>
          ))}
          <li className="flex min-h-11 items-center gap-3 text-body text-secondary">
            <Clock aria-hidden className="h-5 w-5 shrink-0 text-accent" />
            {CONTACT.hoursLabel}
          </li>
        </ul>
      </div>
      <div data-reveal className="col-span-12 lg:col-span-6 lg:col-start-7">
        <QuickEnquiry />
      </div>
    </Section>
  );
}
