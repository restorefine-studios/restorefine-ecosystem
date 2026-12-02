import type { Metadata } from "next";
import { LegalPage, List } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How RestoRefine uses cookies on our website.",
  alternates: { canonical: "https://www.restorefine.co.uk/legal/cookies" },
  robots: { index: false, follow: true },
};

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie"
      muted="policy"
      updated="December 2026"
      intro="This policy explains how RestoRefine Ltd uses cookies and similar technologies on www.restorefine.co.uk."
      sections={[
        {
          id: "what-are-cookies",
          title: "What are cookies",
          body: (
            <p>
              Cookies are small text files stored on your device when you visit a website. They help us understand how visitors use our site and improve your experience.
            </p>
          ),
        },
        {
          id: "cookies-we-use",
          title: "Cookies we use",
          body: (
            <List
              items={[
                <>
                  <strong className="font-medium text-zinc-950">Necessary cookies</strong> keep the website working. We don&rsquo;t set any beyond what your browser needs to load the site, apart from a sign-in cookie for our own team when they preview content.
                </>,
                <>
                  <strong className="font-medium text-zinc-950">Analytics cookies</strong> from Google Analytics and Microsoft Clarity help us understand site traffic and improve our content. These only load if you choose &ldquo;Accept all&rdquo; on our cookie banner.
                </>,
              ]}
            />
          ),
        },
        {
          id: "your-choices",
          title: "Your choices",
          body: (
            <p>
              When you first visit, a banner lets you accept or reject analytics cookies. If you reject them, Google Analytics and Microsoft Clarity will not load on your device. You can change your choice at any time with the &ldquo;Cookie settings&rdquo; link in the footer.
            </p>
          ),
        },
        {
          id: "managing-cookies",
          title: "Managing cookies",
          body: <p>You can also block or delete cookies in your browser settings. Turning cookies off may affect how parts of the site work.</p>,
        },
      ]}
    />
  );
}
