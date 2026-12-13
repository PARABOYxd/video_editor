import { Video } from "lucide-react";
import { MINIMAL_SHOOT } from "@/config/content";
import Button from "@/components/ui/Button";

/** Compact callout highlighting selective Pune video shoots alongside core editing services. */
export default function MinimalShootNote({ className = "" }: { className?: string }) {
  return (
    <div
      data-reveal
      className={`flex flex-col gap-6 border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8 ${className}`}
    >
      <div className="max-w-2xl">
        <p className="t-meta inline-flex items-center gap-2 text-secondary">
          <Video aria-hidden className="h-4 w-4 text-accent" strokeWidth={1.5} />
          {MINIMAL_SHOOT.eyebrow}
        </p>
        <h3 className="t-h4 mt-3">{MINIMAL_SHOOT.title}</h3>
        <p className="mt-2 text-body-sm text-secondary">{MINIMAL_SHOOT.description}</p>
      </div>
      <Button href={`/contact?type=${encodeURIComponent(MINIMAL_SHOOT.inquiryType)}`} variant="secondary" arrow className="shrink-0 self-start md:self-center">
        {MINIMAL_SHOOT.ctaLabel}
      </Button>
    </div>
  );
}
