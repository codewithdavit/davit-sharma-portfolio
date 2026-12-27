import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContact } from "@/lib/send-contact";
import { profile } from "@/data/portfolio";
import { buildMailto, contactSchema, type ContactValues } from "@/lib/contact";

type Field = keyof ContactValues;

const fields: { name: Field; label: string; type: string; autoComplete: string; max: number }[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", max: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", max: 255 },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off", max: 150 },
];

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [draftLink, setDraftLink] = useState<string | null>(null);

  const sending = useRef(false);
  const [status, setStatus] = useState<
    "idle" | "sending" | Awaited<ReturnType<typeof sendContact>>["status"]
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || status === "unknown") return;
    setStatus("idle");
    const form = event.currentTarget;
    const values = new FormData(form);
    const result = contactSchema.safeParse(Object.fromEntries(values));

    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        next[issue.path[0] as Field] ??= issue.message;
      }
      setErrors(next);
      setDraftLink(null);
      const first = result.error.issues[0]?.path[0];
      form.querySelector<HTMLElement>(`[name="${String(first)}"]`)?.focus();
      return;
    }

    setErrors({});
    sending.current = true;
    setStatus("sending");
    setDraftLink(null);
    try {
      const { status: outcome } = await sendContact({
        data: { ...result.data, website: String(values.get("website") ?? "") },
      });
      setStatus(outcome);
      if (outcome === "accepted") form.reset();
      if (outcome === "failed" || outcome === "busy") {
        setDraftLink(buildMailto(profile.email, result.data));
      }
    } catch {
      setStatus("unknown");
    } finally {
      sending.current = false;
    }
  }

  const errorProps = (name: Field) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      onChange={() => {
        setStatus("idle");
        setDraftLink(null);
      }}
      aria-busy={status === "sending"}
      onSubmit={handleSubmit}
      className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8"
    >
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={
              field.name === "subject" ? "flex flex-col gap-2 sm:col-span-2" : "flex flex-col gap-2"
            }
          >
            <Label htmlFor={field.name} className="font-mono text-xs">
              {field.label}
            </Label>
            <Input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              readOnly={status === "sending"}
              required
              className="h-11 bg-background/60"
              {...errorProps(field.name)}
            />
            {errorText(field.name)}
          </div>
        ))}
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="message" className="font-mono text-xs">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            rows={6}
            className="bg-background/60"
            maxLength={1500}
            readOnly={status === "sending"}
            required
            {...errorProps("message")}
          />
          {errorText("message")}
        </div>
      </div>

      <Button
        type="submit"
        disabled={status === "sending" || status === "unknown"}
        size="lg"
        className="bg-brand-gradient mt-6 h-12 w-full rounded-full px-7 font-mono font-semibold transition hover:-translate-y-0.5 sm:w-auto"
      >
        <Send aria-hidden="true" />
        {status === "sending" ? "Sending..." : "Send Message"}
      </Button>
      <p role="status" className="mt-3 text-sm">
        {status === "sending" && "Sending your message..."}
        {status === "accepted" && "Your message was accepted for delivery. Thank you!"}
        {status === "unknown" &&
          "We could not confirm your submission. To avoid duplicates, please contact me directly if needed."}
        {status === "busy" && "Too many requests. Please wait a minute or "}
        {status === "failed" && "Could not send your message. Please try again or "}
        {draftLink ? (
          <>
            <a href={draftLink} className="font-medium text-primary underline underline-offset-4">
              open your email app
            </a>{" "}
            to write to {profile.email}.
          </>
        ) : null}
      </p>
    </form>
  );
}
