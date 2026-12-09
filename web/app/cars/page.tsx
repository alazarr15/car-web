import Link from "next/link";
import { getAllVehicles, getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleFilterGrid } from "@/components/VehicleFilterGrid";

export const metadata = buildMetadata({
  title: "New Electric Cars for Sale in Addis Ababa",
  absoluteTitle: "New Electric Cars for Sale in Addis Ababa | Moges Motors",
  description:
    "Browse brand-new electric and hybrid vehicles at Moges Motors in Bole, Atlas, Addis Ababa. View listed ETB pricing and specifications.",
  path: "/cars/",
});

export default function CarsPage() {
  const site = getSite();
  const vehicles = getAllVehicles();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "New Electric Cars for Sale in Addis Ababa",
    url: `${site.domain}/cars/`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: vehicles.map((v, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${site.domain}/cars/${v.slug}/`,
        name: `${v.year} ${v.brand} ${v.model}`,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <main className="container py-14 space-y-8">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Cars", path: "/cars/" }]} />

        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            New Electric Cars for Sale in Addis Ababa
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Moges Motors lists brand-new electric, hybrid, and passenger vehicles at our{" "}
            {site.address.area} showroom in {site.address.city}. Select any vehicle below to view
            full specifications, or{" "}
            <Link href="/contact/" className="text-secondary dark:text-primary hover:underline">
              contact us directly
            </Link>
            {site.servicesVerified ? (
              <>
                , explore our{" "}
                <Link href="/consultancy/" className="text-secondary dark:text-primary hover:underline">
                  car buying consultancy
                </Link>
              </>
            ) : null}
            , or read our{" "}
            <Link href="/ev/" className="text-secondary dark:text-primary hover:underline">
              EV guides for Ethiopia
            </Link>
            .
          </p>
        </div>

        <VehicleFilterGrid vehicles={vehicles} />
      </main>
    </>
  );
}
