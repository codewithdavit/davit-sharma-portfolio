import {
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  GraduationCap,
  Layers,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  aboutTabs,
  education,
  hackathons,
  internship,
  profile,
  skillGroups,
  type AboutTab,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { downloadResume } from "@/lib/resume-download";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const tabIcons = {
  education: GraduationCap,
  experience: BriefcaseBusiness,
  skills: Layers,
  profile: UserRound,
};

const profileFacts = [
  ["Name", profile.name],
  ["Role", profile.role],
  ["Education", "B.Tech Computer Engineering"],
  ["University", "Marwadi University"],
  ["Location", profile.location],
  ["Availability", "Open to internships."],
];

function EducationPanel() {
  return (
    <ol className="relative mx-auto max-w-3xl space-y-5 pl-10">
      <span
        aria-hidden="true"
        className="animate-in slide-in-from-top-4 fade-in absolute bottom-6 left-[0.9rem] top-6 w-0.5 rounded-full bg-success/40 duration-700"
      />
      {education.map((item, index) => (
        <li
          key={item.title}
          className="animate-enter relative"
          style={{ animationDelay: `${index * 120}ms` }}
        >
          <span
            aria-hidden="true"
            className="absolute -left-[2.075rem] top-7 size-4 rounded-full border-4 border-card bg-success ring-2 ring-success/30"
          />
          <div className="card-hover rounded-2xl border bg-card p-6 shadow-soft">
            <p className="inline-block rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-primary">
              {item.period}
            </p>
            <h3 className="mt-3 text-base font-semibold sm:text-lg">{item.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ExperiencePanel() {
  return (
    <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <article className="animate-enter card-hover rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
        <p className="flex items-center gap-2 font-mono text-xs font-semibold text-muted-foreground">
          <BriefcaseBusiness aria-hidden="true" className="size-4 text-primary" />
          {internship.organisation}
        </p>
        <h3 className="mt-4 text-lg font-semibold leading-snug">{internship.title}</h3>
        <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
          {internship.details.map((detail) => (
            <li key={detail} className="flex gap-3">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              {detail}
            </li>
          ))}
        </ul>
      </article>
      <ul className="grid gap-5">
        {hackathons.map((hackathon, index) => (
          <li
            key={hackathon.name}
            className="animate-enter card-hover rounded-2xl border bg-card p-6 shadow-soft"
            style={{ animationDelay: `${(index + 1) * 120}ms` }}
          >
            <Code2 aria-hidden="true" className="size-5 text-primary" />
            <h3 className="mt-3 text-base font-semibold">{hackathon.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Participation</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillsPanel() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
      {skillGroups.map((group, index) => (
        <div
          key={group.title}
          className={cn(
            "animate-enter rounded-2xl border bg-card p-5 shadow-soft",
            // Five columns: longer groups take three, shorter ones two,
            // and the long names take the whole row.
            ["Frontend", "Backend", "Cloud"].includes(group.title)
              ? "lg:col-span-2"
              : "lg:col-span-3",
            group.title === "Core concepts" && "md:col-span-2 lg:col-span-5",
          )}
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <h3 className="text-sm font-semibold">{group.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.skills.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="group flex items-center gap-2 rounded-xl border bg-background/60 px-3 py-2 text-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-soft"
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ProfilePanel() {
  return (
    <div className="animate-enter mx-auto max-w-3xl rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
      <div className="flex items-center gap-4">
        <Logo className="size-14" />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{profile.name}</h3>
          <p className="text-sm text-muted-foreground">{profile.role}</p>
        </div>
      </div>
      <dl className="mt-6 grid gap-x-8 sm:grid-cols-2">
        {profileFacts.map(([term, value]) => (
          <div key={term} className="border-t py-4">
            <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {term}
            </dt>
            <dd className="mt-1 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t pt-5 text-sm leading-relaxed text-muted-foreground">
        I enjoy learning new technologies, developing practical applications, and continuously
        improving my programming and problem-solving skills.
      </p>
      <Button asChild variant="outline" className="mt-5 rounded-full font-mono">
        <a href={profile.resumeUrl} download={profile.resumeFileName} onClick={downloadResume}>
          <Download aria-hidden="true" />
          Download Resume
        </a>
      </Button>
    </div>
  );
}

const panels = {
  education: EducationPanel,
  experience: ExperiencePanel,
  skills: SkillsPanel,
  profile: ProfilePanel,
};

export function About({
  tab,
  onTabChange,
}: {
  tab: AboutTab;
  onTabChange: (tab: AboutTab) => void;
}) {
  return (
    <Section
      id="about"
      label="About Me"
      align="center"
      title={
        <>
          About Davit Sharma{"\u00a0"}— <span className="text-brand">Software Developer</span>
        </>
      }
      intro="Discover my journey, technical skills, education and passion for building digital solutions."
    >
      <Reveal>
        <Tabs value={tab} onValueChange={(value) => onTabChange(value as AboutTab)}>
          <div className="flex justify-center">
            <TabsList className="grid h-auto w-full max-w-sm grid-cols-2 gap-1 rounded-2xl border bg-card p-1.5 shadow-soft sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full">
              {aboutTabs.map(({ id, label }) => {
                const Icon = tabIcons[id];
                return (
                  <TabsTrigger
                    key={id}
                    value={id}
                    className="data-[state=active]:bg-brand-gradient gap-2 rounded-xl px-5 py-2.5 font-mono text-[0.8rem] font-semibold hover:text-primary data-[state=active]:text-primary-foreground sm:rounded-full"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
          {aboutTabs.map(({ id }) => {
            const Panel = panels[id];
            return (
              // Kept in the page while hidden, so search engines can read every tab.
              <TabsContent
                key={id}
                value={id}
                forceMount
                className="mt-8 data-[state=inactive]:hidden"
              >
                <Panel />
              </TabsContent>
            );
          })}
        </Tabs>
      </Reveal>
    </Section>
  );
}
