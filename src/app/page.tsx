import { homeSections } from "@/content/home";
import { CaseStudy } from "@/components/sections/case-study";
import { ContactCta } from "@/components/sections/contact-cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { SectionDots } from "@/components/sections/section-dots";
import { Services } from "@/components/sections/services";
import { Works } from "@/components/sections/works";

export default function Home() {
  return (
    <>
      <Hero />
      <Works />
      <Services />
      <CaseStudy />
      <Process />
      <ContactCta />
      <SectionDots sections={homeSections} />
    </>
  );
}
