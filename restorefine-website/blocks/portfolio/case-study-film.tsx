"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { CASE_STUDY_FILMS } from "@/lib/case-study-films";

/*
 * Case-study opener: a rendered motion film (R. × client ident → a montage of the work we made for them),
 * played once and held on the lockup. Phones (under sm, where the hero fills the screen) get a tall
 * 1080×2340 cut; everything else the 16:9 cut.
 *
 * Each cut is under 2 MB, encoded from the lossless PNG master at 10-bit with BT.709 colour tags.
 * AV1 first (Chrome, Edge, Firefox, newer Safari); HEVC for the rest of Safari/iOS.
 *
 * The static view is the film's last frame (the R. × client lockup): it is the server-rendered image,
 * the video poster and the reduced-motion still, so crawlers and no-JS visitors see the lockup.
 */

export { CASE_STUDY_FILMS };

const PHONE_QUERY = "(max-width: 639px)";

export function CaseStudyFilm({ id }: { id: string }) {
  const film = CASE_STUDY_FILMS[id];
  const CUTS = film.cuts;
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  // Picked after mount so the server render never guesses the wrong cut
  const [cut, setCut] = useState<"desktop" | "phone" | null>(null);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const pick = () => setCut(mq.matches ? "phone" : "desktop");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  // A new cut starts from the top; if autoplay is refused (low-power mode), offer the play button instead
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    setEnded(false);
    v.play().catch(() => setEnded(true));
  }, [cut, reduce]);

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    v.play().catch(() => setEnded(true));
  };

  const c = cut ? CUTS[cut] : null;
  const settled = reduce || ended;

  return (
    <div data-nav-video className="absolute inset-0 overflow-hidden bg-[#0b0b0b]" role="img" aria-label={film.label}>
      {/* Server render / before the cut is picked: the lockup, tall on phones and wide elsewhere */}
      {!c && (
        <picture>
          <source media={PHONE_QUERY} srcSet={CUTS.phone.end} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={CUTS.desktop.end} alt={film.label} className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      )}
      {c &&
        (reduce ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.end} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <video
            key={cut}
            ref={video}
            className="absolute inset-0 h-full w-full object-cover"
            poster={c.end}
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onEnded={() => setEnded(true)}
            aria-hidden="true"
          >
            <source src={c.av1} type={`video/mp4; codecs="${c.av1Codec}"`} />
            <source src={c.hevc} type={`video/mp4; codecs="${c.hevcCodec}"`} />
          </video>
        ))}

      {/* Caption, scroll hint and replay: in once the film has landed on the lockup */}
      <div
        className={`absolute inset-x-0 bottom-0 z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 pb-5 text-white/60 transition-opacity duration-700 sm:px-7 sm:pb-6 ${
          settled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span className="hidden text-sm font-medium sm:block">{film.label}</span>
        <span className="col-start-2 flex flex-col items-center gap-1 text-xs font-medium tracking-wide">
          Scroll down to see the case study
          <ChevronDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
        </span>
        {!reduce && (
          <button
            type="button"
            onClick={replay}
            className="col-start-3 inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            aria-label="Replay intro"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
