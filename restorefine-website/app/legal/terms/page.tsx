import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the RestoRefine website and our services.",
  alternates: { canonical: "https://www.restorefine.co.uk/legal/terms" },
  robots: { index: false, follow: true },
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms and"
      muted="conditions"
      updated="December 2026"
      intro="These terms cover your use of the RestoRefine website and the services provided by RestoRefine Ltd, registered in Scotland. By using our website or working with us, you agree to them."
      sections={[
        {
          id: "services",
          title: "Services",
          body: (
            <p>
              RestoRefine provides branding, web design, print, merchandise, social media and photography services to the hospitality industry. All services are subject to a separate client agreement or proposal agreed in writing before work starts.
            </p>
          ),
        },
        {
          id: "social-publishing",
          title: "Publishing to your social media",
          body: (
            <p>
              Where you connect your Instagram, Facebook or TikTok account so that we can post for you, you authorise RestoRefine to publish the content you have approved, with its captions, on the dates agreed. We only publish approved content. You can withdraw this permission at any time by asking us or by disconnecting the account. You remain responsible for your accounts and for following each platform&rsquo;s own rules.
            </p>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          body: (
            <p>
              All creative work produced by RestoRefine remains our intellectual property until full payment is received. Once paid in full, ownership of the agreed deliverables passes to the client as set out in the project agreement.
            </p>
          ),
        },
        {
          id: "payments",
          title: "Payments",
          body: <p>Payment terms are set out in each project proposal. We may pause work on any project where payment is overdue.</p>,
        },
        {
          id: "liability",
          title: "Limitation of liability",
          body: (
            <p>
              RestoRefine is not liable for any indirect, incidental or consequential loss arising from the use of our services. Our total liability to any client will not exceed the total fees paid for the project concerned.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of Scotland and England &amp; Wales. Any dispute is subject to the exclusive jurisdiction of the Scottish courts.
            </p>
          ),
        },
      ]}
    />
  );
}
