import type { MetadataRoute } from "next";
import { seo, servicePillars } from "@/components/contentData";
import { getAllGuides } from "@/lib/guides";
import { AREAS } from "@/components/areasData";

// app/sitemap.ts (file convention) — served at /sitemap.xml.
//
// Fully data-driven: service pages come from servicePillars (contentData.js),
// guide posts from content/guides/*.md, and neighborhood pages from AREAS
// (only when marked ready). Adding a service, guide or ready area makes it
// appear here automatically. Real route slugs are used, e.g.
// /services/handyman-repairs (the old /services/handyman-style slugs
// 308-redirect via next.config.ts and must not be listed).
//
// lastModified must be the date the page content really changed: Google learns
// to ignore a lastmod that changes on every build. Update SITE_UPDATED only
// when site copy actually changes; guides use their own `updated` date.
const SITE_UPDATED = new Date("2026-11-21");
const SERVICES_UPDATED = new Date("2026-12-28");
const PILLAR_UPDATED: Record<string, Date> = {
  "furniture-assembly": SERVICES_UPDATED,
  "ikea-assembly": SERVICES_UPDATED,
  "ikea-pax-assembly": SERVICES_UPDATED,
  "office-furniture-assembly": SERVICES_UPDATED,
  "outdoor-furniture-assembly": SERVICES_UPDATED,
  "handyman-repairs": SERVICES_UPDATED,
  "drywall-repair": SERVICES_UPDATED,
  "door-repair": SERVICES_UPDATED,
  "property-maintenance": SERVICES_UPDATED,
  "tv-mounting": SERVICES_UPDATED,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = seo.canonicalUrl.replace(/\/$/, "");
  const now = SITE_UPDATED;

  return [
    { url: `${base}/`, lastModified: SERVICES_UPDATED, changeFrequency: "daily", priority: 1.0 },

    // Services hub + one entry per service landing page.
    { url: `${base}/services`, lastModified: SERVICES_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...servicePillars.map((page) => ({
      url: `${base}/services/${page.slug}`,
      lastModified: PILLAR_UPDATED[page.slug] ?? now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [`${base}${page.image}`],
    })),

    // Guides index + every guide post.
    { url: `${base}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...getAllGuides().map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),

    // Neighborhood pages: listed only once marked ready in areasData.ts.
    ...AREAS.filter((a) => a.ready).map((a) => ({
      url: `${base}/areas/${a.slug}`,
      lastModified: a.service === "furniture-assembly" ? SERVICES_UPDATED : now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),

    // Legal pages (rarely change, low priority).
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/accessibility`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
