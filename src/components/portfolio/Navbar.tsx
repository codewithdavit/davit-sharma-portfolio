import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks, profile, type NavId } from "@/data/portfolio";
import { downloadResume, loadResume } from "@/lib/resume-download";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const sectionIds = ["home", "about", "projects", "experience", "contact"];

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // The current page still works when storage is disabled.
  }
}

type NavbarProps = {
  onAbout: () => void;
};

export function Navbar({ onAbout }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Fetch the resume ahead of the click. A failure here is retried on click.
  useEffect(() => {
    loadResume().catch(() => {});
  }, []);

  // Highlight the section currently crossing the upper middle of the screen.
  useEffect(() => {
    const atBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !atBottom()) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    // The last section can be too short to reach that line.
    const onScroll = () => {
      if (atBottom()) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Slide the green pill under the active link.
  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const link = list.querySelector<HTMLElement>(`[data-nav="${active}"]`);
      if (link?.offsetWidth) setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(list);
    return () => observer?.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleNav(event: MouseEvent, id: NavId) {
    setOpen(false);
    if (id !== "about") return;
    event.preventDefault();
    onAbout();
  }

  return (
    <header className="sticky top-0 z-50 bg-card shadow-soft">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]"
      >
        <a
          href="#home"
          aria-label={`${profile.name}, back to top`}
          className="justify-self-start rounded-xl transition hover:scale-105"
        >
          <Logo className="size-10 lg:size-11" />
        </a>

        <ul
          ref={listRef}
          className="relative hidden items-center rounded-full border bg-background/60 p-1 lg:flex"
        >
          <li
            aria-hidden="true"
            className={cn(
              "bg-brand-gradient absolute inset-y-1 rounded-full transition-[left,width] duration-300 ease-out",
              !pill && "hidden",
            )}
            style={pill ?? undefined}
          />
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                data-nav={link.id}
                onClick={(event) => handleNav(event, link.id)}
                aria-current={active === link.id ? "location" : undefined}
                className={cn(
                  "relative block whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[0.8rem] font-medium transition-colors xl:px-4",
                  active === link.id && pill
                    ? "text-primary-foreground"
                    : "text-foreground hover:text-primary",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <Button variant="outline" size="icon" className="size-10" onClick={toggleTheme}>
            <Moon aria-hidden="true" className="dark:hidden" />
            <Sun aria-hidden="true" className="hidden dark:block" />
            <span className="sr-only dark:hidden">Switch to dark mode</span>
            <span className="sr-only hidden dark:block">Switch to light mode</span>
          </Button>
          <Button
            asChild
            className="h-10 px-3 font-mono font-semibold transition hover:-translate-y-0.5 hover:shadow-elevated sm:px-5"
          >
            <a href={profile.resumeUrl} download={profile.resumeFileName} onClick={downloadResume}>
              <Download aria-hidden="true" />
              Resume
            </a>
          </Button>
          <Button
            ref={toggleRef}
            variant="outline"
            size="icon"
            className="size-10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full border-t bg-card shadow-elevated transition-all duration-200 lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <ul className="mx-auto max-h-[calc(100dvh_-_4rem)] max-w-6xl overflow-y-auto px-5 py-3 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(event) => handleNav(event, link.id)}
                aria-current={active === link.id ? "location" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-3 font-mono text-sm font-medium",
                  active === link.id ? "bg-accent text-primary" : "text-foreground",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
