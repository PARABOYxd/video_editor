import { showWhatsApp } from "@/config/contact";
import { PROCESS } from "@/config/content";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

/** Four steps on a dark band: a list on phones, four columns on desktop. */
export default function Process() {
  return (
    <Section id="process" bleed data-tone="dark" className="bg-media text-on-dark" aria-labelledby="process-title">
      <SectionHeader id="process-title" tone="dark" title="How we work" description="No long contracts to start. A clear plan, a fixed quote, and one person to talk to." />
      <ol data-reveal-group className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {PROCESS.map((step, i) => (
          <li key={i} className="border-t border-on-dark/20 pt-5">
            <span aria-hidden className="font-display text-h3 font-bold leading-none text-accent-on-dark">
              0{i + 1}
            </span>
            {/* Step 1 names WhatsApp only once there is a number to call. */}
            <h3 className="t-h4 mt-2">{i === 0 && !showWhatsApp ? "Tell us what you need" : step.title}</h3>
            <p className="mt-2 text-body text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
