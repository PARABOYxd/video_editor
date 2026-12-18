import type { Profile } from "./types";

/*
 * Starter content, written to the database on first run and served
 * read-only when there is no database. Everything is editable in /admin.
 *
 * - Rytora Studio is a digital marketing agency in Pune run by its two
 *   founders. Copy is first person plural, plain and short.
 * - Contact details are in src/config/contact.ts, not here.
 * - The services are grouped on the site by src/config/services.ts.
 * - There are no starter projects and no showreel. Only the studio's own
 *   work, added in /admin, appears on the site.
 * - There are no testimonials, numbers or client names. Add genuine ones only.
 */

export const seedProfile: Profile = {
  brandName: "Rytora Studio",
  shortName: "Rytora Studio",
  roleTitle: "Digital Marketing Agency",
  location: "Pune, India",
  availability: "Taking new projects",
  heroLabel: "Digital marketing agency in Pune",
  heroHeadline: "Websites, marketing, branding and video for Pune businesses.",
  heroText:
    "We build websites, run your social media, Google and Meta ads and SEO, design logos and creatives, shoot Reels and product photos, and set up dashboards, CRM and WhatsApp Business. One team for all of it.",
  footerBlurb: "Digital marketing, websites, branding, video and business tools for small businesses in Pune. Run by Rishab Jain and Kunal Gophane.",
  intro: "We are Rishab Jain and Kunal Gophane, the founders of Rytora Studio in Pune.",
  philosophy:
    "We judge our work by what it does for your business. A post, a website or a dashboard should bring in customers or save you time. If it does neither, we change it.",
  approach:
    "We start by understanding your business and your customers. Then we pick the few things that will make a difference, do them well, and show you the results every month.",
  experience:
    "We started Rytora Studio to give small businesses one team for everything online. Most owners we meet deal with a separate designer, ad person and website developer. We handle all of it, so the work fits together and you brief one team instead of four.",
  difference:
    "You talk to the two of us directly, not an account manager. The same people plan your work, do it and answer your calls.",
  software: [
    "Adobe Premiere Pro",
    "Adobe After Effects",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Figma",
    "Meta Business Suite",
    "Google Ads",
    "Google Analytics",
    "Google Search Console",
    "Next.js",
    "React",
    "Microsoft Excel",
  ],
  team: [
    {
      name: "Rishab Jain",
      role: "Co-founder · Websites, strategy and business tools",
      photoUrl: "/images/founders/rishab-jain.jpg",
      bio: "Plans your marketing, builds websites and sets up dashboards, CRM and automation. Also edits ads and YouTube videos.",
    },
    {
      name: "Kunal Gophane",
      role: "Co-founder · Social media, design and video",
      photoUrl: "/images/founders/kunal-gophane.jpg",
      bio: "Runs social media accounts and designs logos, posts and print. Edits Reels and makes motion graphics.",
    },
  ],
  // Contact details come from src/config/contact.ts; these are not shown.
  email: "",
  phone: "",
  whatsapp: "",
  socials: [],
  showreelUrl: "",
  showreelPoster: "",
};

export const seedCategories = [
  "Reels & Shorts",
  "YouTube",
  "Brand Films",
  "Commercials",
  "Travel",
  "Motion Graphics",
  "Websites",
  "Branding & Design",
  "Marketing Campaigns",
];

export type SeedService = { title: string; description: string; deliverables: string; idealFor: string; process: string };

export const seedServices: SeedService[] = [
  /* ------------------------------------------------ 1. Digital Marketing */
  {
    title: "Social Media Management",
    description: "We plan, design and post on your Instagram and Facebook, write the captions and reply to comments. Your pages stay active without you doing it.",
    deliverables: "A monthly content calendar, designed posts and Reels, captions and hashtags, scheduled publishing and a monthly report.",
    idealFor: "Businesses that know they should post regularly but don't have the time or a team to do it.",
    process: "We learn your business and audience, agree a monthly plan, create and schedule the content, then review results with you each month.",
  },
  {
    title: "Instagram & Facebook Marketing",
    description: "Grow a following that turns into customers, with content, community management and promotions built for Instagram and Facebook.",
    deliverables: "Profile optimisation, content and Reels, story ideas, boosted posts where useful, and engagement tracking.",
    idealFor: "Local businesses, shops, restaurants, clinics and D2C brands selling to customers on Meta platforms.",
    process: "We audit your pages, set goals, publish and promote content, and adjust each month based on what your audience responds to.",
  },
  {
    title: "Google Ads & Meta Ads",
    description: "Paid campaigns on Google Search, YouTube, Instagram and Facebook, set up to bring enquiries and sales within your budget.",
    deliverables: "Campaign setup, audience targeting, ad copy and creatives, conversion tracking, ongoing optimisation and clear spend reports.",
    idealFor: "Businesses ready to invest in ads for leads, bookings or online sales.",
    process: "We define the goal and budget, set up tracking, launch test campaigns, then move spend to what performs and report on results.",
  },
  {
    title: "SEO (Search Engine Optimization)",
    description: "Help customers find you on Google, with on-page fixes, content and local SEO for the searches that matter to your business.",
    deliverables: "An SEO audit, keyword plan, on-page and technical fixes, content recommendations and monthly ranking reports.",
    idealFor: "Businesses with a website that want steady traffic and enquiries from search, without paying for every click.",
    process: "We audit your site, research keywords, fix what holds it back, then build content and local signals month by month.",
  },
  {
    title: "Lead Generation",
    description: "A system that brings in enquiries: targeted ads, a landing page or form that converts, and a clear way to follow up.",
    deliverables: "Lead campaigns, landing pages or lead forms, tracking, and leads delivered to your email, sheet, CRM or WhatsApp.",
    idealFor: "Service businesses, real estate, education, clinics and B2B companies that grow through enquiries.",
    process: "We define your ideal customer, build the offer and the funnel, run campaigns, and improve lead quality and cost over time.",
  },
  {
    title: "Social Media Strategy",
    description: "A clear plan for what to post, where and why, built around your audience and business goals.",
    deliverables: "Audience and competitor research, platform plan, content pillars, a posting calendar and a brand voice guide.",
    idealFor: "Businesses starting out on social media, or those posting regularly without seeing results.",
    process: "We research your audience and competitors, run a strategy session with you, then deliver a documented plan your team can follow.",
  },

  /* ----------------------------------------- 2. Website & IT Development */
  {
    title: "Business Website Development",
    description: "A fast, mobile-friendly website that explains what you do and makes it easy for customers to call, message or enquire.",
    deliverables: "A custom-designed responsive website, contact and WhatsApp integration, basic SEO setup and training to update it.",
    idealFor: "Shops, clinics, consultants, startups and service businesses that need a proper website.",
    process: "We plan the pages and content with you, design, build and test the site, then launch it and hand over the controls.",
  },
  {
    title: "E-commerce Website",
    description: "An online store with product catalogue, cart, payments and order management, ready to sell from day one.",
    deliverables: "A store with product pages, payment gateway, shipping and tax setup, order notifications and an admin to manage it.",
    idealFor: "Retailers, D2C brands and makers who want to sell online on their own website.",
    process: "We set up the platform, design the store, add your products, connect payments and shipping, test checkout and launch.",
  },
  {
    title: "Landing Page Development",
    description: "A single focused page for a campaign, product or offer, built to turn visitors into enquiries or sales.",
    deliverables: "A designed and built landing page, lead form, analytics and ad-pixel tracking, and quick variations for testing.",
    idealFor: "Ad campaigns, product launches, events, courses and lead generation.",
    process: "We agree the offer and the action you want, write and design the page, connect tracking and forms, then launch.",
  },
  {
    title: "Web Application Development",
    description: "Custom web software for your business: portals, booking systems, internal tools and dashboards built to your workflow.",
    deliverables: "A tested, deployed web application with user accounts and an admin panel, plus documentation.",
    idealFor: "Businesses whose needs go beyond a standard website, or that are outgrowing spreadsheets.",
    process: "We map your requirements, agree the scope and milestones, build in stages with regular demos, then deploy and support it.",
  },
  {
    title: "Website Maintenance",
    description: "Keep your website secure, backed up and up to date, with content changes handled for you.",
    deliverables: "Regular updates, backups, security and uptime monitoring, speed checks and a set number of content changes each month.",
    idealFor: "Businesses with an existing website and no one in-house to look after it.",
    process: "We review your site, agree a monthly plan, then handle updates, fixes and change requests as they come in.",
  },
  {
    title: "Domain & Hosting Setup",
    description: "We register your domain, set up reliable hosting and business email, and connect everything correctly.",
    deliverables: "Domain registration or transfer, hosting setup, SSL certificate, DNS configuration and business email accounts.",
    idealFor: "New businesses getting online, and anyone moving to a better host or setting up email on their own domain.",
    process: "We recommend the right plan, set it up in your name, configure everything and hand over the logins.",
  },

  /* --------------------------------------- 3. Branding & Creative Design */
  {
    title: "Logo Design",
    description: "A logo that is easy to recognise and works everywhere, from a shop board to an Instagram profile picture.",
    deliverables: "Logo concepts, refinement rounds, and final files in every format you need (colour, black, white, PNG, SVG and PDF).",
    idealFor: "New businesses, rebrands and businesses whose current logo no longer fits.",
    process: "We learn about your business and taste, present concepts, refine your chosen direction, then deliver the final files.",
  },
  {
    title: "Brand Identity Design",
    description: "A complete visual identity, with logo, colours, typography and style, so your brand looks consistent everywhere.",
    deliverables: "Logo suite, colour palette, typography, brand patterns or graphics, and a brand guidelines document.",
    idealFor: "Businesses launching, rebranding or growing a team that needs to stay on-brand.",
    process: "We research your market, define the brand's personality, design the identity, then document how to use it.",
  },
  {
    title: "Business Card Design",
    description: "Visiting cards in your brand colours and fonts, ready to print.",
    deliverables: "Front and back designs, print-ready files, and versions for each team member.",
    idealFor: "Professionals, teams and businesses meeting clients in person.",
    process: "We design from your brand, refine it with you, and deliver files ready for your printer, or arrange printing.",
  },
  {
    title: "Brochure & Banner Design",
    description: "Brochures, flyers, standees, hoardings and banners that explain your offer clearly.",
    deliverables: "Print-ready designs in the sizes you need, plus digital versions for WhatsApp and email.",
    idealFor: "Product catalogues, events, exhibitions, store branding and promotions.",
    process: "We gather your content, design a layout, refine it with you, then deliver print-ready files.",
  },
  {
    title: "Social Media Creatives",
    description: "Posts, carousels, stories and ad creatives in your brand style.",
    deliverables: "Designed posts, carousels and stories in the right sizes for each platform, plus editable templates on request.",
    idealFor: "Brands posting regularly, running ads, or needing a consistent look across their feed.",
    process: "We set a visual style for your feed, design to your content calendar and revise with your feedback.",
  },
  {
    title: "Product & Promotional Posters",
    description: "Posters for products, offers, launches and festivals, for print and WhatsApp.",
    deliverables: "Poster designs in digital and print sizes, with festival and offer variations on request.",
    idealFor: "Product launches, sales, festive campaigns, events and retail promotions.",
    process: "You share the product and the offer, we design concepts, refine them and deliver every size you need.",
  },

  /* -------------------------------------- 4. Video Production & Content */
  {
    title: "Instagram Reels Creation",
    description: "Short vertical videos, planned, shot or edited, and cut to hold attention from the first second.",
    deliverables: "Edited 9:16 Reels with captions, music and text, plus hook and script ideas.",
    idealFor: "Brands, creators and businesses that want reach and engagement on Instagram, YouTube Shorts and Facebook.",
    process: "We plan topics and hooks, shoot or collect your footage, edit and caption, then deliver ready-to-post files.",
  },
  {
    title: "Promotional Videos",
    description: "Videos that present your business, product or event clearly and make people want to know more.",
    deliverables: "A finished promo video with music, graphics and captions, in the formats each platform needs.",
    idealFor: "Product launches, company introductions, events, offers and websites.",
    process: "We agree the message and script, plan the shoot or footage, edit and finish, and revise with you.",
  },
  {
    title: "Business Advertisement Videos",
    description: "Short ad films built for performance on Instagram, Facebook and YouTube, with a clear hook and a call to action.",
    deliverables: "Ad videos in several lengths and aspect ratios, with variations for testing.",
    idealFor: "Businesses running paid campaigns that need creatives that convert.",
    process: "We write the hook and script, produce or edit the ad, and deliver versions for each placement and test.",
  },
  {
    title: "Video Editing",
    description: "We edit your footage into a finished video: cuts, music, sound, colour, text and captions.",
    deliverables: "A finished edit in the formats you need: 16:9 for YouTube, 9:16 for Reels and Shorts, with or without captions.",
    idealFor: "YouTube channels, podcasts, brand films, corporate videos, travel and event films.",
    process: "You share the footage and references, we send a first cut, refine it with your feedback, then deliver the masters.",
  },
  {
    title: "YouTube Video Editing",
    description: "Long videos for your YouTube channel, edited so people keep watching: tight cuts, B-roll, text, music and a clean sound mix.",
    deliverables: "A 16:9 video ready to upload, a thumbnail on request, chapter timestamps and short clips for Shorts and Reels.",
    idealFor: "Business channels, coaches, educators, podcasts and creators who post every week.",
    process: "You upload your raw footage, we edit and send a first cut, you give feedback, and we deliver the final video.",
  },
  {
    title: "Motion Graphics",
    description: "Animated titles, logo reveals, explainer animations and on-screen text in your brand style.",
    deliverables: "Rendered animations for video and social media, plus reusable title templates where useful.",
    idealFor: "Ads, explainer videos, YouTube channels, presentations and brands that want a consistent look in video.",
    process: "We design frames from your brand, animate them, and adjust timing with your feedback.",
  },
  {
    title: "Product Photography",
    description: "Clean, well-lit product photos for your website, marketplaces, catalogues and social media.",
    deliverables: "Edited product photos on white or styled backgrounds, sized for websites, Amazon, Flipkart and Instagram.",
    idealFor: "E-commerce stores, D2C brands, restaurants and manufacturers.",
    process: "We agree a shot list, photograph your products in Pune, retouch the images and deliver them in every size you need.",
  },
  {
    title: "Business Shoot & Event Coverage",
    description: "On-location photo and video shoots for your business, team, space or event in and around Pune.",
    deliverables: "Edited photos and a highlight video, plus short Reels from the day.",
    idealFor: "Office and store shoots, team photos, launches, corporate events and exhibitions.",
    process: "We plan the shoot with you, cover it on the day, then edit and deliver photos, a highlight film and social clips.",
  },

  /* ---------------------------------- 5. Business & Technology Solutions */
  {
    title: "Data Analytics & Reporting",
    description: "Turn your sales, marketing and operations data into clear reports that show what is working.",
    deliverables: "Cleaned and combined data, regular reports with charts and insights, and recommendations.",
    idealFor: "Businesses with data spread across sheets, tools and platforms but no clear picture.",
    process: "We understand the decisions you need to make, collect and clean the data, build the reports and walk you through them.",
  },
  {
    title: "Excel Dashboard Development",
    description: "Interactive Excel or Google Sheets dashboards for sales, stock, finance or staff, that update as your data changes.",
    deliverables: "A dashboard workbook with charts, filters and automated calculations, plus a short guide on using it.",
    idealFor: "Owners and managers who track the business in spreadsheets and want it at a glance.",
    process: "We agree the numbers you want to see, structure your data, build the dashboard and train you to keep it updated.",
  },
  {
    title: "Business Automation",
    description: "Automate repetitive work, such as data entry, follow-ups, invoices and reports, so your team can focus on customers.",
    deliverables: "Automated workflows connecting your forms, sheets, email, WhatsApp and apps, with documentation.",
    idealFor: "Growing businesses where people spend hours on manual, repeatable tasks.",
    process: "We map your current process, find what can be automated, build and test the workflows, then hand them over.",
  },
  {
    title: "CRM Solutions",
    description: "Set up a CRM to track every lead and customer, from the first enquiry to the sale and beyond.",
    deliverables: "CRM setup and customisation, lead capture from your website and ads, sales pipeline, data import and team training.",
    idealFor: "Sales teams and service businesses losing track of leads in notebooks, WhatsApp chats or sheets.",
    process: "We understand your sales process, choose or configure the right CRM, connect your lead sources and train your team.",
  },
  {
    title: "WhatsApp Business Setup",
    description: "WhatsApp Business set up properly: catalogue, quick replies, auto-messages and broadcast lists.",
    deliverables: "WhatsApp Business profile and catalogue setup, greeting and away messages, quick replies, labels and an optional API setup.",
    idealFor: "Businesses that talk to customers on WhatsApp every day.",
    process: "We set up and organise your account, create templates and catalogue, and show your team how to use it well.",
  },
  {
    title: "Google Business Profile Management",
    description: "Show up on Google Maps and local search, with a complete, active and well-reviewed Business Profile.",
    deliverables: "Profile setup or verification, optimisation, photos, regular posts, review replies and monthly insights.",
    idealFor: "Local businesses: shops, restaurants, clinics, salons, gyms and service providers.",
    process: "We claim and optimise your profile, keep it updated with posts and photos, and help you collect and answer reviews.",
  },
];
