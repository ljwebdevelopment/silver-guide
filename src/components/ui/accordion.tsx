"use client";

import { useState, createContext, useContext, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const AccordionContext = createContext<{
  openItems: Set<string>;
  toggle: (id: string) => void;
}>({ openItems: new Set(), toggle: () => {} });

export function Accordion({
  children,
  className,
  defaultOpen,
}: {
  children: React.ReactNode;
  className?: string;
  defaultOpen?: string[];
}) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set(defaultOpen));

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cn("divide-y divide-border-subtle", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const id = useId();
  const { openItems, toggle } = useContext(AccordionContext);
  const isOpen = openItems.has(id);

  return (
    <div className="py-4">
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="text-sm font-medium">{title}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-gray-mid transition-transform duration-300", isOpen && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100 pt-3" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="text-sm leading-relaxed text-gray-mid">{children}</p>
        </div>
      </div>
    </div>
  );
}
