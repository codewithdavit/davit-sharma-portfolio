import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { aboutTabs, type AboutTab } from "@/data/portfolio";

const title = "Davit Sharma — Software Developer Portfolio";
const description =
  "Portfolio of Davit Sharma, a Computer Engineering student and aspiring software developer in Rajkot, India, open to internship opportunities.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab: AboutTab = aboutTabs.find((item) => item.id === search.tab)?.id ?? "education";

  function setTab(next: AboutTab) {
    void navigate({
      search: { tab: next },
      hash: true,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });
  }

  function showAbout(next: AboutTab) {
    // Re-navigating to the current tab would cancel the smooth scroll below.
    if (next !== tab) setTab(next);
    document.getElementById("about")?.scrollIntoView();
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar onAbout={() => showAbout("education")} />
      <main id="main" tabIndex={-1} className="focus:outline-hidden">
        <Hero onAbout={() => showAbout("education")} />
        <About tab={tab} onTabChange={setTab} />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
