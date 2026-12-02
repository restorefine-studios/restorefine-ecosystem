import type { Metadata } from "next";
import { LegalPage, List, Mail, TextLink } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RestoRefine collects, uses and protects your data, including connected social media accounts.",
  alternates: { canonical: "https://www.restorefine.co.uk/legal/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy"
      muted="policy"
      updated="December 2026"
      intro={
        <>
          RestoRefine Ltd (&ldquo;RestoRefine&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting your privacy. This policy explains how we collect, use and safeguard your personal information when you visit www.restorefine.co.uk or work with us.
        </>
      }
      sections={[
        {
          id: "information-we-collect",
          title: "Information we collect",
          body: (
            <p>
              We collect the personal information you choose to give us when you send an enquiry, email us or become a client. This may include your name, email address, phone number and business details.
            </p>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use your information",
          body: (
            <p>
              We use it to reply to your enquiries, deliver our services, send you relevant updates and improve our website and work. We never sell your personal data or share it with third parties for their marketing.
            </p>
          ),
        },
        {
          id: "connected-accounts",
          title: "Connected social media accounts",
          body: (
            <>
              <p>
                If you are a client and choose to connect your Instagram, Facebook or TikTok account, you give us permission to publish content you have approved to that account on your behalf. When you connect an account we receive:
              </p>
              <List
                items={[
                  "basic account details, such as the account name, profile picture and ID, so we can show which account is connected;",
                  "permission to publish the videos, images, captions and stories you have approved;",
                  "where you allow it, performance figures for those posts, such as views and reach, so we can report results to you.",
                ]}
              />
              <p>
                We use this access only to publish your approved content and report on it. We never post anything you have not approved, we do not read your private messages, and we never sell or share this data. Access keys are stored encrypted on our own secure servers and used only by our publishing system.
              </p>
              <p>
                You can disconnect at any time, by asking us or in your account settings. When an account is disconnected or our work together ends, we delete its access keys. See our <TextLink href="/legal/data-deletion">data deletion instructions</TextLink>.
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "Data retention",
          body: <p>We keep personal data only for as long as we need it for the reasons above, or as long as the law requires.</p>,
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <p>
              Under UK GDPR you can ask to see, correct or delete the personal data we hold about you. To do this, email <Mail />.
            </p>
          ),
        },
      ]}
    />
  );
}
