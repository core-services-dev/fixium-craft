// contentData.js
//
// Single source of truth for all copy, metadata, service info, and contact
// details used on the landing page. Keeping this separate from the UI means:
//   - Non-devs (or a future CMS) can update copy without touching JSX.
//   - The same object shape can be reused by a mobile app or API route.
//   - A/B testing headlines or swapping service areas is a one-file change.
//
// To wire this up to a real CMS/API later, replace the static export below
// with a fetch() call that resolves to the same shape (e.g. in a Next.js
// server component or getStaticProps-style loader).

export const business = {
  name: "Fixium Craft",
  // Used for schema.org `founder` in localBusinessSchema below, so
  // AI/search engines can attribute the business to an owner.
  owner: "Vadim",
  tagline: "Furniture Assembly & Home Repairs, Done Right",
  phoneDisplay: "(929)780-3017",
  phoneHref: "tel:+19297803017",
  // E.164-style, hyphenated form for structured data (schema.org
  // LocalBusiness.telephone) — keep in sync with phoneHref/phoneDisplay
  // above if the number ever changes.
  phoneE164: "+1-929-780-3017",
  // Human-readable form used for schema.org `telephone` (matches the visible
  // number format Google compares against the Business Profile).
  phoneSchema: "+1-929-780-3017", // E.164-style for schema.org (visible number: phoneDisplay)
  smsHref: "sms:+19297803017",
  facebookUrl: "https://www.facebook.com/profile.php?id=61596246225038",
  whatsappHref:
    "https://wa.me/19297803017?text=Hi%20Fixium%20Craft%2C%20I'd%20like%20a%20quote%20for%20a%20job.",
  email: "fixiumcraft@gmail.com",
  serviceArea: "Pittsburgh, PA & Surrounding Areas",
  hours: "Mon–Sun, 7am–11pm",
  // All work, locksmith included, is scheduled by appointment (7am–11pm).
  address: {
    city: "Pittsburgh",
    state: "PA",
  },
};

// Header nav — kept in contentData (not hardcoded in JSX) like every
// other section's copy. Five items by design, matching the simplified
// nav structure requested: the rest of the page's sections (Gallery,
// Process, Reviews, FAQ) are still reachable by scrolling, just not
// linked directly from the header anymore.
export const navSection = {
  servicesLabel: "Services",
  // Cross-page hash links ("/#...") so they also work from /services/<slug>.
  // Order: proof of work first. The quote button is deliberately NOT in the
  // header any more (the Hero owns the one primary CTA); the header only has
  // a discreet Call link.
  links: [
    { label: "Recent Work", href: "/#recent-work" },
    { label: "Areas We Serve", href: "/#service-areas" },
    { label: "About", href: "/#about" },
    { label: "Guides", href: "/guides" },
  ],
  callLabel: "Call",
};

// About Us section (see About() in LandingPage.jsx). Short and honest —
// no fabricated years-in-business or team-size claims; it just restates
// facts already established elsewhere in this file (business.owner, the
// real guarantees) in a brand-voice "who we are" framing.
export const aboutSection = {
  heading: "Built on Craftsman-Quality Work, Not Shortcuts",
  body: [
    `${business.name} was founded to bring real craftsman-quality assembly, repair, and security installation work to ${business.address.city} homeowners and renters — the kind of job where things are level, square, and anchored right the first time, not just "good enough."`,
    "Every quote is flat-rate and upfront before we pick up a tool, and every job gets the same attention whether it's a single shelf or a full day of work.",
  ],
};

// Specific neighborhoods/municipalities we serve around the core Pittsburgh
// service area — used in localBusinessSchema's areaServed (below), in the
// FAQ "what areas do you service" answer, and on each dedicated
// pillar page (see `servicePillars`), so both search engines and AI
// assistants see the exact coverage area, not just "Pittsburgh."
export const neighborhoods = [
  "Shadyside",
  "Squirrel Hill",
  "Greenfield",
  "Point Breeze",
  "Lawrenceville",
  "South Side",
  "Oakland",
  "Downtown Pittsburgh",
  "Mt. Lebanon",
  "Cranberry Township",
  "Bethel Park",
  "Upper St. Clair",
  "Dormont",
  "Carnegie",
  "Robinson Township",
  "Wexford",
  "Moon Township",
];

// Separate municipalities, not part of the City of Pittsburgh (schema below).
const SUBURBS = new Set([
  "Mt. Lebanon", "Cranberry Township", "Bethel Park", "Upper St. Clair", "Dormont",
  "Carnegie", "Robinson Township", "Wexford", "Moon Township",
]);

// schema.org `areaServed` — plain place names ("Shadyside", not "Shadyside,
// PA"), city neighborhoods tied to Pittsburgh and suburbs to Pennsylvania via containedInPlace. Shared by the
// homepage LocalBusiness schema and every pillar page's Service schema so
// the coverage area is stated identically everywhere.
export function areaServedSchema() {
  const city = business.address.city;
  return [
    {
      "@type": "City",
      name: city,
      sameAs: "https://en.wikipedia.org/wiki/Pittsburgh",
      containedInPlace: { "@type": "State", name: "Pennsylvania" },
    },
    ...neighborhoods.map((name) => ({
      "@type": "Place",
      name,
      containedInPlace: SUBURBS.has(name)
        ? { "@type": "State", name: "Pennsylvania" }
        : { "@type": "City", name: city },
    })),
  ];
}

// Homepage "Service Areas" banner (see ServiceAreas() in LandingPage.jsx) —
// a visible, above-the-fold-adjacent section so visitors immediately see
// their town is covered, separate from the schema/FAQ uses of `neighborhoods`.
export const serviceAreasSection = {
  heading: "Proudly Serving Pittsburgh & the Surrounding Areas",
  subheading:
    "Wherever you are around Pittsburgh, we come to you — same-day and next-day slots available.",
  areas: [`${business.address.city}, ${business.address.state}`, ...neighborhoods],
  cta: {
    label: "Not sure we cover your area? Text us your ZIP code.",
    href: business.smsHref,
  },
  // Long-tail local-search phrases, each linking to the dedicated pillar
  // page that actually targets it (see `servicePillars` below) — internal
  // links with keyword-rich anchor text, not just more copy, for both
  // traditional SEO and AI-assistant discoverability.
  popularSearches: [
    { label: "IKEA furniture assembly in Pittsburgh", href: "/services/ikea-assembly" },
    { label: "Furniture assembly in Squirrel Hill", href: "/areas/squirrel-hill-furniture-assembly" },
    { label: "Furniture assembly in Shadyside", href: "/areas/shadyside-furniture-assembly" },
    { label: "Furniture assembly in Oakland", href: "/areas/oakland-furniture-assembly" },
    { label: "Furniture assembly in Greenfield", href: "/areas/greenfield-furniture-assembly" },
    { label: "Furniture assembly in Point Breeze", href: "/areas/point-breeze-furniture-assembly" },
    { label: "Drywall repair in Pittsburgh", href: "/services/drywall-repair" },
    { label: "Door repair in Pittsburgh", href: "/services/door-repair" },
    { label: "Rental property maintenance in Pittsburgh", href: "/services/property-maintenance" },
    { label: "IKEA PAX assembly in Pittsburgh", href: "/services/ikea-pax-assembly" },
    { label: "Office furniture assembly in Pittsburgh", href: "/services/office-furniture-assembly" },
    { label: "Patio furniture and grill assembly in Pittsburgh", href: "/services/outdoor-furniture-assembly" },
  ],
};

export const seo = {
  title: "Furniture Assembly & Handyman Pittsburgh, PA | Fixium Craft",
  description:
    "Furniture assembly & handyman repairs in Pittsburgh, PA & nearby areas. IKEA and flat-pack assembly, home repairs and TV mounting at upfront flat rates.",
  keywords: [
    // Furniture assembly, TV mounting and handyman terms only (locksmith
    // is a secondary service and is not targeted site-wide).
    "furniture assembly near me",
    "furniture assembly services",
    "handyman furniture assembly",
    "office furniture assembly service",
    "outdoor furniture assembly",
    "TV wall mounting service near me",
    "TV mounting on drywall",
    "flat-screen TV wall mounting",
    "handyman for small jobs near me",
    "handyman near me Pittsburgh PA",
    "IKEA furniture assembly Pittsburgh",
    "TV wall mounting Pittsburgh",
    "handyman Pittsburgh",
    "TV wall mounting service in Pittsburgh",
    "commercial furniture assembly Pittsburgh",
    "office furniture assembly Pittsburgh",
    "small home repairs and maintenance",
    "office chair assembly Pittsburgh",
    "TV mounting Pittsburgh",
    "furniture assembly Pittsburgh",
    "IKEA assembly service",
    "wall mounting services",
    "handyman near me",
    "flat pack furniture assembly",
    "home repair services Pittsburgh",
    "small home repairs Pittsburgh",
  ],
  // The site's primary domain (Vercel serves it at www; fixiumcraft.com redirects to it). Every canonical, Open Graph URL, sitemap and
  // robots entry and JSON-LD @id is built from this one value, so change it
  // here and nowhere else (no trailing slash).
  canonicalUrl: "https://www.fixiumcraft.com",
  ogImage: "/og-image.jpg",
};

export const trustBadges = [
  { id: "pricing", label: "Upfront Flat Rates" },
  { id: "sameday", label: "Scheduled & Same-Day Slots" },
];

export const hero = {
  eyebrow: "Upfront Flat Rates | Pittsburgh, PA",
  headline: "Professional Furniture Assembly & Handyman Services in Pittsburgh",
  subheadline:
    "Local furniture assembly for homes, apartments and offices, plus everyday home repairs — with an upfront flat-rate quote.",
  slogan: "Repair before replace.",
  // Explicit B2B line, rendered under the subheadline in Hero().
  commercialLine:
    "Assembling office chairs, workstations, and furniture for Pittsburgh businesses, offices, and private homes.",
  // Label above the 3 quick-pick service cards directly under the hero CTAs.
  pickerLabel: "What do you need help with?",
  supportingCopy:
    "Furniture assembly and home repairs for homes and businesses — one local service for your to-do list.",
  primaryCta: { label: "Get Flat-Rate Quote", href: "#quote", action: "form" },
  // Small secondary line under the trust bar: lets visitors know locksmith
  // work exists without making it part of the hero's main message.
  alsoLine: { text: "Also available by appointment:", label: "locksmith & smart lock service", href: "/services/locksmith" },
  // Trust bar directly under the hero CTAs. Prices mirror the "starting at"
  // prices on the service pages (handyman $49, assembly $59, locksmith $79).
  trustBar: [
    { id: "pricing", label: "Transparent Flat-Rate Pricing" },
    { id: "sameday", label: "Scheduled Appointments" },
    { id: "background", label: "Clean-Up After Every Job" },
    { id: "rating", label: "5.0 on Google" },
  ],
  secondaryCtas: [
    { label: "Text Photos for Estimate", href: business.smsHref, type: "sms" },
    { label: "Call Now", href: business.phoneHref, type: "call" },
    { label: "WhatsApp Us", href: business.whatsappHref, type: "whatsapp" },
  ],
  trustBadges,
};

export const painPoints = {
  heading: "The Headaches We Take Off Your Plate",
  subheading: "We handle the part of home projects nobody actually enjoys.",
  items: [
    {
      id: "manuals",
      problem: "Confusing manuals & missing parts",
      solution:
        "We check the parts against the manual before building, so a missing screw or panel turns up at the start and not halfway through.",
    },
    {
      id: "time",
      problem: "Hours stuck sorting hardware and reading instructions",
      solution:
        "Send the list, pick a time and leave the instructions to us. You get a time estimate with the quote.",
    },
    {
      id: "quality",
      problem: "Wobbly furniture or a TV that isn't level",
      solution:
        "Every job is checked for stability, level, and finish before we leave — plus we anchor to studs, not just drywall.",
    },
    {
      id: "trust",
      problem: "Letting a stranger into your home",
      solution:
        "Upfront flat-rate pricing and a clear quote before any work starts — no surprise fees, no guesswork.",
    },
  ],
};

// Each service now carries an `image` path in addition to its icon — see
// public/services/README (or the comment above `projectsGallery`) for the
// same "drop a photo in, reference it here" pattern. Photos live in
// `public/services/`.
export const services = [
  {
    id: "assembly",
    title: "Furniture Assembly (Home & Business)",
    quoteLabel: "Furniture Assembly (Home & Office Chairs/Desks)",
    icon: "assembly",
    emoji: "🛋️",
    image: "/services/furniture-assembly.jpg",
    alt: "Residential and office furniture assembly service in Pittsburgh, PA",
    description:
      "Home: IKEA PAX wardrobes, beds, dressers, dining and patio sets. Business: office chairs, standing desks, cubicles, conference tables and reception desks. Built sturdy and level, with no leftover screws.",
    features: [
      "IKEA PAX wardrobes, beds, dressers, dining & patio sets",
      "Office chairs, standing desks & workstations",
      "Cubicles, conference tables & reception desks",
      "Waiting room seating for offices and clinics",
    ],
    schemaOffers: [
      {
        name: "IKEA Furniture Assembly in Pittsburgh",
        description:
          "IKEA furniture assembly in Pittsburgh, PA: PAX wardrobes, beds, dressers, desks and more, built sturdy and level at a flat rate starting from $59.",
      },
      {
        name: "Office Furniture Assembly Service",
        description:
          "Office furniture assembly service for Pittsburgh, PA businesses: office chairs, standing desks, cubicles, conference tables and reception desks, quoted as one flat rate.",
      },
      {
        name: "Handyman Furniture Assembly (Home)",
        description:
          "Handyman furniture assembly for Pittsburgh homes: PAX wardrobes, beds, dressers, bookcases and dining sets, built level and anchored to the wall where needed.",
      },
      {
        name: "Outdoor Furniture Assembly",
        description:
          "Outdoor furniture assembly in Pittsburgh, PA: patio sets, outdoor dining tables, loungers and deck boxes built on site.",
      },
    ],
    startingPrice: "From $59",
    // Dedicated pillar page this service belongs to (see servicePillars
    // below and app/services/[slug]/page.tsx).
    learnMoreHref: "/services/furniture-assembly",
  },
  {
    id: "handyman",
    title: "General Handyman & Repairs",
    quoteLabel: "General Handyman & Repairs",
    icon: "repairs",
    emoji: "🔧",
    image: "/services/minor-home-repairs.jpg",
    alt: "Handyman home repair service for cabinets, drywall and fixtures in Pittsburgh, PA",
    description:
      "Drywall patching, minor plumbing and electrical fixtures, cabinet repair and office hardware maintenance: the small fixes that keep getting pushed back, done in one visit.",
    features: [
      "Drywall patching & paint touch-ups",
      "Minor plumbing & electrical fixture swaps",
      "Cabinet, drawer & door repairs",
      "Office hardware maintenance",
    ],
    schemaOffers: [
      {
        name: "Handyman Services in Pittsburgh",
        description:
          "Local Pittsburgh handyman for drywall patching, minor plumbing and electrical fixtures, cabinet repair and office hardware maintenance, at a flat rate starting from $49.",
      },
      {
        name: "Handyman for Small Jobs",
        description:
          "Handyman for small jobs in Pittsburgh, PA: bundle your to-do list into one flat-rate visit starting from $49.",
      },
    ],
    startingPrice: "From $49",
    learnMoreHref: "/services/handyman-repairs",
  },
  {
    id: "mounting",
    title: "TV Mounting & Wall Hanging",
    quoteLabel: "TV Mounting & Wall Hanging",
    icon: "mounting",
    emoji: "📺",
    image: "/services/tv-wall-mounting.jpg",
    alt: "TV wall mounting service in Pittsburgh, PA",
    description:
      "Stud-anchored TV mounting (fixed, tilting or full-motion) with clean cable concealment, plus floating shelves, mirrors, artwork and commercial display screens hung level the first time.",
    features: [
      "Fixed, tilting & full-motion TV mounts",
      "Cable & wire concealment",
      "Floating shelves, mirrors & artwork",
      "Commercial display screens",
    ],
    schemaOffers: [
      {
        name: "TV Wall Mounting in Pittsburgh",
        description:
          "TV wall mounting in Pittsburgh, PA (fixed, tilting or full-motion), stud-anchored with cable concealment, at a flat rate starting from $89.",
      },
      {
        name: "TV Mounting on Drywall",
        description:
          "TV mounting on drywall in Pittsburgh, PA: studs located, bracket anchored, TV hung level, with cable concealment available.",
      },
      {
        name: "Flat-Screen TV Wall Mounting",
        description:
          "Flat-screen TV wall mounting in Pittsburgh, PA: fixed, tilting or full-motion brackets anchored into studs and hung level, with the cable route planned for a clean finish.",
      },
      {
        name: "Shelf, Mirror & Wall Hanging Installation",
        description:
          "Floating shelves, mirrors, artwork and commercial display screens hung level and anchored, in Pittsburgh, PA.",
      },
    ],
    startingPrice: "From $89",
    learnMoreHref: "/services/tv-mounting",
  },
  {
    id: "locksmith",
    title: "Scheduled Locksmith & Smart Locks",
    quoteLabel: "Scheduled Locksmith & Smart Locks",
    // Price line shown on this service's chip in the quote form (cards and
    // JSON-LD keep using startingPrice).
    quotePrice: "From $79 • By Appointment",
    icon: "lock",
    emoji: "🔐",
    // Real installed-smart-lock photo (Yale touchscreen deadbolt).
    image: "/images/projects/locksmith-door-hardware.jpg",
    alt: "Smart lock installation service in Pittsburgh, PA",
    description:
      "Smart lock setup (Schlage, Yale, Ring, Nest), handlesets, deadbolts and rekeying for homes and offices. By appointment only, with upfront flat-rate pricing.",
    // Specific lock offers for the JSON-LD hasOfferCatalog (see
    // localBusinessSchema below).
    schemaOffers: [
      {
        name: "Door Lock Replacement & Rekeying",
        description:
          "Scheduled lock and deadbolt replacement, rekeying, and cylinder changes for homes and offices in Pittsburgh, PA, with upfront flat-rate pricing.",
      },
      {
        name: "Smart Lock Installation",
        description:
          "Scheduled smart lock installation and setup (Yale, Schlage, August, Google Nest, Ring, Eufy), plus handlesets and deadbolts for homes and offices in Pittsburgh, PA.",
      },
      {
        name: "Lock Repair & Scheduled Door Opening",
        description:
          "Scheduled lock repair and door or car opening for homeowners and offices locked out in Pittsburgh, PA, with ownership confirmed and upfront flat-rate pricing. Not an emergency service.",
      },
    ],
    features: [
      "Smart lock setup (Schlage, Yale, Ring, Nest)",
      "Handlesets & deadbolts",
      "Rekeying for homes & offices",
      "By appointment only",
    ],
    startingPrice: "From $79",
    learnMoreHref: "/services/locksmith",
  },
];


// "Upfront & Fixed Pricing" trust section — rendered directly under the
// Services grid (see PricingTrust() in LandingPage.jsx) so the flat-rate
// framing, the no-hidden-fees guarantee, and what's always included in a
// quote sit in the same breath as the real starting prices above, not
// buried further down the page. The "always included" list restates facts
// already established elsewhere in this file (qualityGuaranteeSection's
// laser-level/clean-up items, the wall-anchoring FAQ's stud-anchored +
// drywall-rated hardware answer) — nothing new is being promised here that
// isn't already true and shown elsewhere on the site.
export const pricingTrustSection = {
  heading: "Upfront & Fixed Pricing",
  subheading:
    "Every price above is a flat rate, not an hourly guess — you know the number before we ever pick up a tool.",
  badge: {
    icon: "\ud83d\udee1\ufe0f",
    label: "100% Upfront Quote Guarantee",
    sublabel: "No Hidden Fees, No Surprise On-Site Costs.",
  },
  includedHeading: "Always Included in Every Quote",
  included: [
    "Professional-grade tools & equipment",
    "Laser-level precision on every mount and install",
    "Stud-anchored mounting & drywall-rated hardware",
    "Full post-job clean-up \u2014 sawdust, packaging, and all",
  ],
  cta: {
    text:
      "Send us a quick photo or a link to what you need done, and we'll text back a guaranteed, exact price \u2014 usually within the hour.",
    label: "Get My Exact Price",
  },
};

// Military / senior / first responder discount \u2014 shown as a badge in the
// Pricing & Guarantee section and again near the Quote form, and offered
// as an opt-in checkbox inside the form itself (quoteForm.fields.discount
// below). Kept as its own export since the same badge text is reused in
// two different spots on the page.
export const discountOffer = {
  icon: "🏷️",
  label: "10% Off for First-Time Customers, Military, Seniors & First Responders",
  sublabel:
    "Our way of saying thank you to new customers, Pittsburgh seniors, and the service members who've looked out for this community.",
};

// The 3 individual opt-in discount checkboxes inside the Quote form (see
// quoteForm.fields.discounts below). Self-reported, same as every other
// field in the form — no ID or proof required, we just take the
// customer's word for it. Only one 10% discount applies per job even if
// more than one box is checked (see discountMicrocopy).
export const discounts = [
  { id: "firstTime", label: "First-Time Customer (10% Off)" },
  { id: "militaryFirstResponder", label: "Military & First Responders (10% Off)" },
  { id: "senior", label: "Senior Citizen Discount (10% Off)" },
];

export const discountMicrocopy =
  "Only one 10% discount applies per job.";

// Heading/subheading for the homepage "3 service pillars" section (see
// ServicePillars() in LandingPage.jsx). The pillar cards themselves come
// from `servicePillars`; `services` above still drives the quote-form
// options and the JSON-LD offer catalog.
export const servicesSection = {
  // Shown as a small label above the four service <h2>s (not a heading itself).
  heading: "Our Home Services in Pittsburgh, PA",
  // Button-style label at the bottom of every (fully clickable) service card.
  cardCta: "Get a Quote",
  subheading:
    "Pick a service to see what's included, common questions, and how to book.",
};

// JSON-LD structured data (schema.org), rendered as a <script
// type="application/ld+json"> in app/page.tsx, and referenced by @id from
// each dedicated service+location page's own Service schema (see
// components/ServicePage.tsx) so every page resolves to the same single
// business entity instead of duplicating this whole block. Defined here,
// after `services`, because hasOfferCatalog below needs that array to
// already exist.
//
// @type is the single primary category "HomeAndConstructionBusiness" (matches
// the Google Business Profile category). schema.org has no dedicated
// "Handyman" business type, so this is the closest match for assembly/repair
// work. The lock services are still described, but only as Offers/Services
// inside hasOfferCatalog, not as a second business type. No streetAddress is included on purpose:
// this is a service-area business with no public storefront, so only
// city/state + areaServed are given — a common, accepted pattern.
//
// openingHoursSpecification below is a *structured* re-statement of
// business.hours ("Mon–Sun, 7am–11pm") — schema.org needs actual day/time
// values, not the free-text string, so if business.hours ever changes,
// update dayOfWeek/opens/closes here too or the two will drift apart.
// WebSite node: ties the site to the business entity below (publisher) so
// the homepage declares both "this is a site" and "this is who runs it".
export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${seo.canonicalUrl}/#website`,
  url: `${seo.canonicalUrl}/`,
  name: business.name,
  description: seo.description,
  inLanguage: "en-US",
  publisher: { "@id": `${seo.canonicalUrl}/#business` },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  // Stable identifier other pages' Service schema points back to via
  // `provider: { "@id": ... }` instead of repeating this whole block.
  "@id": `${seo.canonicalUrl}/#business`,
  name: business.name,
  founder: {
    "@type": "Person",
    name: business.owner,
  },
  // Schema-only description: home services, furniture assembly and handyman
  // repairs. (seo.description is the page <meta> description and is left alone.)
  description:
    "Fixium Craft is a Pittsburgh, PA home services company: furniture assembly (IKEA and flat-pack, for homes and offices), TV wall mounting and handyman repairs at flat-rate prices quoted upfront. Serving Pittsburgh and surrounding neighborhoods.",
  url: `${seo.canonicalUrl}/`,
  slogan: business.tagline,
  telephone: business.phoneSchema,
  email: business.email,
  logo: `${seo.canonicalUrl}/logo-icon.png`,
  currenciesAccepted: "USD",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: business.phoneSchema,
    email: business.email,
    contactType: "customer service",
    areaServed: "US-PA",
    availableLanguage: "English",
  },
  // Profiles that describe this same business (strengthens the local entity).
  // Google Business Profile (by CID), Facebook page and Yelp: all verified to be this business.
  sameAs: [
    "https://www.google.com/maps?cid=10778425333648781362",
    business.facebookUrl,
    "https://www.yelp.com/biz/fixium-craft-pittsburgh",
  ],
  hasMap: "https://www.google.com/maps/search/?api=1&query=Fixium+Craft+Pittsburgh+PA",
  address: {
    "@type": "PostalAddress",
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    addressCountry: "US",
  },
  // Centre of Pittsburgh, not a street address: this is a service-area
  // business with no public storefront, so the point only tells search
  // engines which city the business is based in.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.4406,
    longitude: -79.9959,
  },
  // What the business does, as plain service names (the detailed offers
  // live in hasOfferCatalog below).
  serviceType: [
    "Furniture assembly",
    "TV wall mounting",
    "Handyman repairs",
    "Lock repair and smart lock installation",
  ],
  // The core city plus every specific neighborhood/municipality we serve
  // (see `neighborhoods` above) — an array of Place entries is valid
  // schema.org, and naming each one (rather than just "Pittsburgh &
  // Surrounding Areas") is what lets AI assistants and Google confidently
  // match "handyman in Mt. Lebanon" to this business.
  areaServed: areaServedSchema(),
  // Topics/skills the business is expert in — helps search and AI
  // assistants associate the business with these services.
  knowsAbout: [
    "IKEA furniture assembly",
    "Flat-pack furniture assembly",
    "Office furniture assembly",
    "TV wall mounting",
    "Mounting a TV on drywall",
    "Anchoring furniture to a wall",
    "Handyman repairs",
    "Drywall patching",
    "Hanging shelves and mirrors",
    "Smart lock installation",
    "Lock rekeying",
  ],
  // Structured re-statement of business.hours ("Mon–Sun, 7am–11pm") — keep in
  // sync if hours ever change (see the comment on business.hours).
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      name: "By appointment",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "23:00",
    },
  ],
  // A few real job photos (absolute URLs, as schema.org expects).
  image: [
    `${seo.canonicalUrl}/images/work/furniture-desk.jpg`,
    `${seo.canonicalUrl}/images/work/tv-wall-mount.jpg`,
    `${seo.canonicalUrl}/images/work/furniture-dresser.jpg`,
  ],
  priceRange: "$$",
  // Real, verified rating — confirmed by the business owner from
  // actual Google reviews, not a placeholder. Update if the Google
  // average or review count ever changes — never bump reviewCount
  // without a real new review.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "4",
    bestRating: "5",
    worstRating: "1",
  },
  // Explicit, machine-readable list of what we offer — built from the same
  // `services` array the homepage renders, so this can never list a
  // service the site doesn't actually show.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fixium Craft Services",
    // A service with `schemaOffers` (currently the lock service) expands
    // into one Offer per entry; every other service stays one Offer.
    itemListElement: services.flatMap((service) =>
      (service.schemaOffers ?? [{ name: service.title, description: service.description }]).map(
        (offer) => ({
          "@type": "Offer",
          url: `${seo.canonicalUrl}${service.learnMoreHref}`,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: Number(service.startingPrice.replace(/[^0-9.]/g, "")),
            priceCurrency: "USD",
          },
          itemOffered: {
            "@type": "Service",
            name: offer.name,
            description: offer.description,
          },
        })
      )
    ),
  },
};

export const process = {
  heading: "Three Steps to Done",
  subheading: "No back-and-forth, no waiting around for a call back.",
  steps: [
    {
      step: 1,
      title: "Send Details & Photos",
      description:
        "Text, WhatsApp, or fill out our quick form with what you need done and a photo or two.",
    },
    {
      step: 2,
      title: "Get Your Price",
      description:
        "We text back a firm price based on what you send — no in-home estimate required for most jobs.",
    },
    {
      step: 3,
      title: "Job Completed",
      description:
        "Pick a time that works, we show up on time and finish the job — clean, sturdy, done right.",
    },
  ],
};

// Quote-form submission delivery.
//
// The form posts to our own Next.js Route Handler (`app/api/quote/route.ts`)
// instead of calling a third-party API directly from the browser. That
// route fans the lead out to two channels:
//   1. Telegram — an instant alert via the Telegram Bot API
//      (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID). This is the main, reliable
//      channel — the route fails the whole request if these aren't set.
//   2. Resend (https://resend.com) — emails the lead to the business inbox
//      (RESEND_API_KEY, optionally RESEND_FROM_EMAIL). Best-effort: if it's
//      down or unconfigured, the request still succeeds off the back of
//      Telegram alone, since email deliverability is the more fragile of
//      the two by nature (sender reputation, spam filters, domain
//      verification).
// See `.env.local.example` for all env vars, including why the `from`
// address is never the customer's own email (that's exactly the kind of
// thing that gets a sending domain flagged as spam).
export const formService = {
  provider: "resend",
  apiEndpoint: "/api/quote",
  telegramEnvVars: { token: "TELEGRAM_BOT_TOKEN", chatId: "TELEGRAM_CHAT_ID" },
  resendEnvVars: { apiKey: "RESEND_API_KEY", fromEmail: "RESEND_FROM_EMAIL" },
  subject: (customerName) =>
    `New quote request from ${customerName || "website visitor"} — ${business.name}`,
};

const QUOTE_CHIP_LABELS = {
  assembly: "Furniture assembly",
  handyman: "Home repairs",
  mounting: "TV & wall mounting",
  locksmith: "Locks",
};

// Which quote-form service each /services/<slug> page is about, so its quote
// buttons open the form with that service already picked. The service travels
// in the hash (/#quote-assembly), never in a query string, so no duplicate
// URLs are created for search engines.
const QUOTE_SERVICE_BY_SLUG = {
  "furniture-assembly": "assembly",
  "ikea-assembly": "assembly",
  "ikea-pax-assembly": "assembly",
  "office-furniture-assembly": "assembly",
  "outdoor-furniture-assembly": "assembly",
  "handyman-repairs": "handyman",
  "drywall-repair": "handyman",
  "door-repair": "doors",
  "property-maintenance": "property",
  "tv-mounting": "mounting",
  locksmith: "locksmith",
};

export function quoteHref(slug) {
  const id = QUOTE_SERVICE_BY_SLUG[slug];
  return id ? `/#quote-${id}` : "/#quote";
}

export const quoteForm = {
  heading: "Get Your Flat-Rate Quote",
  subheading: "Tell us what you need. We send back a price, usually within the hour.",
  discountLine: "10% off for first-time customers, seniors, military and first responders. Pick yours under More options.",
  // Rarely needed extras live in a collapsed panel. The job description and
  // the photo stay visible: they are what the price is based on.
  moreDetailsLabel: "More options",
  moreDetailsHint: "Best time, call or WhatsApp reply, address, discount",
  fields: {
    name: { label: "Full Name", placeholder: "Jane Smith", required: true },
    phone: {
      label: "Phone Number",
      placeholder: "(412) 555-0100",
      required: true,
    },
    // 5-digit US ZIP only -- just enough to confirm the job is inside our
    // service area and route it to the closest tech, without asking for a
    // full street address on a "quick quote" form (that level of detail
    // can be collected later, when the job is actually scheduled).
    zip: {
      label: "ZIP Code",
      placeholder: "15222",
      required: true,
      helpText: "So we can confirm you're in our service area.",
    },
    // Optional — never blocks submission; only included in the lead alert
    // (Telegram + email) when filled in.
    streetAddress: {
      label: "Street address",
      placeholder: "e.g. 5800 Forbes Ave",
      required: false,
    },
    // Multi-select — a job is often more than one service at once (e.g. a
    // TV mount plus a couple of shelves), so this holds an array of
    // selected values rather than a single string. `errorMessage` shows
    // under the pill group when the form is submitted with none selected.
    services: {
      label: "What do you need?",
      helpText: "Pick one or more.",
      required: true,
      errorMessage: "Please select at least one service.",
      // Built from `services` (defined above) rather than a second,
      // separately-maintained list, so the price/emoji shown here can
      // never drift from the real services[] data -- and so a new
      // service automatically becomes selectable here too.
      options: [
        ...services.map((s) => ({
          value: s.id,
          // `label` goes into the lead alert; `shortLabel` is what the chip shows.
          label: s.quoteLabel || s.title,
          shortLabel: QUOTE_CHIP_LABELS[s.id],
          price: s.quotePrice || s.startingPrice,
        })),
        { value: "doors", label: "Door & Hardware Repair", shortLabel: "Door repair", price: "From $49" },
        { value: "property", label: "Rental / Property Maintenance", shortLabel: "Rental property", price: "One quote per unit" },
        { value: "other", label: "Custom / Other Project", shortLabel: "Something else" },
        // Locks go last: they are not what this form is mainly for.
      ].sort((a, b) => Number(a.value === "locksmith") - Number(b.value === "locksmith")),
    },
    preferredTime: {
      label: "Best day or time",
      placeholder: "e.g. Saturday morning, or after 5 PM",
    },
    // Renamed from the old "Anything else we should know?" framing --
    // this is now the form's explicit "Job Description" field.
    notes: {
      label: "Describe the job",
      placeholder: "e.g. 2 dressers and a bed frame, boxes are in the bedroom",
      // Example shown when exactly one service is picked.
      placeholders: {
        assembly: "e.g. 2 dressers and a bed frame, or a product link",
        handyman: "e.g. loose cabinet door, dripping faucet, small wall hole",
        mounting: "e.g. 65-inch TV on drywall, mount already bought",
        locksmith: "e.g. replace a deadbolt with a smart lock",
        doors: "e.g. bedroom door sticks and will not latch",
        property: "e.g. 2-bedroom unit between tenants, list of 6 repairs",
      },
    },
    // Deliberately called out as the single highest-leverage field for lead
    // quality — a photo turns a rough estimate into an accurate flat-rate
    // quote, so both the label and the surrounding UI (see QuoteForm() in
    // LandingPage.jsx) treat this as "recommended," not just "optional."
    photo: {
      cta: "Add a photo",
      hint: "Optional. Helps us price it right the first time.",
    },
    preferredContactMethod: {
      label: "Send my quote by",
      options: [
        { value: "call", label: "Call", emoji: "📞" },
        { value: "text", label: "Text", emoji: "💬" },
        { value: "whatsapp", label: "WhatsApp", emoji: "🟢" },
      ],
      defaultValue: "text",
    },
    // 3 individual opt-in checkboxes (see `discounts` above) instead of
    // one combined checkbox -- self-reported, no ID or proof required.
    // Only one 10% discount applies per job even if more than one is
    // checked (see discountMicrocopy).
    discounts: {
      label: "Discounts",
      options: discounts,
      microcopy: discountMicrocopy,
    },
  },
  submitLabel: "Get My Quote",
  // Small trust line directly under the submit button.
  trustLine: "No spam. You approve the price before any work starts.",
  successMessage:
    "Thank you! Your request was sent.",
  errorMessage:
    "Something went wrong sending your request. Please call or WhatsApp us instead — we don't want to miss you.",
  // Optional SMS opt-in, unchecked by default. Link targets: /privacy and /terms#sms-messaging.
  smsConsentText:
    "By providing your mobile phone number and checking this box, you agree to receive SMS messages from Fixium Craft regarding appointment reminders, estimates, project updates, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase.",
};

// Recent Projects / Services Gallery.
//
// PLACEHOLDER VISUALS — like `testimonials` below, this is a brand-new
// business without a photo library yet, so each card renders a styled
// icon graphic (built from the same inline-SVG icons as the rest of the
// page) rather than a real job photo. That keeps the gallery honest (no
// stock photo standing in for a "recent project" that didn't happen) and
// dependency-free (no external image host to go down or rate-limit).
// Swap in real completed-job photos as they come in: drop each file into
// `public/gallery/`, add an `image: "/gallery/<file>.jpg"` field here, and
// have the Gallery component render a `next/image` when present, falling
// back to the icon graphic otherwise.
export const projectsGallery = {
  heading: "Recent Work",
  subheading: "Real jobs, real results — tap any photo to take a closer look.",
  categories: [
    { id: "all", label: "All" },
    { id: "furniture", label: "Furniture Assembly" },
    { id: "tv", label: "TV Mounting" },
    { id: "handyman", label: "Handyman" },
    { id: "locksmith", label: "Locks" },
  ],
  // Real job photos (public/images/work/). Each item: category (matches a
  // `categories` id), title (the caption: job type), optional `area` (the
  // neighborhood, shown as "Title · Area" -- ONLY fill this in with the
  // real location of that job; it is deliberately left empty until then),
  // plus the image's real pixel size (for layout without jank) and alt.
  items: [
    {
      id: "fireplace-ba",
      category: "furniture",
      title: "Electric fireplace mantel assembly",
      area: "",
      before: { image: "/images/work/furniture-fireplace-mantel-before.jpg", width: 901, height: 1600, alt: "Flat-pack fireplace mantel panels, hardware bags and instructions laid out on the floor (before)" },
      after: { image: "/images/work/furniture-fireplace-mantel-after.jpg", width: 901, height: 1600, alt: "Assembled white electric fireplace mantel with twisted columns and a lit insert under a wall-mounted TV (after)" },
    },
    { id: "fireplace-1", category: "furniture", title: "Electric fireplace with column mantel", area: "", image: "/images/work/furniture-fireplace-mantel.jpg", width: 901, height: 1600, alt: "Finished electric fireplace mantel with spiral columns, brass studs and a wood-tone top, flames on" },
    { id: "tv-1", category: "tv", title: "TV wall mounting", area: "", image: "/images/work/tv-wall-mount.jpg", width: 900, height: 1600, alt: "Flat-screen TV mounted flat on the wall above a white media console" },
    { id: "desk-1", category: "furniture", title: "Desk with drawers & shelves assembly", area: "", image: "/images/work/furniture-desk.jpg", width: 1600, height: 900, alt: "Assembled industrial-style desk with six drawers and open shelves" },
    { id: "patio-1", category: "furniture", title: "Outdoor patio set assembly", area: "", image: "/images/work/furniture-patio-set.jpg", width: 1600, height: 1200, alt: "Assembled wicker outdoor sectional with ottomans and coffee tables on a patio" },
    {
      id: "cabinet-ba",
      category: "handyman",
      title: "Under-sink cabinet floor repair",
      area: "",
      before: { image: "/images/work/repair-cabinet-before.jpg", width: 1600, height: 900, alt: "Under-sink cabinet with a bare, damaged particleboard floor (before)" },
      after: { image: "/images/work/repair-cabinet-after.jpg", width: 1600, height: 900, alt: "Same under-sink cabinet with a clean, sealed white floor (after)" },
    },
    { id: "dresser-1", category: "furniture", title: "6-drawer dresser assembly", area: "", image: "/images/work/furniture-dresser.jpg", width: 1200, height: 1600, alt: "Assembled white six-drawer dresser in a bedroom" },
    { id: "ac-1", category: "handyman", title: "Window AC installation", area: "", image: "/images/work/install-window-ac.jpg", width: 1600, height: 900, alt: "Window air conditioner installed with side panels sealed in the window frame" },
    { id: "grill-1", category: "furniture", title: "Gas grill assembly", area: "", image: "/images/work/furniture-grill.jpg", width: 1600, height: 1200, alt: "Fully assembled stainless-steel gas grill on a wooden deck" },
    { id: "trampoline-1", category: "furniture", title: "Trampoline assembly", area: "", image: "/images/work/furniture-trampoline.jpg", width: 1600, height: 1200, alt: "Assembled trampoline with safety net enclosure on a patio" },
    { id: "lock-1", category: "locksmith", title: "Commercial lever lock installation", area: "", image: "/images/work/locksmith-commercial-lever.jpg", width: 900, height: 1600, alt: "New brushed-steel commercial lever lock with key cylinder installed on a door" },
    { id: "lock-2", category: "locksmith", title: "Office door lever & latch replacement", area: "", image: "/images/work/locksmith-office-lever-latch.jpg", width: 900, height: 1600, alt: "Office door with a newly installed stainless lever lock and new strike plate" },
    { id: "heater-1", category: "handyman", title: "Water heater relief valve & discharge pipe", area: "", image: "/images/work/repair-water-heater-valve.jpg", width: 900, height: 1600, alt: "Water heater temperature and pressure relief valve with discharge pipe attached" },
  ],
};

// Heading for the Guarantees / trust section (kept in contentData, not
// hardcoded in JSX — see the file header comment).
export const guaranteesSection = {
  heading: "Why Homeowners Trust Us",
};

export const guarantees = [
  {
    id: "local",
    title: "Local Pittsburgh Presence",
    description: "Based right here in Pittsburgh, PA — we know the neighborhoods and show up when we say we will.",
  },
  {
    id: "pricing",
    title: "Transparent Pricing",
    description: "What we quote is exactly what you pay — no change orders, no last-minute add-ons.",
  },
  {
    id: "guarantee",
    title: "Satisfaction Guaranteed",
    description: "Not happy with the job? We'll make it right at no extra cost.",
  },
  {
    id: "communication",
    title: "Easy to Reach",
    description: "Call, text, or WhatsApp — real answers from a real person, no call centers or endless hold music.",
  },
];

// Supplementary block within the trust/guarantees section — the equipment
// and standards behind the work itself, not just the outcome promises
// above. Rendered by QualityGuarantee() in LandingPage.jsx.
export const qualityGuaranteeSection = {
  heading: "Our Clean Home & Quality Guarantee",
  subheading: "The equipment and standards behind every job, not just the finished result.",
  items: [
    {
      id: "stud-finder",
      label: "Stud-Finder Precision",
      description: "Every mount and anchor point is verified with a stud finder before drilling.",
    },
    {
      id: "laser-level",
      label: "Laser-Level Accuracy",
      description: "TVs, shelves, and furniture leveled with a laser, not just a bubble level.",
    },
    {
      id: "floor-protection",
      label: "Floor Protection Mats",
      description: "Mats go down before any tools come out, protecting your floors through the whole job.",
    },
    {
      id: "clean-up",
      label: "Post-Job Vacuum Clean-Up",
      description: "We vacuum sawdust and packaging debris before we leave — you shouldn't have to clean up after us.",
    },
  ],
};

// Google Reviews trust section — replaces the earlier placeholder
// testimonial quotes (fabricated sample reviews, never real customers)
// with only the verified, real rating already confirmed elsewhere on
// this page (see localBusinessSchema.aggregateRating above). No invented
// names, quotes, or review counts.
export const testimonialsSection = {
  heading: "Rated 5.0 on Google Reviews",
  subheading: "Real feedback from real Pittsburgh customers — verified, not staged.",
};

export const googleReviews = {
  stars: 5,
  value: "5.0",
  reviewCount: "4",
  sourceLabel: "Google Reviews",
  // "Review us on Google" button target. This opens a Google Maps search
  // that lands on the business listing; swap it for the direct
  // write-a-review link from the Google Business Profile dashboard
  // (Get more reviews -> share link, looks like https://g.page/r/.../review)
  // so customers go straight to the review box.
  reviewUrl:
    "https://g.page/r/CTLwNAK8qJSVEBM/review",
  // Review cards. ONLY paste real reviews here, word for word, with the
  // customer's real name as shown on Google (or first name + last
  // initial): { name: "Jane S.", stars: 5, date: "Aug 2026", text: "..." }.
  // The cards appear automatically; with none, only the rating badge and
  // the "Review us on Google" button show.
  reviews: [],
};

// Heading for the FAQ section (kept in contentData, not hardcoded in JSX —
// see the file header comment).
export const faqSection = {
  heading: "Frequently Asked Questions",
};

export const faq = [
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      "We give flat-rate, upfront quotes based on the details and photos you send us — no hidden fees or hourly surprises. Most quotes are sent within an hour.",
  },
  {
    id: "same-day",
    question: "Can you come same-day?",
    answer:
      "Same-day and next-day appointments are usually available. Text us your details and we'll confirm the soonest opening near you.",
  },
  {
    id: "tools",
    question: "Do I need to provide any tools or hardware?",
    answer:
      "No — our technicians bring all necessary tools. If your furniture is missing hardware, we carry common replacement parts too.",
  },
  {
    id: "ikea-cost",
    question: "How much does IKEA furniture assembly cost in Pittsburgh?",
    answer:
      "IKEA and flat-pack assembly starts at $59 flat-rate. Send a photo of what you need and we'll quote the exact price.",
  },
  {
    id: "mobile-locksmith",
    question: "Do you offer locksmith services in Pittsburgh?",
    answer:
      "Yes, by appointment only. We come to your home or office for scheduled lock repair and replacement, smart lock installation, rekeying, deadbolt and handleset work, and door opening if you are locked out. Locksmith jobs start at $79, flat-rate, and you can book ahead any day between 7 AM and 11 PM.",
  },
  {
    id: "commercial",
    question: "Do you offer an office furniture assembly service for businesses?",
    answer:
      "Yes. Our office furniture assembly service covers office chairs, standing desks, cubicles, conference tables, waiting room seating and reception desks for Pittsburgh businesses and offices, as well as furniture for private homes. Send a photo or a list for a flat-rate quote.",
  },
  {
    id: "outdoor-furniture",
    question: "Do you do outdoor furniture assembly?",
    answer:
      "Yes. Patio sets, outdoor dining tables, loungers and deck boxes are built on site, flat-rate from $59, same as indoor furniture. Handyman furniture assembly for the whole house can be quoted as one visit.",
  },
  {
    id: "brands",
    question: "What furniture brands do you assemble?",
    answer:
      "IKEA, Wayfair, Amazon, Target, Ashley, and pretty much any flat-pack or ready-to-assemble furniture. If it comes in a box, we can build it.",
  },
  {
    id: "area",
    question: "What areas do you service?",
    answer: `We serve ${business.serviceArea}, including ${neighborhoods.join(", ")}. Send us your ZIP code and we'll confirm availability right away.`,
  },
  {
    id: "wall-anchoring",
    question: "How do you anchor TVs and IKEA furniture to the wall?",
    answer:
      "We locate real wall studs with a stud finder before drilling and use the mount or furniture manufacturer's rated hardware — never drywall anchors alone for anything load-bearing. For tall IKEA pieces like PAX wardrobes and BILLY bookcases, we install the included anti-tip wall strap so the piece can't tip forward, which matters most in homes with kids or pets.",
  },
];

// The 4 core service pillars. One source of truth for: the homepage pillar
// cards (ServicePillars() in LandingPage.jsx), the Services dropdown in the
// header (SiteNav.jsx), the dedicated /services/<slug> pages
// (components/ServicePillarPage.tsx + app/services/[slug]/page.tsx), the
// sitemap, and the footer links.
//
// These replaced the older per-topic root-level pages (e.g.
// /tv-mounting-pittsburgh); those URLs now 308-redirect to the closest
// pillar page -- see `redirects()` in next.config.ts.
//
// Card fields: slug, title, navLabel/navBlurb (dropdown), icon/image/alt,
// description, features, startingPrice. Page fields: h1, metaTitle,
// metaDescription, intro[], taskGroups[{heading, items[]}], faqs[].
// startingPrice values are the existing real "Starting at" prices from
// `services` above (lowest price among the services each pillar covers).
// Homepage services section (see ServicePillars() in LandingPage.jsx): one
// card per pillar. `heading` renders as the card's <h2> and links to the
// dedicated page; `subFeatures` render as <h3>s under it. `body` is kept to
// two lines (about 80 characters) so the cards stay tidy at every width.
export const serviceDetails = [
  {
    slug: "furniture-assembly",
    quoteId: "assembly",
    heading: "Furniture Assembly in Pittsburgh",
    body: "Any flat-pack brand, built level and set in place.",
    subFeatures: ["Beds & Bedroom Furniture", "Dressers, Bookcases & Shelving", "Tables, Chairs & TV Stands"],
    cta: "See furniture assembly",
  },
  {
    slug: "ikea-assembly",
    quoteId: "assembly",
    heading: "IKEA Furniture Assembly",
    body: "Send your order list and get one flat-rate price.",
    subFeatures: ["MALM Beds & Dressers", "BILLY & KALLAX Storage", "PAX Wardrobes"],
    cta: "See IKEA assembly",
  },
  {
    slug: "office-furniture-assembly",
    quoteId: "assembly",
    heading: "Office Furniture Assembly",
    body: "From one standing desk to a full set of workstations.",
    subFeatures: ["Desks & Workstations", "Office Chairs", "Conference Tables & Reception Desks"],
    cta: "See office assembly",
  },
  {
    slug: "door-repair",
    quoteId: "doors",
    heading: "Door & Hardware Repair",
    body: "Doors that stick, sag or will not latch.",
    subFeatures: ["Hinges & Handles", "Closet & Cabinet Doors", "Door Closers"],
    cta: "See door repair",
  },
  {
    slug: "handyman-repairs",
    quoteId: "handyman",
    heading: "Local Handyman & Home Repairs in Pittsburgh",
    body: "The small jobs on your list, handled in one visit.",
    subFeatures: ["Cabinets & Drawers", "Minor Plumbing & Electrical Fixtures", "Drywall Patching"],
    cta: "See handyman services",
  },
  {
    slug: "property-maintenance",
    quoteId: "property",
    heading: "For Landlords & Property Managers",
    body: "Turnover repairs and tenant lists, one quote per unit.",
    subFeatures: ["Repairs Between Tenants", "Tenant Repair Lists", "Furnished & Airbnb Units"],
    cta: "See property maintenance",
  },
];

export const servicePillars = [
  {
    slug: "furniture-assembly",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Furniture We Assemble",
    title: "Furniture Assembly",
    navLabel: "Furniture Assembly",
    navBlurb: "Beds, dressers, tables & bookcases, any brand",
    icon: "assembly",
    image: "/images/work/furniture-desk.jpg",
    alt: "Assembled desk with drawers and shelves: furniture assembly in Pittsburgh, PA",
    description:
      "Beds, dressers, tables, bookcases and TV stands from any flat-pack brand, built level and set in place.",
    features: [
      "Beds, bunk beds & headboards",
      "Dressers, nightstands & bookcases",
      "Dining sets, tables & chairs",
      "Wayfair, Amazon, Target & other brands",
    ],
    startingPrice: "From $59",
    galleryCategories: ["furniture"],
    galleryHeading: "Recent Furniture Assembly Work",
    brandsHeading: "We assemble furniture from",
    brands: ["IKEA", "Wayfair", "Target", "Amazon", "Ashley", "Costco", "and any other flat-pack brand"],
    pricingHeading: "Clear starting prices",
    pricing: [
      { label: "Residential furniture assembly", price: "$59", note: "Beds, dressers, bookcases, tables and TV stands" },
      { label: "Commercial & office furniture assembly", price: "$59", note: "Quoted from your item list, as one flat rate" },
    ],
    badges: [
      { icon: "⚡", label: "Same-day & next-day slots" },
      { icon: "🧹", label: "Packaging cleaned up" },
    ],
    h1: "Furniture Assembly in Pittsburgh, PA",
    metaTitle: "Furniture Assembly Pittsburgh, PA | From $59 | Fixium Craft",
    metaDescription:
      "Furniture assembly in Pittsburgh, PA: beds, dressers, tables, bookcases and TV stands from Wayfair, Amazon, Target and more. Flat-rate pricing from $59.",
    intro: [
      `Fixium Craft puts together furniture in homes across ${business.address.city}, ${business.address.state}. Beds, dressers, tables, bookcases: if it came in a box, we build it, check that it stands level, and set it where you want it.`,
      `We work across Pittsburgh and nearby suburbs. Every quote is flat-rate and upfront, and we clean up all the packaging before we leave.`,
    ],
    taskGroups: [
      {
        heading: "Bedroom, living & dining rooms",
        items: [
          "Bed frames, platform beds, bunk beds & headboards",
          "Dressers, nightstands, bookcases & TV stands",
          "Dining sets, tables & chairs",
          "Wayfair, Amazon, Target, Ashley & any other flat-pack brand",
        ],
      },
      {
        heading: "Included in every job",
        items: [
          "Unpacking and checking the parts against the manual",
          "Building each piece square and level",
          "Doors and drawers adjusted so they open smoothly",
          "Packaging cleaned up before we leave",
        ],
      },
      {
        heading: "Moves & changes",
        items: [
          "Disassembly & reassembly for moves, with haul-away available",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does furniture assembly cost in Pittsburgh?",
        answer:
          "Furniture assembly starts at $59, with a flat-rate quote based on the pieces and photos you send us. No hourly surprises.",
      },
      {
        question: "Can you build everything in one visit?",
        answer:
          "Usually, yes. Send photos or a list of every piece and we'll quote the whole visit as one flat rate. For a very large order we'll tell you if it needs a second day.",
      },
      {
        question: "Do you anchor tall furniture to the wall?",
        answer:
          "We check the furniture instructions and wall type to select appropriate anti-tip hardware. Required wall anchoring is an important safety step, especially in homes with children or pets. Let us know about wall restrictions before the appointment.",
      },
      {
        question: "Do you take away the boxes and packaging?",
        answer:
          "Yes. Post-job clean-up is included, packaging and all. Haul-away of old furniture is available too; just let us know when you request your quote.",
      },
      {
        question: "Which brands do you assemble?",
        answer:
          "We build Wayfair, Amazon, Target, Ashley, IKEA and pretty much any flat-pack or ready-to-assemble furniture. If it comes in a box, we can build it.",
      },
    ],
  },
  {
    "slug": "ikea-assembly",
    "providerType": "HomeAndConstructionBusiness",
    "includedHeading": "IKEA Furniture We Can Help Assemble",
    "title": "IKEA Furniture Assembly",
    "navLabel": "IKEA Assembly",
    "navBlurb": "MALM beds, BILLY bookcases, KALLAX & desks",
    "icon": "assembly",
    "image": "/images/work/furniture-dresser.jpg",
    "alt": "Completed six-drawer dresser assembled by Fixium Craft",
    "description": "Independent IKEA assembly in Pittsburgh: beds, dressers, storage and desks, with a quote based on your exact products and installation needs.",
    "features": [
      "MALM and other beds and dressers",
      "BILLY bookcases, KALLAX storage and desks",
      "Multi-piece orders and room-by-room assembly"
    ],
    "startingPrice": "From $59",
    "galleryCategories": [
      "furniture"
    ],
    "galleryHeading": "Examples of Our Furniture Assembly Work",
    "pricingHeading": "How IKEA Assembly Is Priced",
    "pricing": [
      {
        "label": "Small, straightforward furniture assembly",
        "price": "$59",
        "note": "General furniture assembly starts here. Actual IKEA item pricing depends on its model, size and configuration; large systems and several items require a separate quote."
      }
    ],
    "badges": [
      {
        "icon": "✓",
        "label": "Price confirmed before work"
      },
      {
        "icon": "✓",
        "label": "Assembly by appointment"
      }
    ],
    "h1": "IKEA Furniture Assembly in Pittsburgh, PA",
    "metaTitle": "IKEA Assembly Pittsburgh, PA | Beds & Storage | Fixium Craft",
    "metaDescription": "Need help assembling IKEA furniture in Pittsburgh? MALM beds and dressers, BILLY bookcases, KALLAX storage and desks. Send your item list for an upfront quote.",
    "intro": [
      "Ordered IKEA furniture and need it built in your Pittsburgh home or apartment? Fixium Craft offers independent assembly for individual pieces and multi-item orders. Send the IKEA article numbers, product links or your order list and we will confirm the scope and flat-rate quote before booking.",
      "For a bed, include its size and storage drawers; for a bookcase or dresser, tell us about the wall and any landlord restrictions. These details help avoid surprises on assembly day.",
      "We are not affiliated with IKEA. Furniture purchases and deliveries are arranged separately; we assemble the products you provide."
    ],
    "taskGroups": [
      {
        "heading": "Bedroom & living room furniture",
        "items": [
          "MALM and other bed frames, dressers and nightstands",
          "BILLY bookcases and KALLAX shelving units",
          "TV stands, tables, chairs and storage units",
          "Check doors, drawer slides and furniture stability"
        ]
      },
      {
        "heading": "Before your assembly appointment",
        "items": [
          "Confirm all boxes and hardware for each article have arrived",
          "Keep package labels and instructions available",
          "Clear working space in the room where each item belongs",
          "Tell us about stairs, parking, wall material and any mounting restrictions"
        ]
      },
      {
        "heading": "Multiple IKEA pieces",
        "items": [
          "Share the complete product list so we can plan one visit",
          "Identify which room each piece belongs in",
          "Confirm assembly, required anti-tip attachments and any additional work in the quote"
        ]
      }
    ],
    "faqs": [
      {
        "question": "How much does IKEA assembly cost?",
        "answer": "Our general furniture assembly starts at $59. IKEA pricing depends on the number and complexity of the pieces, access and any required wall attachment. A complete PAX system is quoted separately; the starting price is not a PAX quote."
      },
      {
        "question": "What if an IKEA part is missing?",
        "answer": "Tell us before the appointment if you notice missing boxes or damaged hardware. We can check the parts against the instructions, but proprietary replacement components may need to be obtained from IKEA."
      },
      {
        "question": "Can you attach my IKEA furniture to the wall?",
        "answer": "We follow the product instructions and assess the wall type and appropriate hardware. If wall attachment is required, confirm landlord or property-owner permission in advance. Do not use furniture that requires anchoring until it is safely secured."
      },
      {
        "question": "Do I have to buy the furniture through you?",
        "answer": "No. Order your products directly and have them delivered before your appointment. Fixium Craft is an independent assembly service."
      },
      {
        "question": "Can I have several items built during one appointment?",
        "answer": "Yes, subject to scheduling and the job scope. Send a complete order list and room information so we can quote the full project."
      }
    ]
  },
  {
    slug: "ikea-pax-assembly",
    // `parent` pages are linked from their parent service page, the services
    // hub, the footer and the sitemap, but kept out of the top menu.
    parent: "furniture-assembly",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "What a PAX Build Includes",
    title: "IKEA PAX Wardrobe Assembly",
    navLabel: "IKEA PAX Wardrobe Assembly",
    navBlurb: "Frames, doors, interiors & wall attachment",
    icon: "assembly",
    image: "/images/work/furniture-dresser.jpg",
    alt: "Assembled white six-drawer dresser: recent bedroom furniture assembly by Fixium Craft",
    description:
      "PAX frames built square and level, hinged or sliding doors aligned, KOMPLEMENT interiors fitted. Quoted from your planner printout.",
    features: [
      "PAX frames, single or side by side",
      "Hinged & sliding doors, aligned",
      "KOMPLEMENT drawers, rails & shelves",
      "Wall attachment planned for your wall type",
    ],
    startingPrice: "From $59",
    galleryCategories: ["furniture"],
    galleryHeading: "Recent Furniture Assembly Work",
    pricingHeading: "How PAX Assembly Is Priced",
    pricing: [
      {
        label: "Furniture assembly",
        price: "$59",
        note: "Our general starting price. A PAX wardrobe is quoted by the number of frames, the door type and the interior fittings, so send us your list for the exact figure.",
      },
    ],
    badges: [
      { icon: "💬", label: "Quote from your IKEA plan" },
      { icon: "✓", label: "Price confirmed before work" },
    ],
    h1: "IKEA PAX Wardrobe Assembly in Pittsburgh, PA",
    metaTitle: "IKEA PAX Assembly Pittsburgh, PA | Wardrobes | Fixium Craft",
    metaDescription:
      "PAX wardrobe installation in Pittsburgh: frames leveled, hinged or sliding doors aligned, interiors fitted. Send your IKEA plan for a flat-rate quote.",
    intro: [
      `PAX goes together well when the frame is square, the floor is accounted for and the doors are hung last. Skip one of those and the doors rub or drift open. Fixium Craft builds PAX wardrobes in ${business.address.city} houses and apartments, from a single frame to a full wall.`,
      `Send your IKEA planner printout or article list, plus a photo of the wall. We'll check it and reply with one flat-rate price.`,
      `We are independent and not affiliated with IKEA. You order the wardrobe, we build it.`,
    ],
    taskGroups: [
      {
        heading: "Frames",
        items: [
          "Frames assembled, squared and leveled",
          "Side-by-side frames joined in line",
          "Attachment to the wall, following IKEA's instructions and your wall type",
        ],
      },
      {
        heading: "Doors",
        items: [
          "Hinged doors hung and adjusted so the gaps are even",
          "Sliding door rails and panels fitted",
          "Soft-close parts fitted when they are part of your order",
        ],
      },
      {
        heading: "Interiors",
        items: [
          "KOMPLEMENT drawers, shelves and pull-out trays",
          "Clothes rails set at the height you want",
          "Drawers checked so they clear the doors",
        ],
      },
      {
        heading: "Measure before we come",
        items: [
          "Ceiling height at the lowest point of the wall",
          "Baseboards, radiators, outlets and vents behind the wardrobe",
          "Stairs and doorways the long boxes have to pass",
          "Whether the wall is drywall, plaster or brick",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does PAX assembly cost?",
        answer:
          "It depends on how many frames you have, whether the doors are hinged or sliding, and how many drawers and shelves go inside. Send your IKEA plan and we'll give you one flat-rate price before you book.",
      },
      {
        question: "How long does a PAX wardrobe take to build?",
        answer:
          "Plan on several hours. A wide wardrobe with sliding doors and lots of drawers takes much longer than a single frame with hinged doors. We give you a time estimate with the quote.",
      },
      {
        question: "Does a PAX wardrobe have to be attached to the wall?",
        answer:
          "Yes, IKEA's instructions call for it, because a tall wardrobe can tip. If you rent, check with your landlord before the appointment.",
      },
      {
        question: "My floor is not level. Is that a problem?",
        answer:
          "It is common in older Pittsburgh houses. We level the frames as part of the build. If the slope is noticeable, mention it when you send your photos so we can plan for it.",
      },
      {
        question: "Can you finish a PAX that someone else started?",
        answer:
          "Often, yes. Send photos of where it stands now and the parts that are left, and we'll tell you what it needs.",
      },
      {
        question: "Can you take a PAX apart and rebuild it in a new home?",
        answer:
          "Yes, we handle disassembly and reassembly for moves. Tell us both addresses and send a photo of the wardrobe.",
      },
    ],
  },
  {
    slug: "office-furniture-assembly",
    parent: "furniture-assembly",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Office Furniture We Assemble",
    title: "Office Furniture Assembly",
    navLabel: "Office Furniture Assembly",
    navBlurb: "Desks, chairs, cubicles & conference tables",
    icon: "assembly",
    image: "/images/work/furniture-desk.jpg",
    alt: "Assembled industrial-style desk with six drawers and open shelves",
    description:
      "Desks, chairs, cubicles, conference tables and reception desks for offices, clinics and home offices, quoted as one job.",
    features: [
      "Standing desks & workstations",
      "Office chairs, one or in bulk",
      "Cubicles & partitions",
      "Conference tables & reception desks",
    ],
    startingPrice: "From $59",
    galleryCategories: ["furniture"],
    galleryHeading: "Recent Furniture Assembly Work",
    pricingHeading: "How Office Assembly Is Priced",
    pricing: [
      {
        label: "Commercial & office furniture assembly",
        price: "$59",
        note: "Starting price. For several pieces, send the full list and we'll quote the whole job as one flat rate.",
      },
    ],
    badges: [
      { icon: "✓", label: "One quote for the whole list" },
      { icon: "🧹", label: "Packaging cleaned up" },
    ],
    h1: "Office Furniture Assembly in Pittsburgh, PA",
    metaTitle: "Office Furniture Assembly Pittsburgh, PA | Fixium Craft",
    metaDescription:
      "Office furniture assembly in Pittsburgh: desks, chairs, cubicles, conference tables and reception desks. One flat-rate quote for the whole list, from $59.",
    intro: [
      `New hires start Monday and the desks are still in boxes? Fixium Craft assembles office furniture across ${business.address.city}, from one standing desk in a spare bedroom to a full set of workstations.`,
      `Send your order list or a photo of the boxes, the floor you are on and when the space is free. You get one flat-rate price for the whole job.`,
    ],
    taskGroups: [
      {
        heading: "Desks & workstations",
        items: [
          "Sit-stand desks, including the frame and controls",
          "Straight, L-shaped and drawer desks",
          "Filing cabinets, shelving and storage",
        ],
      },
      {
        heading: "Seating",
        items: [
          "Task chairs and executive chairs",
          "Bulk chair orders",
          "Waiting room seating for offices and clinics",
        ],
      },
      {
        heading: "Shared spaces",
        items: [
          "Conference and meeting tables",
          "Reception desks",
          "Cubicles and partition systems",
        ],
      },
      {
        heading: "To quote it right, tell us",
        items: [
          "How many of each item, with product links if you have them",
          "Freight elevator, loading dock or stairs",
          "Any building rules about hours or access",
          "A floor plan, if desks need to go in set places",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does office furniture assembly cost?",
        answer:
          "It starts at $59. The number of pieces, the type of furniture and the access to the building decide the rest. Send your list and we'll quote it as one flat rate.",
      },
      {
        question: "Can you come outside business hours?",
        answer:
          "We take appointments from 7 AM to 11 PM, so early morning and evening visits are possible. Tell us what suits your office.",
      },
      {
        question: "Do you work in home offices too?",
        answer:
          "Yes. A single desk and chair at home is a normal job for us.",
      },
      {
        question: "What happens to the boxes?",
        answer:
          "We clean up the packaging when the job is done. For a large order, tell us whether your building has a recycling area we can use.",
      },
      {
        question: "Can you take office furniture apart for a move?",
        answer:
          "Yes, we do disassembly and reassembly for moves. Send photos of what is there and both addresses.",
      },
    ],
  },
  {
    slug: "outdoor-furniture-assembly",
    parent: "furniture-assembly",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Outdoor Items We Assemble",
    title: "Outdoor Furniture & Grill Assembly",
    navLabel: "Outdoor Furniture & Grill Assembly",
    navBlurb: "Patio sets, grills, trampolines & deck boxes",
    icon: "assembly",
    image: "/images/work/furniture-patio-set.jpg",
    alt: "Assembled wicker outdoor sectional with ottomans and coffee tables on a patio",
    description:
      "Patio sets, grills, trampolines and deck boxes built where you will use them, with the packaging cleaned up.",
    features: [
      "Patio sets & sectionals",
      "Gas grills",
      "Trampolines with safety nets",
      "Deck boxes, loungers & dining tables",
    ],
    startingPrice: "From $59",
    galleryCategories: ["furniture"],
    galleryItemIds: ["patio-1", "grill-1", "trampoline-1"],
    galleryHeading: "Recent Outdoor Assembly Work",
    pricingHeading: "How Outdoor Assembly Is Priced",
    pricing: [
      {
        label: "Furniture assembly",
        price: "$59",
        note: "Starting price. Large sets, grills and trampolines are quoted by model, so send a product link or a photo of the box.",
      },
    ],
    badges: [
      { icon: "💬", label: "Quote from a product link" },
      { icon: "🧹", label: "Packaging cleaned up" },
    ],
    h1: "Patio Furniture & Grill Assembly in Pittsburgh, PA",
    metaTitle: "Patio Furniture & Grill Assembly Pittsburgh | Fixium Craft",
    metaDescription:
      "Patio furniture, gas grill and trampoline assembly in Pittsburgh, PA. Built on your deck or in your yard, packaging cleaned up. Flat-rate quotes from $59.",
    intro: [
      `A patio sectional can arrive as six boxes and two hundred bolts. Fixium Craft puts together outdoor furniture, grills and trampolines at homes in ${business.address.city} and nearby suburbs.`,
      `Text us the product link and a photo of the spot where it will stand. We'll reply with a flat-rate price.`,
    ],
    taskGroups: [
      {
        heading: "Patio furniture",
        items: [
          "Wicker and metal sectionals, sofas and chairs",
          "Outdoor dining tables and chairs",
          "Loungers and deck boxes",
        ],
      },
      {
        heading: "Grills",
        items: [
          "Gas grill cart, burners, shelves and lid",
          "Set in place on your deck or patio",
          "Natural-gas lines are not included: that needs a licensed plumber",
        ],
      },
      {
        heading: "Trampolines",
        items: [
          "Frame, springs, mat and padding",
          "Safety net and poles",
          "Best on level ground, with clear space all around",
        ],
      },
      {
        heading: "Before we arrive",
        items: [
          "Check that every box has been delivered",
          "Clear the deck or the patch of yard",
          "Tell us about stairs, gates or a steep driveway",
          "Have a backup day in mind in case of heavy rain",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does patio furniture assembly cost?",
        answer:
          "Assembly starts at $59. A full sectional or dining set costs more than a single chair, so send the product link and we'll give you a flat-rate price.",
      },
      {
        question: "Do you assemble gas grills?",
        answer:
          "Yes, we build the grill and set it in place. We don't run or connect natural-gas lines; a licensed plumber should do that.",
      },
      {
        question: "Can you put together a trampoline?",
        answer:
          "Yes, including the safety net. Send the model and a photo of the yard so we can check that the ground is level enough.",
      },
      {
        question: "What if it rains on the day?",
        answer:
          "If the weather makes the job unsafe or messy, we'll move it to another day with you.",
      },
      {
        question: "Can you build indoor furniture on the same visit?",
        answer:
          "Yes. Add it to the list and we'll quote everything together.",
      },
    ],
  },
  {
    slug: "handyman-repairs",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Local Handyman & Small Home Repairs in Pittsburgh, PA",
    title: "General Handyman & Home Repairs",
    navLabel: "General Handyman & Home Repairs",
    navBlurb: "Cabinets, doors, fixtures & home upkeep",
    icon: "repairs",
    image: "/images/work/install-window-ac.jpg",
    alt: "Window AC unit installed and sealed: handyman and home repair in Pittsburgh, PA",
    description:
      "Sticking doors, cabinet repair, minor plumbing and electrical fixtures, and the small fixes that keep getting pushed back.",
    features: [
      "Curtain rods, blinds & window AC units",
      "Minor plumbing fixtures",
      "Minor electrical fixtures",
      "Cabinet & door repair",
      "Office hardware maintenance",
    ],
    startingPrice: "From $49",
    galleryCategories: ["handyman"],
    galleryHeading: "Recent Handyman & Repair Work",
    pricingHeading: "Clear starting prices",
    pricing: [
      { label: "Minor home repairs", price: "$49", note: "Cabinets, doors, walls and small fixes" },
      { label: "Fixture & appliance installs", price: "$69", note: "Window AC units, fixtures and more" },
    ],
    badges: [
      { icon: "⚡", label: "Same-day & next-day slots" },
      { icon: "💬", label: "Photo quotes by text" },
    ],
    h1: "Reliable Handyman & Home Repair Services in Pittsburgh",
    metaTitle: "Handyman & Home Repairs Pittsburgh, PA | Fixium Craft",
    metaDescription:
      "Pittsburgh handyman for doors, cabinets, faucets, light fixtures and the rest of your to-do list, in one visit. Flat-rate quotes from $49.",
    intro: [
      `Fixium Craft is a local handyman for small jobs in ${business.address.city}, ${business.address.state}: the repairs that keep getting pushed back, like a sticking door, a loose cabinet, a dripping faucet or a light fixture that needs swapping.`,
      `Send photos of everything on your list and we'll quote it as one flat-rate visit. We work across Pittsburgh and nearby suburbs.`,
    ],
    taskGroups: [
      {
        heading: "Sealing & touch-ups",
        items: [
          "Caulking & sealing around tubs, sinks & trim",
          "Touch-ups after repairs and installs",
        ],
      },
      {
        heading: "Cabinets & doors",
        items: [
          "Cabinet hinge, door & drawer repair and adjustment",
          "Sticking or misaligned doors",
          "Loose handles, pulls & hardware",
        ],
      },
      {
        heading: "Minor plumbing & electrical fixtures",
        items: [
          "Faucet and showerhead replacement",
          "Running-toilet fixes (flapper, fill valve)",
          "Light fixture swaps and switch & outlet cover plates",
        ],
      },
      {
        heading: "General home upkeep",
        items: [
          "Window AC unit installation",
          "Curtain rods & blinds, hung straight",
          "Furniture repair & childproofing",
          "Office hardware maintenance: door closers, hinges, handles & fixtures",
          "A punch-list of small fixes handled in one visit",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you take very small jobs?",
        answer:
          "Yes: a wall patch, a cabinet door, a faucet swap. Visits start at $49 flat-rate.",
      },
      {
        question: "Which areas do you cover, and when?",
        answer:
          "We work across Pittsburgh and nearby neighborhoods, 7 AM to 11 PM. Send your ZIP code and we'll confirm availability.",
      },
      {
        question: "What counts as a small handyman job?",
        answer:
          "Anything on that to-do list that doesn't need a specialist: patching a wall, fixing a cabinet door, swapping a faucet or light fixture, hanging blinds. If you're not sure, send us a photo and we'll tell you.",
      },
      {
        question: "Do you do electrical and plumbing work?",
        answer:
          "Minor fixture-level work only, like replacing a faucet, fixing a running toilet, or swapping a light fixture. Anything involving new wiring, panel work, or rerouting pipes needs a licensed electrician or plumber.",
      },
      {
        question: "Can you bundle several small jobs into one visit?",
        answer:
          "Yes, that's the best way to use us. Send photos of everything on your list and we'll quote it as a single flat-rate visit.",
      },
      {
        question: "How much do handyman repairs cost in Pittsburgh?",
        answer:
          "Repairs start at $49, with a flat-rate quote based on the details and photos you send us — never an hourly guess.",
      },
      {
        question: "Do I need to buy parts or materials myself?",
        answer:
          "Our technicians bring their own tools. For small jobs we can often supply common parts; for specific fixtures you want installed, send us the details in your photo or text and we'll confirm what's needed in your quote.",
      },
    ],
  },
  {
    slug: "door-repair",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Door Problems We Fix",
    title: "Door & Hardware Repair",
    navLabel: "Door & Hardware Repair",
    navBlurb: "Sticking doors, loose hinges, latches & closers",
    icon: "repairs",
    // No door job photo yet: swap in a real one when available.
    image: "/images/work/repair-cabinet-after.jpg",
    alt: "Repaired under-sink cabinet floor: a recent Fixium Craft home repair in Pittsburgh, PA",
    description:
      "Doors that stick, sag, rattle or will not latch, plus hinges, handles, stops and door closers. Repaired where possible, not replaced.",
    features: [
      "Sticking & sagging doors",
      "Loose hinges & stripped screws",
      "Doors that will not latch",
      "Handles, stops & door closers",
    ],
    startingPrice: "From $49",
    galleryCategories: ["handyman"],
    galleryHeading: "Recent Handyman & Repair Work",
    pricingHeading: "How Door Repair Is Priced",
    pricing: [
      {
        label: "Minor door repairs",
        price: "$49",
        note: "Small repairs start here. Send a photo or a short video of the door closing and we'll quote the exact job.",
      },
    ],
    badges: [
      { icon: "🔧", label: "Repair before replace" },
      { icon: "💬", label: "Quote from a photo or video" },
    ],
    h1: "Door Repair in Pittsburgh, PA",
    metaTitle: "Door Repair Pittsburgh, PA | Sticking & Sagging | Fixium Craft",
    metaDescription:
      "Interior door sticking, sagging or not latching? Door and hinge repair in Pittsburgh, from $49. Text a photo or video for a flat-rate quote.",
    intro: [
      `Most bad doors do not need replacing. A door that rubs at the top corner usually has a loose hinge. One that will not latch is often a few millimeters out of line with the strike plate. Fixium Craft repairs interior doors and door hardware in ${business.address.city} homes, rentals and offices.`,
      `Film the door opening and closing and text it to us. Ten seconds is usually enough to tell what is wrong and give you a price.`,
    ],
    taskGroups: [
      {
        heading: "Doors that stick or sag",
        items: [
          "Hinges tightened, reset or replaced",
          "Stripped screw holes filled or fitted with longer screws",
          "Edges planed or sanded where the door rubs",
          "Doors that scrape after new flooring or carpet",
        ],
      },
      {
        heading: "Doors that will not stay shut",
        items: [
          "Strike plate moved or adjusted so the latch catches",
          "Worn passage and privacy handles swapped",
          "Doors that swing open on their own",
          "Rattling doors quieted",
        ],
      },
      {
        heading: "Closet, cabinet & office doors",
        items: [
          "Bifold and sliding closet doors back on track",
          "Cabinet doors realigned and hinges replaced",
          "Door closers adjusted or replaced",
          "Door stops, sweeps and weatherstripping",
        ],
      },
      {
        heading: "When repair is not the answer",
        items: [
          "The door is split through or delaminating",
          "The frame is rotten or badly out of square",
          "It is a fire-rated door that needs a rated replacement",
          "We will tell you before you pay for a repair that won't last",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my door stick only in summer?",
        answer:
          "Wood swells in humid weather. If the door closes freely in winter, it needs a small amount taken off the edge that rubs, and that edge sealed again. We check the hinges first, because a sagging door sticks too.",
      },
      {
        question: "Is it cheaper to repair or replace an interior door?",
        answer:
          "Repair is usually cheaper when the problem is a hinge, a latch or a tight edge. Replacement makes sense when the door is split, soaked or has a large hole. Send a photo and we'll tell you which one it is.",
      },
      {
        question: "Can you fix a hole in a hollow-core door?",
        answer:
          "A small one can be filled, sanded and painted. A large hole rarely looks right afterwards, and a new door slab is often the better choice.",
      },
      {
        question: "How long does a door repair take?",
        answer:
          "Many hinge and latch repairs take under an hour. Planing, sealing and repainting an edge takes longer because of drying time. You get an estimate with the quote.",
      },
      {
        question: "Can you repair several doors in one visit?",
        answer:
          "Yes, and it is the best value. List every door that sticks, squeaks or will not close, and we'll quote them together.",
      },
    ],
  },
  {
    slug: "property-maintenance",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "What We Handle in a Rental",
    title: "Rental & Property Maintenance",
    navLabel: "Rental & Property Maintenance",
    navBlurb: "Turnovers & repairs for landlords and managers",
    icon: "repairs",
    image: "/images/work/repair-cabinet-after.jpg",
    alt: "Same under-sink cabinet with a clean, sealed white floor after repair",
    description:
      "Turnover repairs, tenant repair lists and furnished-rental setup for landlords, property managers and Airbnb hosts.",
    features: [
      "Repairs between tenants",
      "Tenant repair lists, one visit",
      "Furniture assembly for furnished units",
      "Photos when the work is done",
    ],
    startingPrice: "From $49",
    galleryCategories: ["handyman", "furniture"],
    galleryItemIds: ["cabinet-ba", "ac-1", "dresser-1", "desk-1"],
    galleryHeading: "Recent Repairs & Assembly",
    pricingHeading: "How It Is Priced",
    pricing: [
      {
        label: "Minor repairs",
        price: "$49",
        note: "Starting price. Send the full list for the unit and we'll quote it as one flat rate.",
      },
      {
        label: "Furniture assembly",
        price: "$59",
        note: "Starting price for furnished rentals. Quoted from your order list.",
      },
    ],
    badges: [
      { icon: "✓", label: "One quote per unit" },
      { icon: "📷", label: "Before & after photos" },
    ],
    h1: "Rental Property Maintenance in Pittsburgh, PA",
    metaTitle: "Rental Property Maintenance Pittsburgh, PA | Fixium Craft",
    metaDescription:
      "Turnover repairs and tenant repair lists for Pittsburgh landlords, property managers and Airbnb hosts. One flat-rate quote per unit, photos when done.",
    intro: [
      `A tenant moves out on the 31st and the next one arrives on the 3rd. In between there are nail holes, a closet door off its track and a cabinet that will not close. Fixium Craft takes the whole list for ${business.address.city} landlords, property managers and Airbnb hosts.`,
      `Send your inspection notes or photos. You get one price for the unit, an appointment, and photos of the finished work, so you don't have to be there.`,
    ],
    taskGroups: [
      {
        heading: "Between tenants",
        items: [
          "Nail holes and small wall damage patched",
          "Doors, cabinets and drawers adjusted",
          "Curtain rods, blinds and towel bars refitted",
          "Caulk renewed around tubs and sinks",
        ],
      },
      {
        heading: "While someone lives there",
        items: [
          "Repair requests from your tenant handled in one visit",
          "Appointment arranged with the tenant, if you want us to",
          "Running toilets, faucets and showerheads",
          "Light fixture swaps",
        ],
      },
      {
        heading: "Furnished units & Airbnb",
        items: [
          "Beds, dressers, tables and desks assembled",
          "Dressers and bookcases fastened to the wall",
          "Loose furniture and hardware tightened between guests",
          "Shelves and hooks put up",
        ],
      },
      {
        heading: "What needs another trade",
        items: [
          "New wiring or panel work: licensed electrician",
          "Gas, main lines or moved pipes: licensed plumber",
          "Roofing, structural work and mold removal",
          "We'll tell you when an item on your list is one of these",
        ],
      },
    ],
    faqs: [
      {
        question: "How fast can you turn a unit around?",
        answer:
          "It depends on the list. Many turnover lists are a day of work; wall repairs may need extra drying time. Send the list before the tenant moves out and we can hold a date.",
      },
      {
        question: "Do I need to be at the property?",
        answer:
          "No. Leave a lockbox code or arrange access with the tenant. We send photos before and after.",
      },
      {
        question: "Do you work with one-unit landlords?",
        answer:
          "Yes. One apartment, a duplex or several addresses are all fine. Each unit gets its own quote, which keeps your records simple.",
      },
      {
        question: "Do you offer a monthly contract?",
        answer:
          "Not a fixed plan. You send us work when you have it. If you'd like a regular visit, for example every three months, tell us what to check and we'll quote it.",
      },
      {
        question: "What should a good repair list include?",
        answer:
          "The room, the problem and a photo for each item, plus the date the unit is empty and how we get in.",
      },
    ],
  },
  {
    slug: "drywall-repair",
    // Own URL for the "drywall repair Pittsburgh" search. Same scope and price
    // as the drywall work already listed on /services/handyman-repairs.
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Drywall Repairs We Handle",
    title: "Drywall Repair",
    navLabel: "Drywall Repair",
    navBlurb: "Small holes, dents, nail pops & touch-ups",
    icon: "repairs",
    // No drywall job photo yet: swap in a real one when available.
    image: "/images/work/repair-cabinet-after.jpg",
    alt: "Repaired under-sink cabinet floor: a recent Fixium Craft home repair in Pittsburgh, PA",
    description:
      "Patching for doorknob holes, dents, anchor holes and nail pops, sanded smooth and touched up. Quoted from a photo before we start.",
    features: [
      "Doorknob holes, dents & dings",
      "Anchor, screw & nail holes",
      "Sanding, priming & touch-ups",
      "Several patches in one booking",
    ],
    startingPrice: "From $49",
    galleryCategories: ["handyman"],
    galleryHeading: "Recent Handyman & Repair Work",
    pricingHeading: "How Drywall Repair Is Priced",
    pricing: [
      {
        label: "Small drywall repairs",
        price: "$49",
        note: "Minor home repairs start here. The exact price depends on the size and number of holes, the wall texture and the paint.",
      },
    ],
    badges: [
      { icon: "💬", label: "Photo quotes by text" },
      { icon: "✓", label: "Price confirmed before work" },
    ],
    h1: "Drywall Repair in Pittsburgh, PA",
    metaTitle: "Drywall Repair Pittsburgh, PA | Small Holes | Fixium Craft",
    metaDescription:
      "Hole in the wall? Small drywall repair in Pittsburgh: doorknob holes, dents, anchor holes and nail pops. Text a photo for a flat-rate quote, from $49.",
    intro: [
      `A doorknob went through the wall, the old TV mount left four big holes, or you are moving out and the walls need to look right again. Fixium Craft patches small drywall damage in ${business.address.city} homes, apartments and offices, starting at $49.`,
      `Text us a photo of the damage with something next to it for scale, like a coin or your hand. We'll reply with a flat-rate price before you book.`,
    ],
    taskGroups: [
      {
        heading: "Holes & dents",
        items: [
          "Doorknob holes and furniture dents",
          "Holes left by wall anchors, shelves and TV mounts",
          "Nail and screw holes, including move-out patching",
          "Nail pops and small surface cracks",
        ],
      },
      {
        heading: "Finishing the patch",
        items: [
          "Thin coats of compound, feathered past the edges",
          "Sanding until the patch sits flush with the wall",
          "Primer, so the patch does not show as a dull spot",
          "Paint touch-up, best with your leftover paint",
        ],
      },
      {
        heading: "What to send us",
        items: [
          "One close-up and one photo of the whole wall",
          "The rough size of each hole",
          "Whether the wall is smooth or textured",
          "Whether you have the original paint",
        ],
      },
      {
        heading: "Good to know first",
        items: [
          "Damp, stained or soft drywall: the leak has to be fixed first",
          "Suspected mold or lead paint: call a certified specialist",
          "Full walls, ceilings or new drywall: send a photo and we'll tell you if it is a fit",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does it cost to patch a hole in drywall?",
        answer:
          "Our small repairs start at $49. The size and number of holes, the wall texture and the paint decide the final price. Send a photo and you get a flat-rate quote before booking.",
      },
      {
        question: "Can a drywall patch be finished in one visit?",
        answer:
          "Nail holes and small dents often can. Larger patches need several coats of compound that dry in between, so they may need a second visit. We tell you which one to expect when we quote.",
      },
      {
        question: "Will I be able to see the patch afterwards?",
        answer:
          "The patch itself is feathered, sanded and primed so it sits flush. Paint is the harder part: walls fade, so even the right color can look slightly different. If you want no visible difference, painting the wall corner to corner is the safest option.",
      },
      {
        question: "Do you have the paint, or should I?",
        answer:
          "Leftover paint from the same wall gives the best match. If you don't have any, send us the brand and color name if you know them, and we'll go over the options in your quote.",
      },
      {
        question: "My house has plaster walls. Can you patch those?",
        answer:
          "Many older Pittsburgh homes have plaster instead of drywall, and it is repaired differently. Send a photo and we'll tell you whether it is a job for us.",
      },
      {
        question: "Can you fix other things in the same visit?",
        answer:
          "Yes. Add the sticking door, loose cabinet hinge or curtain rod to your list, and we'll quote everything together.",
      },
    ],
  },
  {
    slug: "tv-mounting",
    // Own URL for the "TV wall mounting Pittsburgh" search and the 2nd homepage card.
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "TV Wall Mounting & Shelf Installation Services",
    title: "TV Mounting & Wall Hanging",
    navLabel: "TV Mounting & Wall Hanging",
    navBlurb: "Stud-anchored mounts, hidden cables & shelves",
    icon: "mounting",
    image: "/images/work/tv-wall-mount.jpg",
    alt: "Flat-screen TV mounted flat on the wall above a media console: TV wall mounting in Pittsburgh, PA",
    description:
      "Fixed, tilting and full-motion TV mounts, stud-anchored and level, with clean cable concealment, shelves, mirrors, artwork and commercial display screens.",
    features: [
      "Fixed, tilting & full-motion TV mounts",
      "Stud-anchored and hung level",
      "Cable & wire concealment",
      "Soundbar & media console mounting",
      "Floating shelves, mirrors & artwork",
      "Commercial display screens",
    ],
    startingPrice: "From $89",
    galleryCategories: ["tv"],
    galleryHeading: "Recent TV Mounting Work",
    pricingHeading: "Clear starting prices",
    pricing: [
      { label: "TV mounting", price: "$89", note: "Stud-anchored, with cable concealment available" },
      { label: "Wall mounting: shelves, mirrors & artwork", price: "$89", note: "Level, anchored to studs or rated anchors" },
    ],
    badges: [
      { icon: "⚡", label: "Same-day & next-day slots" },
      { icon: "🧹", label: "Packaging cleaned up" },
    ],
    h1: "TV Wall Mounting in Pittsburgh, PA",
    metaTitle: "TV Wall Mounting Pittsburgh, PA | Fixium Craft",
    metaDescription:
      "TV wall mounting in Pittsburgh, PA: stud-anchored, level, with hidden cables and shelf installation. Flat-rate from $89. Free quote.",
    intro: [
      `Fixium Craft mounts TVs in ${business.address.city}, ${business.address.state} on fixed, tilting and full-motion brackets, anchored into studs and hung level the first time, with cables concealed for a clean finish.`,
      `We work across Pittsburgh and nearby suburbs. Every quote is flat-rate and upfront before we start.`,
    ],
    taskGroups: [
      {
        heading: "TV wall mounting",
        items: [
          "Fixed, tilting & full-motion TV mounts, stud-anchored",
          "TV mounting on drywall, with studs located and the bracket anchored",
          "Flat-screen TV wall mounting: fixed, tilting or full-motion brackets",
          "Cable & wire concealment behind the wall or in raceway",
          "Soundbar & media console mounting",
          "Commercial display screens for offices, lobbies & waiting rooms",
        ],
      },
      {
        heading: "Shelves & wall mounting",
        items: [
          "Floating shelves & bracket shelves",
          "Mirrors, artwork & wall decor",
          "Level, anchored to studs or rated anchors",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does TV wall mounting cost in Pittsburgh?",
        answer:
          "TV mounting starts at $89, flat-rate, stud-anchored and level, with cable concealment available. You get your exact quote by text before we start.",
      },
      {
        question: "How soon can you mount my TV?",
        answer:
          "Same-day and next-day slots are usually available across Pittsburgh and nearby neighborhoods. Text us your ZIP code and we'll confirm the soonest opening.",
      },
      {
        question: "Can you do TV mounting on drywall?",
        answer:
          "Yes, it's our everyday job. We locate the studs, anchor the bracket into them and hang the TV level.",
      },
      {
        question: "Can you do flat-screen TV wall mounting?",
        answer:
          "Yes. Send your TV size and a photo of the wall, and we'll confirm the mount type and cable route in your quote.",
      },
      {
        question: "Can you mount a TV on any wall?",
        answer:
          "Standard drywall and stud walls are our everyday job. If your wall is something different, mention it in your photo or text and we'll confirm the right hardware in your quote.",
      },
      {
        question: "Can you hide the TV cables?",
        answer:
          "Yes. We can conceal cables and wires behind the wall or in a raceway so the install looks clean. Tell us which option you prefer when you request your quote.",
      },
      {
        question: "Do I need to buy the TV mount myself?",
        answer:
          "If you already have a mount, we'll install it. If not, send your TV size and wall type with your quote request and we'll tell you which kind of mount to get.",
      },
      {
        question: "Do you also install shelves and soundbars?",
        answer:
          "Yes. We mount floating and bracket shelves, mirrors, artwork, soundbars and media consoles, with starting prices from $89.",
      },
    ],
  },
  {
    slug: "locksmith",
    providerType: "HomeAndConstructionBusiness",
    includedHeading: "Scheduled Locksmith & Smart Lock Installation",
    title: "Scheduled Locksmith & Smart Locks",
    navLabel: "Scheduled Locksmith & Smart Locks",
    navBlurb: "Smart locks, rekeying & deadbolts, by appointment",
    icon: "lock",
    image: "/images/projects/locksmith-door-hardware.jpg",
    alt: "Smart lock installed on a door: scheduled locksmith service in Pittsburgh, PA",
    description:
      "Lock repair and replacement, rekeying, scheduled door and car opening, smart locks, handlesets and deadbolts for homes and offices. By appointment only, flat-rate and upfront.",
    features: [
      "Smart locks: Schlage, Yale, Ring, Nest & more",
      "Lock repair & replacement for homes & offices",
      "Rekeying, handlesets & deadbolts",
      "Scheduled locked-out door opening (home, office & car)",
      "By appointment only",
    ],
    startingPrice: "From $79",
    // No job photos for this service yet: an empty list hides the gallery
    // block on this page (WorkGallery renders nothing when nothing matches).
    galleryCategories: ["locksmith"],
    brandsHeading: "Locks we install & service",
    brands: ["Schlage", "Yale", "Ring", "Google Nest", "Kwikset", "August", "Eufy"],
    pricingHeading: "Clear starting price",
    pricing: [
      { label: "Rekey, lock & deadbolt replacement", price: "$79", note: "Labor and install; bring your own hardware or ask us what to buy" },
      { label: "Smart lock installation & setup", price: "$79", note: "Installed, paired and tested with your app" },
      { label: "Handle sets, levers & strike plate fixes", price: "$79", note: "Door alignment and latch repair included in the visit" },
    ],
    badges: [
      { icon: "📅", label: "By appointment only" },
      { icon: "🕖", label: "Scheduled installs 7AM–11PM" },
    ],
    h1: "Scheduled Locksmith & Smart Lock Installation in Pittsburgh",
    metaTitle: "Lock Repair, Rekeying & Smart Locks Pittsburgh | Fixium Craft",
    metaDescription:
      "Scheduled locksmith in Pittsburgh, PA: lock repair, rekeying, home and car door opening, smart locks. By appointment, flat-rate from $79.",
    intro: [
      `Fixium Craft handles locks for homes and offices across ${business.address.city}, ${business.address.state}: lock repair and replacement, rekeying, smart lock installation, deadbolts and handlesets, plus scheduled door opening if you are locked out of your own home, office or car. Everything is by appointment only (we do not offer emergency or 24/7 service), so book ahead for an upfront flat-rate quote.`,
      `Bring your own Schlage, Google Nest, Ring, Yale, August, or Eufy smart lock (or a standard deadbolt or handle set) and we'll install and configure it. We work across Pittsburgh and nearby suburbs, with flat-rate pricing quoted upfront and no surprise fees.`,
    ],
    taskGroups: [
      {
        heading: "Lock repair, rekeying & replacement",
        items: [
          "Repair sticking, jammed or worn locks and deadbolts",
          "Rekey existing locks to a new key, common for new homeowners and new offices",
          "Replace worn, damaged, or outdated knobs and deadbolts",
          "Cylinder replacement and key matching",
        ],
      },
      {
        heading: "Locked out (scheduled visit)",
        items: [
          "Open a locked door to your home or office without damaging the lock where possible",
          "Open a locked car door with an air wedge and long-reach tool, without damaging paint or seals where possible",
          "We confirm you own or live at the property, or that the car is yours, before we open anything",
          "Booked ahead like all our work, 7 AM to 11 PM; not an emergency service",
        ],
      },
      {
        heading: "Smart locks",
        items: [
          "Install and set up Schlage, Google Nest, Ring, Yale, August & Eufy smart locks",
          "App pairing, Wi-Fi setup & access-code programming",
          "Swap an old deadbolt for a smart deadbolt",
        ],
      },
      {
        heading: "Door hardware",
        items: [
          "Deadbolt installation & upgrades",
          "Door handle, lever & handle-set replacement",
          "Door alignment, latch & strike plate adjustments for sticking doors",
        ],
      },
    ],
    faqs: [
      {
        question: "Is locksmith service by appointment only?",
        answer:
          "Yes. All locksmith work is scheduled ahead. Send us your details, we quote a flat rate upfront, and we book a time between 7 AM and 11 PM.",
      },
      {
        question: "Can you open a door I'm locked out of?",
        answer:
          "Yes, as a scheduled visit. We are not an emergency or 24/7 service, so book a time between 7 AM and 11 PM. We confirm you own or live at the property before opening a door, and the flat rate is quoted before we start.",
      },
      {
        question: "Can you open my car if I'm locked out?",
        answer:
          "Yes, as a scheduled visit with the same rules as a door: we confirm the car is yours before opening it, and quote a flat rate upfront. We are not an emergency service. If a child or pet is inside the car, call 911 right away.",
      },
      {
        question: "Do I need to buy the smart lock myself?",
        answer:
          "Yes. You supply the lock (Schlage, Google Nest, Ring, Yale, August, Eufy, or a standard deadbolt) and we install, configure, and test it. Not sure which to buy? Text us and we'll point you to a good fit for your door.",
      },
      {
        question: "Can you rekey my locks instead of replacing them?",
        answer:
          "In most cases yes. Rekeying makes your existing locks work with a new key, which is usually cheaper than replacing them. We'll tell you if a lock is too worn to rekey.",
      },
      {
        question: "Do you work on office and business doors?",
        answer:
          "Yes. We install smart locks, deadbolts and handlesets, and rekey locks, for offices as well as homes. Scheduled by appointment.",
      },
      {
        question: "Will I get surprise fees?",
        answer:
          "No. Every lock or hardware job is quoted flat-rate and upfront before we start, with no last-minute service call or damage fees added on site.",
      },
      {
        question: "Which Pittsburgh neighborhoods do you cover for locksmith service?",
        answer: `We come to your door across Pittsburgh and nearby, including ${neighborhoods.slice(0, 8).join(", ")} and more. Text us your ZIP code if you're not sure.`,
      },
    ],
  },
];

export const footer = {
  about: `${business.name} provides residential and commercial furniture assembly, TV mounting, and general handyman repairs across the Pittsburgh area.`,
  links: [
    { label: "Services", href: "#services" },
    { label: "Recent Projects", href: "#recent-work" },
    { label: "How It Works", href: "#process" },
    { label: "Google Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Get a Quote", href: "#quote" },
  ],
  // Rendered directly in LandingPage.jsx's Footer() as a small legal-links
  // row (routes to the standalone pages in app/privacy and app/terms).
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Accessibility", href: "/accessibility" },
  ],
  // Internal links to the 3 pillar pages (see `servicePillars` above and
  // app/services/[slug]/page.tsx) — rendered in LandingPage.jsx's Footer()
  // so they're discoverable from every page, not just the sitemap.
  servicePageLinks: [
    ...servicePillars.map((p) => ({
      label: `${p.navLabel} in Pittsburgh`,
      href: `/services/${p.slug}`,
    })),
    { label: "All Services in Pittsburgh", href: "/services" },
  ],
  // Knowledge base (content/guides/*.md, routes in app/guides).
  resourceLinks: [{ label: "Helpful Guides & Knowledge Base", href: "/guides" }],
  copyright: `© ${new Date().getFullYear()} ${business.name}. All rights reserved.`,
};

// Grouped default export for convenience (e.g. `import content from './contentData'`)
const contentData = {
  business,
  navSection,
  aboutSection,
  neighborhoods,
  serviceAreasSection,
  seo,
  localBusinessSchema,
  trustBadges,
  hero,
  painPoints,
  services,
  servicesSection,
  pricingTrustSection,
  discountOffer,
  discounts,
  discountMicrocopy,
  projectsGallery,
  process,
  formService,
  quoteForm,
  guarantees,
  guaranteesSection,
  qualityGuaranteeSection,
  googleReviews,
  testimonialsSection,
  faq,
  faqSection,
  servicePillars,
  footer,
};

export default contentData;
