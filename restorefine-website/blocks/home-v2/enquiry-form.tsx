"use client";

import { useState, type FormEvent } from "react";
import { pushGTMEvent } from "@/lib/gtm";
import { useSpamGuard } from "@/lib/spam-guard";
import { openWhatsAppTab, sendToWhatsApp, submitChannel, waLine, type Channel } from "@/lib/whatsapp-handoff";

type Status = "idle" | "sending" | "success" | "error";

/** The closing form's submit: same endpoint, spam guard, WhatsApp handoff and GTM event wherever it's used */
export function useEnquirySubmit() {
  const [status, setStatus] = useState<Status>("idle");
  const [channel, setChannel] = useState<Channel>("email");
  const { guardFields, guardPayload, resetGuard } = useSpamGuard();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const via = submitChannel(event);
    const fd = new FormData(formEl);
    setChannel(via);
    setStatus("sending");
    const waWindow = openWhatsAppTab(via);
    const data = { ...Object.fromEntries(fd.entries()), channel: via, ...(await guardPayload(fd)) };
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (result.success === true) {
        if (via === "whatsapp") {
          sendToWhatsApp(waWindow, [
            "Hi RestoRefine, I've just sent an enquiry from your website:",
            "",
            waLine("Name", fd.get("name")),
            waLine("Email", fd.get("email")),
            waLine("Phone", fd.get("phone")),
            waLine("Business", fd.get("company")),
            "",
            fd.get("message") as string,
          ]);
        }
        setStatus("success");
        formEl.reset();
        pushGTMEvent("contact_form_submitted");
      } else {
        waWindow?.close();
        setStatus("error");
      }
    } catch {
      waWindow?.close();
      setStatus("error");
    } finally {
      resetGuard();
    }
  }

  return { handleSubmit, status, channel, sending: status === "sending", guardFields };
}
