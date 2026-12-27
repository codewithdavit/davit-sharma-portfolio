import { useEffect, useState } from "react";
import { Bot, Code, Pause, PenTool, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const words = [
  { text: "Designs", icon: PenTool },
  { text: "AI Agents", icon: Bot },
  { text: "Code", icon: Code },
];

const INTERVAL_MS = 1300;

export function useRotatingWord() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((value) => (value + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing]);

  return { index, playing, toggle: () => setPlaying((value) => !value) };
}

/** All words share one grid cell, so the heading never shifts as they change. */
export function RotatingWord({ index }: { index: number }) {
  return (
    <>
      <span className="sr-only">Designs, AI Agents and Code</span>
      <span aria-hidden="true" className="inline-grid overflow-hidden py-1 align-bottom">
        {words.map(({ text, icon: Icon }, position) => (
          <span
            key={text}
            data-active={position === index}
            className={cn(
              "col-start-1 row-start-1 flex items-center gap-3 whitespace-nowrap transition duration-500 ease-out",
              position === index && "translate-y-0 opacity-100",
              // The word just shown leaves upwards; the next one waits below.
              position === (index + words.length - 1) % words.length &&
                "-translate-y-full opacity-0",
              position === (index + 1) % words.length && "translate-y-full opacity-0",
            )}
          >
            <span className="flex size-[1em] shrink-0 items-center justify-center rounded-full border border-success/30 bg-accent">
              <Icon className="size-[0.55em] text-brand" />
            </span>
            <span className="text-brand">{text}</span>
          </span>
        ))}
      </span>
    </>
  );
}

export function RotationToggle({ playing, onClick }: { playing: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? "Pause changing words" : "Play changing words"}
      title={playing ? "Pause changing words" : "Play changing words"}
      className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
    >
      {playing ? (
        <Pause aria-hidden="true" className="size-3" />
      ) : (
        <Play aria-hidden="true" className="size-3" />
      )}
    </button>
  );
}
