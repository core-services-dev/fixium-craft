"use client";

// LandingPage.jsx
//
// Mobile-first, single-page landing component for a furniture assembly /
// handyman services business. All copy, service data, and contact info
// live in `contentData.js` — this file is purely layout + interactivity.
//
// Note: written as .jsx per the requested deliverable name. Since the stack
// is TypeScript, this drops in as-is if renamed to `LandingPage.tsx` (no
// TS-only syntax is used); for stricter typing, add prop/state types and a
// `ContentData` interface mirroring the shape of `contentData.js`.
//
// Usage (Next.js App Router):
//   // app/page.jsx
//   import LandingPage from "@/components/LandingPage";
//   export default function Page() { return <LandingPage />; }

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
// Build-time JSON import (webpack/Turbopack resolve this to a plain JS
// module, no runtime fs access) — keeps the footer's version string in
// sync with package.json without hardcoding a second copy of it.
import packageJson from "../package.json";
import { SiteNav, StickyMobileBar } from "./SiteNav";
import WorkGallery from "./WorkGallery";
import Hero from "./HeroSplit";
import {
  Armchair,
  ArrowRight,
  Check,
  CloudUpload,
  KeyRound,
  Tv,
  Wrench,
} from "lucide-react";
import { trackEvent } from "./analytics";
import {
  business,
  aboutSection,
  serviceAreasSection,
  painPoints,
  services,
  servicesSection,
  servicePillars,
  serviceDetails,
  pricingTrustSection,
  discountOffer,
  process as processSteps,
  formService,
  quoteForm,
  guarantees,
  guaranteesSection,
  qualityGuaranteeSection,
  googleReviews,
  testimonialsSection,
  faq,
  faqSection,
  footer,
} from "./contentData";

/* -------------------------------------------------------------------------- */
/*  Shared button styles                                                     */
/*                                                                             */
/*  One place for CTA styling so the Header, Hero, and Quote form all render */
/*  the same button language (radius, weight, transition) instead of each   */
/*  drifting on its own. Layout-specific bits (width, size) stay inline.    */
/* -------------------------------------------------------------------------- */

const BTN_PRIMARY =
  "rounded-lg bg-cta font-semibold text-slate-950 transition hover:bg-cta-hover focus-visible:ring-orange-300";
const BTN_OUTLINE_LIGHT_WHATSAPP =
  "rounded-lg border border-white/25 bg-white/5 font-semibold text-white transition hover:bg-white/10";
const BTN_OUTLINE_DARK =
  "rounded-lg border border-slate-200 font-semibold text-slate-700 transition hover:bg-slate-50";

/* -------------------------------------------------------------------------- */
/*  Shared form input style                                                   */
/*                                                                             */
/*  One place for every Quote form text/email/tel/textarea input: generous   */
/*  padding, rounded corners, and a clearly visible resting border plus a    */
/*  high-contrast focus ring, instead of each field re-declaring its own.    */
/* -------------------------------------------------------------------------- */

const INPUT_BASE =
  "mt-1.5 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-500 hover:border-slate-400 focus:border-blue-700";

/* -------------------------------------------------------------------------- */
/*  Icons (inline SVG — no external icon library dependency)                  */
/* -------------------------------------------------------------------------- */

function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconWhatsapp(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.17.01.41-.07.64.49.24.58.81 2.01.88 2.16.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.89 1.05.94 1.94 1.23 2.21 1.37.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.18-.28.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.17 1.36z" />
    </svg>
  );
}

function IconMessage(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconCamera(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function IconTag(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20.59 13.41 12 22l-9-9V4h9l8.59 8.59a2 2 0 0 1 0 2.82Z" />
      <circle cx="7.5" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

// A generic flat-pack box, used only for the Gallery's "Before" toggle
// state — deliberately generic/iconographic, never a stand-in photo for
// a real completed job (see the note on GalleryCard() below).
function IconBox(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 8 12 3 3 8l9 5 9-5Z" />
      <path d="M3 8v9l9 5 9-5V8" />
      <path d="M12 13v9" />
    </svg>
  );
}

function IconCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconChevronDown(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconStar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.3 6.1 20.5l1.3-6.6-4.9-4.5 6.6-.8z" />
    </svg>
  );
}

function IconMapPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// Shared icon set used both by the Services grid and the Recent Projects
// gallery (gallery items reference the same category keys, plus a couple
// of their own: "wardrobe" and "ac").
const SERVICE_ICONS = {
  assembly: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  mounting: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  repairs: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  wardrobe: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="2" width="16" height="20" rx="1.5" />
      <path d="M12 2v20" />
      <circle cx="9.5" cy="12" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  ),
  ac: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="3" width="20" height="18" rx="1.5" />
      <rect x="4.5" y="8.5" width="15" height="7" rx="1" />
      <path d="M7 11h9M7 13.5h9" />
    </svg>
  ),
  lock: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  wallmount: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="16" height="13" rx="1.5" />
      <path d="M4.5 13.5l4-4a1.5 1.5 0 0 1 2.12 0L13 11.88l1.5-1.5a1.5 1.5 0 0 1 2.12 0l2.88 2.88" />
      <circle cx="9" cy="8" r="1.1" fill="currentColor" stroke="none" />
      <path d="M12 17v3M8.5 20h7" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------- */
/*  Hero: lives in ./HeroSplit.jsx (imported above).                          */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*  Service areas banner                                                      */
/*                                                                             */
/*  Sits right below the Hero so visitors immediately see their town is      */
/*  covered, instead of having to scroll or infer it from the eyebrow text.  */
/* -------------------------------------------------------------------------- */

function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="bg-white px-4 py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
          {serviceAreasSection.heading}
        </h2>
        <p className="mt-3 text-slate-600">{serviceAreasSection.subheading}</p>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {serviceAreasSection.areas.map((area, index) => (
            <li
              key={area}
              className={
                index === 0
                  ? "inline-flex items-center gap-1.5 rounded-full bg-blue-800 px-4 py-2 text-sm font-semibold text-white"
                  : "inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
              }
            >
              <IconMapPin
                className={index === 0 ? "h-4 w-4" : "h-4 w-4 text-blue-700"}
              />
              {area}
            </li>
          ))}
        </ul>

        <a
          href={serviceAreasSection.cta.href}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:underline"
        >
          {serviceAreasSection.cta.label} &rarr;
        </a>

        {/* Keyword-rich internal links to the dedicated pillar
            pages — anchor text is the actual long-tail phrase being
            targeted, not generic "click here" copy. */}
        <p className="mx-auto mt-6 max-w-2xl text-xs text-slate-600">
          Popular searches we cover:{" "}
          {serviceAreasSection.popularSearches.map((item, index) => (
            <span key={item.href}>
              {index > 0 && ", "}
              <Link href={item.href} className="font-medium text-blue-800 hover:underline">
                {item.label}
              </Link>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pain points / solution                                                    */
/* -------------------------------------------------------------------------- */

function PainPoints() {
  return (
    <section className="bg-slate-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {painPoints.heading}
          </h2>
          <p className="mt-3 text-slate-600">{painPoints.subheading}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {painPoints.items.map((item) => (
            <div
              key={item.id}
              className="surface-card surface-card-hover p-5"
            >
              <p className="text-sm font-semibold text-rose-700">
                {item.problem}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services grid                                                             */
/* -------------------------------------------------------------------------- */

// One of the 4 service cards. The service name is an <h2> whose link covers
// the whole card (stretched-link pattern) and goes to its /services/<slug>
// page, so crawlers and visitors keep that internal link. Its key
// sub-services are <h3>s beneath it. The "View Rates & Details" button sits
// above that link: it pre-selects this service in the quote form and scrolls
// down to it (see selectServiceAndScroll).
const PILLAR_ICONS = { assembly: Armchair, mounting: Tv, lock: KeyRound, repairs: Wrench };

// Event the quote form listens for (QuoteForm below). A plain window event
// keeps the cards and the form decoupled: no shared state or props needed.
const SELECT_SERVICE_EVENT = "fixium:select-service";

function selectServiceAndScroll(serviceId) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: { value: serviceId } }));
  const target = document.getElementById("quote");
  if (!target) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", "#quote");
}

function ServiceCard({ item, pillar }) {
  const Icon = PILLAR_ICONS[pillar.icon] || Wrench;
  // Quote-form option pre-selected by this card's button.
  const quoteId = item.quoteId || services.find((s) => s.learnMoreHref === `/services/${item.slug}`)?.id;
  return (
    <article className="surface-card surface-card-hover group relative flex h-full flex-col p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-balance text-xl font-bold leading-snug text-slate-900">
        <Link
          href={`/services/${item.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl after:content-['']"
        >
          {item.heading}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
      <ul className="mt-5 flex-1 space-y-2">
        {item.subFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" />
            <h3 className="text-sm font-medium text-slate-700">{feature}</h3>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <span className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-800">
          {pillar.startingPrice}
        </span>
        <button
          type="button"
          onClick={() => quoteId && selectServiceAndScroll(quoteId)}
          className="relative z-10 inline-flex items-center gap-1.5 rounded-lg bg-blue-800 whitespace-nowrap px-3 py-2.5 text-sm font-semibold text-white transition group-hover:bg-blue-900"
        >
          {servicesSection.cardCta}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

// The homepage services section: 6 cards (data: `serviceDetails` for the
// copy, `servicePillars` for prices and icons), each linking to its own SEO
// page under /services/<slug>. The section label is a <p>, so the
// service <h2>s are the only headings in this block.
function ServicePillars() {
  return (
    <section id="services" className="scroll-mt-20 bg-slate-50 px-4 py-16 md:py-24" aria-label={servicesSection.heading}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {servicesSection.heading}
          </p>
          <p className="mt-3 text-slate-600">{servicesSection.subheading}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceDetails.map((item) => {
            const pillar = servicePillars.find((p) => p.slug === item.slug);
            return pillar ? <ServiceCard key={item.slug} item={item} pillar={pillar} /> : null;
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Upfront & Fixed Pricing — trust badge, what's always included, CTA      */
/* -------------------------------------------------------------------------- */

function PricingTrust() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {pricingTrustSection.heading}
          </h2>
          <p className="mt-3 text-slate-600">{pricingTrustSection.subheading}</p>
        </div>

        {/* No-surprise guarantee badge — solid, high-contrast pill (same
            pattern as the Hero's rating badge) so it reads as a distinct
            trust signal rather than blending into the page copy. */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-center text-sm font-bold text-emerald-900 sm:px-5 sm:py-3 sm:text-base">
            <span aria-hidden="true">{pricingTrustSection.badge.icon}</span>
            <span>{pricingTrustSection.badge.label}</span>
            <span aria-hidden="true" className="hidden text-emerald-400 sm:inline">
              |
            </span>
            <span className="w-full text-center text-xs font-semibold text-emerald-800 sm:w-auto sm:text-sm">
              {pricingTrustSection.badge.sublabel}
            </span>
          </div>
        </div>

        {/* Military / senior / first responder discount — a second,
            distinct badge (solid emerald, not the pale guarantee pill above) so it reads as its
            own offer rather than part of the upfront-pricing guarantee
            above it. */}
        <div className="mt-4 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-emerald-600/30 bg-trust px-4 py-2.5 text-center text-sm font-bold text-emerald-950 sm:px-5 sm:py-3 sm:text-base">
            <span aria-hidden="true">{discountOffer.icon}</span>
            <span>{discountOffer.label}</span>
          </div>
        </div>

        {/* What's always included — grounded in the same facts shown
            elsewhere on the site (QualityGuarantee's laser-level/clean-up
            items, the wall-anchoring FAQ), just surfaced here too, right
            next to the prices themselves. */}
        <div className="mx-auto mt-10 max-w-2xl surface-card p-6 sm:p-8">
          <h3 className="text-center text-xs font-bold uppercase tracking-wide text-slate-600 sm:text-sm">
            {pricingTrustSection.includedHeading}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {pricingTrustSection.included.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <IconCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Instant, photo-based quote CTA */}
        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-balance text-base text-slate-600 sm:text-lg">
            {pricingTrustSection.cta.text}
          </p>
          <a
            href="#quote"
            className={`mt-5 inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base ${BTN_PRIMARY}`}
          >
            {pricingTrustSection.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Recent Projects / Services Gallery                                       */
/* -------------------------------------------------------------------------- */

// One gallery card, with its own Before/After toggle state. Kept as a
// dedicated component (rather than inline in Gallery()'s .map()) because
// it needs its own useState — each card's toggle is independent of the
// others.
function Gallery() {
  return <WorkGallery id="recent-work" initialCount={12} />;
}

/* -------------------------------------------------------------------------- */
/*  3-step process                                                            */
/* -------------------------------------------------------------------------- */

function Process() {
  return (
    <section id="process" className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {processSteps.heading}
          </h2>
          <p className="mt-3 text-slate-600">{processSteps.subheading}</p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {processSteps.steps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white">
                {step.step}
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Quote request form                                                        */
/* -------------------------------------------------------------------------- */

const EMPTY_FORM_DATA = {
  name: "",
  phone: "",
  zip: "",
  streetAddress: "",
  services: [],
  notes: "",
  preferredTime: "",
  preferredContactMethod: quoteForm.fields.preferredContactMethod.defaultValue || "text",
  discountFirstTime: false,
  discountMilitaryFirstResponder: false,
  discountSenior: false,
  smsConsent: false,
};

// Maps each `discounts` entry id (contentData.js) to the formData key that
// tracks its checkbox state -- keeps the 3 checkboxes data-driven (one
// render loop) while each still has its own named, stable formData field.
const DISCOUNT_FORM_KEYS = [
  { id: "firstTime", formKey: "discountFirstTime" },
  { id: "militaryFirstResponder", formKey: "discountMilitaryFirstResponder" },
  { id: "senior", formKey: "discountSenior" },
];

// Phone photos are often 3-8 MB, but the quote API drops anything over 4 MB
// (and serverless request bodies are capped at about 4.5 MB). So large
// photos are resized in the browser before they are attached, and anything
// that still doesn't fit is rejected up front instead of vanishing silently.
const PHOTO_MAX_BYTES = 4 * 1024 * 1024;
const PHOTO_SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
const PHOTO_MAX_EDGE = 2000;

async function preparePhoto(file) {
  if (file.size <= PHOTO_SHRINK_ABOVE_BYTES) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    if (bitmap.close) bitmap.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
  } catch {
    // Format the browser can't decode (e.g. HEIC outside Safari): send as is.
    return file;
  }
}

function QuoteForm() {
  const [formData, setFormData] = useState(EMPTY_FORM_DATA);
  const [photoError, setPhotoError] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoName, setPhotoName] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const startedRef = useRef(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  // Separate from `status` — this flags the one client-side validation rule
  // (at least one service picked) without borrowing the server-error UI.
  const [servicesTouched, setServicesTouched] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const statusRef = useRef(status);
  statusRef.current = status;

  // A service card's "View Rates & Details" button asks for its service to
  // be pre-selected (selectServiceAndScroll above). The clicked service
  // replaces any earlier selection; the chips below stay fully toggleable,
  // so more services can still be added or removed afterwards. If the
  // "thanks" screen is showing, start a fresh form first.
  useEffect(() => {
    function onSelectService(e) {
      const value = e.detail && e.detail.value;
      if (!value) return;
      if (statusRef.current === "success") resetForm();
      setFormData((prev) => ({ ...prev, services: [value] }));
      setServicesTouched(false);
      // Move keyboard / screen-reader focus to the chosen chip (no extra
      // scroll: the smooth scroll to #quote is already running).
      requestAnimationFrame(() => {
        const chip = document.querySelector(`[data-service="${value}"]`);
        if (chip) chip.focus({ preventScroll: true });
      });
    }
    window.addEventListener(SELECT_SERVICE_EVENT, onSelectService);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelectService);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Service pages link to /#quote-<service>: pre-pick that service on arrival.
  useEffect(() => {
    function pickFromHash() {
      const value = window.location.hash.replace("#quote-", "");
      if (!quoteForm.fields.services.options.some((o) => o.value === value)) return;
      setFormData((prev) => (prev.services.length ? prev : { ...prev, services: [value] }));
    }
    pickFromHash();
    window.addEventListener("hashchange", pickFromHash);
    return () => window.removeEventListener("hashchange", pickFromHash);
  }, []);

  // The confirmation is much shorter than the form, so without this the
  // visitor ends up far below it and never sees that the request went through.
  useEffect(() => {
    if (status !== "success") return;
    document.getElementById("quote")?.scrollIntoView({ block: "start" });
    document.getElementById("quote-sent")?.focus({ preventScroll: true });
  }, [status]);

  // Fully resets the form back to a blank, ready-for-a-new-request state.
  function resetForm() {
    setFormData(EMPTY_FORM_DATA);
    setPhotoName("");
    setPhotoFile(null);
    setPhotoError("");
    setStatus("idle");
    setServicesTouched(false);
    setPhoneError("");
  }

  // Toggles one service value in/out of the selected array — pill buttons
  // call this directly instead of going through handleChange, since there's
  // no single input carrying the value.
  function toggleService(value) {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(value)
        ? prev.services.filter((v) => v !== value)
        : [...prev.services, value],
    }));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") setPhoneError("");
  }

  // Shared by the file picker and drag-and-drop: validates, shrinks large
  // photos, then stores the file to attach on submit.
  async function acceptPhoto(file, input) {
    setPhotoError("");
    if (!file) {
      setPhotoName("");
      setPhotoFile(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file (a photo).");
      if (input) input.value = "";
      return;
    }
    setPhotoBusy(true);
    const prepared = await preparePhoto(file);
    setPhotoBusy(false);
    if (prepared.size > PHOTO_MAX_BYTES) {
      setPhotoError("That photo is too large (over 4 MB). Please pick a smaller one, or text it to us instead.");
      setPhotoName("");
      setPhotoFile(null);
      if (input) input.value = "";
      return;
    }
    setPhotoName(prepared.name);
    setPhotoFile(prepared);
  }

  function handlePhotoChange(e) {
    acceptPhoto((e.target.files && e.target.files[0]) || null, e.target);
  }

  function handlePhotoDrop(e) {
    e.preventDefault();
    setDragging(false);
    acceptPhoto((e.dataTransfer.files && e.dataTransfer.files[0]) || null, null);
  }

  // Back to the top of the homepage, with a blank form for next time.
  function backHome(e) {
    e.preventDefault();
    resetForm();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Client-side gate: at least one service must be picked. This isn't a
    // native `required` attribute (there's no single input to hang it off
    // of), so it's checked by hand before the request goes out.
    if (formData.services.length === 0) {
      setServicesTouched(true);
      // The chips can be off-screen by now: bring the visitor back to them.
      const chip = document.querySelector("[data-service]");
      if (chip) {
        chip.focus({ preventScroll: true });
        chip.scrollIntoView({ block: "center" });
      }
      return;
    }
    if (formData.phone.replace(/\D/g, "").length < 10) {
      setPhoneError("Please enter a 10-digit phone number.");
      document.getElementById("phone")?.focus();
      return;
    }
    setStatus("submitting");

    // Turn the selected values into their display labels, in the order the
    // options are defined, so both the Telegram alert and the email land
    // with a clean, human-readable summary — e.g. "Furniture Assembly, TV
    // & Wall Mounting" — instead of raw value slugs.
    const selectedServiceLabels = quoteForm.fields.services.options
      .filter((opt) => formData.services.includes(opt.value))
      .map((opt) => opt.label);

    // Posts to our own Next.js Route Handler (formService.apiEndpoint,
    // i.e. app/api/quote/route.ts) rather than calling a third-party API
    // straight from the browser. That route fans the lead out server-side
    // to Telegram (instant alert) and Web3Forms (email) — see the long
    // comment on `formService` in contentData.js for why, and why no
    // access key needs to travel in this request at all anymore.
    try {
      const submission = new FormData();
      submission.append("subject", formService.subject(formData.name));
      submission.append("from_name", business.name);
      submission.append("name", formData.name);
      submission.append("phone", formData.phone);
      submission.append("zip_code", formData.zip);
      submission.append("street_address", formData.streetAddress.trim());
      submission.append("service_needed", selectedServiceLabels.join(", "));
      submission.append("message", formData.notes);
      submission.append("preferred_time", formData.preferredTime.trim());
      submission.append("preferred_contact_method", formData.preferredContactMethod);
      // 3 individual discount flags instead of one combined boolean -- the
      // server only ever applies a single 10% discount per job even if
      // more than one is checked (see discountMicrocopy in contentData.js).
      submission.append("discount_first_time", formData.discountFirstTime ? "true" : "false");
      submission.append(
        "discount_military_first_responder",
        formData.discountMilitaryFirstResponder ? "true" : "false"
      );
      submission.append("discount_senior", formData.discountSenior ? "true" : "false");
      submission.append("sms_consent", formData.smsConsent ? "true" : "false");
      submission.append("botcheck", ""); // honeypot — must stay empty
      if (photoFile) {
        submission.append("attachment", photoFile);
      }

      const response = await fetch(formService.apiEndpoint, {
        method: "POST",
        body: submission,
        headers: { Accept: "application/json" },
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        // Conversion events (no personal data): custom event + GA4's
        // recommended "generate_lead".
        const eventParams = {
          services: selectedServiceLabels.join(", "),
          has_photo: Boolean(photoFile),
          page: window.location.pathname,
        };
        trackEvent("quote_form_submit", eventParams);
        trackEvent("generate_lead", eventParams);
        setStatus("success");
      } else {
        // eslint-disable-next-line no-console
        console.error("Quote request failed:", result);
        setStatus("error");
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Quote form submission error:", err);
      setStatus("error");
    }
  }

  const fields = quoteForm.fields;
  const picked = fields.services.options.filter((o) => formData.services.includes(o.value));
  const contactLabel = fields.preferredContactMethod.options.find(
    (o) => o.value === formData.preferredContactMethod
  )?.label;

  if (status === "success") {
    const followUp = `${business.whatsappHref.split("?")[0]}?text=${encodeURIComponent(
      "Hi Fixium Craft, I just sent a quote request on your website."
    )}`;
    return (
      <section id="quote" className="flex min-h-[80vh] scroll-mt-16 items-center bg-slate-100 px-4 py-12 md:py-20">
        <div role="status" className="surface-card mx-auto w-full max-w-lg p-7 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <IconCheck className="h-9 w-9" />
          </div>
          <h2 id="quote-sent" tabIndex={-1} className="mt-5 text-balance text-2xl font-bold text-slate-900 outline-none sm:text-3xl">
            {quoteForm.successMessage}
          </h2>
          <p className="mt-3 text-base text-slate-700">
            We&apos;ll {contactLabel === "WhatsApp" ? "WhatsApp" : contactLabel?.toLowerCase()} you at{" "}
            <span className="whitespace-nowrap font-semibold text-slate-900">{formData.phone}</span> with your price.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {picked.map((o) => o.shortLabel || o.label).join(", ")}
            {photoFile ? " · photo attached" : ""}
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href="#main-content" onClick={backHome} className={`px-4 py-3.5 text-base ${BTN_PRIMARY}`}>
              Back to Home
            </a>
            <a
              href={followUp}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-4 py-3.5 text-base ${BTN_OUTLINE_DARK}`}
            >
              <IconWhatsapp className="h-5 w-5 text-emerald-700" /> WhatsApp
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-600">
            In a hurry? Call{" "}
            <a href={business.phoneHref} className="font-semibold text-blue-800 underline underline-offset-2">{business.phoneDisplay}</a>
          </p>
        </div>
      </section>
    );
  }

  const labelClass = "text-sm font-semibold text-slate-800";
  const optional = <span className="font-normal text-slate-600"> (optional)</span>;

  return (
    <section id="quote" className="relative scroll-mt-16 bg-slate-100 px-4 py-12 md:py-20">
      {/* Landing spots for /#quote-<service> links (see quoteHref). */}
      {fields.services.options.map((opt) => (
        <span key={opt.value} id={`quote-${opt.value}`} aria-hidden="true" className="absolute left-0 top-0 scroll-mt-16" />
      ))}
      <div className="mx-auto max-w-lg">
        <div className="text-center text-slate-900">
          <h2 className="text-balance text-2xl font-bold sm:text-3xl">{quoteForm.heading}</h2>
          <p className="mt-2 text-slate-600">{quoteForm.subheading}</p>
        </div>

        <form
          id="quote-form"
          onSubmit={handleSubmit}
          onFocusCapture={() => {
            if (startedRef.current) return;
            startedRef.current = true;
            trackEvent("quote_form_start", { page: window.location.pathname });
          }}
          className="surface-card mt-6 space-y-5 p-5 sm:p-7"
        >
          <fieldset>
            <legend className={labelClass}>
              {fields.services.label} <span className="font-normal text-slate-600">{fields.services.helpText}</span>
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {fields.services.options.map((opt) => {
                const selected = formData.services.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    data-service={opt.value}
                    aria-pressed={selected}
                    onClick={() => toggleService(opt.value)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-semibold transition ${
                      selected
                        ? "border-blue-800 bg-blue-800 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    {selected && <Check className="h-4 w-4 flex-shrink-0" aria-hidden="true" />}
                    {opt.shortLabel || opt.label}
                  </button>
                );
              })}
            </div>
            {servicesTouched && picked.length === 0 && (
              <p role="alert" className="mt-2 text-sm font-medium text-rose-700">{fields.services.errorMessage}</p>
            )}
            {picked.some((o) => o.price) && (
              <p className="mt-2.5 text-sm text-slate-600">
                {picked.filter((o) => o.price).map((o) => `${o.shortLabel}: ${o.price.replace("From", "from")}`).join(" · ")}
              </p>
            )}
          </fieldset>

          <div>
            <label htmlFor="notes" className={labelClass}>{fields.notes.label}{optional}</label>
            <textarea
              id="notes"
              name="notes"
              rows={2}
              maxLength={1000}
              value={formData.notes}
              onChange={handleChange}
              placeholder={(picked.length === 1 && fields.notes.placeholders[picked[0].value]) || fields.notes.placeholder}
              className={INPUT_BASE}
            />
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              aria-describedby={photoError ? "photo-error" : undefined}
              className="peer sr-only"
            />
            <label
              htmlFor="photo"
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handlePhotoDrop}
              className={`mt-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 py-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-blue-700 ${
                dragging || photoName
                  ? "border-blue-700 bg-blue-50"
                  : "border-slate-300 bg-slate-50 hover:border-blue-700 hover:bg-blue-50"
              }`}
            >
              {photoName ? (
                <Check className="h-5 w-5 flex-shrink-0 text-blue-800" aria-hidden="true" />
              ) : (
                <CloudUpload className="h-5 w-5 flex-shrink-0 text-blue-800" aria-hidden="true" />
              )}
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-slate-900">
                  {photoBusy ? "Preparing photo..." : photoName || fields.photo.cta}
                </span>
                <span className="block text-xs text-slate-600">{photoName ? "Tap to change photo" : fields.photo.hint}</span>
              </span>
            </label>
            {photoError && (
              <p id="photo-error" role="alert" className="mt-2 text-sm font-medium text-rose-700">{photoError}</p>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="name" className={labelClass}>{fields.name.label}</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required={fields.name.required}
                maxLength={100}
                value={formData.name}
                onChange={handleChange}
                className={INPUT_BASE}
              />
            </div>
            <div className="grid grid-cols-[1fr_6.5rem] gap-3">
              <div>
                <label htmlFor="phone" className={labelClass}>{fields.phone.label}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required={fields.phone.required}
                  maxLength={30}
                  value={formData.phone}
                  onChange={handleChange}
                  aria-invalid={phoneError ? true : undefined}
                  aria-describedby={phoneError ? "phone-error" : undefined}
                  className={INPUT_BASE}
                />
              </div>
              <div>
                <label htmlFor="zip" className={labelClass}>{fields.zip.label}</label>
                <input
                  id="zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  pattern="[0-9]{5}"
                  title="5-digit ZIP code"
                  maxLength={5}
                  required={fields.zip.required}
                  value={formData.zip}
                  onChange={handleChange}
                  className={INPUT_BASE}
                />
              </div>
            </div>
            {phoneError && (
              <p id="phone-error" role="alert" className="text-sm font-medium text-rose-700">{phoneError}</p>
            )}
          </div>

          <details className="group rounded-xl border border-slate-200">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold text-slate-700 [&::-webkit-details-marker]:hidden">
              <span>
                {quoteForm.moreDetailsLabel}
                <span className="block text-xs font-normal text-slate-600">{quoteForm.moreDetailsHint}</span>
              </span>
              <IconChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-4 border-t border-slate-200 px-4 py-4">
              <fieldset>
                <legend className={labelClass}>{fields.preferredContactMethod.label}</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {fields.preferredContactMethod.options.map((opt) => {
                    const selected = formData.preferredContactMethod === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setFormData((prev) => ({ ...prev, preferredContactMethod: opt.value }))}
                        className={`min-h-11 rounded-xl border-2 text-sm font-semibold transition ${
                          selected
                            ? "border-blue-800 bg-blue-50 text-blue-800"
                            : "border-slate-300 bg-white text-slate-700 hover:border-blue-700"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div>
                <label htmlFor="preferredTime" className={labelClass}>{fields.preferredTime.label}</label>
                <input
                  id="preferredTime"
                  name="preferredTime"
                  type="text"
                  maxLength={100}
                  value={formData.preferredTime}
                  onChange={handleChange}
                  placeholder={fields.preferredTime.placeholder}
                  className={INPUT_BASE}
                />
              </div>
              <div>
                <label htmlFor="streetAddress" className={labelClass}>{fields.streetAddress.label}</label>
                <input
                  id="streetAddress"
                  name="streetAddress"
                  type="text"
                  autoComplete="street-address"
                  maxLength={150}
                  value={formData.streetAddress}
                  onChange={handleChange}
                  className={INPUT_BASE}
                />
              </div>
              <fieldset>
                <legend className={labelClass}>{fields.discounts.label}</legend>
                {DISCOUNT_FORM_KEYS.map(({ id, formKey }) => {
                  const option = fields.discounts.options.find((o) => o.id === id);
                  if (!option) return null;
                  return (
                    <label key={id} htmlFor={`discount-${id}`} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                      <input
                        id={`discount-${id}`}
                        name={`discount-${id}`}
                        type="checkbox"
                        checked={formData[formKey]}
                        onChange={(e) => setFormData((prev) => ({ ...prev, [formKey]: e.target.checked }))}
                        className="h-4 w-4 flex-shrink-0 rounded border-slate-400"
                      />
                      {option.label}
                    </label>
                  );
                })}
                <p className="text-xs text-slate-600">{fields.discounts.microcopy}</p>
              </fieldset>
            </div>
          </details>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
            <input
              type="checkbox"
              name="smsConsent"
              checked={formData.smsConsent}
              onChange={(e) => setFormData((prev) => ({ ...prev, smsConsent: e.target.checked }))}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-400 text-orange-600"
            />
            <span>
              {quoteForm.smsConsentText} View our{" "}
              <a href="/privacy" className="font-semibold text-blue-800 underline underline-offset-2">Privacy Policy</a> and{" "}
              <a href="/terms#sms-messaging" className="font-semibold text-blue-800 underline underline-offset-2">SMS Terms</a>.
            </span>
          </label>

          {status === "error" && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {quoteForm.errorMessage}{" "}
              <a href={business.phoneHref} className="font-semibold underline">{business.phoneDisplay}</a>
            </p>
          )}

          <div>
            <button
              type="submit"
              disabled={status === "submitting" || photoBusy}
              className={`w-full px-4 py-4 text-base disabled:cursor-not-allowed disabled:opacity-60 ${BTN_PRIMARY}`}
            >
              {status === "submitting" ? "Sending..." : quoteForm.submitLabel}
            </button>
            <p className="mt-3 text-center text-sm text-slate-700">{quoteForm.trustLine}</p>
            <p className="mt-1 text-center text-xs text-slate-600">{quoteForm.discountLine}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Trust signals / guarantees                                                */
/* -------------------------------------------------------------------------- */

function Guarantees() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-balance text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          {guaranteesSection.heading}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {guarantees.map((g) => (
            <div key={g.id} className="surface-card surface-card-hover p-5 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <IconCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {g.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{g.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Quality/equipment guarantee — the standards behind the guarantees above   */
/* -------------------------------------------------------------------------- */

function QualityGuarantee() {
  return (
    <section className="bg-slate-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {qualityGuaranteeSection.heading}
          </h2>
          <p className="mt-3 text-slate-600">{qualityGuaranteeSection.subheading}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {qualityGuaranteeSection.items.map((item) => (
            <div key={item.id} className="surface-card surface-card-hover p-4 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <IconCheck className="h-4.5 w-4.5" />
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {item.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function About() {
  return (
    <section id="about" className="bg-slate-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div>
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {aboutSection.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {aboutSection.body.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                              */
/* -------------------------------------------------------------------------- */

// Google Reviews trust section. Deliberately shows only the real, verified
// rating (see localBusinessSchema.aggregateRating in contentData.js) --
// no invented customer quotes, names, or review counts. Once real reviews
// exist, swap this stat card for an embed of the actual Google reviews
// (or individual real quotes) rather than reintroducing placeholder text.
function ReviewCard({ review }) {
  return (
    <figure className="flex h-full min-w-[85%] snap-center flex-col surface-card surface-card-hover p-5 text-left sm:min-w-[60%] md:min-w-0">
      <div className="flex gap-0.5 text-amber-400" aria-label={`${review.stars} out of 5 stars`}>
        {Array.from({ length: review.stars }).map((_, i) => (
          <IconStar key={i} className="h-4 w-4" />
        ))}
      </div>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-semibold text-slate-900">{review.name}</span>
        <span className="text-slate-600">
          {review.date ? <> &middot; {review.date}</> : null} &middot; {googleReviews.sourceLabel}
        </span>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  const reviews = googleReviews.reviews || [];
  return (
    <section id="testimonials" className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
          {testimonialsSection.heading}
        </h2>
        {testimonialsSection.subheading && (
          <p className="mt-3 text-slate-600">{testimonialsSection.subheading}</p>
        )}

        <div className="mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 surface-card px-6 py-5">
          <div className="flex gap-0.5 text-amber-400">
            {Array.from({ length: googleReviews.stars }).map((_, i) => (
              <IconStar key={i} className="h-5 w-5" />
            ))}
          </div>
          <span className="text-lg font-bold text-slate-900">
            {googleReviews.value} / 5
          </span>
          <span className="text-sm font-medium text-slate-600">
            ({googleReviews.reviewCount} {googleReviews.sourceLabel})
          </span>
        </div>

        {/* Review cards: swipeable row on phones, grid from md up. Only
            real reviews from googleReviews.reviews ever render here. */}
        {reviews.length > 0 && (
          <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={`${review.name}-${review.date}`} review={review} />
            ))}
          </div>
        )}

        <a
          href={googleReviews.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
        >
          <IconStar className="h-4 w-4 text-amber-400" />
          Review us on Google
        </a>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FAQ accordion                                                             */
/* -------------------------------------------------------------------------- */

function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="faq" className="bg-slate-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold text-slate-900 sm:text-3xl">
            {faqSection.heading}
          </h2>
        </div>

        <div className="mt-8 surface-card divide-y divide-slate-200 overflow-hidden">
          {faq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-slate-900 sm:text-base">
                    {item.question}
                  </span>
                  <IconChevronDown
                    className={`h-4 w-4 flex-shrink-0 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer() {
  const rawCommitSha =
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ||
    process.env.NEXT_PUBLIC_COMMIT_SHA ||
    "";
  const shortCommitSha = rawCommitSha ? rawCommitSha.slice(0, 7) : "";

  return (
    <footer className="bg-slate-900 px-4 py-10 pb-24 text-slate-400 lg:pb-10">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-lg font-bold text-white">{business.name}</p>
        <p className="mx-auto mt-2 max-w-md text-sm">
          Serving {business.serviceArea} &middot; {business.hours}
        </p>
        <nav
          aria-label="Page sections"
          className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm"
        >
          {footer.links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <nav
          aria-label="Services"
          className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs"
        >
          {footer.servicePageLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <nav
          aria-label="Resources"
          className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs"
        >
          {footer.resourceLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex justify-center gap-4 text-sm">
          <a href={business.phoneHref} className="hover:text-white">
            {business.phoneDisplay}
          </a>
          <span aria-hidden="true">&middot;</span>
          <a href={`mailto:${business.email}`} className="hover:text-white">
            {business.email}
          </a>
          <span aria-hidden="true">&middot;</span>
          <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Facebook
          </a>
        </div>
        <div className="mt-4 flex justify-center gap-4 text-xs">
          {footer.legalLinks.map((link, index) => (
            <span key={link.href} className="flex items-center gap-4">
              {index > 0 && <span aria-hidden="true">&middot;</span>}
              <Link href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            </span>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
        {/* Subtle build/version marker — deliberately the most muted text on
            the page (darker than the copyright line above it) so it never
            competes for attention, but gives a quick rollback reference
            point when checking which deploy is live. Commit SHA is only
            present on Vercel builds (see next.config.ts); it's silently
            omitted in local dev instead of showing a broken/empty value. */}
        <p className="mt-2 text-[11px] text-slate-400">
          v{packageJson.version}
          {shortCommitSha ? ` (${shortCommitSha})` : ""}
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

// `guidesSlot` is a server-rendered element (see components/HomeGuides.tsx)
// passed down from app/page.tsx; it renders nothing when omitted.
/** @param {{ guidesSlot?: import("react").ReactNode }} props */
export default function LandingPage({ guidesSlot = null }) {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <SiteNav />
      <Hero />
      <ServicePillars />
      <Gallery />
      <ServiceAreas />
      <PainPoints />
      <PricingTrust />
      <Process />
      <QuoteForm />
      <Guarantees />
      <QualityGuarantee />
      <Testimonials />
      <About />
      {guidesSlot}
      <FAQ />
      <Footer />
      <StickyMobileBar />
    </main>
  );
}
