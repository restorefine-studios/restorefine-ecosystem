"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";

/* The R. mark, from public/restorefine-logoblack.svg */
export const R_PATH = 
  "M189.35,304.41c12.32-2.99,24.96-7.11,37.9-12.43,12.73-4.65,26-13.8,39.75-27.39,16.85-17.83,28.66-37.34,35.44-58.57,6.39-21.88,9.56-40.77,9.56-56.67-.42-28.04-6.16-51.81-17.25-71.33-11.3-19.54-23.82-34.73-37.57-45.54C232.71,10.81,194.79,0,143.4,0H0V482.39H86.56v-184.7h1.23l123.79,184.7h104.92l-127.14-177.98Zm-47.23-73.53h-55.56V83.39h55.56c16.85,0,30.95,2.34,42.27,7.01,10.49,4.88,18.94,11.25,25.3,19.1,6.39,7.22,10.6,14.98,12.66,23.27,2.06,8.29,3.08,16.14,3.08,23.57,.44,14.03-4.4,29.42-14.49,46.19-5.56,7.87-13.8,14.45-24.7,19.75-11.3,5.74-26.02,8.61-44.13,8.61Z";

const RED = "#ff0000";
const PAPER = "#f4f4f5"; // zinc-100, the page's light card
const INK = "#09090b"; // zinc-950

/* Expo-out for arrivals, a long in-out for travel: nothing pops, nothing stops dead */
const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const GLIDE = "cubic-bezier(0.83, 0, 0.17, 1)";
const DRAW = "cubic-bezier(0.65, 0, 0.35, 1)";
const FALL = "cubic-bezier(0.55, 0, 1, 0.45)";
const FLOOD = "cubic-bezier(0.7, 0, 0.2, 1)";

export function isLightColor(hex: string): boolean {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const int = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(int)) return false;
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.65;
}

/* ─── Inline SVG logos, so every shape can be drawn ─── */

const GEOMETRY = "path, circle, ellipse, rect, polygon, polyline, line";
const SKIP_PARENTS = "defs, clipPath, mask, pattern, symbol, marker, linearGradient, radialGradient";
const URL_REF = /url\(\s*['"]?#([^)'"]+)['"]?\s*\)/g;

/** Fetch an SVG logo and return safe, self-scoped markup, or null to fall back to an <img>. */
export async function loadInlineSvg(src: string, scope: string): Promise<string | null> {
  if (!/\.svg(\?|$)/i.test(src)) return null;
  const res = await fetch(src);
  if (!res.ok) return null;
  const text = await res.text();
  if (text.length > 400_000) return null;
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  const svg = doc.querySelector("svg");
  if (!svg || doc.querySelector("parsererror")) return null;

  // Nothing that can run
  doc.querySelectorAll("script, foreignObject").forEach((n) => n.remove());
  doc.querySelectorAll("*").forEach((el) => {
    for (const a of Array.from(el.attributes)) {
      if (/^on/i.test(a.name) || /javascript:/i.test(a.value)) el.removeAttribute(a.name);
    }
  });

  // Illustrator styles (.st0, .cls-1) and ids would leak into the page: prefix them
  const p = `${scope}-`;
  doc.querySelectorAll("style").forEach((st) => {
    st.textContent = (st.textContent ?? "")
      .replace(/\.(-?[_a-zA-Z][\w-]*)/g, (m, name: string, offset: number, str: string) =>
        /\d/.test(str[offset - 1] ?? "") ? m : `.${p}${name}`,
      )
      .replace(URL_REF, `url(#${p}$1)`);
  });
  doc.querySelectorAll("[class]").forEach((el) => {
    el.setAttribute(
      "class",
      (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean).map((c) => p + c).join(" "),
    );
  });
  doc.querySelectorAll("[id]").forEach((el) => el.setAttribute("id", p + el.id));
  doc.querySelectorAll("*").forEach((el) => {
    for (const a of Array.from(el.attributes)) {
      if (a.value.includes("url(#")) el.setAttribute(a.name, a.value.replace(URL_REF, `url(#${p}$1)`));
      if ((a.name === "href" || a.name === "xlink:href") && a.value.startsWith("#")) {
        el.setAttribute(a.name, `#${p}${a.value.slice(1)}`);
      }
    }
  });

  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("style", "overflow:visible");
  return new XMLSerializer().serializeToString(svg);
}

/** The shapes worth drawing: visible geometry, not clip paths or gradients. */
export function drawableShapes(root: Element): SVGGeometryElement[] {
  return Array.from(root.querySelectorAll<SVGGeometryElement>(GEOMETRY)).filter((el) => !el.closest(SKIP_PARENTS));
}

/**
 * Case study opener. The R draws itself, its full stop drops in and lands, rolls over in an arc to
 * where the client's logo will sit, turns into the client's colour and floods the card. Then the
 * client's logo draws itself shape by shape and fills in.
 *
 * Everything runs on the Web Animations API: CSS properties on the compositor where possible,
 * no React re-renders mid-sequence.
 */
export function CaseStudyIntro({
  clientName,
  logo,
  brandColor,
}: {
  clientName: string;
  logo: string;
  brandColor: string;
}) {
  const reduce = useReducedMotion();
  const light = isLightColor(brandColor);
  const finalInk = light ? INK : "#ffffff";
  const muted = light ? "rgba(9,9,11,0.55)" : "rgba(255,255,255,0.6)";

  const stage = useRef<HTMLDivElement>(null);
  const rWrap = useRef<HTMLDivElement>(null);
  const rPath = useRef<SVGPathElement>(null);
  const rDot = useRef<SVGCircleElement>(null);
  const cross = useRef<HTMLDivElement>(null);
  const logoBox = useRef<HTMLDivElement>(null);
  const ballX = useRef<HTMLDivElement>(null);
  const ballY = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const ripple = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLDivElement>(null);

  const [svgHtml, setSvgHtml] = useState<string | null | undefined>(undefined); // undefined = loading
  const [settled, setSettled] = useState(false);
  const [run, setRun] = useState(0);
  const runId = useRef(0);

  // Load the logo as inline SVG, or settle on the <img> fallback
  useEffect(() => {
    let live = true;
    const scope = `lg${Math.random().toString(36).slice(2, 8)}`;
    const timeout = new Promise<null>((r) => setTimeout(() => r(null), 2500));
    Promise.race([loadInlineSvg(logo, scope).catch(() => null), timeout]).then((html) => {
      if (live) setSvgHtml(html);
    });
    return () => {
      live = false;
    };
  }, [logo]);

  const logoShapes = useCallback((): SVGGeometryElement[] => {
    const svg = logoBox.current?.querySelector("svg");
    return svg ? drawableShapes(svg) : [];
  }, []);

  /** Every element the sequence touches, for cancelling and resetting. */
  const parts = useCallback(
    () =>
      [stage, rWrap, rPath, rDot, cross, logoBox, ballX, ballY, ball, ripple, flood]
        .map((r) => r.current as Element | null)
        .concat(Array.from(cross.current?.querySelectorAll("path") ?? []))
        .filter((el): el is Element => !!el),
    [],
  );

  /** Jump straight to the finished lockup and hand every style back to plain CSS. */
  const showFinal = useCallback(() => {
    [...parts(), ...logoShapes()].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    const css = (el: Element | null, styles: Record<string, string>) => {
      if (el) Object.assign((el as HTMLElement).style, styles);
    };
    css(rWrap.current, { opacity: "1", transform: "none" });
    css(rPath.current, { strokeDashoffset: "0", fillOpacity: "1", strokeOpacity: "0", fill: finalInk });
    css(rDot.current, { opacity: "1", transform: "scale(1)" });
    css(cross.current, { opacity: "0.5", transform: "none" });
    cross.current?.querySelectorAll("path").forEach((l) => css(l, { strokeDashoffset: "0" }));
    css(logoBox.current, { opacity: "1", clipPath: "none", transform: "none" });
    logoShapes().forEach((el) => {
      el.removeAttribute("pathLength");
      for (const prop of ["stroke-dasharray", "stroke-dashoffset", "fill-opacity", "stroke-opacity", "stroke", "stroke-width"]) {
        el.style.removeProperty(prop);
      }
    });
    css(ballY.current, { opacity: "0" });
    css(ripple.current, { opacity: "0" });
    css(flood.current, { clipPath: "none" });
    setSettled(true);
  }, [finalInk, logoShapes, parts]);

  // The sequence
  useLayoutEffect(() => {
    if (svgHtml === undefined) return; // wait for the logo
    const id = ++runId.current;
    const alive = () => runId.current === id;
    const S = stage.current, RW = rWrap.current, RP = rPath.current, RD = rDot.current;
    const LB = logoBox.current, BX = ballX.current, BY = ballY.current, B = ball.current;
    const RI = ripple.current, F = flood.current, X = cross.current;
    if (!S || !RW || !RP || !RD || !LB || !BX || !BY || !B || !RI || !F || !X) return;

    if (reduce) {
      showFinal();
      return;
    }
    setSettled(false);
    [...parts(), ...logoShapes()].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));

    // Measure the finished layout (everything sits in its final place with no transforms)
    RW.style.transform = "none";
    const s = S.getBoundingClientRect();
    const rw = RW.getBoundingClientRect();
    const d = RD.getBoundingClientRect();
    const lb = LB.getBoundingClientRect();
    const rOff = { x: s.left + s.width / 2 - (rw.left + rw.width / 2), y: s.top + s.height / 2 - (rw.top + rw.height / 2) };
    const size = d.width;
    const dotEnd = { x: d.left + d.width / 2 - s.left, y: d.top + d.height / 2 - s.top };
    const dotStart = { x: dotEnd.x + rOff.x, y: dotEnd.y + rOff.y };
    const target = { x: lb.left + lb.width / 2 - s.left, y: lb.top + lb.height / 2 - s.top };
    const maxR = Math.hypot(Math.max(target.x, s.width - target.x), Math.max(target.y, s.height - target.y)) + 4;
    const half = size / 2;
    const dropFrom = dotStart.y - Math.min(s.height * 0.55, 420);

    /** One tween; holds its end state until cancelled. */
    const tw = (el: Element, frames: Keyframe[], o: { d: number; delay?: number; e?: string }) =>
      el
        .animate(frames, { duration: o.d * 1000, delay: (o.delay ?? 0) * 1000, easing: o.e ?? "linear", fill: "both" })
        .finished.catch(() => undefined);
    const hold = (el: Element, frame: Keyframe) => tw(el, [frame, frame], { d: 0.001 });

    // Start state
    B.style.width = B.style.height = `${size}px`;
    RI.style.width = RI.style.height = `${size}px`;
    B.style.marginLeft = B.style.marginTop = `${-half}px`;
    RI.style.left = `${dotStart.x - half}px`;
    RI.style.top = `${dotStart.y - half}px`;
    hold(RW, { opacity: 1, transform: `translate(${rOff.x}px, ${rOff.y}px)` });
    hold(RP, { strokeDashoffset: "1", fillOpacity: 0, strokeOpacity: 1, fill: INK });
    hold(RD, { opacity: 0, transform: "scale(0)" });
    hold(X, { opacity: 0, transform: "rotate(-90deg) scale(0.6)" });
    X.querySelectorAll("path").forEach((l) => hold(l, { strokeDashoffset: "1" }));
    hold(BX, { transform: `translateX(${dotStart.x}px)` });
    hold(BY, { transform: `translateY(${dropFrom}px)`, opacity: 0 });
    hold(B, { transform: "scale(1)", backgroundColor: RED });
    hold(RI, { opacity: 0, transform: "scale(1)" });
    F.style.backgroundColor = brandColor;
    hold(F, { clipPath: `circle(0px at ${target.x}px ${target.y}px)` });

    // Logo: every shape starts as an undrawn outline in its own colour
    const shapes = svgHtml ? logoShapes() : [];
    const vb = (LB.querySelector("svg") as SVGSVGElement | null)?.viewBox.baseVal;
    const strokeW = vb && vb.width ? Math.max(vb.width, vb.height) / 150 : 3;
    shapes.forEach((el) => {
      const cs = getComputedStyle(el);
      const fill = cs.fill;
      const ownStroke = cs.stroke && cs.stroke !== "none";
      el.setAttribute("pathLength", "1");
      el.style.strokeDasharray = "1 1";
      if (!ownStroke) {
        el.style.stroke = fill && fill !== "none" && !fill.startsWith("url") ? fill : finalInk;
        el.style.strokeWidth = `${strokeW}`;
      }
      hold(el, { strokeDashoffset: "1", fillOpacity: 0, strokeOpacity: 1 });
    });
    hold(LB, svgHtml ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0% 100% 0% 0%)", transform: "scale(0.94)" });

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    (async () => {
      await wait(150);
      if (!alive()) return;

      // 1 · The R draws itself as a line, then fills
      tw(RP, [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }], { d: 1.2, e: DRAW });
      tw(RP, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { d: 0.6, delay: 0.8, e: "ease-out" });
      tw(RP, [{ strokeOpacity: 1 }, { strokeOpacity: 0 }], { d: 0.4, delay: 1.15 });

      // 2 · The full stop falls in and lands with a squash and a ripple
      await wait(850);
      if (!alive()) return;
      await tw(BY, [{ transform: `translateY(${dropFrom}px)`, opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translateY(${dotStart.y}px)`, opacity: 1 }], { d: 0.48, e: FALL });
      if (!alive()) return;
      tw(B, [
        { transform: "scale(1, 1)" },
        { transform: "scale(1.34, 0.68)", offset: 0.18 },
        { transform: "scale(0.92, 1.1)", offset: 0.45 },
        { transform: "scale(1.03, 0.98)", offset: 0.72 },
        { transform: "scale(1, 1)" },
      ], { d: 0.6, e: "ease-out" });
      tw(RI, [{ opacity: 0.8, transform: "scale(1)" }, { opacity: 0, transform: "scale(3.4)" }], { d: 0.85, e: "cubic-bezier(0.2, 0.7, 0.3, 1)" });

      // 3 · The R glides into the lockup while the dot rolls over in an arc to the logo's spot
      await wait(450);
      if (!alive()) return;
      const T = 1.1;
      tw(RW, [{ transform: `translate(${rOff.x}px, ${rOff.y}px)` }, { transform: "translate(0px, 0px)" }], { d: T, e: GLIDE });
      tw(BX, [{ transform: `translateX(${dotStart.x}px)` }, { transform: `translateX(${target.x}px)` }], { d: T, e: GLIDE });
      const apex = Math.min(dotStart.y, target.y) - Math.min(s.height * 0.18, 130);
      tw(BY, [
        { transform: `translateY(${dotStart.y}px)`, opacity: 1, easing: "cubic-bezier(0.3, 0.6, 0.5, 1)" },
        { transform: `translateY(${apex}px)`, opacity: 1, offset: 0.48, easing: "cubic-bezier(0.5, 0, 0.7, 0.4)" },
        { transform: `translateY(${target.y}px)`, opacity: 1 },
      ], { d: T });
      await tw(B, [{ transform: "scale(1)" }, { transform: "scale(1.45)", offset: 0.5 }, { transform: "scale(1.2)" }], { d: T, e: "ease-in-out" });
      if (!alive()) return;

      // 4 · The dot takes the client's colour and floods the card; the R gets its full stop back
      await tw(B, [{ transform: "scale(1.2)", backgroundColor: RED }, { transform: "scale(1.7)", backgroundColor: brandColor }], { d: 0.32, e: "ease-in-out" });
      if (!alive()) return;
      const r0 = (size * 1.7) / 2;
      tw(F, [{ clipPath: `circle(${r0}px at ${target.x}px ${target.y}px)` }, { clipPath: `circle(${maxR}px at ${target.x}px ${target.y}px)` }], { d: 1.15, e: FLOOD });
      tw(BY, [{ opacity: 1 }, { opacity: 0 }], { d: 0.2, delay: 0.12 });
      tw(RP, [{ fill: INK }, { fill: finalInk }], { d: 0.55, delay: 0.3, e: "ease-in-out" });
      tw(RD, [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.12)", offset: 0.6 }, { opacity: 1, transform: "scale(1)" }], { d: 0.7, delay: 0.4, e: EXPO_OUT });

      // 5 · The × draws, and the client's logo draws itself shape by shape, then fills in
      await wait(560);
      if (!alive()) return;
      tw(X, [{ opacity: 0, transform: "rotate(-90deg) scale(0.6)" }, { opacity: 0.5, transform: "rotate(0deg) scale(1)" }], { d: 0.9, e: EXPO_OUT });
      X.querySelectorAll("path").forEach((l, i) =>
        tw(l, [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }], { d: 0.55, delay: 0.1 + i * 0.14, e: DRAW }),
      );

      if (shapes.length) {
        const each = Math.min(0.045, 0.9 / shapes.length);
        const done = shapes.map((el, i) => {
          tw(el, [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }], { d: 1.25, delay: i * each, e: DRAW });
          tw(el, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { d: 0.65, delay: 0.9 + i * each * 0.6, e: "ease-out" });
          return tw(el, [{ strokeOpacity: 1 }, { strokeOpacity: 0 }], { d: 0.5, delay: 1.25 + i * each * 0.6 });
        });
        await Promise.all(done);
      } else {
        await tw(LB, [{ clipPath: "inset(0% 100% 0% 0%)", transform: "scale(0.94)" }, { clipPath: "inset(0% 0% 0% 0%)", transform: "scale(1)" }], { d: 1.15, e: EXPO_OUT });
      }
      if (!alive()) return;

      showFinal();
    })();

    return () => {
      runId.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [svgHtml, run, reduce]);

  // Caption and scroll hint rise in once everything has settled
  useEffect(() => {
    const el = footer.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      settled ? [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }] : [{ opacity: 0 }, { opacity: 0 }],
      { duration: settled && !reduce ? 700 : 1, easing: EXPO_OUT, fill: "both" },
    );
  }, [settled, reduce]);

  return (
    <div
      ref={stage}
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: settled ? brandColor : PAPER }}
      role="img"
      aria-label={`RestoRefine × ${clientName}`}
    >
      {/* The client's colour, flooding out of the full stop */}
      <div ref={flood} className="absolute inset-0" style={{ clipPath: "circle(0px at 50% 50%)", backgroundColor: brandColor }} />

      {/* The travelling full stop (x and y on separate layers, so its path is a real arc) and its landing ripple */}
      <div ref={ripple} className="pointer-events-none absolute rounded-full border-2 opacity-0" style={{ borderColor: RED }} />
      <div ref={ballX} className="pointer-events-none absolute left-0 top-0 will-change-transform">
        <div ref={ballY} className="opacity-0 will-change-transform">
          <div ref={ball} className="rounded-full will-change-transform" style={{ backgroundColor: RED }} />
        </div>
      </div>

      {/* Lockup: R  ×  client logo. Stacks on phones, sits in a row from sm up */}
      <div className="absolute inset-0 flex items-center justify-center px-8 pb-10 sm:pb-0">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-12 lg:gap-16">
          <div ref={rWrap} className="shrink-0 opacity-0 will-change-transform">
            <svg viewBox="0 0 463.35 482.39" className="h-24 w-auto overflow-visible sm:h-32 lg:h-44" aria-hidden="true">
              <path
                ref={rPath}
                d={R_PATH}
                pathLength={1}
                stroke={INK}
                strokeWidth={5}
                style={{ fill: INK, strokeDasharray: "1 1", strokeDashoffset: 1, fillOpacity: 0 }}
              />
              <circle
                ref={rDot}
                cx={412.76}
                cy={431.8}
                r={50.6}
                fill={RED}
                style={{ opacity: 0, transformBox: "fill-box", transformOrigin: "center" }}
              />
            </svg>
          </div>

          <div ref={cross} className="h-6 w-6 shrink-0 opacity-0 sm:h-8 sm:w-8">
            <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
              <path d="M7 7 L33 33" pathLength={1} stroke={finalInk} strokeWidth={3} strokeLinecap="round" style={{ strokeDasharray: "1 1", strokeDashoffset: 1 }} />
              <path d="M33 7 L7 33" pathLength={1} stroke={finalInk} strokeWidth={3} strokeLinecap="round" style={{ strokeDasharray: "1 1", strokeDashoffset: 1 }} />
            </svg>
          </div>

          <div ref={logoBox} className="relative h-44 w-64 shrink-0 opacity-0 sm:h-40 sm:w-60 lg:h-56 lg:w-80">
            {svgHtml ? (
              <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: svgHtml }} />
            ) : svgHtml === null ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className="absolute inset-0 h-full w-full object-contain" />
            ) : null}
          </div>
        </div>
      </div>

      {/* Caption, scroll hint and replay */}
      <div
        ref={footer}
        className="absolute inset-x-0 bottom-0 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 pb-5 opacity-0 sm:px-7 sm:pb-6"
        style={{ color: muted, pointerEvents: settled ? "auto" : "none" }}
      >
        <span className="hidden text-sm font-medium sm:block">RestoRefine × {clientName}</span>
        <span className="col-start-2 flex flex-col items-center gap-1 text-xs font-medium tracking-wide">
          Scroll down to see the case study
          <ChevronDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
        </span>
        {!reduce && (
          <button
            type="button"
            onClick={() => setRun((n) => n + 1)}
            className={`col-start-3 inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full transition-colors ${
              light ? "bg-black/10 text-zinc-950 hover:bg-black/20" : "bg-white/15 text-white hover:bg-white/25"
            }`}
            aria-label="Replay intro"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
