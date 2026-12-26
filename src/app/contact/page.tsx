import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { contact } from "@/content/contact";
import { PageHeader } from "@/components/pages/page-header";
import { HoverCard, Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Missing } from "@/components/ui/missing";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Randy Nene: freelance, collaborations and full-time roles.",
};

// No form yet: sending one needs an email service, which is not approved.
export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader id="contact-title" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />

      <section aria-labelledby="channels-title" className="mx-auto mt-16 w-[calc(100%-2rem)] max-w-content">
        <h2 id="channels-title" className="sr-only">
          {contact.channelsTitle}
        </h2>
        <StaggerList className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contact.channels.map((channel) => (
            <StaggerItem key={channel.label}>
              <HoverCard press={Boolean(channel.href)} className="h-full rounded-lg bg-card">
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="group flex h-full flex-col justify-between gap-10 rounded-lg p-6 outline-none focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    <ChannelBody label={channel.label} value={channel.value} />
                  </a>
                ) : (
                  <div className="flex h-full flex-col justify-between gap-10 p-6">
                    <ChannelBody label={channel.label} value={channel.value} />
                  </div>
                )}
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <div className="mx-auto mt-24 mb-10 grid w-[calc(100%-2rem)] max-w-content gap-16 md:grid-cols-2 lg:mb-16">
        <section aria-labelledby="brief-title">
          <Reveal>
            <h2 id="brief-title" className="text-subheading">
              {contact.briefTitle}
            </h2>
            <p className="mt-4 text-body text-muted-foreground">{contact.briefIntro}</p>
          </Reveal>
          <StaggerList as="ol" className="mt-8 flex flex-col gap-3">
            {contact.brief.map((line) => (
              <StaggerItem key={line}>
                <div className="flex items-center gap-4 rounded-lg bg-card p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-brand-ink text-brand-lime" aria-hidden="true">
                    <Check className="size-4" />
                  </span>
                  <span className="text-small font-medium">{line}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </section>

        <section aria-labelledby="faq-title">
          <Reveal>
            <h2 id="faq-title" className="text-subheading">
              {contact.faqTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 rounded-lg bg-card px-6 py-2">
            <Accordion type="single" collapsible>
              {contact.faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="py-5 font-heading text-body font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-small text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </section>
      </div>
    </PageTransition>
  );
}

function ChannelBody({ label, value }: { label: string; value: string | null }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-eyebrow uppercase">{label}</p>
        <span className="grid size-9 place-items-center rounded-full bg-brand-ink text-brand-lime transition-[rotate,background-color,color] duration-900 ease-smooth group-hover:rotate-45 group-hover:bg-brand-lime group-hover:text-brand-ink motion-reduce:transition-none" aria-hidden="true">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <p className="text-title break-all">{value ?? <Missing>{label === "Email" ? "public email" : "profile URL"}</Missing>}</p>
    </>
  );
}
