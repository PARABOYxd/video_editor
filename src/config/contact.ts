/*
 * Every contact detail on the site comes from here: header, footer, contact
 * page, WhatsApp buttons and the LocalBusiness structured data.
 *
 * ⚠ REPLACE THE PLACEHOLDERS BELOW BEFORE LAUNCH.
 * While `phone` / `whatsapp` are the placeholder number, the live site hides
 * the phone number and every WhatsApp button (the floating one included),
 * and keeps the phone and address out of structured data.
 */

export const CONTACT = {
  /** Shown on the site and in mailto: links. */
  email: "hello@rishabkunal.studio", // REPLACE if this is not your inbox
  /** As people should read it. */
  phone: "+91 98000 00000", // REPLACE
  /** Digits only, with the country code: 91 + 10-digit mobile. */
  whatsapp: "919800000000", // REPLACE
  /** The first message, pre-filled in WhatsApp. */
  whatsappMessage: "Hi Rytora Studio, I'd like to know more about your services.",
  address: {
    street: "", // REPLACE, e.g. "Office 12, Sample Plaza, Baner Road"
    locality: "", // REPLACE, e.g. "Baner"
    city: "Pune",
    region: "Maharashtra",
    postalCode: "", // REPLACE, e.g. "411045"
    country: "India",
    countryCode: "IN",
  },
  /** Google Maps link to the office, if you have one. */
  mapUrl: "", // REPLACE
  /** schema.org openingHours, e.g. "Mo-Sa 10:00-19:00". */
  openingHours: "Mo-Sa 10:00-19:00", // REPLACE with your real hours
  hoursLabel: "Mon–Sat, 10 am – 7 pm",
  /**
   * Rytora Studio's own accounts only (personal profiles don't fit the brand).
   * Empty: no social links anywhere, and none in structured data. Add them as
   * { label: "Instagram", url: "https://instagram.com/rytora.studio" }.
   */
  socials: [] as { label: string; url: string }[], // ADD the studio's Instagram, LinkedIn, YouTube
};

const PLACEHOLDER_WHATSAPP = "919800000000";

/** True once the real WhatsApp number is in. */
export const hasRealWhatsApp = CONTACT.whatsapp !== PLACEHOLDER_WHATSAPP && /^\d{11,15}$/.test(CONTACT.whatsapp);

/** True once the real phone number is in. */
export const hasRealPhone = CONTACT.phone.replace(/\D/g, "") !== PLACEHOLDER_WHATSAPP && CONTACT.phone.replace(/\D/g, "").length >= 10;

const preview = process.env.SHOW_SAMPLE_CONTENT === "true";
/**
 * Whether to show the phone number and the WhatsApp buttons: only once the
 * real number is in (or with SHOW_SAMPLE_CONTENT=true, to preview where they
 * go), so no placeholder is ever shown.
 */
export const showPhone = hasRealPhone || preview;
export const showWhatsApp = hasRealWhatsApp || preview;

/** True once the street address is in. */
export const hasRealAddress = Boolean(CONTACT.address.street && CONTACT.address.postalCode);

/**
 * The WhatsApp chat link. With the placeholder number it is still a real
 * wa.me link in development (so you can see the buttons), but on the live
 * site it falls back to the contact page.
 */
export function whatsappHref(message: string = CONTACT.whatsappMessage): string {
  if (!hasRealWhatsApp && !preview) return "/contact";
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`;
