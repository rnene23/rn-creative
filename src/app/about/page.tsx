import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/content/about";
import { contactCta, process, services } from "@/content/home";
import { LogoMark } from "@/components/layout/logo-mark";
import { IconCard } from "@/components/sections/icon-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageIntro } from "@/components/motion/page-intro";
import { PortraitScene } from "@/components/motion/scroll-scenes";
import { ExperienceLine } from "@/components/pages/experience-line";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PillLink } from "@/components/ui/pill-link";
import { Missing } from "@/components/ui/missing";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "About",
  description: "Randy Nene is a multidisciplinary designer expanding into front-end development.",
};

export default function AboutPage() {
  const portrait = contactCta.portrait;

  return (
    <PageTransition>
      <section aria-labelledby="about-title" className="mx-auto grid w-[calc(100%-2rem)] max-w-content items-end gap-10 pt-16 md:grid-cols-[7fr_5fr] md:pt-24">
        <PageIntro>
          <p data-intro-item data-intro-reveal className="flex items-center gap-2.5 text-eyebrow uppercase">
            <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
            {about.eyebrow}
          </p>
          <h1 id="about-title" data-intro-title data-intro-reveal className="mt-6 text-heading">
            {about.title}
          </h1>
          <p data-intro-item data-intro-reveal className="mt-6 max-w-[36rem] text-body text-muted-foreground">
            {about.intro}
          </p>
          <div data-intro-item data-intro-reveal className="mt-8">
            <PillLink href={about.resume.href} size="lg">
              {about.resume.label}
            </PillLink>
          </div>
        </PageIntro>

        {/* Portrait in the lime R on ink, as on the contact panel. Decorative. */}
        <PortraitScene className="relative aspect-[5/6] overflow-hidden rounded-lg bg-brand-ink">
          <div aria-hidden="true" className="absolute bottom-[-10%] left-[8%] aspect-[307/306] w-[84%]">
            <div data-scene-back className="absolute inset-0">
              <LogoMark shaded layer="back" className="w-full" />
            </div>
            {portrait ? (
              <div data-scene-portrait className="absolute inset-0">
                <Image
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt=""
                  priority
                  sizes="(min-width: 1152px) 600px, 90vw"
                  className="absolute top-[-17.3%] left-[-17.5%] h-auto w-[128.4%] max-w-none"
                />
              </div>
            ) : null}
            <div data-scene-front className="absolute inset-0">
              <LogoMark shaded layer="front" className="w-full" />
            </div>
          </div>
        </PortraitScene>
      </section>

      <section aria-labelledby="about-services" className="mt-30">
        <SectionHeading id="about-services" title={about.servicesTitle} intro={services.intro} />
        <StaggerList className="mx-auto mt-10 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item) => (
            <StaggerItem key={item.title}>
              <IconCard item={item} />
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <section aria-labelledby="about-process" className="mt-30">
        <SectionHeading id="about-process" title={about.processTitle} intro={process.intro} />
        <StaggerList as="ol" className="mx-auto mt-10 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {process.items.map((item) => (
            <StaggerItem key={item.title}>
              <IconCard item={item} variant="roomy" />
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <section aria-labelledby="about-tools" className="mx-auto mt-30 grid w-[calc(100%-2rem)] max-w-content gap-16 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 id="about-tools" className="text-subheading">
              {about.toolsTitle}
            </h2>
          </Reveal>
          <StaggerList className="mt-8 flex flex-wrap gap-3">
            {about.tools.map((tool) => (
              <StaggerItem key={tool}>
                <span className="smooth-chip inline-flex h-11 items-center rounded-full bg-card px-5 text-small font-semibold">
                  {tool}
                </span>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>

        <div>
          <Reveal>
            <h2 className="text-subheading">{about.experienceTitle}</h2>
          </Reveal>
          {/* The line draws down as the list scrolls in (Motion). */}
          <div className="relative mt-8 pl-8">
            <ExperienceLine />
            <StaggerList as="ol" className="flex flex-col gap-8">
              {about.experience.map((job, index) => (
                <StaggerItem key={index} className="relative">
                  <span className="absolute top-1.5 -left-8 size-3 rounded-full border-2 border-brand-ink bg-background" aria-hidden="true" />
                  <p className="text-title">{job.role ?? <Missing>role</Missing>}</p>
                  <p className="mt-2 flex flex-wrap gap-2 text-small text-muted-foreground">
                    {job.company ?? <Missing>company</Missing>}
                    {job.years ?? <Missing>years</Missing>}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </div>
      </section>

      <ContactCta />
    </PageTransition>
  );
}
