import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getMainServiceLabel, getServiceTypeLabel } from "@/blocks/enquire/service-options";
import { checkEnquiry, escapeHtml } from "@/lib/spam-check";

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    const check = await checkEnquiry(body as Record<string, unknown>, ip);
    if (!check.ok) {
      console.warn("Enquiry rejected:", check.reason);
      // Silent rejections look like a success so bots get no signal to adapt to
      if (check.silent) return NextResponse.json({ success: true });
      const message = check.reason === "turnstile" ? "Verification failed. Please refresh the page and try again." : "Please check your details and try again.";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { enquiry } = check;
    const viaWhatsApp = (body as Record<string, unknown>).channel === "whatsapp";
    const mainServiceLabel = getMainServiceLabel(enquiry.mainService);
    const serviceTypeLabel = getServiceTypeLabel(enquiry.mainService, enquiry.serviceType);
    // Escaped copies for the HTML body; the plain-text body uses the raw values
    const data = Object.fromEntries(Object.entries(enquiry).map(([k, v]) => [k, escapeHtml(v)])) as typeof enquiry;
    const mailto = escapeHtml(encodeURIComponent(enquiry.email).replace(/%40/g, "@"));

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Enquiry</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Inter',Arial,sans-serif;color:#09090b;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border:1px solid #e4e4e7;overflow:hidden;margin:0 auto;">

          <!-- Header -->
          <tr>
            <td style="background:#09090b;padding:36px 40px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#71717a;font-weight:600;font-family:'Inter',Arial,sans-serif;">New Enquiry</p>
                    <h1 style="margin:10px 0 0;font-size:32px;font-weight:300;font-style:italic;color:#ff0000;line-height:1;font-family:Georgia,'Times New Roman',serif;letter-spacing:-0.01em;">Resto<span style="font-weight:900;font-style:normal;color:#ffffff;font-family:'Inter',Arial,sans-serif;">Refine</span><span style="color:#ff0000;font-style:normal;font-weight:900;">.</span></h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Red accent bar -->
          <tr>
            <td style="background:#ff0000;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="background:#ffffff;padding:32px 40px 0;">
              <p style="margin:0;font-size:14px;color:#71717a;line-height:1.6;font-family:'Inter',Arial,sans-serif;">
                You've received a new enquiry from <strong style="color:#09090b;">${data.name}</strong>.
              </p>${viaWhatsApp ? `
              <p style="margin:12px 0 0;font-size:13px;color:#15803d;font-weight:600;line-height:1.6;font-family:'Inter',Arial,sans-serif;">They chose WhatsApp: the same enquiry has been opened in a WhatsApp chat to your business number.</p>` : ""}
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="background:#ffffff;padding:24px 40px 0;"><hr style="border:none;border-top:1px solid #e4e4e7;margin:0;" /></td></tr>

          <!-- Service Details -->
          <tr>
            <td style="background:#ffffff;padding:24px 40px 0;">
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#a1a1aa;font-weight:600;font-family:'Inter',Arial,sans-serif;">
                <span style="color:#ff0000;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:12px;letter-spacing:0;text-transform:none;font-weight:300;">01&nbsp;</span>Service Details
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Service</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${escapeHtml(mainServiceLabel)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Service Type</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${escapeHtml(serviceTypeLabel)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Budget</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${data.budget}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Timeline</span>
                  </td>
                  <td style="padding:10px 0;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${data.timeline}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="background:#ffffff;padding:24px 40px 0;"><hr style="border:none;border-top:1px solid #e4e4e7;margin:0;" /></td></tr>

          <!-- Contact Details -->
          <tr>
            <td style="background:#ffffff;padding:24px 40px 0;">
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#a1a1aa;font-weight:600;font-family:'Inter',Arial,sans-serif;">
                <span style="color:#ff0000;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:12px;letter-spacing:0;text-transform:none;font-weight:300;">02&nbsp;</span>Contact
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Name</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${data.name}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Email</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <a href="mailto:${mailto}" style="font-size:13px;font-weight:600;color:#ff0000;text-decoration:none;font-family:'Inter',Arial,sans-serif;">${data.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Phone</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f4f4f5;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${data.phone}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;">
                    <span style="font-size:13px;color:#71717a;font-family:'Inter',Arial,sans-serif;">Company</span>
                  </td>
                  <td style="padding:10px 0;text-align:right;">
                    <span style="font-size:13px;font-weight:600;color:#09090b;font-family:'Inter',Arial,sans-serif;">${data.company}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          ${
            data.message
              ? `
          <tr><td style="background:#ffffff;padding:24px 40px 0;"><hr style="border:none;border-top:1px solid #e4e4e7;margin:0;" /></td></tr>
          <tr>
            <td style="background:#ffffff;padding:24px 40px 0;">
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#a1a1aa;font-weight:600;font-family:'Inter',Arial,sans-serif;">
                <span style="color:#ff0000;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:12px;letter-spacing:0;text-transform:none;font-weight:300;">03&nbsp;</span>Message
              </p>
              <p style="margin:12px 0 0;font-size:14px;color:#3f3f46;line-height:1.7;white-space:pre-wrap;font-family:'Inter',Arial,sans-serif;">${data.message}</p>
            </td>
          </tr>
          `
              : ""
          }

          <!-- Reply CTA -->
          <tr>
            <td style="background:#ffffff;padding:36px 40px;">
              <a href="mailto:${mailto}" style="display:inline-block;background:#09090b;color:#ffffff;font-size:12px;font-weight:700;text-decoration:none;padding:14px 28px;letter-spacing:0.08em;text-transform:uppercase;font-family:'Inter',Arial,sans-serif;">Reply to ${data.name}</a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#09090b;padding:20px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#52525b;font-family:'Inter',Arial,sans-serif;">Enquiry submitted via <span style="color:#a1a1aa;">restorefine.co.uk</span></p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const text = `New Enquiry — RestoRefine\n\nService: ${mainServiceLabel}\nService Type: ${serviceTypeLabel}\nBudget: ${enquiry.budget}\nTimeline: ${enquiry.timeline}\n\nContact\n-------\nName:    ${enquiry.name}\nEmail:   ${enquiry.email}\nPhone:   ${enquiry.phone}\nCompany: ${enquiry.company}\n\nMessage:\n${enquiry.message}`;
    const subjectName = enquiry.name.replace(/[\r\n]+/g, " ");

    const { data: emailData, error } = await resend.emails.send({
      from: `RestoRefine Enquiries <${process.env.RESEND_FROM_EMAIL}>`,
      to: process.env.RESEND_TO_EMAIL!,
      replyTo: enquiry.email,
      subject: `New Enquiry from ${subjectName}${mainServiceLabel ? ` — ${mainServiceLabel}` : ""}${viaWhatsApp ? " (also on WhatsApp)" : ""}`,
      html,
      text: viaWhatsApp ? `Sent via WhatsApp too: check WhatsApp for this chat.\n\n${text}` : text,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: emailData });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to send email" }, { status: 500 });
  }
}
