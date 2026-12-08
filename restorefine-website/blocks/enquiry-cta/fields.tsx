"use client";

import { LoaderCircle } from "lucide-react";
import { homeContent } from "@/lib/homepageData";

/** Labels, success and error copy, shared with the homepage content */
export const { form, submitLabel } = homeContent.finalCta;

function Field({
  id,
  name,
  label,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
  labelClass,
  inputClass,
  starClass,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  labelClass: string;
  inputClass: string;
  starClass: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className={starClass}> *</span>}
      </label>
      <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} className={inputClass} />
    </div>
  );
}

/**
 * The enquiry fields, with the names /api/send-email expects. `prefix` keeps ids unique;
 * the classes let each design style them.
 */
export function EnquiryFields({ prefix, labelClass, inputClass, starClass }: { prefix: string; labelClass: string; inputClass: string; starClass: string }) {
  const f = { labelClass, inputClass, starClass };
  return (
    <>
      <Field id={`${prefix}-name`} name="name" label={form.name} placeholder="Your name" required autoComplete="name" {...f} />
      <Field id={`${prefix}-email`} name="email" label={form.email} placeholder="you@business.co.uk" type="email" required autoComplete="email" {...f} />
      <Field id={`${prefix}-phone`} name="phone" label={form.phone} placeholder="Your number" type="tel" autoComplete="tel" {...f} />
      <Field id={`${prefix}-company`} name="company" label={form.company} placeholder="Your business" autoComplete="organization" {...f} />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor={`${prefix}-message`} className={labelClass}>
          {form.message}
          <span className={starClass}> *</span>
        </label>
        <textarea id={`${prefix}-message`} name="message" rows={4} required placeholder="Your website, the customers you want to reach and your goals" className={`${inputClass} resize-none`} />
      </div>
    </>
  );
}

export function EnquiryStatus({ status, channel, className }: { status: string; channel: string; className: string }) {
  return (
    <p role="status" aria-live="polite" className={`text-sm font-medium empty:hidden sm:col-span-2 ${className}`}>
      {status === "success" && (channel === "whatsapp" ? "Sent. Hit send in WhatsApp to start the chat." : form.success)}
      {status === "error" && form.error}
    </p>
  );
}

export const Spinner = () => <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" strokeWidth={2} />;
