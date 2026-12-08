"use client";

import { Send } from "lucide-react";
import { useEnquirySubmit } from "@/blocks/home-v2/enquiry-form";
import { EnquiryFields, EnquiryStatus, Spinner, submitLabel } from "@/blocks/enquiry-cta/fields";
import { StreakCard, streakInputClass, streakLabelClass, streakSubmitClass, streakWhatsAppClass } from "./streak-card";

/**
 * Contact page card: the page's h1 over rising red light, beside the enquiry form on white.
 * Same fields, endpoint, spam guard and GTM events as the site's other enquiry forms.
 */
export function ContactSplit({ heading, body, children }: { heading: string; body: string; /** Shown under the heading in the dark panel */ children?: React.ReactNode }) {
  const { handleSubmit, status, channel, sending, guardFields } = useEnquirySubmit();

  return (
    <StreakCard
      panel={
        <>
          <h1 className="v2-h2 max-w-[12ch]">{heading}</h1>
          <p className="v2-body mt-6 max-w-[40ch] text-zinc-300">{body}</p>
          {children}
        </>
      }
    >
      <h2 className="v2-title-xl mt-6 text-zinc-950">{submitLabel}</h2>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-5 border-t border-zinc-200 pt-8 sm:grid-cols-2">
        <EnquiryFields prefix="contact" labelClass={streakLabelClass} starClass="text-red-600" inputClass={streakInputClass} />
        {/* Spam guard: a hidden honeypot, plus Cloudflare's check, which only shows when it needs a click */}
        <div className="contents">{guardFields}</div>
        <button type="submit" name="channel" value="email" disabled={sending} aria-busy={sending && channel === "email"} className={streakSubmitClass}>
          {submitLabel}
          {sending && channel === "email" ? <Spinner /> : <Send aria-hidden="true" className="h-4 w-4" strokeWidth={2} />}
        </button>
        <p className="text-center text-sm text-zinc-500 sm:col-span-2">
          Prefer WhatsApp?{" "}
          <button type="submit" name="channel" value="whatsapp" disabled={sending} aria-busy={sending && channel === "whatsapp"} className={streakWhatsAppClass}>
            {sending && channel === "whatsapp" ? "Sending…" : "Send via WhatsApp"}
          </button>
        </p>
        <EnquiryStatus status={status} channel={channel} className="text-center text-zinc-700" />
      </form>
    </StreakCard>
  );
}
