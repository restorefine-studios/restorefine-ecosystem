"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `value` every time it scrolls into view. Shows the final value from the
 * server until the visitor first scrolls, so a page that is only rendered (Google's Rich
 * Results / URL Inspection screenshots) never catches it at zero or mid-count. Reduced
 * motion skips the count.
 */
export function CountUp({ value, from = 0, duration = 1400, className = "" }: { value: string; from?: number; duration?: number; className?: string }) {
  const target = Number(value);
  const decimals = value.includes(".") ? value.split(".")[1].length : 0;
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let first = true;
    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown((from + (target - from) * eased).toFixed(decimals));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        // Already on screen at the first scroll: the visitor has seen the final value, so leave it
        const seen = first && entry.isIntersecting;
        first = false;
        if (seen) return;
        if (entry.isIntersecting) run();
        else {
          // Reset off-screen so the count plays again on the next scroll in
          cancelAnimationFrame(raf);
          setShown(from.toFixed(decimals));
        }
      },
      { threshold: 0.6 },
    );
    // Google's renderer doesn't scroll, so waiting for a scroll keeps the final value there
    const start = () => io.observe(el);
    window.addEventListener("scroll", start, { passive: true, once: true });
    return () => {
      window.removeEventListener("scroll", start);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, from, duration, decimals]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
