import { z } from "zod";

const singleLine = z
  .string()
  .trim()
  .regex(/^[^\p{Cc}\p{Zl}\p{Zp}]*$/u, "Use a single line.");

export const contactSchema = z.object({
  name: singleLine
    .min(1, "Please enter your name.")
    .max(100, "Keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Keep your email under 255 characters.")
    .pipe(z.email("Please enter a valid email address.")),
  subject: singleLine
    .min(1, "Please add a subject.")
    .max(150, "Keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(1500, "Keep your message under 1500 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** Builds a mailto link that opens the visitor's email app with the message filled in. */
export function buildMailto(to: string, { name, email, subject, message }: ContactValues) {
  const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const submissionSchema = contactSchema.extend({
  website: z.string().max(0),
});
