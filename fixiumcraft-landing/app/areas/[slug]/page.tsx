import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { business, seo, servicePillars } from "@/components/contentData";
import { socialMetadata } from "@/lib/seo";
import { AREAS } from "@/components/areasData";
import { SiteHeader, SiteFooterMini } from "@/components/SiteChrome";
import { StickyMobileBar } from "@/components/SiteNav";

// app/areas/[slug]/page.tsx — data lives in components/areasData.ts (ready:false => noindex).
export const dynamicParams = false;
export const generateStaticParams = () => AREAS.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return {};
  const title = a.metaTitle ?? `Handyman, Furniture Assembly & Locksmith in ${a.name}, Pittsburgh | Fixium Craft`;
  const description =
    a.description ??
    `Flat-rate handyman (from $49), furniture assembly (from $59) and scheduled locksmith (from $79) in ${a.name}, Pittsburgh.`;
  return { title, description, alternates: { canonical: `/areas/${a.slug}` }, robots: a.ready ? undefined : { index: false, follow: true }, ...socialMetadata({ title, description, path: `/areas/${a.slug}` }) };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) notFound();

  // Pages with full content (sections) get the long layout; others keep the short fallback.
  if (!a.sections) {
    return (
      <main id="main-content" className="min-h-screen bg-slate-50 pb-16 lg:pb-0">
        <SiteHeader />
        <div className="mx-auto max-w-4xl px-4 py-12">
          <h1 className="text-3xl font-extrabold text-slate-900">Home Services in {a.name}, Pittsburgh</h1>
          <ul className="mt-6 space-y-2 text-slate-700">{a.localFacts.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {servicePillars.map((p) => (
              <Link key={p.slug} href={`/services/${p.slug}`} className="surface-card surface-card-hover p-4 font-semibold text-slate-900">
                {p.navLabel} <span className="text-slate-600">· {p.startingPrice}</span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-600">Call {business.phoneDisplay}</p>
        </div>
        <SiteFooterMini />
      </main>
    );
  }

  const base = seo.canonicalUrl.replace(/\/$/, "");
  const pillar = servicePillars.find((p) => p.slug === a.service);
  const url = `${base}/areas/${a.slug}`;
  const nearby = AREAS.filter((item) => item.ready && item.service === a.service && item.slug !== a.slug);
  const assembly = a.service === "furniture-assembly";
  const photo = a.slug === "greenfield-furniture-assembly" ? { src: "/images/work/furniture-patio-set.jpg", alt: "Assembled outdoor patio furniture set", label: "Outdoor patio set assembly" } : a.slug === "point-breeze-furniture-assembly" || a.slug === "squirrel-hill-furniture-assembly" ? { src: "/images/work/furniture-dresser.jpg", alt: "Assembled six-drawer dresser", label: "Six-drawer dresser assembly" } : { src: "/images/work/furniture-desk.jpg", alt: "Assembled desk with drawers and shelves", label: "Desk and storage assembly" };
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: a.h1 ?? `Home services in ${a.name}, Pittsburgh`,
      serviceType: pillar?.title ?? "Furniture assembly",
      provider: { "@id": `${base}/#business` },
      areaServed: { "@type": "Place", name: `${a.name}, Pittsburgh, PA` },
      url,
      ...(assembly ? { image: `${base}${photo.src}`, offers: { "@type": "Offer", priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: 59, priceCurrency: "USD" }, url } } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services` },
        ...(pillar ? [{ "@type": "ListItem", position: 3, name: pillar.title, item: `${base}/services/${pillar.slug}` }] : []),
        { "@type": "ListItem", position: pillar ? 4 : 3, name: a.h1 ?? a.name, item: url },
      ],
    },
  ];
  if (a.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-slate-50 pb-16 lg:pb-0">
      {jsonLd.map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
        />
      ))}
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-slate-600">
          <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/services" className="hover:underline">Services</Link><span aria-hidden="true">/</span>
          {pillar && <><Link href={`/services/${pillar.slug}`} className="hover:underline">{pillar.navLabel}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{a.name}</span>
        </nav>
        <header className={assembly ? "grid items-center gap-7 md:grid-cols-2" : ""}>
          <div>
            <h1 className="text-balance text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{a.h1 ?? `Home Services in ${a.name}, Pittsburgh`}</h1>
            {a.intro ? <p className="mt-4 text-lg leading-relaxed text-slate-700">{a.intro}</p> : null}
            {assembly && <p className="mt-4 font-bold text-blue-800">Furniture assembly from $59 · Flat-rate quote before work</p>}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/#quote" className="rounded-lg bg-cta px-5 py-3.5 text-center font-semibold text-slate-950 hover:bg-cta-hover">Request a Quote</Link>
              <a href={business.smsHref} className="rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-center font-semibold text-slate-800 hover:bg-slate-100">Text Photos</a>
            </div>
            <p className="mt-4 text-sm text-slate-600">Call <a href={business.phoneHref} className="font-semibold text-blue-800 underline">{business.phoneDisplay}</a> to confirm availability.</p>
          </div>
          {assembly && (
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="px-4 py-3 text-sm text-slate-600">Example of our work: {photo.label}. <Link href="/services/furniture-assembly#gallery" className="font-semibold text-blue-800 underline">More projects</Link></figcaption>
            </figure>
          )}
        </header>
        <div className="mx-auto max-w-3xl">

        {a.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-balance text-2xl font-bold text-slate-900">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-3 text-slate-700">{p}</p>
            ))}
            {s.bullets?.length ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            ) : null}
          </section>
        ))}

        {a.faqs?.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <dl className="mt-4 space-y-5">
              {a.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-semibold text-slate-900">{f.question}</dt>
                  <dd className="mt-1 text-slate-700">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {assembly && (
          <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold text-slate-900">IKEA and other furniture brands</h2>
            <p className="mt-2 text-slate-700">Have a PAX wardrobe or an IKEA order? See our <Link href="/services/ikea-assembly" className="font-semibold text-blue-800 underline">IKEA furniture assembly service</Link> for model-specific preparation and pricing details.</p>
          </section>
        )}
        {assembly && nearby.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">Furniture assembly in nearby Pittsburgh neighborhoods</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {nearby.map((area) => <li key={area.slug}><Link href={`/areas/${area.slug}`} className="block rounded-lg border border-slate-200 bg-white p-3 font-semibold text-blue-800 hover:underline">Furniture assembly in {area.name}</Link></li>)}
            </ul>
          </section>
        )}
        <section className="mt-12 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold">Book {pillar ? pillar.navLabel.toLowerCase() : "a visit"} in {a.name}</h2>
          <p className="mt-3 text-slate-200">
            {pillar ? (
              <>
                See the full <Link href={`/services/${pillar.slug}`} className="font-semibold underline underline-offset-2">{pillar.navLabel.toLowerCase()} service</Link> for prices and details, or{" "}
              </>
            ) : null}
            <Link href="/#quote" className="font-semibold underline underline-offset-2">request a quote</Link> with a photo of what you need. We confirm the price and the time before we come.
          </p>
          {a.guide ? (
            <p className="mt-3 text-sm text-slate-300">
              Related guide: <Link href={`/guides/${a.guide.slug}`} className="underline underline-offset-2">{a.guide.label}</Link>
            </p>
          ) : null}
          <p className="mt-5 font-semibold">
            <a href={business.phoneHref} className="underline underline-offset-2">{business.phoneDisplay}</a>
            <span className="font-normal text-slate-300"> · {business.hours}, by appointment</span>
          </p>
        </section>
        </div>
      </div>
      <SiteFooterMini />
      <StickyMobileBar />
    </main>
  );
}
