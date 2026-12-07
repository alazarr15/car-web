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

interface GuideContent {
  slug: string;
  status: GuideStatus;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  verifyTopics: string[];
  faqTags: string[];
  recommendedSlugs: string[];
}

const GUIDES_DATA: Record<string, GuideContent> = {
  "real-world-range-addis": {
    slug: "real-world-range-addis",
    status: "draft",
    title: "What Is the Real-World Range of EVs in Addis Ababa?",
    description:
      "Comparison of stocked electric vehicles and listed range figures at Moges Motors in Addis Ababa.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    verifyTopics: ["test-cycle-range-explanation", "real-world-range-addis-factors"],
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
    status: "draft",
    title: "How to Charge an EV in Addis Ababa",
    description:
      "EV charging information and vehicle listings from Moges Motors in Addis Ababa.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    verifyTopics: ["home-charging-addis", "public-charging-addis", "charging-port-standards"],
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
      <main className="container py-14 max-w-4xl space-y-10">
        <Breadcrumbs items={breadcrumbItems} />

        <article className="space-y-8">
          <header className="space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
              {guide.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <AuthorBox />
              <span>•</span>
              <time dateTime={guide.dateModified}>Last updated: {guide.dateModified}</time>
            </div>
          </header>

          {/* Verified research placeholders (dev-visible only) */}
          <div className="flex flex-wrap gap-2">
            {guide.verifyTopics.map((topic) => (
              <VerifyPlaceholder key={topic} topic={topic} />
            ))}
          </div>

          {/* Comparison table from owner-provided vehicles.json */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">
              Models Referenced
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-surface-border dark:border-dark-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface dark:bg-dark-card text-xs uppercase text-gray-500 dark:text-gray-400">
                  <tr>
                    <th className="py-3 px-4">Model</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Listed Range</th>
                    <th className="py-3 px-4">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {recommended.map((v) => (
                    <tr key={v.slug}>
                      <td className="py-3 px-4 font-semibold">
                        <Link href={`/cars/${v.slug}/`} className="text-secondary dark:text-primary hover:underline">
                          {v.year} {v.brand} {v.model}
                        </Link>
                      </td>
                      <td className="py-3 px-4 capitalize">{v.fuelType}</td>
                      <td className="py-3 px-4">
                        {v.rangeKm
                          ? `${v.rangeKm} km${v.rangeTestCycle ? ` (${v.rangeTestCycle})` : ""}`
                          : "Contact us"}
                      </td>
                      <td className="py-3 px-4">{formatETB(v.priceETB)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {faqs.length > 0 ? (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">
                Frequently Asked Questions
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
            </section>
          ) : null}

          <footer className="pt-6 border-t border-surface-border dark:border-dark-border flex flex-wrap justify-between items-center gap-4">
            <Link href="/cars/" className="text-sm text-secondary dark:text-primary hover:underline">
              ← Browse all cars
            </Link>
            <Link
              href="/contact/"
              className="bg-primary text-black font-bold px-6 py-2.5 rounded-full text-sm"
            >
              Contact Moges Motors
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
