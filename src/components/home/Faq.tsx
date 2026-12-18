import { showWhatsApp } from "@/config/contact";
import { FAQ } from "@/config/content";
import { faqJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import Accordion from "./Accordion";

export default function Faq() {
  const items = FAQ.filter((f) => f.question.trim() && f.answer.trim());
  if (!items.length) return null;

  return (
    <Section id="faq" bleed className="bg-surface" innerClassName="grid-12 gap-y-10" aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(items)} />
      <div data-reveal className="col-span-12 lg:col-span-4">
        <h2 id="faq-title" className="t-h2">
          Common questions
        </h2>
        <p className="mt-5 max-w-sm text-body text-secondary">Something else on your mind? {showWhatsApp ? "Ask us on WhatsApp or in the form." : "Ask us through the form, or email us."}</p>
        <Button href="/contact" variant="link" className="mt-4">
          Ask a question
        </Button>
      </div>
      <div data-reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
        <Accordion items={items} />
      </div>
    </Section>
  );
}
