"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Category tabs for /services. Sticky under the header on phones (a
 * swipeable row), a wrapped row of chips on larger screens. The tab for the
 * group on screen is highlighted. Plain anchor links, so it works without JS.
 */
export default function ServiceTabs({ groups }: { groups: { slug: string; title: string; tab: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = groups.map((g) => document.getElementById(g.slug)).filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : Infinity);
        const top = [...visible.entries()].filter(([, y]) => y !== Infinity).sort((a, b) => a[1] - b[1])[0];
        setCurrent(top ? top[0] : null);
      },
      // A group counts as current while it crosses the band just below the sticky bars.
      { rootMargin: "-140px 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [groups]);

  // Keep the current tab in view inside the swipeable row.
  useEffect(() => {
    const list = listRef.current;
    const tab = current && list?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [current]);

  return (
    <nav aria-label="Service categories" className="sticky top-header z-float border-b border-line bg-surface/95 backdrop-blur-md md:static md:border-0 md:bg-transparent md:backdrop-blur-none">
      <ul ref={listRef} className="container-site snap-row flex gap-2 py-2.5 md:flex-wrap md:gap-3 md:overflow-visible md:py-0">
        {groups.map((g) => {
          const on = current === g.slug;
          return (
            <li key={g.slug} className="shrink-0 snap-start" data-tab={g.slug}>
              <a
                href={`#${g.slug}`}
                aria-current={on ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-body-sm font-semibold transition-colors duration-base ${
                  on ? "bg-ink text-on-dark" : "bg-paper text-ink hover:bg-line md:bg-surface md:ring-1 md:ring-line"
                }`}
              >
                <span className="md:hidden">{g.tab}</span>
                <span className="hidden md:inline">{g.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
