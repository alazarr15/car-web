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
  const evsInStock = getAllVehicles().filter((v) => v.fuelType === "electric").slice(0, 3);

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
      <main className="container py-14 space-y-12">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "EV Hub", path: "/ev/" }]} />

        <section className="max-w-3xl space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            Electric cars in Ethiopia
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {site.positioning}
          </p>
          {!isEvHubPublished() ? <VerifyPlaceholder topic="ev-guides-published" /> : null}
        </section>

        {publishedGuides.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publishedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/ev/${guide.slug}/`}
                className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border hover:border-primary rounded-2xl p-6 transition-colors space-y-2"
              >
                <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">
                  {guide.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {guide.summary}
                </p>
                <span className="inline-block text-secondary dark:text-primary text-sm font-semibold pt-1">
                  Read guide →
                </span>
              </Link>
            ))}
          </section>
        ) : null}

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl md:text-3xl font-extrabold font-[family-name:var(--font-display)]">
              EVs Currently Listed
            </h2>
            <Link href="/cars/" className="text-secondary dark:text-primary text-sm font-semibold hover:underline">
              View all cars →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {evsInStock.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
