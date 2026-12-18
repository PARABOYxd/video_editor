import "server-only";
import { env } from "./env";
import type { InquiryValues } from "./inquiry";

/**
 * Emails each new inquiry to the studio through Resend (https://resend.com),
 * over its HTTP API, so no extra package is needed. Set RESEND_API_KEY to
 * turn it on; without it this does nothing and inquiries are still saved and
 * shown in /admin/inquiries.
 *
 * Called after the inquiry is saved; a failure here never fails the form.
 */
export async function notifyNewInquiry(inquiry: InquiryValues): Promise<void> {
  const to = env.notifyTo || env.adminEmail;
  if (!env.resendApiKey || !to) return;

  const lines = [
    `Name: ${inquiry.name}`,
    ...(inquiry.email ? [`Email: ${inquiry.email}`] : []),
    ...(inquiry.phone ? [`Phone: ${inquiry.phone}`] : []),
    `Service: ${inquiry.projectType}`,
    ...(inquiry.budget ? [`Budget: ${inquiry.budget}`] : []),
    ...(inquiry.deadline ? [`Deadline: ${inquiry.deadline}`] : []),
    ...(inquiry.reference ? [`Reference: ${inquiry.reference}`] : []),
    "",
    inquiry.message,
    "",
    `All inquiries: ${env.siteUrl}/admin/inquiries`,
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.notifyFrom,
      to: to.split(",").map((a) => a.trim()).filter(Boolean),
      ...(inquiry.email && { reply_to: inquiry.email }),
      subject: `New inquiry: ${inquiry.projectType} from ${inquiry.name}`,
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
