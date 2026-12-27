import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { GhostType } from "@/components/motion/ghost-type";

type SectionHeadingProps = {
  id: string;
  title: string;
  intro?: string;
  /** Redesign (2026-12-27 23:36): "My works" and the process sit left, "Design services" sits right. */
  align?: "left" | "right" | "center";
  className?: string;
};

/** Section title (text-section, 96px) with an optional intro paragraph. Rises in on scroll, then types in (ghost fill). */
export function SectionHeading({ id, title, intro, align = "left", className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mx-auto w-[calc(100%-2rem)] max-w-content",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className,
      )}
    >
      <h2 id={id} className="text-section">
        <GhostType text={title} />
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-body text-muted-foreground",
            align === "center" && "mx-auto max-w-[42rem]",
            align === "right" && "ml-auto max-w-[44rem]",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
