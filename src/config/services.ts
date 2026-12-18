/*
 * The service catalogue: five groups and the services in each, by title,
 * plus the "Starting from" price hint per group (edit startingFrom below).
 *
 * The services themselves (description, deliverables...) live in the
 * database and are edited in /admin/services. This file only decides which
 * group a service is shown under, matched by title. A service added in the
 * admin with a title not listed here is shown under "More services".
 *
 * Kept free of other imports: the contact form ships it to the browser.
 */

export type ServiceGroup = {
  slug: string;
  title: string;
  /** One line, for cards and the footer. */
  short: string;
  /** Short label for the category tabs on phones. */
  tab: string;
  intro: string;
  /** The link on the home page card, e.g. "View website packages". */
  cta: string;
  /**
   * "Starting from ₹…" on the cards. null hides it on the live site (and
   * shows "₹___" in development, so you can see where it goes).
   */
  startingFrom: number | null;
  /** e.g. "/month" for monthly plans, or "" for one-off work. */
  priceUnit: string;
  services: readonly string[];
};

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    slug: "digital-marketing",
    tab: "Marketing",
    title: "Digital Marketing",
    short: "Social media, ads, SEO and lead generation.",
    intro: "We run your social media, ads and SEO. You get more calls and enquiries from people in your area.",
    cta: "View marketing plans",
    startingFrom: null, // REPLACE, e.g. 15000
    priceUnit: "/month",
    services: [
      "Social Media Management",
      "Instagram & Facebook Marketing",
      "Google Ads & Meta Ads",
      "SEO (Search Engine Optimization)",
      "Lead Generation",
      "Social Media Strategy",
    ],
  },
  {
    slug: "website-and-it-development",
    tab: "Websites",
    title: "Website & IT Development",
    short: "Business sites, online stores, web apps and hosting.",
    intro: "Websites that load fast on a phone, show what you sell and make it easy to call or WhatsApp you.",
    cta: "View website packages",
    startingFrom: null, // REPLACE, e.g. 25000
    priceUnit: "",
    services: [
      "Business Website Development",
      "E-commerce Website",
      "Landing Page Development",
      "Web Application Development",
      "Website Maintenance",
      "Domain & Hosting Setup",
    ],
  },
  {
    slug: "branding-and-creative-design",
    tab: "Branding",
    title: "Branding & Creative Design",
    short: "Logos, brand identity, print and social creatives.",
    intro: "A logo and a look that stay the same on your shop board, visiting card, brochure and Instagram.",
    cta: "View branding services",
    startingFrom: null, // REPLACE, e.g. 5000
    priceUnit: "",
    services: [
      "Logo Design",
      "Brand Identity Design",
      "Business Card Design",
      "Brochure & Banner Design",
      "Social Media Creatives",
      "Product & Promotional Posters",
    ],
  },
  {
    slug: "video-production-and-content",
    tab: "Video & photo",
    title: "Video Production & Content",
    short: "Reels, ads, edits, product photos and shoots.",
    intro: "Reels, ads, product photos and shoots in Pune. Video editing is where we started.",
    cta: "View video services",
    startingFrom: null, // REPLACE, e.g. 3000
    priceUnit: "",
    services: [
      "Instagram Reels Creation",
      "Promotional Videos",
      "Business Advertisement Videos",
      "Video Editing",
      "YouTube Video Editing",
      "Motion Graphics",
      "Product Photography",
      "Business Shoot & Event Coverage",
    ],
  },
  {
    slug: "business-and-technology-solutions",
    tab: "Business tools",
    title: "Business & Technology Solutions",
    short: "Reporting, dashboards, automation, CRM and WhatsApp.",
    intro: "Dashboards, CRM and WhatsApp setups that save your team hours of manual work every week.",
    cta: "View business tools",
    startingFrom: null, // REPLACE, e.g. 8000
    priceUnit: "",
    services: [
      "Data Analytics & Reporting",
      "Excel Dashboard Development",
      "Business Automation",
      "CRM Solutions",
      "WhatsApp Business Setup",
      "Google Business Profile Management",
    ],
  },
];

/** For services added in the admin that no group above lists. */
export const OTHER_GROUP: ServiceGroup = {
  slug: "more-services",
    tab: "More",
  title: "More services",
  short: "Other ways we can help.",
  intro: "Other work we take on. Tell us what you need and we will tell you honestly if we are the right fit.",
  cta: "View more services",
  startingFrom: null,
  priceUnit: "",
  services: [],
};

export const PACKAGE_INQUIRY = "Complete package (multiple services)";
export const OTHER_INQUIRY = "Something else";

/** Every option of the contact form's "Service" field, grouped. */
export const INQUIRY_GROUPS: { label: string; options: readonly string[] }[] = [
  ...SERVICE_GROUPS.map((g) => ({ label: g.title, options: g.services })),
  { label: "Other", options: [PACKAGE_INQUIRY, OTHER_INQUIRY] },
];
