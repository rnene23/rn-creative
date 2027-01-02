import { PageIntro } from "@/components/motion/page-intro";

type PageHeaderProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

/** Page title block: lime-dot eyebrow, display title and intro, with the GSAP intro. */
export function PageHeader({ id, eyebrow, title, intro, children }: PageHeaderProps) {
  return (
    <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 md:pt-24">
      <p data-intro-item data-intro-reveal className="flex items-center gap-2 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
        {/* Lime dot with an ink ring: lime alone is invisible on light (dashboard rule). */}
        <span className="size-2 rounded-full bg-brand-lime ring-[1.5px] ring-brand-ink" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 id={id} data-intro-title data-intro-reveal className="mt-6 max-w-[56rem] text-heading">
        {title}
      </h1>
      {intro ? (
        <p data-intro-item data-intro-reveal className="mt-6 max-w-[40rem] text-body text-muted-foreground">
          {intro}
        </p>
      ) : null}
      {children ? (
        <div data-intro-item data-intro-reveal className="mt-8">
          {children}
        </div>
      ) : null}
    </PageIntro>
  );
}
