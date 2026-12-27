import type { MouseEvent } from "react";
import { profile } from "@/data/portfolio";

/*
 * A direct file download can leave the page's sign-in cookies behind (the Lovable
 * preview then answers 401: "File wasn't available on site"). Fetching from the
 * page keeps them, and the saved copy comes from memory.
 */
let readyUrl: string | null = null;
let pending: Promise<string> | null = null;

export function loadResume() {
  pending ??= fetch(profile.resumeUrl)
    .then(async (response) => {
      const type = response.headers.get("content-type") ?? "";
      // Never save an error or sign-in page under a .pdf name.
      if (!response.ok || !type.includes("pdf")) throw new Error("Resume unavailable");
      readyUrl = URL.createObjectURL(await response.blob());
      return readyUrl;
    })
    .catch((error: unknown) => {
      pending = null;
      throw error;
    });
  return pending;
}

function save(url: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = profile.resumeFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function downloadResume(event: MouseEvent) {
  // Leave "open in new tab" style clicks to the browser.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  // Already loaded: save inside the click itself, which Safari requires.
  if (readyUrl) save(readyUrl);
  else loadResume().then(save, () => save(profile.resumeUrl));
}
