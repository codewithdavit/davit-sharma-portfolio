import { cn } from "@/lib/utils";

/** Davit's "DS" monogram. public/favicon.svg draws the same mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-11 shrink-0", className)}>
      <rect width="64" height="64" rx="16" className="fill-foreground" />
      <g fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19h6c8 0 13 5 13 13s-5 13-13 13h-6Z" className="stroke-card" />
        <path
          d="M52 22c-2-2.3-4.2-3.3-7-3.3-3.7 0-6.2 2.2-6.2 5.7 0 8 13.7 6 13.7 13.9 0 4.2-2.9 6.7-7 6.7-3 0-5.3-1.1-7.2-3.3"
          className="stroke-success"
        />
      </g>
    </svg>
  );
}
