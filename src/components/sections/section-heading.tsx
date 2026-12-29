import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { GhostType, type GhostPart } from "@/components/motion/ghost-type";

type SectionHeadingProps = {
  id: string;
  /** The title, or parts with their own styles (the process title: outline, then a lime block). */
  title: string | GhostPart[];
  intro?: string;
  /** Redesign (2026-12-27 23:36): "My works" and the process sit left. Home redesign (2026-12-28 03:14): "Creative services" and "Case study" are centred. */
  align?: "left" | "right" | "center";
  /** Draw the whole title in outline (text-outline), as "Creative services" (Home.jpg, 2026-12-28 03:14). */
  outline?: boolean;
  className?: string;
};

/** Section title (text-section, 96px) with an optional intro paragraph. Rises in on scroll, then types in (ghost fill). */
export function SectionHeading({ id, title, intro, align = "left", outline = false, className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mx-auto w-[calc(100%-2rem)] max-w-content",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className,
      )}
    >
      <h2 id={id} className={cn("text-section", outline && "text-outline [--outline-width:1.5px]")}>
        <GhostType text={title} />
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-body text-muted-foreground",
            align === "center" && "mx-auto max-w-[36rem]",
            align === "right" && "ml-auto max-w-[44rem]",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
