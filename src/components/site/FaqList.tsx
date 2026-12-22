import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import type { FaqItem } from "@/data/services";
import { cn } from "@/lib/utils";

/** Numbered FAQ accordion with hairline separators and a rotating plus icon. */
export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("card-surface rounded-[2rem] px-5 sm:px-8", className)}
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.q}
          value={`item-${i}`}
          className="group border-b border-primary/8 last:border-b-0"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="flex min-h-16 w-full items-center gap-4 py-5 text-left focus-visible:rounded-lg sm:gap-5">
              <span className="w-7 shrink-0 text-sm font-bold text-pulse tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-base font-bold tracking-tight text-foreground sm:text-[1.05rem]">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint/60 text-primary transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-primary group-data-[state=open]:text-white"
              >
                <Plus className="size-4.5" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="pb-6 pl-11 text-[0.97rem] leading-relaxed text-muted-foreground sm:pl-12 sm:pr-14">
              {item.a}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
