/*
 * Every piece of content the redesign needed that isn't in the admin.
 *
 * Anything left empty (null, "" or []) stays off the public site and out of
 * structured data, so no invented number, quote, logo or price can go live by
 * accident. Search this file for "TODO".
 */

/** When site copy last changed (used by the sitemap). TODO: update when you edit page copy. */
export const CONTENT_UPDATED = "2026-12-17";

/* ---------------------------------------------------------------- homepage */

// Hero stats, reels, creatives, client logos, case studies and testimonials: src/content/*.json.

export const PROCESS = [
  { title: "Call or WhatsApp us", text: "Tell us about your business and what you need. We ask a few questions and look at what you already have." },
  { title: "Get a plan and a price", text: "We send a short plan with a fixed price and a timeline. Nothing starts until you say yes." },
  { title: "We do the work", text: "We design, build, shoot or set it up and show you as we go. Two rounds of changes are included." },
  { title: "Launch and monthly reports", text: "We launch, then send a simple report each month: calls, enquiries and what we will do next." },
];

// Turnaround is confirmed per quote; revisions, payment and response time are set.
export const FAQ = [
  {
    question: "What services does Rytora Studio offer?",
    answer:
      "Digital marketing (social media, ads, SEO and lead generation), websites and web applications, branding and creative design, video and photo production, and business tools such as dashboards, automation, CRM and WhatsApp Business. You can take one service or combine several.",
  },
  {
    question: "Can you handle everything for my business in one place?",
    answer:
      "Yes. Many clients start with one service and add others, for example a website with SEO, or social media with Reels and ads. One team works on all of it, so the message and the look stay consistent.",
  },
  {
    question: "Do you offer monthly plans?",
    answer:
      "Ongoing work such as social media management, ads, SEO, website maintenance and Google Business Profile management runs on a monthly plan. One-off work such as a logo, a website or a video is quoted as a project.",
  },
  {
    question: "How long does a project take?",
    answer:
      "As a guide: social media creatives and posters take 2–3 working days, a logo 5–7, a Reel or short promo 3–5, a business website 2–3 weeks, and an e-commerce site or web app 4–8 weeks depending on features. We confirm the exact delivery date with your quote, before we start.",
  },
  {
    question: "Do you work with businesses outside Pune?",
    answer:
      "Yes. Marketing, websites, design, editing and business tools are all delivered online, for clients anywhere in India and abroad. Shoots and product photography happen in and around Pune.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Every project includes two rounds of revisions, on designs, videos and websites alike. More rounds, or changes beyond the agreed scope, are quoted before we do them, so there are no surprises.",
  },
  {
    question: "How does payment work?",
    answer:
      "Projects are 50% in advance to start and 50% on delivery. Monthly plans are paid at the start of each month. We accept UPI and bank transfer, and every payment comes with an invoice. The amount and schedule are confirmed in writing before work begins.",
  },
];

/* ---------------------------------------------------------------- services */

export type ServiceExtra = {
  included: string[];
  /** Starting price in INR. null shows nothing on the card and adds no Offer to structured data. */
  startingPrice: number | null;
  /** e.g. "3–5 working days" or "Monthly". null shows nothing. */
  turnaround: string | null;
  /** Category slug of the related work on /work. */
  category: string | null;
};

// Prices stay hidden until set: add a real starting price (INR) per service when you have one.
const extra = (included: string[], category: string | null = null, turnaround: string | null = null): ServiceExtra => ({
  included,
  startingPrice: null,
  turnaround,
  category,
});
const MONTHLY = "Monthly plan";

// Keyed by the slug of the service title in /admin/services. Groups are set in src/config/services.ts.
export const SERVICE_EXTRAS: Record<string, ServiceExtra> = {
  // 1. Digital Marketing
  "social-media-management": extra(["Monthly content calendar", "Posts, carousels and Reels", "Captions and hashtags", "Monthly performance report"], "marketing-campaigns", MONTHLY),
  "instagram-and-facebook-marketing": extra(["Profile optimisation", "Content and Reels", "Boosted posts", "Engagement tracking"], "marketing-campaigns", MONTHLY),
  "google-ads-and-meta-ads": extra(["Campaign setup and targeting", "Ad copy and creatives", "Conversion tracking", "Weekly optimisation and reports"], "marketing-campaigns", MONTHLY),
  "seo-search-engine-optimization": extra(["SEO audit", "Keyword research", "On-page and technical fixes", "Local SEO and monthly reports"], null, MONTHLY),
  "lead-generation": extra(["Lead campaigns", "Landing pages and forms", "Lead tracking", "Leads to your CRM, sheet or WhatsApp"], "marketing-campaigns"),
  "social-media-strategy": extra(["Audience and competitor research", "Content pillars", "Platform plan", "Posting calendar and brand voice"]),
  // 2. Website & IT Development
  "business-website-development": extra(["Custom responsive design", "Contact and WhatsApp integration", "Basic SEO setup", "Training to update it"], "websites"),
  "e-commerce-website": extra(["Product catalogue", "Payment gateway", "Shipping and tax setup", "Order management"], "websites"),
  "landing-page-development": extra(["Conversion-focused copy and design", "Lead form", "Analytics and pixel tracking", "Variations for testing"], "websites"),
  "web-application-development": extra(["Requirements and planning", "Custom features", "User accounts and admin panel", "Deployment and support"], "websites"),
  "website-maintenance": extra(["Updates and backups", "Security and uptime monitoring", "Speed checks", "Monthly content changes"], null, MONTHLY),
  "domain-and-hosting-setup": extra(["Domain registration", "Hosting setup", "SSL certificate", "Business email"]),
  // 3. Branding & Creative Design
  "logo-design": extra(["Logo concepts", "Refinement rounds", "Colour and mono versions", "Files in every format"], "branding-and-design"),
  "brand-identity-design": extra(["Logo suite", "Colour palette and typography", "Brand graphics", "Brand guidelines"], "branding-and-design"),
  "business-card-design": extra(["Front and back design", "Versions for each person", "Print-ready files", "Printing on request"], "branding-and-design"),
  "brochure-and-banner-design": extra(["Brochures and flyers", "Standees and hoardings", "Print-ready files", "Digital versions"], "branding-and-design"),
  "social-media-creatives": extra(["Posts and carousels", "Stories", "Ad creatives", "Editable templates"], "branding-and-design"),
  "product-and-promotional-posters": extra(["Product posters", "Offer and sale creatives", "Festival posts", "Print and digital sizes"], "branding-and-design"),
  // 4. Video Production & Content
  "instagram-reels-creation": extra(["Hooks and scripts", "Shoot or your footage", "Captions, music and text", "Ready-to-post 9:16 files"], "reels-and-shorts"),
  "promotional-videos": extra(["Script and storyboard", "Shoot or stock footage", "Edit, music and graphics", "Versions for each platform"], "brand-films"),
  "business-advertisement-videos": extra(["Hook-first scripts", "Several lengths", "Every aspect ratio", "Variations for testing"], "commercials"),
  "video-editing": extra(["Story and pacing", "Sound design and mix", "Colour grade", "Captions and text"]),
  "youtube-video-editing": extra(["Tight cuts and B-roll", "Text, music and sound mix", "Thumbnail on request", "Clips for Shorts and Reels"], "youtube"),
  "motion-graphics": extra(["Animated titles", "Logo reveals", "Explainer animations", "Reusable templates"], "motion-graphics"),
  "product-photography": extra(["Shot list", "White and styled backgrounds", "Retouching", "Marketplace-ready sizes"]),
  "business-shoot-and-event-coverage": extra(["On-location shoot in Pune", "Photo and video coverage", "Highlight film", "Social media clips"]),
  // 5. Business & Technology Solutions
  "data-analytics-and-reporting": extra(["Data cleaning", "Reports and charts", "Key insights", "Recommendations"]),
  "excel-dashboard-development": extra(["Excel or Google Sheets", "Interactive charts and filters", "Automated calculations", "How-to guide"]),
  "business-automation": extra(["Process mapping", "Automated workflows", "App and sheet integrations", "Documentation"]),
  "crm-solutions": extra(["CRM setup", "Lead capture", "Sales pipeline", "Team training"]),
  "whatsapp-business-setup": extra(["Business profile", "Product catalogue", "Quick and auto replies", "Broadcast lists and labels"]),
  "google-business-profile-management": extra(["Profile setup and verification", "Optimisation and photos", "Regular posts", "Review replies"], null, MONTHLY),
};

/** For services added later in the admin. */
/**
 * One line per service for the compact cards on /services (the full
 * description is under "See details"). Keep it under about 40 characters so it
 * fits one line on a 360px phone. Services added in the admin use their
 * description instead.
 */
export const SERVICE_TAGLINES: Record<string, string> = {
  "social-media-management": "We run your accounts: posts and replies.",
  "instagram-and-facebook-marketing": "Promotions that win followers who buy.",
  "google-ads-and-meta-ads": "Ads that bring enquiries, on budget.",
  "seo-search-engine-optimization": "Get found on Google by local buyers.",
  "lead-generation": "A steady flow of enquiries to follow up.",
  "social-media-strategy": "A one-time plan your team can run.",
  "business-website-development": "A fast site that gets you calls.",
  "e-commerce-website": "An online store, ready to sell.",
  "landing-page-development": "One page, built to convert an offer.",
  "web-application-development": "Portals, bookings and internal tools.",
  "website-maintenance": "Updates, backups and fixes, monthly.",
  "domain-and-hosting-setup": "Domain, hosting and email, set up right.",
  "logo-design": "A logo people remember.",
  "brand-identity-design": "One consistent look, everywhere.",
  "business-card-design": "Visiting cards, ready to print.",
  "brochure-and-banner-design": "Print that explains your offer fast.",
  "social-media-creatives": "Designs only, ready for you to post.",
  "product-and-promotional-posters": "Posters for offers, launches, festivals.",
  "instagram-reels-creation": "Reels that hold attention from second one.",
  "promotional-videos": "Explains your business, product or event.",
  "business-advertisement-videos": "Short ads made to run as paid ads.",
  "video-editing": "Your footage, any length, cut and finished.",
  "youtube-video-editing": "Long videos edited for your YouTube channel.",
  "motion-graphics": "Animated titles, logos and explainers.",
  "product-photography": "Clean product photos for every channel.",
  "business-shoot-and-event-coverage": "Photo and video shoots across Pune.",
  "data-analytics-and-reporting": "Reports that show what's working.",
  "excel-dashboard-development": "Live dashboards in Excel or Sheets.",
  "business-automation": "Less data entry, faster follow-ups.",
  "crm-solutions": "Track every lead to the sale.",
  "whatsapp-business-setup": "Catalogue, quick replies, broadcasts.",
  "google-business-profile-management": "Show up on Google Maps nearby.",
};

/**
 * Delivery time for one-off work, from the guide in the FAQ ("How long does a
 * project take?"). Monthly services say "Monthly plan"; anything not listed
 * here shows "Confirmed with your quote". TODO: add real times for the rest.
 */
export const SERVICE_TURNAROUND: Record<string, string> = {
  "social-media-creatives": "2–3 working days",
  "product-and-promotional-posters": "2–3 working days",
  "logo-design": "5–7 working days",
  "instagram-reels-creation": "3–5 working days",
  "promotional-videos": "3–5 working days for a short promo",
  "business-website-development": "2–3 weeks",
  "e-commerce-website": "4–8 weeks, depending on features",
  "web-application-development": "4–8 weeks, depending on features",
};
export const TURNAROUND_FALLBACK = "Confirmed with your quote, before we start";

/** For services that sound alike: one line on how each differs from the others (shown under "See details"). */
export const SERVICE_DIFFERENCE: Record<string, string> = {
  "social-media-management":
    "We run your Instagram and Facebook every month: plan, design, post and reply. Choose this if you want it off your plate.",
  "instagram-and-facebook-marketing":
    "Focused on growth: promotions and boosted posts to win followers and customers. Often added on top of Social Media Management.",
  "social-media-strategy": "A one-time plan (what to post, where and why) for a team that will post itself. No posting by us.",
  "social-media-creatives": "Design only: posts, carousels, stories and ad creatives, delivered to you to post or run.",
  "video-editing": "Any video you've shot (event, interview, promo), edited into a finished file in any format.",
  "youtube-video-editing": "Only for long YouTube videos: pacing, B-roll and a clean mix that keep viewers watching, plus clips for Shorts.",
  "promotional-videos": "A video that introduces your business, product or event, for your website, social media or a launch.",
  "business-advertisement-videos": "A short ad (usually 15–30 seconds) built to run as a paid ad, with a hook and a call to action.",
};

export const DEFAULT_SERVICE: ServiceExtra = {
  included: [],
  startingPrice: null,
  turnaround: null,
  category: null,
};

// TODO: a range like "₹₹" or "₹5,000–₹1,00,000". Used in structured data only.
export const PRICE_RANGE: string | null = null;

/* ----------------------------------------------------------- about, contact */

// Drawn from the About copy.
export const VALUES = [
  { title: "Results first", text: "Every post, page and campaign has a job to do for the business, and we judge our work by whether it does it." },
  { title: "One team, one voice", text: "Marketing, design, video and technology are planned together, so your brand looks and sounds the same everywhere." },
  { title: "Clear and honest", text: "Plain-language plans, clear quotes and honest reports. If something isn't working, we say so and change it." },
];

/** Shown on /contact. null shows a neutral line with no promise. */
export const RESPONSE_TIME: string | null = "We reply to every enquiry within 24 hours.";
