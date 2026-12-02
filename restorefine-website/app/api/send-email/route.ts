import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getMainServiceLabel, getServiceTypeLabel } from "@/blocks/enquire/service-options";
import { checkEnquiry } from "@/lib/spam-check";
import { enquiryEmail } from "@/lib/enquiry-email";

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

    const { html, text } = enquiryEmail(enquiry, { mainServiceLabel, serviceTypeLabel, viaWhatsApp });
    const subjectName = enquiry.name.replace(/[\r\n]+/g, " ");

    const { data: emailData, error } = await resend.emails.send({
      from: `RestoRefine Enquiries <${process.env.RESEND_FROM_EMAIL}>`,
      to: process.env.RESEND_TO_EMAIL!,
      replyTo: enquiry.email,
      subject: `New enquiry from ${subjectName}${mainServiceLabel ? `: ${mainServiceLabel}` : ""}${viaWhatsApp ? " (also on WhatsApp)" : ""}`,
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
