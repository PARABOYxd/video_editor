import Button from "./Button";

type Props = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** A plain text link: bottom-right on desktop, under the text on phones. */
  cta?: { href: string; label: string };
  as?: "h1" | "h2";
  tone?: "light" | "dark" | "brand";
  /** Goes on the heading, for aria-labelledby. */
  id?: string;
  className?: string;
};

/** Section opener: heading, optional description and link. */
export default function SectionHeader({ title, description, cta, as: Tag = "h2", tone = "light", id, className = "" }: Props) {
  return (
    <div data-reveal className={`grid-12 items-end gap-y-5 ${className}`}>
      <div className="col-span-12 lg:col-span-8">
        <Tag id={id} className={`${Tag === "h1" ? "t-h1" : "t-h2"} text-balance`}>
          {title}
        </Tag>
        {description && <p className={`t-lead mt-5 ${tone === "dark" ? "text-muted" : tone === "brand" ? "text-on-brand-soft" : "text-secondary"}`}>{description}</p>}
      </div>
      {cta && (
        <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
          <Button href={cta.href} variant="link">
            {cta.label}
          </Button>
        </div>
      )}
    </div>
  );
}
