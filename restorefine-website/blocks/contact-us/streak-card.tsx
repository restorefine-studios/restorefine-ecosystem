import Image from "next/image";

/** Generated with Codex (original in RestoRefine-UK/stock/codex), upscaled to 1536x2304 with fine grain against banding, WebP q90, ~100 KB */
const STREAKS_IMAGE = "/cta-streaks.webp";

/* The white panel's form styles, shared by the contact page and the enquiry flow's last step */
export const streakLabelClass = "text-sm font-medium text-zinc-600";
export const streakInputClass =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus:border-red-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10";
export const streakSubmitClass =
  "inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 px-6 text-base font-medium text-white transition-colors hover:bg-red-500 active:translate-y-px disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:col-span-2";
export const streakWhatsAppClass = "font-medium text-zinc-950 underline underline-offset-4 transition-colors hover:text-[#1ebe5b] disabled:cursor-wait";

/**
 * Two panels on a light card: dark on the left with red light rising behind `panel`,
 * white on the right with our logo above `children` (the form).
 */
export function StreakCard({ panel, children }: { panel: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-[1.75rem] bg-zinc-100 p-3 text-left sm:rounded-[2rem] sm:p-4">
      <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
        <div data-nav-dark className="relative isolate flex min-h-[26rem] flex-col overflow-hidden rounded-[1.5rem] bg-zinc-950 p-8 text-white sm:p-10 lg:col-span-5 lg:min-h-[42rem] lg:p-12">
          {/* Served as is: re-encoding smooth gradients makes them band */}
          <Image src={STREAKS_IMAGE} alt="" fill priority unoptimized className="-z-10 object-cover object-bottom" />
          {panel}
        </div>
        <div className="rounded-[1.5rem] bg-white p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950">
            <Image src="/restorefine-logowhite.svg" alt="" width={20} height={20} />
          </span>
          {children}
        </div>
      </div>
    </div>
  );
}
