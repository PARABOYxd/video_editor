import { MessageCircle } from "lucide-react";
import {
  CONTACT,
  showPhone,
  showWhatsApp,
  telHref,
  whatsappHref,
} from "@/config/contact";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

/** The rust band above the footer on every page except / and /contact (they have their own forms). */
export default function ClosingCTA() {
  const whatsapp = whatsappHref();
  return (
    <Section
      bleed
      data-tone="dark"
      data-closing-cta
      className="bg-brand text-on-dark"
      aria-labelledby="cta-title"
    >
      <div data-reveal className="grid-12 items-end gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="cta-title" className="t-h1">
            Tell us about your business
          </h2>
          <p className="t-lead mt-5 text-on-brand-soft">
            We&apos;ll reply within 24 hours with ideas and a clear price. No
            obligation.
          </p>
        </div>
        <div className="col-span-12 flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button href="/contact" variant="light" size="lg" arrow>
            Get a free quote
          </Button>
          {showWhatsApp && (
            <Button
              href={whatsapp}
              {...(whatsapp.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              variant="secondary"
              size="lg"
              icon={<MessageCircle aria-hidden className="h-5 w-5" />}
              className="border-on-dark! text-on-dark! hover:bg-on-dark! hover:text-ink!"
            >
              WhatsApp us
            </Button>
          )}
        </div>
        {showPhone && (
          <p className="col-span-12 text-body-sm text-on-brand-soft">
            Or call{" "}
            <a href={telHref} className="tap-target link-u text-on-dark">
              {CONTACT.phone}
            </a>{" "}
            · {CONTACT.hoursLabel}
          </p>
        )}
      </div>
    </Section>
  );
}
