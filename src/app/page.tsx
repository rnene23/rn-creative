import { homeSections } from "@/content/home";
import { CaseStudy } from "@/components/sections/case-study";
import { ContactCta } from "@/components/sections/contact-cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { SectionDots } from "@/components/sections/section-dots";
import { Services } from "@/components/sections/services";
import { Works } from "@/components/sections/works";
import { PageTransition } from "@/components/motion/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Works />
      <Services />
      <CaseStudy />
      {/* The light page grid behind the lower process cards and the contact card (2026-12-28 16:09). It is the first
          layer of this wrapper, so it always sits under the cards, never over them. */}
      <div className="relative isolate">
        <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-1/3 -bottom-section -z-10" />
        <Process />
        <ContactCta />
      </div>
      <SectionDots sections={homeSections} />
    </PageTransition>
  );
}
