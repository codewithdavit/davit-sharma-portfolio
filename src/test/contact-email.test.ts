import { expect, it } from "vitest";
import { renderEmail } from "@/lib/contact-email.server";

const visitor = {
  name: "A & B",
  email: "visitor@example.org",
  subject: "Project <proposal>",
  message: "Hello\n<img src=x>",
};

it("includes the contact details and escapes visitor markup in the email", () => {
  const html = renderEmail(visitor);
  expect(html).toContain(visitor.email);
  expect(html).toContain("Message from A &amp; B</h1>");
  expect(html).toContain("Project &lt;proposal&gt;");
  expect(html).toContain("Hello<br>&lt;img src=x&gt;");
  expect(html).not.toContain("<img");
});
