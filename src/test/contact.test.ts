import { describe, expect, it } from "vitest";
import { buildMailto, contactSchema, submissionSchema } from "@/lib/contact";

const values = {
  name: "Asha",
  email: "asha@example.com",
  subject: "Internship & collaboration",
  message: "Hello Davit?\nLet's talk.",
};

describe("contact form mailto fallback", () => {
  it("addresses Davit and keeps the visitor's subject, message and reply address", () => {
    const url = new URL(buildMailto("davitsharma7739@gmail.com", values));
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("davitsharma7739@gmail.com");
    expect(url.searchParams.get("subject")).toBe("Internship & collaboration");
    expect(url.searchParams.get("body")).toBe(
      "Hello Davit?\nLet's talk.\n\nFrom: Asha\nReply to: asha@example.com",
    );
  });

  it("rejects blank fields and invalid email addresses", () => {
    expect(contactSchema.safeParse(values).success).toBe(true);
    expect(contactSchema.safeParse({ ...values, name: "   " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...values, email: "asha@" }).success).toBe(false);
  });
});

it("rejects filled honeypots and multiline headers while allowing multiline messages", () => {
  const submission = { ...values, website: "" };
  expect(submissionSchema.safeParse(submission).success).toBe(true);
  expect(submissionSchema.safeParse({ ...submission, website: "spam" }).success).toBe(false);
  for (const field of ["name", "subject", "email"]) {
    expect(
      submissionSchema.safeParse({ ...submission, [field]: "Hi\r\nBcc: spam@example.org" }).success,
    ).toBe(false);
  }
});
