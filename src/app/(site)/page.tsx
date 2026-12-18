import { whatsappHref } from "@/config/contact";
import AboutPreview from "@/components/home/AboutPreview";
import EnquirySection from "@/components/home/EnquirySection";
import Faq from "@/components/home/Faq";
import FeaturedWork from "@/components/home/FeaturedWork";
import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import ReelsCreatives from "@/components/home/ReelsCreatives";
import ServicesPreview from "@/components/home/ServicesPreview";
import Showreel from "@/components/home/Showreel";
import SocialProof from "@/components/home/SocialProof";
import Testimonials from "@/components/home/Testimonials";
import CaseStudies from "@/components/portfolio/CaseStudies";
import JsonLd from "@/components/seo/JsonLd";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { getProfile, getProjects, getServices, getTestimonials } from "@/lib/content";
import { pageMetadata, siteJsonLd } from "@/lib/seo";
import { getCaseStudies, getClientLogos, getCreatives, getHeroReel, getHeroStats, getReels, getShowcaseTestimonials } from "@/lib/showcase";

// Refreshed immediately by revalidatePath() when the admin saves; this is a backstop.
export const revalidate = 3600;

export async function generateMetadata() {
  return pageMetadata({
    title: "Digital Marketing Agency in Pune | Websites, Ads, Branding | Rytora Studio",
    absolute: true,
    description:
      "Rytora Studio is a digital marketing agency in Pune: website development, social media, Google & Meta ads, SEO, logo design, Reels and business automation.",
    path: "/",
    og: "home",
  });
}

export default async function HomePage() {
  const [profile, projects, services, testimonials] = await Promise.all([getProfile(), getProjects(), getServices(), getTestimonials()]);
  const caseStudies = getCaseStudies();
  const creatives = getCreatives();
  const whatsapp = whatsappHref();
  const featured = projects.some((p) => p.featured) ? projects.filter((p) => p.featured) : projects;

  return (
    <>
      <JsonLd data={siteJsonLd(profile, services)} />
      <Hero profile={profile} whatsapp={whatsapp} stats={getHeroStats()} reel={getHeroReel()} creatives={creatives} />
      <SocialProof logos={getClientLogos()} />
      <ServicesPreview services={services} />

      {caseStudies.length > 0 ? (
        <Section id="work" aria-labelledby="work-title">
          <SectionHeader id="work-title" title="Recent work" description="What we did for clients, and what changed." cta={{ href: "/work", label: "See all work" }} />
          <div className="mt-12">
            <CaseStudies items={caseStudies.slice(0, 6)} carousel />
          </div>
        </Section>
      ) : (
        featured.length > 0 && <FeaturedWork projects={featured} total={projects.length} />
      )}

      <ReelsCreatives reels={getReels()} creatives={creatives} />
      <Showreel profile={profile} />
      <Process />
      <Testimonials items={testimonials} extra={getShowcaseTestimonials()} />
      <AboutPreview profile={profile} />
      <EnquirySection whatsapp={whatsapp} />
      <Faq />
    </>
  );
}
