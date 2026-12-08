"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/* Google's Rich Results / URL Inspection (Google-InspectionTool), Lighthouse, headless
 * browsers and crawlers screenshot the page once, mid-animation. They get the finished state. */
const SCREENSHOT_AGENTS = /bot|crawler|spider|google-inspectiontool|chrome-lighthouse|lighthouse|headlesschrome|pagespeed|google-read-aloud|storebot|bingpreview/i;

/**
 * True when animations should show their finished state: the visitor prefers reduced motion,
 * or a tool is rendering the page for a screenshot. Starts true, so server HTML and the first
 * paint are always the complete picture; real visitors switch to false after mount.
 */
export function useStill(): boolean {
  const reduce = Boolean(useReducedMotion());
  const [still, setStill] = useState(true);
  useEffect(() => {
    setStill(reduce || SCREENSHOT_AGENTS.test(navigator.userAgent) || Boolean(navigator.webdriver));
  }, [reduce]);
  return still;
}
