import { Award, BriefcaseBusiness } from "lucide-react";
import { certifications, internship } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title={
        <>
          Experience & <span className="text-brand">Certifications</span>
        </>
      }
    >
      <Reveal>
        <article className="card-hover grid gap-5 rounded-2xl border bg-card p-6 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-accent">
            <BriefcaseBusiness aria-hidden="true" className="size-6 text-primary" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold text-muted-foreground">
              {internship.organisation} · Internship programme
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug sm:text-xl">
              {internship.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {internship.details.join(" ")}
            </p>
          </div>
        </article>
      </Reveal>

      <h3 className="mb-5 mt-12 text-lg font-semibold">Certifications</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification, index) => (
          <li key={certification.title}>
            <Reveal className="h-full" delay={(index % 3) * 100}>
              <div className="card-hover flex h-full gap-4 rounded-2xl border bg-card p-5 shadow-soft">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent">
                  <Award aria-hidden="true" className="size-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug">{certification.title}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{certification.issuer}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
