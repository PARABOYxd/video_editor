import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT,
  showPhone,
  showWhatsApp,
  telHref,
  whatsappHref,
} from "@/config/contact";
import Button from "@/components/ui/Button";

/** Direct channels beside the form, all from src/config/contact.ts. */
export default function ContactDetails() {
  const whatsapp = whatsappHref();
  const address = [
    CONTACT.address.street,
    CONTACT.address.locality,
    CONTACT.address.city,
    CONTACT.address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
  const rows = [
    { icon: Phone, label: showPhone ? CONTACT.phone : "", href: telHref },
    { icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: address, href: CONTACT.mapUrl },
    { icon: Clock, label: CONTACT.hoursLabel, href: "" },
  ].filter((r) => r.label);

  return (
    <div className="rounded-lg bg-surface p-6 ring-1 ring-line">
      {showWhatsApp && (
        <Button
          href={whatsapp}
          {...(whatsapp.startsWith("http") && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          variant="accent"
          size="lg"
          icon={<MessageCircle aria-hidden className="h-5 w-5" />}
          className="w-full"
        >
          WhatsApp us
        </Button>
      )}
      <ul className={`${showWhatsApp ? "mt-5" : ""} space-y-1 text-body`}>
        {rows.map(({ icon: Icon, label, href }) => (
          <li key={label} className="flex min-h-11 items-center gap-3">
            <Icon aria-hidden className="h-5 w-5 shrink-0 text-accent" />
            {href ? (
              <a
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="inline-flex min-h-11 items-center link-u [overflow-wrap:anywhere]"
              >
                {label}
              </a>
            ) : (
              <span className="text-secondary">{label}</span>
            )}
          </li>
        ))}
      </ul>
      {CONTACT.socials.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-5 border-t border-line pt-3 text-body-sm">
          {CONTACT.socials.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center link-u"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
