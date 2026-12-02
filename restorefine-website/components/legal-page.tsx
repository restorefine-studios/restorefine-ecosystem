import Link from "next/link";
import type { ReactNode } from "react";
import { V2Shell } from "@/blocks/home-v2";
import { Footer } from "@/components/footer";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared links inside legal text */
export function Mail({ children = "hello@restorefine.com" }: { children?: ReactNode }) {
  return (
    <a href="mailto:hello@restorefine.com" className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-red-600">
      {children}
    </a>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-red-600">
      {children}
    </Link>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-red-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The layout for every legal page, in the homepage's style: a large
 * sentence-case title with its second half in grey, then numbered sections.
 */
export function LegalPage({ title, muted, intro, updated, sections }: {
  /** Black part of the title */
  title: string;
  /** Grey part of the title */
  muted: string;
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main>
      <V2Shell>
        <section className="v2-wrap pb-14 pt-36 lg:pb-20 lg:pt-44">
          <h1 className="v2-h2 v2-title-phone max-w-[16ch] text-zinc-950">
            {title} <span className="text-zinc-400">{muted}</span>
          </h1>
          <p className="v2-lead mt-8 max-w-3xl text-zinc-800">{intro}</p>
        </section>

        <section className="v2-wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-32">
          <aside className="lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
            <p className="v2-small font-medium text-zinc-950">On this page</p>
            <ol className="mt-4 space-y-2.5">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="v2-small flex gap-3 text-zinc-500 transition-colors hover:text-zinc-950">
                    <span className="tabular-nums text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
            <p className="v2-small mt-8 text-zinc-400">Last updated {updated}</p>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-32 border-t border-zinc-200 py-10 first:border-t-0 first:pt-0">
                <div className="grid gap-3 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="v2-small tabular-nums text-red-600">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="v2-h3 text-zinc-950">{s.title}</h2>
                    <div className="v2-body mt-4 space-y-4 text-zinc-600">{s.body}</div>
                  </div>
                </div>
              </section>
            ))}

            <div className="mt-6 rounded-3xl bg-zinc-100 p-8 md:p-10">
              <h2 className="v2-h3 text-zinc-950">Questions?</h2>
              <p className="v2-body mt-3 text-zinc-600">
                RestoRefine Ltd, (Unit 54) 24 Fairley Street, Glasgow, G51 2SN, Scotland.
              </p>
              <p className="v2-body mt-1 text-zinc-600">
                Email <Mail /> or call{" "}
                <a href="tel:+441414835850" className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-red-600">
                  +44 141 483 5850
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </V2Shell>
      <Footer />
    </main>
  );
}
