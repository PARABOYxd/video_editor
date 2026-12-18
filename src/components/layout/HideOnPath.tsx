"use client";

import { usePathname } from "next/navigation";

/** Lets the layout leave out a block on some pages (the closing CTA on / and /contact, which have their own forms). */
export default function HideOnPath({ paths, children }: { paths: string[]; children: React.ReactNode }) {
  return paths.includes(usePathname()) ? null : children;
}
