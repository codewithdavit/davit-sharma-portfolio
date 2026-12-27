import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { submissionSchema } from "./contact";
import { deliverContact } from "./contact-email.server";

const attempts: number[] = [];

// Bound provider usage per running instance, even when bots rotate addresses.
function allowSubmission() {
  const now = Date.now();
  while (attempts.length && attempts[0]! <= now - 60_000) attempts.shift();
  if (attempts.length >= 10) return false;
  attempts.push(now);
  return true;
}

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator(submissionSchema)
  .handler(async ({ data }) => {
    const key = process.env["RESEND_API_KEY"]?.trim();
    const from = process.env["CONTACT_FROM_EMAIL"]?.trim();
    const to = process.env["CONTACT_TO_EMAIL"]?.trim();
    if (
      !key ||
      !from ||
      !to ||
      !z.email().safeParse(from).success ||
      !z.email().safeParse(to).success
    ) {
      return { status: "failed", data: null, error: null } as const;
    }
    if (!allowSubmission()) return { status: "busy", data: null, error: null } as const;

    return deliverContact(key, from, to, data);
  });
