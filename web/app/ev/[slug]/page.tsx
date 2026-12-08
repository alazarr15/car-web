import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  formatETB,
  getAllVehicles,
  getFaqsByTags,
  getSite,
  GUIDES_META,
  GUIDE_SLUGS,
  isEvHubPublished,
  type GuideStatus,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildArticleSchema, buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuthorBox } from "@/components/AuthorBox";
import { VerifyPlaceholder } from "@/components/VerifyPlaceholder";

interface GuideSection {
  heading: string;
  paragraphs: string[];
}

interface GuideTable {
  heading: string;
  headers: string[];
  rows: string[][];
}

interface GuideContent {
  slug: string;
  status: GuideStatus;
  title: string;
  description: string;
  answerFirst?: string;
  datePublished: string;
  dateModified: string;
  sections?: GuideSection[];
  customTable?: GuideTable;
  sources?: Array<{ label: string; url?: string }>;
  verifyTopics: string[];
  faqTags: string[];
  recommendedSlugs: string[];
}

const GUIDES_DATA: Record<string, GuideContent> = {
  "real-world-range-addis": {
    slug: "real-world-range-addis",
    status: "published",
    title: "What Is the Real-World Range of EVs in Addis Ababa?",
    description:
      "Compare official WLTP, NEDC, and CLTC EV ranges with 10–20% practical Addis Ababa estimates, local driver feedback, and regenerative braking findings.",
    answerFirst:
      "For preliminary planning in Addis Ababa, expect roughly a 10–20% reduction from manufacturer-advertised range figures (WLTP, NEDC, or CLTC) in typical mixed driving. Smooth driving and regenerative braking also play a major role—an Addis Ababa EV driving-cycle study (MDPI) found up to 10.8% range extension potential from improved regenerative-braking behaviour.",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    sections: [
      {
        heading: "1. Official Stated Driving Ranges & Test Cycles",
        paragraphs: [
          "Manufacturer-advertised ranges vary by test cycle and variant: Volkswagen ID.4 is rated up to 531 km (WLTP, 77 kWh Pro Performance), Volkswagen ID.6 is listed at 436–588 km (NEDC, China-market specifications), BYD Song Plus EV up to 605 km (CLTC, variant-dependent), BYD Seagull at 305 km / 405 km (CLTC, Active / Fly), and Toyota bZ4X up to 516 km (WLTP, older European specification).",
          "These are manufacturer-advertised figures rather than independently measured Addis Ababa ranges; exact figures depend on model year, battery, and trim.",
        ],
      },
      {
        heading: "2. Actual Addis Ababa Driver Feedback",
        paragraphs: [
          "Publicly shared local owner feedback in Addis Ababa highlights real-world considerations: one Addis-based BYD owner reported driving approximately 300 km on a full charge before recharging (exact model unspecified), while a 2025 BYD Seagull owner reported good city performance and comfortable driving on Addis roads without sharing a measured km figure.",
          "Some local VW ID.4 owners have also noted concerns around charging availability and range planning. Because measured full-charge-to-low-battery logs for specific trims in Addis are still limited, treat the estimates below as preliminary planning guidance rather than guaranteed figures.",
        ],
      },
      {
        heading: "3. What Affects Range in Addis Ababa?",
        paragraphs: [
          "An Addis Ababa-specific EV driving-cycle study published via MDPI found that driving behaviour significantly affects energy consumption: aggressive acceleration increases energy use, while smooth driving and regenerative braking can extend range by up to 10.8%.",
        ],
      },
    ],
    customTable: {
      heading: "Estimated Practical Range for Addis Ababa (10–20% Planning Reduction)",
      headers: ["Model", "Advertised Range", "Estimated Practical Range"],
      rows: [
        ["VW ID.4 (531 km WLTP)", "531 km", "425–478 km"],
        ["VW ID.6 (436–588 km NEDC)", "436–588 km", "Not reliably comparable"],
        ["BYD Song Plus EV (605 km CLTC)", "605 km", "484–545 km"],
        ["BYD Seagull Active (305 km CLTC)", "305 km", "244–275 km"],
        ["BYD Seagull Fly (405 km CLTC)", "405 km", "324–365 km"],
        ["Toyota bZ4X (516 km WLTP)", "516 km", "413–464 km"],
      ],
    },
    sources: [
      { label: "Volkswagen Official Specifications", url: "https://www.volkswagen.com/" },
      { label: "BYD Ethiopia — BYD Seagull Specifications", url: "https://www.byd.com.et/vehicles/byd/seagull/" },
      { label: "Toyota Europe Official Specifications", url: "https://www.toyota.eu/" },
      { label: "Addis Ababa EV Driving-Cycle Study (MDPI) & local owner reports (Reddit, ethiopanorama.com, ethiopiaev.com)" },
    ],
    verifyTopics: [],
    faqTags: ["ev"],
    recommendedSlugs: [
      "2025-byd-song-plus",
      "2025-byd-seagull",
      "2023-volkswagen-id4-crozz-pro",
    ],
  },
  "buying-guide-ethiopia": {
    slug: "buying-guide-ethiopia",
    status: "draft",
    title: "How to Buy an Electric Car in Ethiopia",
    description:
      "Overview of brand-new electric vehicles available at Moges Motors in Addis Ababa.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    verifyTopics: ["ethiopia-ev-buying-steps", "ethiopia-ev-duty-tax", "warranty-delivery-terms"],
    faqTags: ["buying", "ev"],
    recommendedSlugs: [
      "2024-toyota-bz4x",
      "2023-volkswagen-id6-crozz-pro",
      "2025-byd-seagull",
    ],
  },
  "charging-addis": {
    slug: "charging-addis",
    status: "published",
    title: "How to Charge an EV in Addis Ababa",
    description:
      "Practical EV charging guide for Addis Ababa: Mode 3 home wallbox vs. portable chargers, GB/T vs. CCS2 connector differences, and verified public stations.",
    answerFirst:
      "For regular home charging in Addis Ababa, a dedicated Mode 3 AC wallbox installed by a qualified electrician is preferable to ordinary outlets, while verified public networks—including CORE (Kazanchis), Ethio telecom (teleEV), and Eazy Power—offer AC and DC top-ups. Always verify whether your imported vehicle uses GB/T or Type 2/CCS2 before purchasing a charger or adapter.",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    sections: [
      {
        heading: "1. Home Charging: Dedicated Wallbox vs. Portable Charger",
        paragraphs: [
          "Ethiopia's E-Mobility Strategy (motl.gov.et) recognizes Mode 2 portable charging and Mode 3 dedicated wallbox charging. A dedicated Mode 3 AC wallbox provides a controlled, purpose-built connection for overnight home charging, whereas a portable AC charger is best suited for occasional use on a verified outlet and circuit.",
          "Before charging regularly at home, have a qualified electrician inspect wiring, circuit capacity, breaker protection, and proper protective earth/ground connection, and avoid ordinary extension cables or improvised connections.",
        ],
      },
      {
        heading: "2. Charging Connectors: GB/T vs. CCS2",
        paragraphs: [
          "GB/T and CCS2 are physically different charging systems—a China-market GB/T vehicle cannot plug directly into a CCS2 connector without a compatible, properly rated adapter or matching charging hardware.",
          "For DC fast charging, adapters must support both the required electrical ratings and station communication, and not every adapter works at every station. Always inspect the physical charging inlet and confirm the VIN-specific specification before selecting an adapter.",
        ],
      },
      {
        heading: "3. Public Charging Stations in Addis Ababa",
        paragraphs: [
          "Verified public charging options in Addis Ababa include CORE Charging Station (Kazanchis / Setoch Adebabay, listed as offering AC and DC charging with 24-hour access), Ethio telecom Charging Station (teleEV network, supporting QR-code activation and Telebirr payments), and Eazy Power locations at Hyatt Regency (Meskel Square, 4 AC points listed), OLA Energy at Dembel (2 AC points listed), and TotalEnergies Bole (2 DC fast-charging points listed).",
          "Always confirm connector compatibility, live availability, and pricing with the station operator before travelling, as a listed public station does not guarantee compatibility with every imported vehicle.",
        ],
      },
      {
        heading: "4. Practical Daily Charging Habits",
        paragraphs: [
          "Use overnight AC charging for routine commuting and save DC fast charging for longer trips or quicker top-ups. When travelling, plan compatible public charging stops in advance and verify connector type, power rating, and payment methods before arrival.",
        ],
      },
    ],
    customTable: {
      heading: "Connector Standards by Market Version",
      headers: ["Vehicle", "China-Market Version", "European-Market Version"],
      rows: [
        ["BYD Song Plus EV", "GB/T AC + DC", "Type 2 AC / CCS2 DC"],
        ["BYD Seagull", "GB/T AC + DC", "Type 2 AC / CCS2 DC"],
        ["VW ID.4", "GB/T", "Type 2 AC / CCS2 DC"],
        ["VW ID.6", "GB/T", "No equivalent European ID.6 spec to assume"],
        ["Toyota bZ4X", "Verify exact China-market vehicle", "Type 2 AC / CCS2 DC"],
      ],
    },
    sources: [
      { label: "Ministry of Transport and Logistics — Ethiopia E-Mobility Strategy", url: "https://www.motl.gov.et/" },
      { label: "Shega — Ethio telecom teleEV Charging Network", url: "https://shega.co/" },
      { label: "BYD Seagull manual, Volkswagen charging documentation, and Toyota European specifications" },
      { label: "Eazy Power, CORE Charging Station, and PlugShare listings" },
    ],
    verifyTopics: [],
    faqTags: ["charging", "ev"],
    recommendedSlugs: [
      "2025-byd-seagull",
      "2025-byd-song-plus",
      "2024-toyota-bz4x",
    ],
  },
  "ev-vs-hybrid-vs-petrol": {
    slug: "ev-vs-hybrid-vs-petrol",
    status: "draft",
    title: "EV vs Hybrid vs Petrol in Ethiopia",
    description:
      "Compare brand-new electric and hybrid vehicles listed at Moges Motors in Addis Ababa.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    verifyTopics: ["fuel-vs-electricity-cost-ethiopia", "ev-vs-hybrid-suitability"],
    faqTags: ["ev", "buying"],
    recommendedSlugs: [
      "2023-volkswagen-id4-crozz-pro",
      "2025-leopard-03",
      "2025-byd-song-plus",
    ],
  },
};

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_DATA[slug];
  const meta = GUIDES_META.find((g) => g.slug === slug);
  if (!guide) {
    return buildMetadata({
      title: "Guide Not Found",
      description: "Guide not found.",
      path: `/ev/${slug}/`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: guide.title,
    description: guide.description,
    path: `/ev/${guide.slug}/`,
    noindex: (meta?.status ?? guide.status) !== "published",
  });
}

export default async function EvGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES_DATA[slug];
  if (!guide) notFound();

  const site = getSite();
  const allVehicles = getAllVehicles();
  const recommended = allVehicles.filter((v) => guide.recommendedSlugs.includes(v.slug));
  const faqs = getFaqsByTags(guide.faqTags, true);
  const authorName = site.expert.name ?? `${site.name} team`;

  const schemas: Array<Record<string, unknown>> = [
    buildArticleSchema({
      title: guide.title,
      description: guide.description,
      path: `/ev/${guide.slug}/`,
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      authorName,
    }),
  ];
  if (faqs.length > 0) {
    schemas.push(buildFaqSchema(faqs));
  }

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    ...(isEvHubPublished() ? [{ name: "EV Hub", path: "/ev/" }] : []),
    { name: guide.title, path: `/ev/${guide.slug}/` },
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <main className="container py-10 md:py-14">
        <Breadcrumbs items={breadcrumbItems} />

        <article className="mx-auto max-w-4xl space-y-12">
          <header className="space-y-6 border-b border-surface-border dark:border-dark-border pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={isEvHubPublished() ? "/ev/" : "/"}
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                <span aria-hidden="true">←</span>
                {isEvHubPublished() ? "All EV guides" : "Home"}
              </Link>
              <span className="rounded-full bg-surface dark:bg-dark-card px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-gray-600 dark:text-gray-400">
                EV guide · Ethiopia
              </span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight font-[family-name:var(--font-display)]">
                {guide.title}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {guide.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-gray-600 dark:text-gray-400">
              <AuthorBox />
              <time dateTime={guide.dateModified}>
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  Updated:
                </span>{" "}
                {guide.dateModified}
              </time>
            </div>

            {guide.answerFirst ? (
              <aside className="max-w-3xl rounded-2xl border border-primary/40 bg-primary/10 p-5 sm:p-6">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-secondary dark:text-primary">
                  Quick answer
                </p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-gray-800 dark:text-gray-200">
                  {guide.answerFirst}
                </p>
              </aside>
            ) : null}
          </header>

          {guide.verifyTopics.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {guide.verifyTopics.map((topic) => (
                <VerifyPlaceholder key={topic} topic={topic} />
              ))}
            </div>
          ) : null}

          <div className="space-y-12">
            {guide.sections?.map((sec) => (
              <section key={sec.heading} className="max-w-3xl space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug font-[family-name:var(--font-display)]">
                  {sec.heading}
                </h2>
                <div className="space-y-4">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-gray-700 dark:text-gray-300 leading-7">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            {guide.customTable && guide.customTable.rows.length > 0 ? (
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug font-[family-name:var(--font-display)]">
                  {guide.customTable.heading}
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-surface-border dark:border-dark-border">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead className="bg-surface dark:bg-dark-card text-xs uppercase tracking-wide text-gray-600 dark:text-gray-400">
                      <tr>
                        {guide.customTable.headers.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-border dark:divide-dark-border">
                      {guide.customTable.rows.map((row, idx) => (
                        <tr
                          key={idx}
                          className="even:bg-surface/60 dark:even:bg-dark-card/60"
                        >
                          {row.map((cell, cIdx) =>
                            cIdx === 0 ? (
                              <th
                                key={cIdx}
                                scope="row"
                                className="px-4 py-3.5 text-left font-semibold"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td key={cIdx} className="px-4 py-3.5">
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {recommended.length > 0 ? (
              <section className="space-y-4">
                <div className="space-y-2">
                  <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                    Explore vehicles
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold leading-snug font-[family-name:var(--font-display)]">
                    Models referenced
                  </h2>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-surface-border dark:border-dark-border">
                  <table className="w-full min-w-[38rem] text-left text-sm">
                    <thead className="bg-surface dark:bg-dark-card text-xs uppercase tracking-wide text-gray-600 dark:text-gray-400">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 font-semibold">Model</th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">Type</th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">Listed Range</th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-border dark:divide-dark-border">
                      {recommended.map((v) => (
                        <tr
                          key={v.slug}
                          className="even:bg-surface/60 dark:even:bg-dark-card/60"
                        >
                          <th scope="row" className="px-4 py-3.5 text-left font-semibold">
                            <Link
                              href={`/cars/${v.slug}/`}
                              className="text-secondary dark:text-primary hover:underline"
                            >
                              {v.year} {v.brand} {v.model}
                            </Link>
                          </th>
                          <td className="px-4 py-3.5 capitalize">{v.fuelType}</td>
                          <td className="px-4 py-3.5">
                            {v.rangeKm
                              ? `${v.rangeKm} km${v.rangeTestCycle ? ` (${v.rangeTestCycle})` : ""}`
                              : "Contact us"}
                          </td>
                          <td className="px-4 py-3.5">{formatETB(v.priceETB)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {faqs.length > 0 ? (
              <section className="space-y-5">
                <div className="space-y-2">
                  <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                    More information
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-display)]">
                    Frequently asked questions
                  </h2>
                </div>
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <details
                      key={faq.id}
                      className="group rounded-xl border border-surface-border dark:border-dark-border bg-white dark:bg-dark-card p-4 sm:p-5 open:border-secondary dark:open:border-primary"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sm sm:text-base [&::-webkit-details-marker]:hidden">
                        <span>{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-lg text-secondary dark:text-primary transition-transform group-open:rotate-180"
                        >
                          ⌄
                        </span>
                      </summary>
                      <p className="mt-4 border-t border-surface-border dark:border-dark-border pt-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {guide.sources && guide.sources.length > 0 ? (
              <section className="border-t border-surface-border dark:border-dark-border pt-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                    Further reading
                  </span>
                  <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">
                    Sources
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  {guide.sources.map((src) => (
                    <li key={src.label} className="flex gap-3 leading-relaxed">
                      <span className="text-secondary dark:text-primary" aria-hidden="true">
                        ↗
                      </span>
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-secondary dark:hover:text-primary hover:underline"
                        >
                          {src.label}
                        </a>
                      ) : (
                        <span>{src.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <footer className="rounded-2xl border border-surface-border dark:border-dark-border bg-surface dark:bg-dark-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">
                  Ready to explore your options?
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Browse vehicles or speak with the Moges Motors team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/cars/"
                  className="inline-flex items-center justify-center rounded-full border border-surface-border dark:border-dark-border px-5 py-3 text-sm font-semibold transition-colors hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  Browse cars
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  Contact us
                </Link>
              </div>
            </footer>
          </div>
        </article>
      </main>
    </>
  );
}
