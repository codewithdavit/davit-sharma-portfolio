import { externalLinkProps, socials, type Social } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
  only?: Social["label"][];
};

/** Round icon-only links with the platform logos. */
export function SocialLinks({ className, only }: SocialLinksProps) {
  const links = only ? socials.filter((social) => only.includes(social.label)) : socials;

  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {links.map(({ label, url, icon: Icon }) => (
        <li key={label}>
          <a
            href={url}
            {...externalLinkProps(url)}
            aria-label={label}
            title={label}
            className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition hover:-translate-y-1 hover:border-primary/40 hover:text-primary hover:shadow-soft"
          >
            <Icon aria-hidden="true" className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
