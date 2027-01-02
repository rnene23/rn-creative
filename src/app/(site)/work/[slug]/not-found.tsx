import { ArrowLink } from "@/components/ui/arrow-link";

/** Shown for a /work/<slug> that is not in content/projects.ts (copy guide v2.0, section 8). */
export default function ProjectNotFound() {
  return (
    <section aria-labelledby="not-found-title" className="mx-auto w-[calc(100%-2rem)] max-w-content py-24 md:py-32">
      <h1 id="not-found-title" className="text-heading">
        This project isn&apos;t available.
      </h1>
      <ArrowLink href="/work" tone="ink" size="lg" className="mt-8">
        Back to work
      </ArrowLink>
    </section>
  );
}
