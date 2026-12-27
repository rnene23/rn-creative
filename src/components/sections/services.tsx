"use client";

import { useId, useState } from "react";
import { CodeXml, MousePointer2, Plus } from "lucide-react";
import { services, type ServiceItem } from "@/content/home";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/sections/section-heading";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";

// Colours per card. Lime is only ever a background here: ink text sits on it,
// and the lime round button and code bar sit on ink.
const TONES = {
  white: {
    card: "bg-card text-foreground",
    number: "text-subtle-foreground",
    body: "text-muted-foreground",
    tag: "bg-background text-foreground",
    button: "bg-brand-ink text-brand-lime",
    focus: "focus-visible:ring-ring focus-visible:ring-offset-card",
  },
  lime: {
    card: "bg-brand-lime text-brand-ink",
    number: "text-brand-ink/70",
    body: "text-brand-ink/80",
    tag: "bg-white/45 text-brand-ink",
    button: "bg-brand-ink text-brand-lime",
    focus: "focus-visible:ring-brand-ink focus-visible:ring-offset-brand-lime",
  },
  ink: {
    card: "bg-brand-ink text-white",
    number: "text-white/60",
    body: "text-white/75",
    tag: "bg-white/10 text-white",
    button: "bg-brand-lime text-brand-ink",
    focus: "focus-visible:ring-white focus-visible:ring-offset-brand-ink",
  },
} satisfies Record<ServiceItem["tone"], Record<string, string>>;

/** The small drawing in the open card's top right. Decorative. */
function ServiceArt({ art }: { art: ServiceItem["art"] }) {
  if (art === "interface") {
    // A layout of grey blocks with a lime tile and a cursor: interface design.
    return (
      <div className="grid h-36 w-53 grid-cols-[3.5rem_1fr_1fr] grid-rows-[2rem_1fr] gap-2 rounded-lg bg-background p-3">
        <span className="row-span-2 rounded-md bg-muted" />
        <span className="col-span-2 rounded-md bg-border" />
        <span className="rounded-md bg-muted" />
        <span className="grid place-items-center rounded-md bg-brand-lime">
          <MousePointer2 className="size-5 fill-brand-ink text-brand-ink" strokeWidth={1.5} />
        </span>
      </div>
    );
  }
  if (art === "brand") {
    // A type specimen and colour swatches: brand design.
    return (
      <div className="flex h-36 w-53 items-end justify-between rounded-lg bg-white/45 p-4">
        <span className="font-heading text-subheading leading-none">Aa</span>
        <span className="flex gap-1.5">
          <span className="size-6 rounded-full bg-brand-ink" />
          <span className="size-6 rounded-full bg-white" />
          <span className="size-6 rounded-full bg-brand-ink/25" />
        </span>
      </div>
    );
  }
  // Lines of code and a code tile: front-end development.
  return (
    <div className="flex h-36 w-53 flex-col gap-2.5 rounded-lg bg-ink-raised p-4">
      <span className="h-2 w-3/5 rounded-full bg-white/20" />
      <span className="ml-4 h-2 w-2/5 rounded-full bg-brand-lime" />
      <span className="ml-4 h-2 w-3/4 rounded-full bg-white/20" />
      <span className="h-2 w-1/3 rounded-full bg-white/20" />
      <span className="mt-auto grid size-9 place-items-center self-end rounded-md bg-brand-lime text-brand-ink">
        <CodeXml className="size-5" strokeWidth={1.75} />
      </span>
    </div>
  );
}

function ServiceCard({
  item,
  index,
  open,
  onToggle,
}: {
  item: ServiceItem;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const tone = TONES[item.tone];
  const detailsId = `${id}-details`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      data-open={open || undefined}
      className={cn(
        "group/service relative flex h-full flex-col overflow-hidden rounded-lg p-7",
        "transition-[box-shadow] duration-800 ease-smooth not-data-open:hover:shadow-soft-lg motion-reduce:transition-none",
        tone.card,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={cn("text-caption font-semibold", tone.number)}>{number}</span>
        {/* While closed, the button's hit area covers the whole card (after:inset-0). */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Close" : "Open"} ${item.title}`}
          onClick={onToggle}
          className={cn(
            "smooth-chip grid size-11 shrink-0 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-offset-2",
            !open && "after:absolute after:inset-0 after:rounded-lg",
            tone.button,
            tone.focus,
          )}
        >
          {/* The plus turns into a cross as the card opens. */}
          <Plus
            aria-hidden="true"
            className={cn(
              "size-5 transition-[rotate] duration-1000 ease-smooth motion-reduce:transition-none",
              open ? "rotate-45" : "group-hover/service:rotate-90",
            )}
            strokeWidth={2}
          />
        </button>
      </div>

      {/* Drawing: large screens only, top right of the open card. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-22 right-7 hidden transition-[opacity,translate] duration-1000 ease-smooth motion-reduce:transition-none lg:block",
          open ? "translate-y-0 opacity-100 delay-300" : "translate-y-4 opacity-0",
        )}
      >
        <ServiceArt art={item.art} />
      </div>

      <div className="mt-6 flex flex-1 flex-col justify-end lg:mt-10">
        <h3 className={cn("font-heading text-title font-bold", open ? "max-w-[14rem]" : "max-w-[10rem]")}>{item.title}</h3>

        {/* Body and tags open with a grid-rows ease, so the title slides up. A fixed inner width
            keeps the text from reflowing while the card widens. */}
        <div
          id={detailsId}
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-1000 ease-smooth motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="pt-4 lg:w-[28rem]">
              <p className={cn("text-small", tone.body)}>{item.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className={cn("rounded-full px-4 py-2 text-caption font-semibold", tone.tag)}>
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Design services (home.jpg, 2026-12-27): three numbered cards, white, lime
 * and ink. One opens at a time: on large screens the open card widens (flex
 * grow 2.3 to 1, 581px to 250px at full width) and shows its drawing, copy and
 * tags; the closed cards show the title only. Closing the open card leaves
 * three equal cards. Below lg the cards stack and open downwards.
 */
export function Services() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services" aria-labelledby="services-title" className="mt-21 scroll-mt-28">
      <SectionHeading id="services-title" title={services.title} intro={services.intro} />
      <StaggerList as="ul" className="mx-auto mt-10 flex w-[calc(100%-2rem)] max-w-content flex-col gap-5 lg:h-[27.5rem] lg:flex-row">
        {services.items.map((item, index) => (
          <StaggerItem
            key={item.title}
            className={cn(
              "min-w-0 transition-[flex-grow] duration-1000 ease-smooth motion-reduce:transition-none lg:basis-0",
              open === index ? "lg:grow-[2.3]" : "lg:grow",
            )}
          >
            <ServiceCard item={item} index={index} open={open === index} onToggle={() => setOpen(open === index ? null : index)} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
