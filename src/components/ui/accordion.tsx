"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDownIcon } from "lucide-react"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 items-center gap-4",
          className
        )}
        {...props}
      >
        {children}
        {/* RN Creative: a round chevron that turns over and fills ink when open (smooth curve, 0.8s). */}
        <span
          data-slot="accordion-trigger-icon"
          aria-hidden="true"
          className="pointer-events-none ml-auto grid size-7 shrink-0 place-items-center rounded-full bg-muted text-foreground transition-[rotate,background-color,color] duration-800 ease-smooth group-hover/accordion-trigger:bg-accent group-aria-expanded/accordion-trigger:rotate-180 group-aria-expanded/accordion-trigger:bg-brand-ink group-aria-expanded/accordion-trigger:text-brand-lime motion-reduce:transition-none"
        >
          <ChevronDownIcon className="size-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-[accordion-down_0.9s_var(--ease-smooth)] data-closed:animate-[accordion-up_0.6s_var(--ease-smooth)] motion-reduce:animate-none"
      {...props}
    >
      <div
        className={cn(
          "animate-in fade-in-0 slide-in-from-top-1 delay-160 duration-600 ease-smooth fill-mode-backwards motion-reduce:animate-none pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
