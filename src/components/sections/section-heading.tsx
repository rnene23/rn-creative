import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  id: string;
  title: string;
  intro?: string;
};

/** Centred section title (text-section, 60px) with an optional intro paragraph. Rises in on scroll. */
export function SectionHeading({ id, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto w-[calc(100%-2rem)] max-w-content text-center">
      <h2 id={id} className="text-section">
        {title}
      </h2>
      {intro ? (
        <p className="mx-auto mt-6 max-w-[42rem] text-body text-muted-foreground">{intro}</p>
      ) : null}
    </Reveal>
  );
}
