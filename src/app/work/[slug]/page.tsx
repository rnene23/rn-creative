import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ImageIcon } from "lucide-react";
import { process } from "@/content/home";
import { getNextProject, getProject, projects, type Project } from "@/content/projects";
import { PageHeader } from "@/components/pages/page-header";
import { ContactCta } from "@/components/sections/contact-cta";
import { CaseStudyScene } from "@/components/motion/scroll-scenes";
import { HoverCard, Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { Missing } from "@/components/ui/missing";
import { PageTransition } from "@/components/motion/page-transition";
import { GhostType } from "@/components/motion/ghost-type";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.summary ?? `${project.category} case study by Randy Nene.` };
}

/** Grey slot for a picture not supplied yet. */
function ImageSlot({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-muted ${className ?? ""}`}>
      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
        <ImageIcon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}

/** Case study section: the title sticks on the left while its content scrolls on the right. */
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

function Meta({ project }: { project: Project }) {
  const rows = [
    { label: "Role", value: project.role, missing: "role" },
    { label: "Year", value: project.year, missing: "year" },
    { label: "Platform", value: project.platform, missing: "platform" },
    { label: "Tools", value: project.tools?.join(", ") ?? null, missing: "tools" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 md:grid-cols-4">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-caption text-subtle-foreground">{row.label}</dt>
          <dd className="mt-1.5 text-small font-medium">{row.value ?? <Missing>{row.missing}</Missing>}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Grey stand-in with the same layout as the header and cover, shown while the project streams in. */
function CaseStudySkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 md:pt-24">
        <div className="h-4 w-48 rounded-full bg-muted" />
        <div className="mt-6 h-14 max-w-[40rem] rounded-md bg-muted md:h-20" />
        <div className="mt-6 h-5 max-w-[32rem] rounded-full bg-muted" />
        <div className="mt-8 h-16 border-t border-border pt-6" />
      </div>
      <div className="mx-auto mt-14 aspect-[16/9] w-[calc(100%-2rem)] max-w-content rounded-lg bg-muted" />
    </div>
  );
}

/**
 * The case study itself. It is the only part that reads the URL, so it sits
 * inside <Suspense>: with Partial Prefetching, the rest of the page is one
 * shared shell for every project link (see "URL data outside of Suspense").
 */
async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  const glance = [
    { label: "Problem", value: project.problem, missing: "the problem in one line" },
    { label: "Solution", value: project.solution, missing: "the solution in one line" },
    { label: "Result", value: project.result, missing: "the result, with a number if you have one" },
  ];

  return (
    <>
      <PageHeader
        id="case-title"
        eyebrow={`Case study · ${project.category}`}
        title={project.title}
        intro={project.summary ?? <Missing>a one-line summary</Missing>}
      >
        <Meta project={project} />
      </PageHeader>

      {/* Cover: opens from an inset wipe and settles from a zoom as it scrolls in (GSAP). */}
      <CaseStudyScene className="mx-auto mt-14 w-[calc(100%-2rem)] max-w-content">
        <div data-scene-media className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
          {project.image ? (
            <div data-scene-zoom className="absolute inset-0">
              <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1152px) 1120px, 100vw" className="object-cover" priority />
            </div>
          ) : (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              Cover image needed
            </span>
          )}
        </div>
      </CaseStudyScene>

      {/* At a glance: the three lines a hiring manager reads first. */}
      <section aria-labelledby="glance-title" className="mx-auto mt-16 w-[calc(100%-2rem)] max-w-content">
        <h2 id="glance-title" className="sr-only">
          At a glance
        </h2>
        <StaggerList className="grid gap-6 md:grid-cols-3">
          {glance.map((item) => (
            <StaggerItem key={item.label}>
              <div className="h-full rounded-lg bg-card p-6">
                <p className="flex items-center gap-2.5 text-eyebrow uppercase">
                  <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
                  {item.label}
                </p>
                <p className="mt-4 text-body">{item.value ?? <Missing>{item.missing}</Missing>}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <CaseSection id="challenge-title" title="The challenge">
        <p className="text-body text-muted-foreground">
          {project.problem ?? <Missing>who the users are, what was hard for them, and why it mattered to the business</Missing>}
        </p>
      </CaseSection>

      <CaseSection id="process-title" title="Process">
        <p className="text-body text-muted-foreground">
          <Missing>the research, decisions and trade-offs for this project</Missing>
        </p>
        <StaggerList as="ol" className="mt-8 grid gap-3 sm:grid-cols-2">
          {process.items.map((step, index) => (
            <StaggerItem key={step.title}>
              <div className="flex items-center gap-4 rounded-lg bg-card p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-tile bg-brand-ink font-heading text-small font-bold text-brand-lime">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-title">{step.title}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </CaseSection>

      <CaseSection id="solution-title" title="The solution">
        <p className="text-body text-muted-foreground">
          {project.solution ?? <Missing>the key screens and the thinking behind them</Missing>}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <ImageSlot label="Screen needed" className="aspect-[4/5]" />
          <ImageSlot label="Screen needed" className="aspect-[4/5] sm:mt-12" />
        </div>
      </CaseSection>

      <CaseSection id="outcome-title" title="The outcome">
        <p className="text-body text-muted-foreground">
          {project.result ?? <Missing>what changed after launch</Missing>}
        </p>
        <StaggerList className="mt-8 grid gap-6 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <StaggerItem key={n}>
              <div className="rounded-lg bg-card p-6">
                <p className="font-heading text-subheading text-subtle-foreground">—</p>
                <p className="mt-2">
                  <Missing>result {n}</Missing>
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </CaseSection>

      {/* Next project: one big link, so the reader keeps going. */}
      <section aria-label="Next project" className="mx-auto mt-28 w-[calc(100%-2rem)] max-w-content">
        <Reveal>
          <HoverCard press className="rounded-lg bg-card">
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-between gap-6 rounded-lg p-6 outline-none focus-visible:ring-3 focus-visible:ring-ring sm:p-10"
            >
              <div>
                <p className="text-eyebrow text-subtle-foreground uppercase">Next project</p>
                <p className="mt-3 font-heading text-subheading">{next.title}</p>
                <p className="mt-2 text-small text-muted-foreground">{next.category}</p>
              </div>
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-lime transition-[rotate,background-color,color] duration-900 ease-smooth group-hover:rotate-45 group-hover:bg-brand-lime group-hover:text-brand-ink motion-reduce:transition-none"
              >
                <ArrowUpRight className="size-6" />
              </span>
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
      <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-8">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-sm text-small font-medium text-muted-foreground transition-[color,box-shadow] duration-600 ease-smooth outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4 transition-transform duration-700 ease-smooth group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          All work
        </Link>
      </div>
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
      <ContactCta />
    </PageTransition>
  );
}
