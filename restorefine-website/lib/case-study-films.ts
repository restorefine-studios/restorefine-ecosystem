/*
 * Case-study films: plain data, shared by the client player (blocks/portfolio/case-study-film.tsx)
 * and the server page (metadata + VideoObject JSON-LD). Kept out of the "use client" module, because
 * a server component only gets an opaque reference to values exported from one.
 *
 * Per film, in public/portfolio/<id>-film/:
 *   <base>-{desktop,phone}.{av1,hevc}.mp4   web cuts, each under 2 MB
 *   <base>-{desktop,phone}-end.webp         the final lockup frame: video poster and the static view
 *   <base>-og.jpg                           1200×630 crop of the desktop lockup, for Google and link previews
 */

export type FilmCut = { av1: string; av1Codec: string; hevc: string; hevcCodec: string; end: string };
export type CaseStudyFilmData = {
  label: string;
  /** ISO date the film went up, for the VideoObject */
  uploadDate: string;
  /** seconds */
  duration: number;
  og: string;
  cuts: { desktop: FilmCut; phone: FilmCut };
};

const film = (base: string, label: string, uploadDate: string, duration: number): CaseStudyFilmData => ({
  label,
  uploadDate,
  duration,
  og: `${base}-og.jpg`,
  cuts: {
    desktop: {
      av1: `${base}-desktop.av1.mp4`, av1Codec: "av01.0.08M.10",
      hevc: `${base}-desktop.hevc.mp4`, hevcCodec: "hvc1.2.4.L120.B0",
      end: `${base}-desktop-end.webp`,
    },
    phone: {
      av1: `${base}-phone.av1.mp4`, av1Codec: "av01.0.12M.10",
      hevc: `${base}-phone.hevc.mp4`, hevcCodec: "hvc1.2.4.L150.B0",
      end: `${base}-phone-end.webp`,
    },
  },
});

/* Portfolio project id → its film */
export const CASE_STUDY_FILMS: Record<string, CaseStudyFilmData> = {
  "zaks-spudbox": film("/portfolio/zaks-film/zaks-film", "RestoRefine × Zak's Spudbox", "2026-11-29", 13.9),
  spudkingz: film("/portfolio/spudkingz-film/spudkingz-film", "RestoRefine × Spud Kingz", "2026-11-29", 20.5),
  "blanc-events": film("/portfolio/blanc-events-film/blanc-events-film", "RestoRefine × Blanc Events", "2026-11-29", 20.4),
};
