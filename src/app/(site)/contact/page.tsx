import { showWhatsApp } from "@/config/contact";
import { RESPONSE_TIME } from "@/config/content";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    title: "Contact Us: Get a Quote from a Pune Digital Agency",
    description:
      `Get a free quote for a website, social media, Google or Meta ads, SEO, branding or video in Pune. ${
        showWhatsApp ? "WhatsApp, call or send the form" : "Send the form or email us"
      }; we reply within 24 hours.`,
    path: "/contact",
    og: "contact",
  });
}

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const sp = await searchParams;
  const type = typeof sp.type === "string" ? sp.type : "";

  return (
    <Container className="pb-page-bottom pt-6">
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <div className="mt-8">
        <SectionHeader as="h1" title="Tell us what you need" description={RESPONSE_TIME ?? "Every enquiry gets a personal reply."} />
      </div>

      <div className="grid-12 mt-12 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <ContactForm defaultType={type} />
        </div>
        <aside aria-labelledby="direct-title" className="col-span-12 lg:col-span-4 lg:col-start-9">
          <h2 id="direct-title" className="t-h4 mb-4">
            Prefer to talk?
          </h2>
          <ContactDetails />
        </aside>
      </div>
    </Container>
  );
}
