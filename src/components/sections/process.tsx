import { process } from "@/content/home";
import { IconCard } from "@/components/sections/icon-card";
import { SectionHeading } from "@/components/sections/section-heading";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="mt-30 scroll-mt-28">
      <SectionHeading id="process-title" title={process.title} intro={process.intro} />
      <ol className="mx-auto mt-16 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {process.items.map((item) => (
          <li key={item.title}>
            <IconCard item={item} variant="roomy" />
          </li>
        ))}
      </ol>
    </section>
  );
}
