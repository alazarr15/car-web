import Link from "next/link";
import { getSite, getVehiclesByFuel } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleCard } from "@/components/VehicleCard";

export const metadata = buildMetadata({
  title: "Hybrid Vehicles for Sale in Addis Ababa",
  description:
    "Explore brand-new hybrid vehicles available at Moges Motors in Bole, Atlas, Addis Ababa. Compare specs and consult with our advisors.",
  path: "/cars/hybrid/",
});

export default function HybridCarsPage() {
  const site = getSite();
  const vehicles = getVehiclesByFuel("hybrid");

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Hybrid Vehicles for Sale in Addis Ababa",
    url: `${site.domain}/cars/hybrid/`,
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
            { name: "Hybrid", path: "/cars/hybrid/" },
          ]}
        />

        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            Hybrid Vehicles for Sale in Addis Ababa
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Hybrid vehicles pair electric drive with a fuel engine for drivers who want flexibility
            on long inter-city routes. Compare hybrid vs. full EV ownership in our{" "}
            <Link href="/ev/ev-vs-hybrid-vs-petrol/" className="text-primary hover:underline">
              EV vs Hybrid vs Petrol guide
            </Link>{" "}
            or{" "}
            <Link href="/cars/" className="text-primary hover:underline">
              return to all cars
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
