import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { techIcons, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { name, status, tech, description, github, demo, icon: Icon } = project;

  return (
    <article className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
      {/* Illustrative thumbnail, deliberately not a screenshot. */}
      <div
        aria-hidden="true"
        className="bg-dot-grid relative flex aspect-[16/9] items-center justify-center border-b bg-background"
      >
        <span className="absolute left-4 top-3 font-mono text-xs font-medium tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex size-16 items-center justify-center rounded-2xl border bg-background shadow-soft transition duration-300 group-hover:scale-105">
          <Icon className="size-7 text-primary" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 font-mono text-xs font-medium text-muted-foreground">
          <span
            aria-hidden="true"
            className={cn(
              "size-2 rounded-full",
              status === "Completed" ? "bg-success" : "animate-pulse bg-success",
            )}
          />
          {status === "In progress" ? "In Progress" : status}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

        <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-1.5">
          {tech.map((item) => {
            const TechIcon = techIcons[item];
            return (
              <li
                key={item}
                className="flex items-center gap-1.5 rounded-full border bg-background/60 px-2.5 py-1 font-mono text-xs font-medium"
              >
                {TechIcon ? (
                  <TechIcon aria-hidden="true" className="size-3.5 text-primary" />
                ) : null}
                {item}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {github ? (
            <Button asChild variant="outline" className="rounded-full font-mono">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on GitHub (opens in a new tab)`}
              >
                <SiGithub aria-hidden="true" />
                GitHub
              </a>
            </Button>
          ) : (
            <p className="flex h-9 items-center text-sm text-muted-foreground">
              Code link coming soon
            </p>
          )}
          {demo ? (
            <Button asChild className="bg-brand-gradient rounded-full font-mono">
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} live demo (opens in a new tab)`}
              >
                Live demo
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
