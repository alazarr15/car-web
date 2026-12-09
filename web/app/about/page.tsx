import Link from "next/link";
import { FaBuilding, FaLocationDot, FaPhone } from "react-icons/fa6";
import { MdElectricBolt } from "react-icons/md";
import { getAllBrands, getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildOrganizationSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { AnimatedStat } from "@/components/AnimatedStat";

export const metadata = buildMetadata({
  title: "About Moges Motors",
  absoluteTitle: "About Moges Motors | EV Dealer in Bole, Addis Ababa",
  description:
    "About Moges Motors — EV specialist dealer and expert car advisor in Bole, Atlas, Addis Ababa. View our showroom details and vehicle lineup.",
  path: "/about/",
});

export default function AboutPage() {
  const site = getSite();
  const brands = getAllBrands();

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${site.name}`,
      url: `${site.domain}/about/`,
    },
    buildOrganizationSchema(),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <main className="container py-14 space-y-14">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about/" }]} />

        <section className="max-w-3xl space-y-4">
          <span className="inline-block bg-primary text-black text-xs font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full">
            Company Overview
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            About {site.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base sm:text-lg">
            {site.positioning}
          </p>
          {site.story ? (
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{site.story}</p>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/cars/"
              className="bg-primary hover:bg-primary-dark text-black font-bold px-6 py-3 rounded-full text-sm transition-colors"
            >
              Browse Cars
            </Link>
            {site.servicesVerified ? (
              <Link
                href="/consultancy/"
                className="border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                Car Consultancy
              </Link>
            ) : null}
            {site.expert.name ? (
              <Link
                href="/about/moges/"
                className="border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                Meet {site.expert.name}
              </Link>
            ) : null}
            <Link
              href="/ev/"
              className="border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold px-6 py-3 rounded-full text-sm transition-colors"
            >
              EV Guides
            </Link>
          </div>
        </section>

        {/* Verified Stats */}
        {site.stats.verified ? (
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {site.stats.items.map((stat) => (
              <div
                key={stat.key}
                className="relative overflow-hidden bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-primary" aria-hidden="true" />
                <div className="text-4xl font-extrabold text-black dark:text-primary font-[family-name:var(--font-display)]">
                  <AnimatedStat value={stat.value} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </section>
        ) : null}

        {/* At a Glance Bento Grid */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                Verified Facts
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-[family-name:var(--font-display)]">
                {site.name} at a Glance
              </h2>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm hover:border-secondary dark:hover:border-primary transition-colors flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary text-black flex items-center justify-center text-lg shrink-0">
                <FaBuilding />
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  Business Name
                </dt>
                <dd className="text-lg font-bold mt-1">{site.name}</dd>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  New EV &amp; Hybrid Dealer
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm hover:border-secondary dark:hover:border-primary transition-colors flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 dark:bg-primary/15 text-secondary dark:text-primary flex items-center justify-center text-lg shrink-0">
                <FaLocationDot />
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  Showroom Location
                </dt>
                <dd className="text-lg font-bold mt-1">
                  {site.address.area}, {site.address.city}
                </dd>
                <a
                  href={`https://maps.google.com/?q=${site.geo.lat},${site.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-semibold text-secondary dark:text-primary hover:underline mt-1"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm hover:border-secondary dark:hover:border-primary transition-colors flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 dark:bg-primary/15 text-secondary dark:text-primary flex items-center justify-center text-xl shrink-0">
                <MdElectricBolt />
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  Brands Listed
                </dt>
                <dd className="text-base font-bold mt-1 leading-snug">
                  {brands.map((b) => b.brand).join(", ")}
                </dd>
                <Link
                  href="/cars/"
                  className="inline-block text-xs font-semibold text-secondary dark:text-primary hover:underline mt-1"
                >
                  View all vehicles →
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm hover:border-secondary dark:hover:border-primary transition-colors flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary text-black flex items-center justify-center text-base shrink-0">
                <FaPhone />
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  Direct Lines
                </dt>
                <dd className="mt-1.5 flex flex-col gap-1.5">
                  {site.phones.map((p) => (
                    <TrackedLink
                      key={p.e164}
                      href={`tel:${p.e164}`}
                      eventName="click_call"
                      eventParams={{ location: "about_page", phone: p.e164 }}
                      className="text-sm font-bold text-secondary dark:text-primary hover:underline"
                    >
                      {p.display}
                    </TrackedLink>
                  ))}
                </dd>
              </div>
            </div>
          </dl>
        </section>
      </main>
    </>
  );
}
