import { SiGmail, SiTelegram } from "react-icons/si";
import { externalLinkProps, profile, socials } from "@/data/portfolio";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const centreLinks = [
  { label: profile.email, url: `mailto:${profile.email}`, icon: SiGmail },
  {
    label: socials.find((social) => social.label === "Telegram")?.handle ?? "Telegram",
    url: socials.find((social) => social.label === "Telegram")?.url ?? "",
    icon: SiTelegram,
  },
];

export function Footer() {
  return (
    <footer className="border-t-2 bg-card">
      <div className="mx-auto grid max-w-6xl justify-items-center gap-8 px-5 py-10 text-center sm:px-8 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="flex flex-col items-center gap-3 md:items-start md:justify-self-start md:text-left">
          <Logo />
          <p className="max-w-[14rem] font-mono text-[0.7rem] leading-relaxed text-muted-foreground">
            Privacy: the contact form stores nothing. It opens your email app.
          </p>
        </div>

        <div className="space-y-2 font-mono text-sm">
          <p>
            Copyright © {new Date().getFullYear()} {profile.name}
          </p>
          <ul className="space-y-1">
            {centreLinks.map(({ label, url, icon: Icon }) => (
              <li key={url}>
                <a
                  href={url}
                  {...externalLinkProps(url)}
                  className="inline-flex items-center gap-2 py-0.5 transition-colors hover:text-primary"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <SocialLinks only={["GitHub", "LinkedIn", "LeetCode"]} className="md:justify-self-end" />
      </div>
    </footer>
  );
}
