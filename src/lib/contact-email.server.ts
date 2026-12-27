import { Resend } from "resend";
import type { ContactValues } from "./contact";

function escapeText(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function renderEmail(data: ContactValues) {
  const message = escapeText(data.message).replace(/\r?\n/g, "<br>");
  return `<!doctype html>
<html lang="en"><body style="margin:0;background:#f8fafc;color:#0f172a;font:16px/1.6 Arial,sans-serif;padding:20px">
  <div style="max-width:560px;margin:auto;background:#fff;border:1px solid #e2e8f0;border-top:4px solid #16a34a;border-radius:12px;padding:24px;overflow-wrap:anywhere">
    <p style="margin:0;color:#166534;font:bold 12px monospace;letter-spacing:1px">PORTFOLIO CONTACT</p>
    <h1 style="font-size:22px;line-height:1.3;margin:12px 0 20px">Message from ${escapeText(data.name)}</h1>
    <div style="background:#f8fafc;padding:14px;border-radius:8px">
      <strong>Email</strong> &nbsp; ${escapeText(data.email)}<br>
      <strong>Subject</strong> &nbsp; ${escapeText(data.subject)}
    </div>
    <h2 style="font-size:16px;margin:22px 0 6px">Message</h2>
    <div style="word-break:break-word">${message}</div>
  </div>
</body></html>`;
}

export async function deliverContact(key: string, from: string, to: string, data: ContactValues) {
  const resend = new Resend(key);

  try {
    const result = await resend.emails.send(
      {
        from,
        to: [to],
        replyTo: data.email,
        subject: `[Portfolio] ${data.name} — ${data.subject}`,
        text: `From: ${data.name} <${data.email}>\nSubject: ${data.subject}\n\n${data.message}`,
        html: renderEmail(data),
      },
      { signal: AbortSignal.timeout(8000) },
    );
    if (result.error) {
      const { name, statusCode } = result.error;
      return {
        status: statusCode == null ? "unknown" : "failed",
        data: null,
        error: { name, statusCode },
      } as const;
    }
    if (result.data?.id) {
      return { status: "accepted", data: result.data, error: null } as const;
    }
  } catch {
    // A network failure can occur after acceptance. Avoid an automatic retry.
  }
  return { status: "unknown", data: null, error: null } as const;
}
