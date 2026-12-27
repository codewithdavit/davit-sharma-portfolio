import type { MouseEvent } from "react";
import { ArrowRight, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { Logo } from "./Logo";
import { RotatingWord, RotationToggle, useRotatingWord } from "./RotatingWord";
import { SocialLinks } from "./SocialLinks";

function Portrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-[24rem]">
      <div aria-hidden="true" className="bg-brand-glow absolute -inset-16" />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-dashed border-success/40"
      />
      <div aria-hidden="true" className="absolute inset-3 rounded-full border" />
      <span
        aria-hidden="true"
        className="absolute left-[14.6%] top-[14.6%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-success"
      />
      <div className="absolute inset-6 overflow-hidden rounded-full border-4 border-card bg-card shadow-elevated">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            width={400}
            height={400}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Profile photo of ${profile.name} not added yet`}
            className="bg-dot-grid flex h-full w-full flex-col items-center justify-center gap-4"
          >
            <Logo className="size-24 sm:size-28" />
            <span className="flex items-center gap-2 bg-card px-2 font-mono text-xs text-muted-foreground">
              <UserRound aria-hidden="true" className="size-3.5" />
              {profile.name}
            </span>
          </div>
        )}
      </div>
      <p className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border bg-card px-4 py-2 font-mono text-xs font-semibold shadow-elevated">
        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
        Open to internships
      </p>
    </div>
  );
}

export function Hero({ onAbout }: { onAbout: () => void }) {
  const rotation = useRotatingWord();

  function goToAbout(event: MouseEvent) {
    event.preventDefault();
    onAbout();
  }

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative scroll-mt-16 overflow-hidden lg:scroll-mt-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[min(calc(100svh_-_5rem),44rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-10">
        <div>
          <h1
            id="home-title"
            className="animate-enter text-[1.65rem] font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem] xl:text-5xl"
          >
            <span className="block sm:flex sm:items-center sm:gap-4">
              <span className="block">Building </span>
              <RotatingWord index={rotation.index} />
            </span>
            <span className="block">into Real Projects </span>
            <span className="block">that Deliver Results</span>
          </h1>

          <div className="animate-enter mt-6 flex items-center gap-3 [animation-delay:80ms]">
            <p className="font-mono text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-muted-foreground sm:text-xs">
              Software Development · Web Technologies · Problem Solving
            </p>
            <RotationToggle playing={rotation.playing} onClick={rotation.toggle} />
          </div>

          <p className="animate-enter mt-5 max-w-xl font-mono text-sm leading-7 text-muted-foreground [animation-delay:160ms]">
            I'm <strong className="font-semibold text-foreground">{profile.name}</strong> —{" "}
            {profile.intro}
          </p>

          <div className="animate-enter mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
            <Button
              asChild
              size="lg"
              className="bg-brand-gradient h-12 rounded-full px-7 font-mono font-semibold transition hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <a href="#projects">
                See My Work
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-2 bg-transparent px-7 font-mono font-semibold transition hover:-translate-y-0.5"
            >
              <a href="#about" onClick={goToAbout}>
                About Me
                <UserRound aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="animate-enter mt-10 flex flex-col gap-4 [animation-delay:320ms] sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Connect
              <span aria-hidden="true" className="h-px w-8 bg-input" />
            </p>
            <SocialLinks />
          </div>
        </div>

        <div className="animate-in fade-in zoom-in-95 fill-mode-both delay-200 duration-1000">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
