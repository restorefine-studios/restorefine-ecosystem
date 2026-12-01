import { whatsappLink } from "@/lib/homepageData";

/*
 * "Send via WhatsApp" on our forms: the enquiry is still emailed, then a
 * WhatsApp chat to the business number opens with the enquiry prefilled.
 */

export type Channel = "email" | "whatsapp";

/** Which submit button sent the form, from the button's value="whatsapp" */
export function submitChannel(event: { nativeEvent: Event }): Channel {
  const submitter = (event.nativeEvent as SubmitEvent).submitter;
  return submitter?.getAttribute("value") === "whatsapp" ? "whatsapp" : "email";
}

/**
 * Opens the WhatsApp tab straight away, while the click still counts as a user
 * gesture; opening it after the email request finishes gets popup-blocked.
 */
export function openWhatsAppTab(channel: Channel): Window | null {
  if (channel !== "whatsapp") return null;
  const tab = window.open("", "_blank");
  if (tab) tab.opener = null;
  return tab;
}

/** Points the pre-opened tab at the prefilled chat, or this tab if the popup was blocked */
export function sendToWhatsApp(tab: Window | null, lines: (string | false | null | undefined)[]) {
  const href = whatsappLink(lines.filter((l) => l !== false && l !== null && l !== undefined).join("\n"));
  if (tab) tab.location.href = href;
  else window.location.href = href;
}

/** A "*Label:* value" line, or nothing when the value is blank */
export function waLine(label: string, value: FormDataEntryValue | string | null | undefined) {
  const v = typeof value === "string" ? value.trim() : "";
  return v ? `*${label}:* ${v}` : null;
}
