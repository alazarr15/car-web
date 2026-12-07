import Link from "next/link";
import { getSite, getVehiclesByFuel } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleCard } from "@/components/VehicleCard";

export const metadata = buildMetadata({
  title: "Electric Vehicles for Sale in Addis Ababa",
  description:
    "Explore brand-new battery electric vehicles (EVs) at Moges Motors in Bole, Atlas, Addis Ababa, including BYD, Volkswagen ID series, and Toyota bZ4X.",
  path: "/cars/electric/",
});

export default function ElectricCarsPage() {
  const site = getSite();
  const vehicles = getVehiclesByFuel("electric");

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Electric Vehicles for Sale in Addis Ababa",
    url: `${site.domain}/cars/electric/`,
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
      <JsonLd data={schema} />
      <main className="container py-14 space-y-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Cars", path: "/cars/" },
            { name: "Electric", path: "/cars/electric/" },
          ]}
        />

        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            Electric Vehicles for Sale in Addis Ababa
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Explore our brand-new all-electric vehicles available in {site.address.area},{" "}
            {site.address.city}. Each model offers zero tailpipe emissions and automatic
            transmission. Not sure how brochure range translates to Addis Ababa driving? Read our{" "}
            <Link href="/ev/real-world-range-addis/" className="text-primary hover:underline">
              Real-World EV Range Guide
            </Link>{" "}
            or{" "}
            <Link href="/cars/" className="text-primary hover:underline">
              view all vehicles
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v) => (
            <VehicleCard key={v.slug} vehicle={v} />
          ))}
        </div>
      </main>
    </>
  );
}
