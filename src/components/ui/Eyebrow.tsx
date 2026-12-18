import clsx from "clsx";

type Props = React.HTMLAttributes<HTMLElement> & { as?: "p" | "h2"; tone?: "light" | "dark" };

/** Small plain label above a heading or a block of facts. Sentence case, no rule. */
export default function Eyebrow({ as: Tag = "p", tone = "light", className, children, ...props }: Props) {
  return (
    <Tag className={clsx("t-meta", tone === "dark" ? "text-muted" : "text-secondary", className)} {...props}>
      {children}
    </Tag>
  );
}
