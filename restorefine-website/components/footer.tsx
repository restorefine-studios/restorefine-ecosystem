"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { useCookieConsent } from "./cookie-consent-provider";
import { pushGTMEvent } from "@/lib/gtm";
import { GoogleG, GoogleStars, googleReviewsLinkProps } from "@/components/google-reviews";

const services = [
  { name: "Social Media Reels", href: "/services" },
  { name: "Brand Identity & Logo", href: "/services" },
  { name: "Website Design", href: "/services" },
  { name: "Menu & Print Design", href: "/services" },
  { name: "NFC Smart Cards", href: "/services" },
  { name: "Photography & Videography", href: "/services" },
];

const quickLinks = [
  { name: "Our Work", href: "/portfolio" },
  { name: "Client Reviews", href: "/#reviews" },
  { name: "Enquire Now", href: "/enquire-now" },
  { name: "Careers", href: "/contact" },
  { name: "Help Center", href: "/contact" },
  { name: "Contact", href: "/contact" },
];

const sectors = ["Hospitality & Restaurants", "Sport & Leisure", "Lifestyle Brands", "Professional Services"];

/** Location landing pages, linked from every page for internal linking. Add new ones here. */
const locations = [
  { name: "Growth Marketing Agency London", href: "/growth-marketing-agency-london" },
  { name: "Growth Marketing Agency Manchester", href: "/growth-marketing-agency-manchester" },
  { name: "Growth Marketing Agency Scotland", href: "/growth-marketing-agency-scotland" },
  { name: "Growth Marketing Agency Glasgow", href: "/growth-marketing-agency-glasgow" },
  { name: "Growth Marketing Agency Edinburgh", href: "/growth-marketing-agency-edinburgh" },
  { name: "Growth Marketing Agency Newcastle", href: "/growth-marketing-agency-newcastle" },
  { name: "Growth Marketing Agency Liverpool", href: "/growth-marketing-agency-liverpool" },
  { name: "Growth Marketing Agency Birmingham", href: "/growth-marketing-agency-birmingham" },
  { name: "Growth Marketing Agency Cambridge", href: "/growth-marketing-agency-cambridge" },
  { name: "Growth Marketing Agency Oxford", href: "/growth-marketing-agency-oxford" },
  { name: "Growth Marketing Agency Aberdeen", href: "/growth-marketing-agency-aberdeen" },
  { name: "Growth Marketing Agency Dundee", href: "/growth-marketing-agency-dundee" },
];

const legal = [
  { name: "Privacy Policy", href: "/legal/privacy" },
  { name: "Terms & Conditions", href: "/legal/terms" },
  { name: "Cookie Policy", href: "/legal/cookies" },
];

const socialLinks = [
  { name: "Instagram", network: "instagram", icon: Instagram, href: "https://www.instagram.com/restorefine/" },
  { name: "LinkedIn", network: "linkedin", icon: Linkedin, href: "https://uk.linkedin.com/company/restorefine" },
] as const;

const trustBadges = [
  { label: "Google Reviews", sub: "5.0 ★★★★★", google: true },
  { label: "Instagram", sub: "Hospitality Experts" },
  { label: "LinkedIn", sub: "Verified Agency" },
  { label: "UK Registered", sub: "Ltd Company" },
];

export function Footer() {
  const { openSettings } = useCookieConsent();

  return (
    <footer
      data-nav-dark
      className="full-bleed mb-4 px-4 rounded-2xl relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 55% 45% at 0% 0%, rgba(100,10,10,0.45) 0%, transparent 65%), #0c0505",
      }}
    >
      {/* ── Main 5-col grid ── */}
      <div className="px-6 md:px-10 lg:px-16 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-5">
            <Link href="/">
              <Image src="/restorefine-logowhite.svg" alt="RestoRefine" width={130} height={40} className="h-9 w-auto" />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-[210px]">A creative growth agency for ambitious brands, built on strategy, branding, marketing, and digital experience.</p>
            <div className="flex flex-col gap-2 text-zinc-500 text-xs">
              <span className="flex items-start gap-2">
                <MapPin size={12} className="mt-0.5 shrink-0 text-red-600" />
                <span>
                  (Unit 54) 24 Fairley Street
                  <br />
                  Glasgow
                  <br />
                  G51 2SN, Scotland
                </span>
              </span>
              <Link
                href="mailto:hello@restorefine.com"
                onClick={() => pushGTMEvent("email_click", { location: "footer" })}
                className="flex items-center gap-2 hover:text-zinc-300 transition-colors"
              >
                <Mail size={12} className="text-red-600 shrink-0" />
                hello@restorefine.com
              </Link>
              <a
                href="tel:+441414835850"
                onClick={() => pushGTMEvent("phone_click", { location: "footer" })}
                className="flex items-center gap-2 hover:text-zinc-300 transition-colors"
              >
                <Phone size={12} className="text-red-600 shrink-0" />
                +44 141 483 5850
              </a>
            </div>
          </div>

          {/* Col 2 — Contact */}
          <div>
            <h3 className="text-white text-sm font-black tracking-[0.18em] uppercase mb-5">Contact</h3>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-zinc-200 text-[13px] font-medium">Glasgow Studio</p>
                <p className="mt-1 text-zinc-500 text-xs leading-relaxed">
                  (Unit 54) 24 Fairley Street
                  <br />
                  Glasgow
                  <br />
                  G51 2SN, Scotland
                </p>
                <Link href="/contact" className="inline-block mt-2 text-[11px] text-red-500 hover:text-red-400 transition-colors">
                  Get Directions →
                </Link>
              </div>
              <Link
                href="mailto:hello@restorefine.com"
                onClick={() => pushGTMEvent("email_click", { location: "footer" })}
                className="text-zinc-400 hover:text-white text-xs transition-colors"
              >
                hello@restorefine.com
              </Link>
              <a
                href="tel:+441414835850"
                onClick={() => pushGTMEvent("phone_click", { location: "footer" })}
                className="text-zinc-400 hover:text-white text-xs transition-colors"
              >
                +44 141 483 5850
              </a>
              <Link href="/enquire-now" className="text-zinc-400 hover:text-white text-xs transition-colors">
                Submit an Enquiry →
              </Link>
            </div>
          </div>

          {/* Col 3 — Services */}
          <div>
            <h3 className="text-white text-sm font-black tracking-[0.18em] uppercase mb-5">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.name}>
                  <Link href={s.href} className="text-zinc-400 hover:text-white text-sm transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Quick Links */}
          <div>
            <h3 className="text-white text-sm font-black tracking-[0.18em] uppercase mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="text-zinc-400 hover:text-white text-sm transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 — Specialisms */}
          <div>
            <h3 className="text-white text-sm font-black tracking-[0.18em] uppercase mb-5">Specialisms</h3>
            <ul className="flex flex-col gap-2.5">
              {sectors.map((s) => (
                <li key={s} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  <span className="text-zinc-400 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Locations — own full-width row, filled column by column so the list stays short */}
        <div className="mt-12 border-t border-white/[0.06] pt-10">
          <h3 className="text-white text-sm font-black tracking-[0.18em] uppercase mb-5">Locations</h3>
          <ul className="columns-1 sm:columns-2 lg:columns-4 gap-8">
            {locations.map((l) => (
              <li key={l.href} className="break-inside-avoid pb-2.5">
                <Link href={l.href} className="text-zinc-400 hover:text-white text-sm transition-colors">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Trust / badge strip ── */}
      <div className="border-t border-white/[0.06] px-6 md:px-10 lg:px-16 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {trustBadges.map((b) =>
            "google" in b ? (
              <a
                key={b.label}
                {...googleReviewsLinkProps}
                className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-3.5 gap-1 no-underline transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                <span className="flex items-center gap-1.5 text-white text-xs font-semibold tracking-wide">
                  <GoogleG className="h-3.5 w-3.5" />
                  {b.label}
                </span>
                <span className="flex items-center gap-1.5 text-zinc-500 text-[10px] leading-tight">
                  5.0
                  <GoogleStars className="h-2.5 w-2.5" />
                </span>
              </a>
            ) : (
              <div key={b.label} className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-3.5 gap-1">
                <span className="text-white text-xs font-semibold tracking-wide">{b.label}</span>
                <span className="text-zinc-500 text-[10px] text-center leading-tight">{b.sub}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.06] px-6 md:px-10 lg:px-16 py-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Left — copyright */}
          <div className="flex flex-col gap-0.5">
            <p className="text-zinc-500 text-[11px]">RestoRefine Studios is a trading name of RestoRefine Ltd.</p>
            <p className="text-zinc-600 text-[11px]">©{new Date().getFullYear()} RestoRefine Studios. All rights reserved.</p>
          </div>

          {/* Centre — legal */}
          <div className="flex items-center gap-5 flex-wrap">
            {legal.map((l) => (
              <Link key={l.name} href={l.href} className="text-zinc-500 hover:text-zinc-300 text-[11px] transition-colors">
                {l.name}
              </Link>
            ))}
            <button onClick={openSettings} className="text-zinc-500 hover:text-zinc-300 text-[11px] transition-colors">
              Cookie Settings
            </button>
          </div>

          {/* Right — social icons */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((s) => (
              <Link
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                onClick={() => pushGTMEvent("social_click", { network: s.network })}
                className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-colors"
              >
                <s.icon size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
