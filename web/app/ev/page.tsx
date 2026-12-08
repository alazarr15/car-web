import Link from "next/link";
import {
  getAllVehicles,
  getPublishedGuides,
  getSite,
  isEvHubPublished,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleCard } from "@/components/VehicleCard";
import { VerifyPlaceholder } from "@/components/VerifyPlaceholder";

export const metadata = buildMetadata({
  title: "Electric Cars in Ethiopia — Guides & Advice",
  description:
    "Electric cars in Ethiopia — EV guides and new electric vehicle listings from Moges Motors in Addis Ababa.",
  path: "/ev/",
  noindex: !isEvHubPublished(),
});

export default function EvHubPage() {
  const site = getSite();
  const publishedGuides = getPublishedGuides();
  const evsInStock = getAllVehicles()
    .filter((v) => v.fuelType === "electric" && v.status === "available")
    .slice(0, 3);

  const schema =
    isEvHubPublished()
      ? {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Electric Cars in Ethiopia",
          url: `${site.domain}/ev/`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: publishedGuides.map((g, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${site.domain}/ev/${g.slug}/`,
              name: g.title,
            })),
          },
        }
      : null;

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <main className="container py-10 md:py-14 space-y-14">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "EV Hub", path: "/ev/" }]} />

        <header className="rounded-3xl border border-surface-border dark:border-dark-border bg-surface dark:bg-dark-card px-6 py-10 sm:px-10 sm:py-14">
          <div className="max-w-3xl space-y-5">
            <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
              EV Knowledge · Ethiopia
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight font-[family-name:var(--font-display)]">
              Electric car guides for Ethiopia
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
              {site.positioning} Explore practical guidance on EV range, charging, and ownership,
              alongside electric vehicles listed by Moges Motors.
            </p>
            {!isEvHubPublished() ? <VerifyPlaceholder topic="ev-guides-published" /> : null}
            <div className="flex flex-wrap gap-3 pt-1">
              {publishedGuides.length > 0 ? (
                <Link
                  href="#guides"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  Explore guides
                  <span aria-hidden="true">↓</span>
                </Link>
              ) : null}
              <Link
                href="/cars/"
                className="inline-flex items-center rounded-full border border-surface-border dark:border-dark-border px-6 py-3 text-sm font-semibold transition-colors hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                View all vehicles
              </Link>
            </div>
          </div>
        </header>

        {publishedGuides.length > 0 ? (
          <section id="guides" className="scroll-mt-24 space-y-7">
            <header className="max-w-2xl space-y-2">
              <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                Guides &amp; advice
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                Explore EV guides
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Straightforward information to help you understand electric driving in Ethiopia.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {publishedGuides.map((guide) => (
                <article key={guide.slug}>
                  <Link
                    href={`/ev/${guide.slug}/`}
                    className="group flex h-full flex-col rounded-2xl border border-surface-border dark:border-dark-border bg-white dark:bg-dark-card p-6 sm:p-7 transition-all hover:-translate-y-0.5 hover:border-secondary dark:hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-gray-500 dark:text-gray-400">
                        EV guide
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border dark:border-dark-border text-secondary dark:text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-black"
                      >
                        ↗
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl sm:text-2xl font-bold leading-snug font-[family-name:var(--font-display)]">
                      {guide.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {guide.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-primary">
                      Read guide
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {evsInStock.length > 0 ? (
          <section className="space-y-7 border-t border-surface-border dark:border-dark-border pt-10">
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                  Find a vehicle
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                  Electric cars currently listed
                </h2>
              </div>
              <Link
                href="/cars/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                View all cars
                <span aria-hidden="true">→</span>
              </Link>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {evsInStock.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
