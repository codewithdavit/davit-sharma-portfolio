import { ArrowUpRight } from "lucide-react";
import { externalLinkProps, socials } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      align="center"
      title={
        <>
          Let's Connect and Build Something <span className="text-brand">Great.</span>
        </>
      }
      intro="I'm open to internship opportunities, collaborations and interesting development projects. Feel free to contact me."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <ul className="grid gap-3">
            {socials.map(({ label, handle, url, icon: Icon }) => (
              <li key={label}>
                <a
                  href={url}
                  {...externalLinkProps(url)}
                  className="card-hover group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-accent">
                    <Icon aria-hidden="true" className="size-5 text-primary" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs font-semibold text-muted-foreground">
                      {label}
                    </span>
                    <span className="block break-words text-sm font-medium">{handle}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
