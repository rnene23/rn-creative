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
      <Process />
      <ContactCta />
      <SectionDots sections={homeSections} />
    </PageTransition>
  );
}
