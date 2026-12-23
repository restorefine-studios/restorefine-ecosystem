"use client";

import Image from "next/image";
import { Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import { DualTone } from "@/blocks/home-v2/dual-tone";
import { useEnquirySubmit } from "@/blocks/home-v2/enquiry-form";
import { pushGTMEvent } from "@/lib/gtm";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/homepageData";
import { EnquiryFields, EnquiryStatus, Spinner, submitLabel } from "./fields";

type ContactEvent = "phone_click" | "email_click" | "whatsapp_click";

/** One contact route: round icon, then the detail; tracked like the footer's links */
function Contact({ icon: Icon, label, href, event, external = false }: { icon: LucideIcon | "whatsapp"; label: string; href?: string; event?: ContactEvent; external?: boolean }) {
  const body = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-white/40">
        {Icon === "whatsapp" ? (
          <Image src="/whatsapp.svg" alt="" width={18} height={18} className="brightness-0 invert" />
        ) : (
          <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-white" strokeWidth={1.75} />
        )}
      </span>
      <span className="text-[0.9375rem] text-zinc-300 transition-colors group-hover:text-white">{label}</span>
    </>
  );
  if (!href) return <li className="group flex items-center gap-3.5">{body}</li>;
  return (
    <li>
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        onClick={() => event && pushGTMEvent(event, { location: "page" })}
        className="group flex items-center gap-3.5 no-underline"
      >
        {body}
      </a>
    </li>
  );
}

/**
 * The site's closing enquiry section: a dark card with the heading, copy and our contact
 * routes, beside the form on a red card with white fields. Posts to /api/send-email with
 * the same spam guard, WhatsApp handoff and GTM events as every other enquiry form.
 */
export function EnquiryCta({
  heading,
  body,
  headingAs = "h2",
  sectionId = "enquire",
  idPrefix = "cta",
}: {
  heading: string;
  body: string | string[];
  /** "p" where the page already has its own closing heading structure (the homepage) */
  headingAs?: "h2" | "p";
  sectionId?: string;
  idPrefix?: string;
}) {
  const { handleSubmit, status, channel, sending, guardFields } = useEnquirySubmit();
  const Heading = headingAs;
  const paragraphs = Array.isArray(body) ? body : [body];

  return (
    <section id={sectionId} className="scroll-mt-24 px-2 pb-3 pt-12 sm:px-3">
      <div data-nav-dark className="rounded-[1.75rem] bg-zinc-950 p-3 text-white sm:rounded-[2rem] sm:p-4">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col px-4 pb-2 pt-10 sm:px-8 lg:col-span-6 lg:py-14 lg:pl-12 lg:pr-6 xl:pl-16">
            <Heading className="v2-h2 max-w-[15ch]">
              <DualTone text={heading} dark />
            </Heading>
            {paragraphs.map((p) => (
              <p key={p} className="v2-body mt-6 max-w-[52ch] text-zinc-400">
                {p}
              </p>
            ))}
            <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-auto lg:pt-12">
              <Contact icon={Phone} label={PHONE_DISPLAY} href={PHONE_HREF} event="phone_click" />
              <Contact icon={MapPin} label="Glasgow, Scotland" />
              <Contact icon={Mail} label="hello@restorefine.com" href="mailto:hello@restorefine.com" event="email_click" />
              <Contact icon="whatsapp" label="Chat on WhatsApp" href={WHATSAPP_HREF} event="whatsapp_click" external />
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="grid content-start gap-5 rounded-[1.5rem] bg-red-600 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-6 lg:p-10">
            <EnquiryFields
              prefix={idPrefix}
              labelClass="text-sm font-medium text-white"
              starClass="text-white"
              inputClass="w-full rounded-xl border border-white bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 transition-shadow focus:outline-none focus:ring-4 focus:ring-white/35"
            />
            {/* Spam guard: a hidden honeypot, plus Cloudflare's check, which only shows when it needs a click */}
            <div className="contents">{guardFields}</div>
            <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="submit"
                name="channel"
                value="email"
                disabled={sending}
                aria-busy={sending && channel === "email"}
                className="inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-zinc-950 py-2 pl-2 pr-7 text-base font-medium text-white transition-colors hover:bg-zinc-800 active:translate-y-px disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950">
                  {sending && channel === "email" ? <Spinner /> : <Send aria-hidden="true" className="h-4 w-4" strokeWidth={2} />}
                </span>
                {submitLabel}
              </button>
              <button
                type="submit"
                name="channel"
                value="whatsapp"
                disabled={sending}
                aria-busy={sending && channel === "whatsapp"}
                className="inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/50 px-6 text-base font-medium text-white transition-colors hover:border-white hover:bg-white/10 active:translate-y-px disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {sending && channel === "whatsapp" ? <Spinner /> : <Image src="/whatsapp.svg" alt="" width={18} height={18} className="brightness-0 invert" />}
                Send via WhatsApp
              </button>
            </div>
            <EnquiryStatus status={status} channel={channel} className="text-white" />
          </form>
        </div>
      </div>
    </section>
  );
}
