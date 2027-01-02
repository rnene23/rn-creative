import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Compass, Eye, Monitor, PackageCheck, Target, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { coverSize, getNextProject, getProject, nextLabel, projects, showWorkDetails, type Project } from "@/content/projects";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageIntro } from "@/components/motion/page-intro";
import { HoverCard, Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { PageTransition } from "@/components/motion/page-transition";
import { GhostType } from "@/components/motion/ghost-type";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ProjectGallery, type GalleryItem } from "@/components/pages/project-gallery";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project || !showWorkDetails) return {};
  return { title: project.meta.title, description: project.meta.description };
}

/** An icon for each card in the overview, by its label. */
const cardIcons: Record<string, LucideIcon> = {
  Platform: Monitor,
  Challenge: Target,
  "Design approach": Compass,
  "Design deliverables": PackageCheck,
  "What you'll see": Eye,
};

/** The gallery items: close-ups of the cover, or pictures of their own (a related case study links to its page). */
function itemsFor(project: Project): GalleryItem[] {
  const image = project.image;
  // Close-ups need the cover, so without one only the items with pictures of their own are listed.
  return (project.gallery ?? []).flatMap((slide): GalleryItem[] => {
    const link = { href: slide.href, tag: slide.tag };
    if ("image" in slide) return [{ ...slide.image, ...link, title: slide.caption, fit: slide.fit ?? "contain" }];
    if (!image) return [];
    const cover = { src: image.src, width: coverSize.width, height: coverSize.height };
    return [{ ...cover, ...link, title: slide.caption, alt: `${project.title}: ${slide.caption.toLowerCase()}`, crop: slide.crop, fit: "cover" }];
  });
}

/** What the gallery is called, by the kind of entry. */
const galleryHeading = { collection: "Projects in this collection", "case-study": "Key screens", work: "Highlights" } as const;

/** Detail section: the title sticks on the left while its content scrolls on the right. */
function CaseSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto mt-24 grid w-[calc(100%-2rem)] max-w-content gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
      <Reveal className="md:sticky md:top-28 md:self-start">
        <h2 id={id} className="text-subheading">
          <GhostType text={title} />
        </h2>
      </Reveal>
      <Reveal delay={0.1}>{children}</Reveal>
    </section>
  );
}

/** Grey stand-in with the same layout as the band, title and carousel, shown while the project streams in. */
function CaseStudySkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mx-2 -mt-[calc(var(--spacing-header)-0.5rem)] rounded-frame bg-dash-frame pt-header pb-48 sm:mx-3">
        <div className="mx-auto flex w-[calc(100%-2rem)] max-w-content flex-col items-center pt-24">
          <div className="h-4 w-48 rounded-full bg-white/60" />
          <div className="mt-6 h-14 w-full max-w-[36rem] rounded-full bg-white/60 md:h-20" />
          <div className="mt-6 h-5 w-full max-w-[28rem] rounded-full bg-white/60" />
          <div className="mt-8 h-12 w-44 rounded-full bg-white/60" />
        </div>
      </div>
      <div className="mx-auto -mt-36 aspect-[4/3] w-[calc(100%-2rem)] max-w-[52rem] rounded-card bg-white shadow-dash-frame" />
    </div>
  );
}

/**
 * The detail page itself, laid out after the reference category page (2026-12-28), in this site's design system:
 * 1. A dark band (as on the Work page) with All work, the eyebrow, title, intro and "Start a project".
 * 2. The cover, rising out of the band.
 * 3. Overview: the first section on the left; on the right, cards for the confirmed facts, the case study's
 *    at-a-glance lines or the other sections (What you'll see, Design approach).
 * 4. The case study's remaining sections (The solution, The outcome).
 * 5. The gallery: every project or screen in the category, as a grid or a list, each opening full size.
 * 6. The next project or collection as a card with its cover.
 * Copy guide v2.0: only supplied copy is shown, with no placeholders, generic process or invented results.
 *
 * It is the only part that reads the URL, so it sits inside <Suspense>: with Partial Prefetching, the rest of the
 * page is one shared shell for every project link (see "URL data outside of Suspense").
 */
async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  // Hidden for now (showWorkDetails in content/projects.ts).
  if (!project || !showWorkDetails) notFound();
  const next = getNextProject(slug);
  const items = itemsFor(project);

  const [lead, ...rest] = project.sections;
  // A case study tells its later sections in full; elsewhere they are short enough to sit in the overview cards.
  const caseStudy = project.kind === "case-study";
  const cards = [
    ...project.facts.map((fact) => ({ label: fact.label, value: fact.value })),
    ...(project.glance ?? []),
    ...(caseStudy ? [] : rest.map((section) => ({ label: section.title, value: section.body }))),
  ];

  return (
    <>
      <div className="relative isolate">
        {/* Frost site (2027-01-02): a rounded dash-frame window, reaching up behind the clear header. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 -top-[calc(var(--spacing-header)-0.5rem)] bottom-0 -z-10 overflow-hidden rounded-frame bg-dash-frame sm:inset-x-3 sm:-top-[calc(var(--spacing-header)-0.75rem)]">
          <div className="frost-grid absolute inset-0 [--grid-rows:4]" />
        </div>
        <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-8">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-sm text-small font-medium text-subtle-foreground transition-[color,box-shadow] duration-600 ease-smooth outline-none hover:text-brand-ink focus-visible:ring-3 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4 transition-transform duration-700 ease-smooth group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            All work
          </Link>
        </div>
        <PageIntro className="mx-auto flex w-[calc(100%-2rem)] max-w-content flex-col items-center pt-12 pb-44 text-center md:pt-16 md:pb-72">
          <p data-intro-item data-intro-reveal className="flex items-center gap-2 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
            <span className="size-2 rounded-full bg-brand-lime ring-[1.5px] ring-brand-ink" aria-hidden="true" />
            {project.eyebrow}
          </p>
          <h1 id="case-title" data-intro-title data-intro-reveal className="mt-6 max-w-[56rem] text-heading text-brand-ink">
            {project.title}
          </h1>
          <p data-intro-item data-intro-reveal className="mt-6 max-w-[40rem] text-body text-muted-foreground">
            {project.summary}
          </p>
          <div data-intro-item data-intro-reveal className="mt-8">
            <ArrowLink href={siteConfig.cta.href} size="lg">
              {siteConfig.cta.label}
            </ArrowLink>
          </div>
        </PageIntro>
      </div>

      {/* The cover rises out of the band. */}
      <Reveal className="mx-auto -mt-36 w-[calc(100%-2rem)] max-w-[52rem] md:-mt-64">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-white shadow-dash-frame ring-8 ring-white">
          {project.image ? (
            <Image src={project.image.src} alt={project.image.alt} fill priority sizes="(min-width: 864px) 832px, 100vw" className="object-cover" />
          ) : null}
        </div>
      </Reveal>

      {lead ? (
        <section aria-labelledby="overview-title" className="mx-auto mt-24 grid w-[calc(100%-2rem)] max-w-content gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <Reveal>
            <h2 id="overview-title" className="text-subheading">
              <GhostType text={lead.title} />
            </h2>
            <p className="mt-6 text-body text-muted-foreground">{lead.body}</p>
          </Reveal>
          {cards.length ? (
            <StaggerList className="grid content-start gap-4">
              {cards.map((card) => {
                const Icon = cardIcons[card.label] ?? Eye;
                return (
                  <StaggerItem key={card.label}>
                    <div className="flex gap-4 rounded-card bg-white p-5 shadow-dash-card">
                      {/* Grey tiles, as the other Frost cards: ink is kept for the one highlighted item of an area. */}
                      <span className="grid size-10 shrink-0 place-items-center rounded-tile bg-dash-panel text-brand-ink" aria-hidden="true">
                        <Icon className="size-4.5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">{card.label}</h3>
                        <p className="mt-1 text-small font-medium">{card.value}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerList>
          ) : null}
        </section>
      ) : null}

      {caseStudy
        ? rest.map((section, index) => (
            <CaseSection key={section.title} id={`section-${index}-title`} title={section.title}>
              <p className="text-body text-muted-foreground">{section.body}</p>
            </CaseSection>
          ))
        : null}

      {items.length ? (
        <div className="mt-28">
          <ProjectGallery items={items} headingId="gallery-title" heading={<GhostType text={galleryHeading[project.kind]} />} />
        </div>
      ) : null}

      {/* Next project or collection: one card with its cover, so the reader keeps going. */}
      <section aria-labelledby="next-title" className="mx-auto mt-28 w-[calc(100%-2rem)] max-w-content">
        <p id="next-title" className="flex items-center gap-2 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
          <span className="size-2 rounded-full bg-brand-ink" aria-hidden="true" />
          {nextLabel(next)}
        </p>
        <Reveal className="mt-6">
          <HoverCard press className="rounded-card bg-white shadow-dash-card">
            <Link
              href={`/work/${next.slug}`}
              className="group grid items-center gap-6 rounded-card p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring md:grid-cols-[2fr_3fr] md:gap-10"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-dash-panel">
                {next.image ? (
                  <Image
                    src={next.image.src}
                    alt={next.image.alt}
                    fill
                    sizes="(min-width: 1152px) 430px, (min-width: 768px) 38vw, 100vw"
                    className="object-cover transition-transform duration-1600 ease-smooth group-hover:scale-105 motion-reduce:transition-none"
                  />
                ) : null}
              </div>
              <div className="flex items-start justify-between gap-6 p-3 md:pr-5">
                <div>
                  <p className="font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">{next.category}</p>
                  <p className="mt-2 font-heading text-subheading">{next.title}</p>
                  <p className="mt-3 max-w-[28rem] text-small text-muted-foreground">{next.summary}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-lime shadow-dash-ink transition-[rotate,background-color,color] duration-900 ease-smooth group-hover:rotate-45 group-hover:bg-brand-lime group-hover:text-brand-ink motion-reduce:transition-none"
                >
                  <ArrowUpRight className="size-6" />
                </span>
              </div>
            </Link>
          </HoverCard>
        </Reveal>
      </section>
    </>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <ReadingProgress />
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
      <ContactCta />
    </PageTransition>
  );
}
