import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  label: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  children: ReactNode;
};

export function Section({ id, label, title, intro, align = "left", children }: SectionProps) {
  const centered = align === "center";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 lg:scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal className={cn("mb-10 max-w-3xl lg:mb-12", centered && "mx-auto text-center")}>
          <p
            className={cn(
              "mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground",
              centered && "justify-center",
            )}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
            <span aria-hidden="true" className="h-px w-6 bg-input" />
            {label}
          </p>
          <h2
            id={`${id}-title`}
            className="text-balance text-2xl font-bold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          {intro ? (
            <p
              className={cn(
                "mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground",
                centered && "mx-auto",
              )}
            >
              {intro}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
