import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import {
  formatETB,
  getAllVehicles,
  getFaqsByTags,
  getPublishedGuides,
  getSite,
  getVehicleBySlug,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildFaqSchema, buildVehicleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { ContactForm } from "@/components/ContactForm";
import { VehicleCard } from "@/components/VehicleCard";
import { AuthorBox } from "@/components/AuthorBox";
import Link from "next/link";

export function generateStaticParams() {
  return getAllVehicles().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) {
    return buildMetadata({
      title: "Vehicle Not Found",
      description: "Vehicle not found at Moges Motors.",
      path: `/cars/${slug}/`,
      noindex: true,
    });
  }

  const fullName = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
  const candidateTitle = `${fullName} | Moges Motors`;
  const absoluteTitle =
    candidateTitle.length <= 60
      ? candidateTitle
      : `${vehicle.year} ${vehicle.model} | Moges Motors`.length <= 60
        ? `${vehicle.year} ${vehicle.model} | Moges Motors`
        : `${vehicle.year} ${vehicle.model}`.slice(0, 60);

  const specSnippet = vehicle.rangeKm
    ? `${vehicle.rangeKm.toLocaleString("en-US")} km range`
    : vehicle.power
      ? vehicle.power
      : vehicle.engine ?? vehicle.fuelType;

  const baseDesc = `Brand-new ${fullName} (${vehicle.fuelType}, ${specSnippet}) at Moges Motors in Bole, Atlas, Addis Ababa. Contact us for full specs and availability.`;
  const description =
    baseDesc.length <= 160
      ? baseDesc
      : `New ${fullName} (${specSnippet}) at Moges Motors in Bole, Atlas, Addis Ababa. Contact us for specs and availability.`.slice(
          0,
          160
        );

  return buildMetadata({
    title: fullName,
    absoluteTitle,
    description,
    path: `/cars/${vehicle.slug}/`,
    image: vehicle.images[0],
  });
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const site = getSite();
  const title = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
  const faqs = getFaqsByTags(vehicle.faqTags, true).slice(0, 4);
  const similarVehicles = getAllVehicles()
    .filter((v) => v.slug !== vehicle.slug && v.status === "available")
    .slice(0, 3);
  const relatedGuidePublished = getPublishedGuides().some(
    (g) => g.slug === vehicle.guideSlug
  );

  const specRows: Array<{ label: string; value: string }> = [
    { label: "Condition", value: "Brand New" },
    ...(vehicle.trim ? [{ label: "Trim / Edition", value: vehicle.trim }] : []),
    ...(vehicle.bodyType ? [{ label: "Body Type", value: vehicle.bodyType }] : []),
    {
      label: "Powertrain",
      value:
        vehicle.fuelType === "electric"
          ? "Electric (BEV)"
          : vehicle.fuelType === "hybrid"
            ? "Hybrid / EREV"
            : "Petrol",
    },
    ...(vehicle.engine ? [{ label: "Engine / Motor", value: vehicle.engine }] : []),
    ...(vehicle.power ? [{ label: "Power", value: vehicle.power }] : []),
    ...(vehicle.torque ? [{ label: "Torque", value: vehicle.torque }] : []),
    ...(vehicle.driveType ? [{ label: "Drive Type", value: vehicle.driveType }] : []),
    ...(vehicle.transmission ? [{ label: "Transmission", value: vehicle.transmission }] : []),
    ...(vehicle.seats ? [{ label: "Seats", value: `${vehicle.seats} Seats` }] : []),
    ...(vehicle.electricRangeKm && vehicle.electricRangeKm !== vehicle.rangeKm
      ? [{ label: "Electric Range", value: `${vehicle.electricRangeKm} km` }]
      : []),
    {
      label: vehicle.fuelType === "hybrid" && vehicle.rangeKm ? "Combined Range" : "Listed Range",
      value: vehicle.rangeKm
        ? `${vehicle.rangeKm.toLocaleString("en-US")} km${vehicle.rangeTestCycle ? ` (${vehicle.rangeTestCycle})` : ""}`
        : "Contact us for details",
    },
    ...(vehicle.batteryKwh ? [{ label: "Battery Capacity", value: `${vehicle.batteryKwh} kWh` }] : []),
    ...(vehicle.topSpeed ? [{ label: "Top Speed", value: vehicle.topSpeed }] : []),
    ...(vehicle.acceleration ? [{ label: "0–100 km/h", value: vehicle.acceleration }] : []),
    ...(vehicle.fuelEconomy ? [{ label: "Fuel Economy", value: vehicle.fuelEconomy }] : []),
    ...(vehicle.dcFastChargeKw ? [{ label: "DC Fast Charging", value: `${vehicle.dcFastChargeKw} kW` }] : []),
    ...(vehicle.acChargeKw ? [{ label: "AC Charging", value: `${vehicle.acChargeKw} kW` }] : []),
    ...(vehicle.highlights && vehicle.highlights.length > 0
      ? [{ label: "Key Features", value: vehicle.highlights.join(" • ") }]
      : []),
    ...(vehicle.warrantyVehicle ? [{ label: "Vehicle Warranty", value: vehicle.warrantyVehicle }] : []),
    ...(vehicle.warrantyBattery ? [{ label: "Battery Warranty", value: vehicle.warrantyBattery }] : []),
    ...(vehicle.afterSales ? [{ label: "After-Sales Support", value: vehicle.afterSales }] : []),
    ...(vehicle.deliveryCondition ? [{ label: "Delivery Condition", value: vehicle.deliveryCondition }] : []),
    ...(vehicle.color ? [{ label: "Color", value: vehicle.color }] : []),
  ];

  const schemas: Array<Record<string, unknown>> = [buildVehicleSchema(vehicle)];
  if (faqs.length > 0) {
    schemas.push(buildFaqSchema(faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <main className="container py-14 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Cars", path: "/cars/" },
            { name: title, path: `/cars/${vehicle.slug}/` },
          ]}
        />

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="p-6 flex items-center justify-center min-h-[320px]">
            {vehicle.images[0] ? (
              <Image
                src={vehicle.images[0]}
                alt={`${title} front view — ${site.name} Addis Ababa`}
                width={640}
                height={400}
                priority
                className="w-full max-h-80 object-contain drop-shadow-2xl"
              />
            ) : null}
          </div>

          <div className="space-y-6">
            <div>
              <span className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Brand New • {vehicle.status === "available" ? "Available" : vehicle.status}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
                {title} (New)
              </h1>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              The {title} is a brand-new {vehicle.fuelType} vehicle available through {site.name} in{" "}
              {site.address.area}, {site.address.city}. It features {vehicle.seats ?? 5} seats and{" "}
              {vehicle.transmission ?? "Automatic"} transmission
              {vehicle.rangeKm ? ` with a listed range of ${vehicle.rangeKm} km` : ""}.
            </p>

            <div className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-xl p-5">
              <div className="text-xs text-gray-600 uppercase tracking-wider">Listed Price</div>
              <div className="text-3xl font-extrabold text-secondary dark:text-primary mt-1">
                {formatETB(vehicle.priceETB)}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {vehicle.priceConfirmedOn
                  ? `Price last confirmed: ${vehicle.priceConfirmedOn}`
                  : "Contact us to confirm current price and availability."}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {site.phones.map((phone) => (
                <TrackedLink
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  eventName="click_call"
                  eventParams={{ location: "vehicle_detail", vehicle_slug: vehicle.slug }}
                  className="bg-primary hover:bg-primary-dark text-black font-bold px-5 py-3 rounded-full text-sm transition-colors"
                >
                  Call {phone.display}
                </TrackedLink>
              ))}
              {site.social.telegram ? (
                <TrackedLink
                  href={site.social.telegram}
                  target="_blank"
                  eventName="click_telegram"
                  eventParams={{ location: "vehicle_detail", vehicle_slug: vehicle.slug }}
                  className="border border-gray-300 dark:border-dark-border hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold px-5 py-3 rounded-full text-sm transition-colors"
                >
                  Message on Telegram
                </TrackedLink>
              ) : null}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold font-[family-name:var(--font-display)]">
            Vehicle Specifications
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-surface-border dark:border-dark-border">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                {specRows.map((row) => (
                  <tr key={row.label} className="bg-white dark:bg-dark-card">
                    <th className="py-3.5 px-5 font-semibold text-gray-600 dark:text-gray-400 w-1/3">
                      {row.label}
                    </th>
                    <td className="py-3.5 px-5 font-medium">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {vehicle.expertNote ? (
          <section className="bg-primary/10 border border-primary/30 rounded-2xl p-6 space-y-2">
            <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">
              Advisor Note
            </h2>
            <p className="text-sm leading-relaxed">{vehicle.expertNote}</p>
            <AuthorBox label="Note by" />
          </section>
        ) : null}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {faqs.length > 0 ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold font-[family-name:var(--font-display)]">
                Common Buyer Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.id}
                    className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-xl p-4"
                  >
                    <summary className="font-semibold cursor-pointer text-sm">
                      {faq.question}
                    </summary>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href={relatedGuidePublished ? `/ev/${vehicle.guideSlug}/` : "/ev/"}
                  className="text-sm text-secondary dark:text-primary font-semibold hover:underline"
                >
                  {relatedGuidePublished
                    ? "Read our related EV guide in Ethiopia →"
                    : "Explore Ethiopian EV guides →"}
                </Link>
              </div>
            </div>
          ) : null}

          <div className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-8">
            <h2 className="text-2xl font-extrabold mb-4 font-[family-name:var(--font-display)]">
              Inquire About This {vehicle.model}
            </h2>
            <ContactForm vehicleSlug={vehicle.slug} vehicleLabel={title} />
          </div>
        </section>

        {similarVehicles.length > 0 ? (
          <section className="space-y-6 pt-4 border-t border-surface-border dark:border-dark-border">
            <h2 className="text-2xl md:text-3xl font-extrabold font-[family-name:var(--font-display)]">
              Similar Vehicles Available
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarVehicles.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
