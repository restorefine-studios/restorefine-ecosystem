// The enquiry email sent to the team. No imports, so it can be previewed on its own.

export interface EnquiryForEmail {
  name: string;
  email: string;
  phone: string;
  company: string;
  budget: string;
  timeline: string;
  message: string;
}

export function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export function enquiryEmail(
  enquiry: EnquiryForEmail,
  opts: { mainServiceLabel: string; serviceTypeLabel: string; viaWhatsApp: boolean; site?: string },
): { html: string; text: string } {
  const { mainServiceLabel, serviceTypeLabel, viaWhatsApp } = opts;
  const data = Object.fromEntries(Object.entries(enquiry).map(([k, v]) => [k, escapeHtml(String(v ?? ""))])) as unknown as EnquiryForEmail;
  const mailto = escapeHtml(encodeURIComponent(enquiry.email).replace(/%40/g, "@"));
  // The logo is a PNG on the live site: email apps don't show SVGs
  const site = opts.site ?? "https://restorefine.co.uk";
  const font = "'Inter',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
  const phoneDigits = enquiry.phone.replace(/[^\d+]/g, "");
  const waDigits = phoneDigits.replace(/^\+/, "");
  const row = (label: string, value: string, href?: string) =>
    value
      ? `<tr>
          <td style="padding:12px 0;border-bottom:1px solid #e4e4e7;font:400 14px/1.4 ${font};color:#71717a;width:38%;vertical-align:top;">${label}</td>
          <td style="padding:12px 0;border-bottom:1px solid #e4e4e7;font:600 14px/1.4 ${font};color:#09090b;text-align:right;vertical-align:top;">${
            href ? `<a href="${href}" style="color:#dc2626;text-decoration:none;">${value}</a>` : value
          }</td>
        </tr>`
      : "";
  const section = (title: string, rows: string) =>
    rows
      ? `<tr><td style="padding:28px 40px 0;">
          <h2 style="margin:0 0 4px;font:700 16px/1.3 ${font};color:#09090b;">${title}</h2>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
        </td></tr>`
      : "";
  const button = (label: string, href: string, solid: boolean) =>
    `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:13px 24px;border-radius:999px;font:600 14px/1 ${font};text-decoration:none;${
      solid ? "background:#dc2626;color:#ffffff;" : "background:#ffffff;color:#09090b;border:1px solid #d4d4d8;"
    }">${label}</a>`;

  const contactRows =
    row("Name", data.name) +
    row("Email", data.email, `mailto:${mailto}`) +
    row("Phone", data.phone, phoneDigits ? `tel:${escapeHtml(phoneDigits)}` : undefined) +
    row("Company", data.company);
  const projectRows =
    row("Service", escapeHtml(mainServiceLabel)) +
    row("Service type", escapeHtml(serviceTypeLabel)) +
    row("Budget", data.budget) +
    row("Timeline", data.timeline);
  const received = new Date().toLocaleString("en-GB", { timeZone: "Europe/London", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>New enquiry from ${data.name}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 16px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;">

      <tr><td style="padding:32px 40px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="vertical-align:middle;">
            <img src="${site}/email/restorefine-logo.png" width="38" height="40" alt="RestoRefine" style="display:inline-block;vertical-align:middle;border:0;" />
            <span style="display:inline-block;vertical-align:middle;margin-left:12px;font:700 16px/1 ${font};color:#09090b;">RestoRefine Studios</span>
          </td>
        </tr></table>
      </td></tr>

      <tr><td style="padding:28px 40px 0;">
        <h1 style="margin:0;font:700 26px/1.25 ${font};letter-spacing:-0.02em;color:#09090b;">New enquiry from ${data.name}</h1>
        <p style="margin:10px 0 0;font:400 15px/1.6 ${font};color:#52525b;">Sent from the enquiry form on restorefine.co.uk on ${escapeHtml(received)}.</p>${
          viaWhatsApp
            ? `
        <p style="margin:16px 0 0;"><span style="display:inline-block;padding:7px 14px;border-radius:999px;background:#15803d;color:#ffffff;font:600 13px/1 ${font};">Also sent on WhatsApp</span></p>`
            : ""
        }
      </td></tr>

      ${section("Contact", contactRows)}
      ${section("Project", projectRows)}
      ${
        data.message
          ? `<tr><td style="padding:28px 40px 0;">
        <h2 style="margin:0 0 10px;font:700 16px/1.3 ${font};color:#09090b;">Message</h2>
        <p style="margin:0;padding:2px 0 2px 16px;border-left:3px solid #dc2626;font:400 15px/1.7 ${font};color:#27272a;white-space:pre-wrap;">${data.message}</p>
      </td></tr>`
          : ""
      }

      <tr><td style="padding:32px 40px 36px;">
        ${button(`Reply to ${data.name}`, `mailto:${mailto}`, true)}${phoneDigits ? button("Call", `tel:${escapeHtml(phoneDigits)}`, false) : ""}${
          waDigits.length >= 8 ? button("WhatsApp", `https://wa.me/${escapeHtml(waDigits)}`, false) : ""
        }
      </td></tr>

      <tr><td style="padding:20px 40px;border-top:1px solid #e4e4e7;font:400 12px/1.6 ${font};color:#71717a;">
        RestoRefine Studios, 24 Fairley Street, Glasgow G51 2SN<br />
        Replying to this email goes straight to ${data.email}.
      </td></tr>

    </table>
  </td></tr>
  </table>
</body>
</html>`;

  const line = (label: string, value: string) => (value ? `${label}: ${value}\n` : "");
  const text =
    `New enquiry from ${enquiry.name}\n\n` +
    line("Name", enquiry.name) + line("Email", enquiry.email) + line("Phone", enquiry.phone) + line("Company", enquiry.company) + "\n" +
    line("Service", mainServiceLabel) + line("Service type", serviceTypeLabel) + line("Budget", enquiry.budget) + line("Timeline", enquiry.timeline) +
    (enquiry.message ? `\nMessage:\n${enquiry.message}\n` : "");
  return { html, text };
}
