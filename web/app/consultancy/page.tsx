import Link from "next/link";
import { getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";

const site = getSite();

export const metadata = buildMetadata({
  title: "EV Buying Consultancy in Addis Ababa",
  absoluteTitle: "EV Buying Consultancy in Addis Ababa | Moges Motors",
  description:
    "Book an EV & hybrid car buying consultation with Moges Motors in Bole, Atlas, Addis Ababa. Get expert vehicle advice and practical EV ownership tips.",
  path: "/consultancy/",
  noindex: !site.servicesVerified,
});

const EV_TIPS = [
  {
    num: "01",
    title: "Protect Long-Term Battery Health",
    body: "For daily city driving, avoid leaving the battery sitting at 100% or draining near 0% for extended periods. Save full 100% charges mainly for longer trips.",
  },
  {
    num: "02",
    title: "Plan a Battery Sinking Fund Early",
    body: "Set aside a small portion of your monthly fuel savings into a dedicated reserve so long-term battery maintenance or replacement after 8–10 years stays stress-free.",
  },
  {
    num: "03",
    title: "Verify Charging Standards & Home Wiring",
    body: "Confirm the vehicle's charging port standard before purchase and have a qualified electrician inspect your home breaker capacity and grounding for safe AC charging.",
  },
  {
    num: "04",
    title: "Match the Powertrain to Your Routes",
    body: "Choose a pure EV if your daily driving is mainly within Addis Ababa with reliable charging, or consider a hybrid if you frequently drive long distances outside the city.",
  },
  {
    num: "05",
    title: "Look Beyond Brochure Range Figures",
    body: "Compare the test cycle behind listed range numbers and account for Addis Ababa traffic, hills, and climate-control use when choosing your vehicle.",
  },
];

export default function ConsultancyPage() {
  const currentSite = getSite();

  const confirmedServices = currentSite.servicesVerified
    ? [
        {
          name: "EV & Hybrid Model Selection Advisory",
          description:
            "One-on-one consultation to match vehicle range, seating capacity, and charging setup to your daily driving in Ethiopia.",
        },
        {
          name: "New Vehicle Sales & Specification Walkthrough",
          description:
            "Clear overview of available EV, hybrid, and passenger models at Moges Motors in Bole, Atlas, Addis Ababa.",
        },
      ]
    : [];

  const schemas = confirmedServices.length > 0 ? buildServiceSchema(confirmedServices) : null;

  return (
    <>
      {schemas ? <JsonLd data={schemas} /> : null}
      <main className="container py-14 space-y-14">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Consultancy", path: "/consultancy/" },
          ]}
        />

        <section className="max-w-3xl space-y-4">
          <span className="inline-block bg-primary text-black text-xs font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full">
            Car Advisory
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            EV Buying Consultancy in Addis Ababa
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base sm:text-lg">
            {currentSite.positioning}
          </p>
          {currentSite.consultancyUrl ? (
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={currentSite.consultancyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-dark text-black font-bold px-7 py-3 rounded-full text-sm transition-colors"
              >
                Book Consultation Online →
              </a>
              <TrackedLink
                href={`tel:${currentSite.phones[0].e164}`}
                eventName="click_call"
                eventParams={{ location: "consultancy_hero" }}
                className="border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                Call {currentSite.phones[0].display}
              </TrackedLink>
            </div>
          ) : null}
        </section>

        {confirmedServices.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {confirmedServices.map((srv) => (
              <div
                key={srv.name}
                className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-6 space-y-2"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">
                  {srv.name}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {srv.description}
                </p>
              </div>
            ))}
          </section>
        ) : null}

        {/* 5 Main EV Tips */}
        <section className="space-y-6">
          <div>
            <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
              EV Ownership Tips
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-[family-name:var(--font-display)]">
              5 Key EV Tips for Ethiopia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EV_TIPS.map((tip) => (
              <div
                key={tip.num}
                className="group relative overflow-hidden bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary rounded-2xl p-6 space-y-3 shadow-xs hover:shadow-md transition-all duration-200"
              >
                <span
                  className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  aria-hidden="true"
                />
                <span className="inline-block text-xs font-extrabold tracking-widest text-secondary dark:text-primary">
                  {tip.num}
                </span>
                <h3 className="text-xl font-bold font-[family-name:var(--font-display)]">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-primary text-black rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold font-[family-name:var(--font-display)]">
              Ready to Book Your Advisory Session?
            </h2>
            <p className="text-sm text-black/80 mt-1">
              Book online, call {currentSite.phones[0].display}, or send us a message.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {currentSite.consultancyUrl ? (
              <a
                href={currentSite.consultancyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white font-bold px-6 py-3 rounded-full text-sm"
              >
                Book on Zayno →
              </a>
            ) : null}
            <TrackedLink
              href={`tel:${currentSite.phones[0].e164}`}
              eventName="click_call"
              eventParams={{ location: "consultancy" }}
              className="bg-white text-black font-bold px-6 py-3 rounded-full text-sm"
            >
              Call Now
            </TrackedLink>
            <Link
              href="/contact/"
              className="bg-white/80 text-black font-bold px-6 py-3 rounded-full text-sm"
            >
              Contact Form
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
