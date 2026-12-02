import type { Metadata } from "next";
import { LegalPage, List, Mail } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Data Deletion",
  description: "How to disconnect your social media accounts from RestoRefine and have your data deleted.",
  alternates: { canonical: "https://www.restorefine.co.uk/legal/data-deletion" },
  robots: { index: false, follow: true },
};

export default function DataDeletion() {
  return (
    <LegalPage
      title="Data"
      muted="deletion"
      updated="December 2026"
      intro="You can ask RestoRefine Ltd to delete the data we hold about you at any time, including our access to any Instagram, Facebook or TikTok account you have connected."
      sections={[
        {
          id: "disconnect-yourself",
          title: "Disconnect an account yourself",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="font-medium text-zinc-950">Instagram or Facebook:</strong> open Settings, then Business integrations (on Facebook: Settings &amp; privacy, Settings, Business integrations), find RestoRefine and choose Remove.
                  </>,
                  <>
                    <strong className="font-medium text-zinc-950">TikTok:</strong> open Settings and privacy, then Security, then Apps and services, find RestoRefine Studios and choose Remove access.
                  </>,
                ]}
              />
              <p>Once removed, we can no longer post to or read from that account.</p>
            </>
          ),
        },
        {
          id: "ask-us",
          title: "Ask us to delete your data",
          body: (
            <p>
              Email <Mail>hello@restorefine.com</Mail> with the subject &ldquo;Data deletion request&rdquo;, telling us your name, your business and which accounts it concerns. We will confirm by email once it is done.
            </p>
          ),
        },
        {
          id: "what-we-delete",
          title: "What we delete",
          body: (
            <p>
              Within 30 days of your request we delete the access keys for your connected accounts and the details we received from Instagram, Facebook or TikTok, such as names, profile pictures and post figures. We may keep invoices and other records the law requires us to keep. Content already published to your accounts stays there and remains yours to manage.
            </p>
          ),
        },
      ]}
    />
  );
}
