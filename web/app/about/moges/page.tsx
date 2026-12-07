import Link from "next/link";
import Image from "next/image";
import { FaAward, FaBuilding, FaPhone, FaQuoteLeft } from "react-icons/fa6";
import { MdElectricBolt, MdSupportAgent } from "react-icons/md";
import { getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VerifyPlaceholder } from "@/components/VerifyPlaceholder";
import { TrackedLink } from "@/components/TrackedLink";

const site = getSite();
const mogesTitle =
  site.expert.name && site.expert.role
    ? `${site.expert.name}, ${site.expert.role} | ${site.name}`
    : `Moges | ${site.name}`;

export const metadata = buildMetadata({
  title: "Moges",
  absoluteTitle: mogesTitle,
  description: `Profile of ${site.expert.name ?? "Moges"} at ${site.name} in ${site.address.area}, ${site.address.city}.`,
  path: "/about/moges/",
  noindex: !site.expert.name,
});

export default function MogesProfilePage() {
  const currentSite = getSite();
  const expert = currentSite.expert;

  const personSchema =
    expert.name
      ? {
          "@context": "https://schema.org",
          "@type": "Person",
          name: expert.name,
          ...(expert.role ? { jobTitle: expert.role } : {}),
          ...(expert.photo ? { image: `${currentSite.domain}${expert.photo}` } : {}),
          ...(expert.sameAs.length > 0 ? { sameAs: expert.sameAs } : {}),
          worksFor: { "@id": `${currentSite.domain}/#organization` },
        }
      : null;

  const bgIcons = [
    <FaAward key="award" className="text-xl" />,
    <FaBuilding key="building" className="text-lg" />,
    <MdSupportAgent key="agent" className="text-xl" />,
    <MdElectricBolt key="ev" className="text-xl" />,
  ];

  return (
    <>
      {personSchema ? <JsonLd data={personSchema} /> : null}
      <main className="container py-12 sm:py-16 space-y-14">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "About", path: "/about/" },
            { name: expert.name ?? "Moges", path: "/about/moges/" },
          ]}
        />

        {/* 1. Executive Profile Hero */}
        <section className="relative overflow-hidden bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {expert.photo ? (
              <div className="lg:col-span-5">
                <div className="relative pl-3 pt-3">
                  <div
                    className="absolute top-0 left-0 w-[calc(100%-0.75rem)] h-[calc(100%-0.75rem)] border-2 border-primary rounded-2xl pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative bg-white dark:bg-dark rounded-2xl overflow-hidden border border-surface-border dark:border-dark-border shadow-lg aspect-[3/2]">
                    <Image
                      src={expert.photo}
                      alt={expert.name ? `${expert.name} — ${currentSite.name}` : currentSite.name}
                      width={1024}
                      height={682}
                      priority
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            <div className={expert.photo ? "lg:col-span-7 space-y-5" : "lg:col-span-12 space-y-5"}>
              {expert.role ? (
                <span className="inline-block bg-primary text-black text-xs font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full">
                  {expert.role}
                </span>
              ) : null}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-[family-name:var(--font-display)]">
                Who is{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-4">
                  {expert.name ?? "Moges"}
                </span>
              </h1>

              {expert.bio ? (
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                  {expert.bio}
                </p>
              ) : (
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  Profile details are pending owner confirmation.{" "}
                  <VerifyPlaceholder topic="expert-bio-and-photo" />
                </p>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <TrackedLink
                  href={`tel:${currentSite.phones[0].e164}`}
                  eventName="click_call"
                  eventParams={{ location: "moges_profile_hero" }}
                  className="bg-primary hover:bg-primary-dark text-black font-bold px-6 py-3 rounded-full text-sm transition-colors inline-flex items-center gap-2"
                >
                  <FaPhone className="text-xs" />
                  <span>Call {currentSite.phones[0].display}</span>
                </TrackedLink>
                <Link
                  href="/cars/"
                  className="bg-black dark:bg-white text-white dark:text-black hover:bg-secondary dark:hover:bg-primary font-bold px-6 py-3 rounded-full text-sm transition-colors"
                >
                  Browse Vehicles
                </Link>
                <Link
                  href="/about/"
                  className="border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold px-6 py-3 rounded-full text-sm transition-colors"
                >
                  About {currentSite.name}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Experience & Leadership Highlights */}
        {expert.background.length > 0 ? (
          <section className="space-y-6">
            <div>
              <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                Background
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-[family-name:var(--font-display)]">
                Experience &amp; Expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {expert.background.map((item, idx) => (
                <div
                  key={item}
                  className="group relative overflow-hidden bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-secondary dark:hover:border-primary transition-all duration-300 flex items-start gap-4"
                >
                  <span
                    className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    aria-hidden="true"
                  />
                  <div className="w-11 h-11 rounded-xl bg-surface dark:bg-dark border border-surface-border dark:border-dark-border text-secondary dark:text-primary group-hover:bg-primary group-hover:text-black group-hover:border-primary flex items-center justify-center shrink-0 transition-colors duration-300">
                    {bgIcons[idx % bgIcons.length]}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold tracking-widest text-gray-400">
                      0{idx + 1}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-200 leading-snug">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 3. Advisory Philosophy / Statement */}
        {expert.opinions.length > 0 ? (
          <section className="bg-dark text-white rounded-3xl p-8 sm:p-12 border border-dark-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" aria-hidden="true" />
            <div className="max-w-3xl space-y-4">
              <FaQuoteLeft className="text-3xl text-primary" aria-hidden="true" />
              {expert.opinions.map((op) => (
                <blockquote
                  key={op}
                  className="text-xl sm:text-2xl font-medium leading-relaxed text-gray-100"
                >
                  &ldquo;{op}&rdquo;
                </blockquote>
              ))}
              {expert.name ? (
                <div className="pt-2 text-sm text-gray-400 font-semibold">
                  — {expert.name}
                  {expert.role ? `, ${expert.role}` : ""}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
