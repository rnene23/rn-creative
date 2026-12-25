"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Section = { id: string; label: string };

/**
 * Fixed side navigation (large screens). The section crossing the middle of
 * the viewport is shown as a long bar; the others are dots.
 */
export function SectionDots({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Page sections" className="fixed top-1/2 right-3.5 z-30 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-center gap-2">
        {sections.map((section) => {
          const isActive = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? "true" : undefined}
                className="group block rounded-full p-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    "block w-3 rounded-full transition-all duration-300 motion-reduce:transition-none",
                    isActive
                      ? "h-25 bg-muted-foreground"
                      : "h-3 bg-border group-hover:bg-subtle-foreground",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
