import Link from "next/link";
import Image from "next/image";
import { FaPhone, FaLocationDot, FaTelegram, FaFacebook, FaInstagram, FaYoutube, FaTiktok, FaLinkedin } from "react-icons/fa6";
import { MdElectricBolt, MdSupportAgent } from "react-icons/md";
import {
  getAllVehicles,
  getFaqsByTags,
  getPublishedGuides,
  getSite,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import {
  buildAutoDealerSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { VehicleFilterGrid } from "@/components/VehicleFilterGrid";
import { TrackedLink } from "@/components/TrackedLink";
import { ContactForm } from "@/components/ContactForm";
import { AnimatedStat } from "@/components/AnimatedStat";

export const metadata = buildMetadata({
  title: "Moges Motors",
  absoluteTitle: "Moges Motors | EV Specialist and Expert Car Advisor",
  description:
    "Moges Motors is an EV specialist dealer and expert car advisor in Bole, Atlas, Addis Ababa. Explore new BYD, Volkswagen, and Toyota electric and hybrid cars.",
  path: "/",
  image: "/images/hero-leopard.webp",
});

export default function HomePage() {
  const site = getSite();
  const vehicles = getAllVehicles();
  const publishedGuides = getPublishedGuides();
  const homeFaqs = getFaqsByTags(["home"], true);

  const verifiedPoints = [
    {
      num: "01",
      icon: <MdElectricBolt className="text-2xl" />,
      title: "Brand-New EV & Hybrid Inventory",
      description:
        "All listed vehicles are brand new, with model year, seating, powertrain, and ETB pricing shown per listing.",
      href: "/cars/",
      cta: "Browse inventory",
    },
    {
      num: "02",
      icon: <MdSupportAgent className="text-2xl" />,
      title: "Vehicle Sales & Car Advisory",
      description: site.positioning,
      href: site.expert.name ? "/about/moges/" : "/about/",
      cta: site.expert.name ? `Meet ${site.expert.name}` : "About Moges Motors",
    },
    {
      num: "03",
      icon: <FaPhone className="text-lg" />,
      title: "Direct Showroom Contact",
      description: `Reach our team in ${site.address.area}, ${site.address.city} directly by phone or online inquiry.`,
      href: "/contact/",
      cta: "Contact showroom",
    },
  ];

  const socialItems = [
    site.social.telegram && { icon: <FaTelegram />, href: site.social.telegram, label: "Telegram", isTelegram: true },
    site.social.facebook && { icon: <FaFacebook />, href: site.social.facebook, label: "Facebook", isTelegram: false },
    site.social.instagram && { icon: <FaInstagram />, href: site.social.instagram, label: "Instagram", isTelegram: false },
    site.social.youtube && { icon: <FaYoutube />, href: site.social.youtube, label: "YouTube", isTelegram: false },
    site.social.tiktok && { icon: <FaTiktok />, href: site.social.tiktok, label: "TikTok", isTelegram: false },
    site.social.linkedin && { icon: <FaLinkedin />, href: site.social.linkedin, label: "LinkedIn", isTelegram: false },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; href: string; label: string; isTelegram: boolean }>;

  const schemas: Array<Record<string, unknown>> = [
    buildAutoDealerSchema(),
    buildOrganizationSchema(),
    buildWebSiteSchema(),
  ];
  if (homeFaqs.length > 0) {
    schemas.push(buildFaqSchema(homeFaqs));
  }

  return (
    <>
      <JsonLd data={schemas} />

      <main>
        {/* 1. Hero */}
        <section className="dark:bg-dark bg-white min-h-[80vh] flex items-center py-12 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6 order-2 md:order-1">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight font-[family-name:var(--font-display)]">
                  EV specialist and expert car advisor in{" "}
                  <span className="underline decoration-primary decoration-4 underline-offset-4">
                    Addis Ababa
                  </span>
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-lg">
                  {site.positioning} Browse brand-new electric and hybrid vehicles.
                </p>
                <div className="flex flex-wrap gap-4">
                  <TrackedLink
                    href={`tel:${site.phones[0].e164}`}
                    eventName="click_call"
                    eventParams={{ location: "hero" }}
                    className="bg-primary hover:bg-primary-dark text-black font-bold py-3.5 px-8 rounded-full transition-all duration-300 text-base tracking-wide"
                  >
                    CALL US NOW
                  </TrackedLink>
                  <Link
                    href="/cars/"
                    className="border-2 border-current dark:text-white text-black hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary font-semibold py-3.5 px-8 rounded-full transition-all duration-300 text-base tracking-wide"
                  >
                    VIEW CARS
                  </Link>
                </div>
              </div>

              <div className="order-1 md:order-2 flex justify-center items-center relative">
                <div className="absolute w-72 h-72 bg-primary/15 rounded-full blur-3xl" aria-hidden="true" />
                <Image
                  src="/images/hero-leopard.webp"
                  alt="Featured BYD Leopard electric SUV at Moges Motors Addis Ababa"
                  width={1948}
                  height={1092}
                  priority
                  className="relative z-10 w-full max-w-xl drop-shadow-2xl animate-hero-drive-in"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust Strip (verified stats, once each) */}
        {site.stats.verified ? (
          <section className="bg-surface dark:bg-dark-card border-y border-surface-border dark:border-dark-border py-10">
            <div className="container grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {site.stats.items.map((stat) => (
                <div key={stat.key}>
                  <div className="text-3xl md:text-4xl font-extrabold text-secondary dark:text-primary font-[family-name:var(--font-display)]">
                    <AnimatedStat value={stat.value} />
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 3. Featured Vehicles (6) */}
        <section className="py-20 dark:bg-dark bg-white">
          <div className="container">
            <div className="text-center mb-10">
              <span className="text-secondary dark:text-primary text-sm font-bold tracking-[0.2em] uppercase">
                Our Fleet
              </span>
              <h2 className="mt-2 text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
                ELECTRIC &amp; HYBRID VEHICLES
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-lg mx-auto text-sm">
                Brand-new electric and hybrid vehicles currently listed at Moges Motors.
              </p>
            </div>

            <VehicleFilterGrid vehicles={vehicles} initialLimit={6} showAllLink />
          </div>
        </section>

        {/* 4. Founder Profile */}
        {site.expert.name ? (
          <section className="py-14 sm:py-16 bg-surface dark:bg-dark-card border-y border-surface-border dark:border-dark-border">
            <div className="container max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {site.expert.photo ? (
                <div className="md:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden border border-surface-border dark:border-dark-border aspect-[3/2]">
                    <Image
                      src={site.expert.photo}
                      alt={`${site.expert.name}${site.expert.role ? ` — ${site.expert.role}` : ""}`}
                      width={1024}
                      height={682}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              ) : null}
              <div className={site.expert.photo ? "md:col-span-7 space-y-3" : "md:col-span-12 space-y-3"}>
                <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                  Meet the Founder
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                  Meet <span className="text-secondary dark:text-primary">{site.expert.name}</span>
                </h2>
                {site.expert.role ? (
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {site.expert.role}
                  </p>
                ) : null}
                {site.expert.bio ? (
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-7">
                    {site.expert.bio}
                  </p>
                ) : null}
                <Link
                  href="/about/moges/"
                  className="inline-flex items-center gap-2 bg-primary text-black font-bold px-5 py-3 rounded-full text-sm transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  Read Moges&apos;s full profile
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        {/* 5. Consultancy Teaser */}
        <section className="bg-primary py-14 text-black">
          <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                CAR BUYING ADVISORY IN ADDIS ABABA
              </h2>
              <p className="text-black/80 text-sm sm:text-base">{site.positioning}</p>
            </div>
            {site.consultancyUrl ? (
              <a
                href={site.consultancyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white font-bold py-3.5 px-8 rounded-full hover:bg-dark-card hover:scale-105 transition-all text-sm whitespace-nowrap shadow-lg animate-bounce motion-reduce:animate-none"
              >
                SPEAK TO AN ADVISOR
              </a>
            ) : (
              <Link
                href={site.servicesVerified ? "/consultancy/" : "/contact/"}
                className="bg-black text-white font-bold py-3.5 px-8 rounded-full hover:bg-dark-card hover:scale-105 transition-all text-sm whitespace-nowrap shadow-lg animate-bounce motion-reduce:animate-none"
              >
                SPEAK TO AN ADVISOR
              </Link>
            )}
          </div>
        </section>

        {/* 6. Why Us (verified points only) */}
        <section className="py-20 dark:bg-dark bg-white">
          <div className="container">
            <div className="text-center mb-14">
              <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                Overview
              </span>
              <h2 className="mt-2 text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
                WHY MOGES MOTORS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedPoints.map((card) => (
                <div
                  key={card.title}
                  className="group relative overflow-hidden bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-secondary dark:hover:border-primary transition-all duration-300"
                >
                  {/* Animated top volt accent bar */}
                  <span
                    className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-dark border border-surface-border dark:border-dark-border text-secondary dark:text-primary group-hover:bg-primary group-hover:text-black group-hover:border-primary group-hover:scale-110 flex items-center justify-center transition-all duration-300 shadow-xs">
                        {card.icon}
                      </div>
                      <span className="text-xs font-extrabold tracking-widest text-gray-600 dark:text-gray-400 group-hover:text-secondary dark:group-hover:text-primary transition-colors">
                        {card.num}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold mb-3 font-[family-name:var(--font-display)] group-hover:text-secondary dark:group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className="mt-6 pt-4 border-t border-surface-border dark:border-dark-border flex items-center justify-between text-xs font-bold uppercase tracking-wider text-secondary dark:text-primary hover:underline"
                  >
                    <span>{card.cta}</span>
                    <span className="transform group-hover:translate-x-1.5 transition-transform duration-300" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. EV Guides (published guides only) */}
        {publishedGuides.length > 0 ? (
          <section className="py-16 sm:py-20 bg-gray-50 dark:bg-dark-card">
            <div className="container space-y-8">
              <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                    EV Knowledge
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                    EV Guides for Ethiopia
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Clear, practical guidance on electric vehicles and ownership in Ethiopia.
                  </p>
                </div>
                <Link
                  href="/ev/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  View all guides
                  <span aria-hidden="true">→</span>
                </Link>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {publishedGuides.map((g) => (
                  <article key={g.slug}>
                    <Link
                      href={`/ev/${g.slug}/`}
                      className="group flex h-full flex-col rounded-2xl border border-surface-border dark:border-dark-border bg-white dark:bg-dark p-6 sm:p-7 transition-all hover:-translate-y-0.5 hover:border-secondary dark:hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-gray-500 dark:text-gray-400">
                          EV Guide
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border dark:border-dark-border text-secondary dark:text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-black"
                        >
                          ↗
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl sm:text-2xl font-bold leading-snug font-[family-name:var(--font-display)]">
                        {g.title}
                      </h3>
                      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {g.summary}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-primary">
                        Read guide
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 8. Home FAQ (EV & advisory focused) */}
        {homeFaqs.length > 0 ? (
          <section className="py-20 dark:bg-dark-card bg-surface border-t border-surface-border dark:border-dark-border">
            <div className="container max-w-3xl space-y-8">
              <div className="text-center space-y-2">
                <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
                  EV &amp; Advisory FAQ
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-display)]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {homeFaqs.map((faq) => (
                  <details
                    key={faq.id}
                    className="group bg-white dark:bg-dark border border-surface-border dark:border-dark-border open:border-secondary dark:open:border-primary rounded-2xl transition-colors shadow-xs"
                  >
                    <summary className="flex items-center justify-between gap-4 px-6 py-5 font-semibold cursor-pointer text-sm sm:text-base list-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <span
                        className="w-7 h-7 rounded-full bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border flex items-center justify-center text-sm font-bold shrink-0 group-open:bg-primary group-open:text-black group-open:border-primary group-open:rotate-45 transition-all duration-200"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <div className="px-6 pb-5 pt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-surface-border/60 dark:border-dark-border/60">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 9. Contact Strip */}
        <section className="py-20 dark:bg-dark-card bg-gray-50">
          <div className="container">
            <div className="text-center mb-12">
              <span className="text-secondary dark:text-primary text-sm font-bold tracking-[0.2em] uppercase">
                Get In Touch
              </span>
              <h2 className="mt-2 text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
                CONTACT US
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-md mx-auto text-sm">
                Have a question or ready to buy? Reach out to us in {site.address.area}.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">
              <div className="bg-white dark:bg-dark rounded-2xl p-8 shadow-md border border-surface-border dark:border-dark-border">
                <h3 className="text-xl font-bold mb-6 font-[family-name:var(--font-display)]">
                  Send a Message
                </h3>
                <ContactForm />
              </div>

              <div className="space-y-5">
                <div className="bg-white dark:bg-dark p-5 rounded-xl border border-surface-border dark:border-dark-border flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-secondary dark:text-primary shrink-0">
                    <FaPhone />
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-sm">Call Us</div>
                    {site.phones.map((phone) => (
                      <div key={phone.e164}>
                        <TrackedLink
                          href={`tel:${phone.e164}`}
                          eventName="click_call"
                          eventParams={{ location: "home_contact", phone: phone.e164 }}
                          className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                        >
                          {phone.display}
                        </TrackedLink>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${site.geo.lat},${site.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-dark p-5 rounded-xl border border-surface-border dark:border-dark-border hover:border-primary transition-colors flex items-start gap-4"
                >
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-secondary dark:text-primary shrink-0">
                    <FaLocationDot />
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-1">Our Location</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {site.address.area}, {site.address.city}
                    </div>
                  </div>
                </a>

                <div className="bg-white dark:bg-dark p-5 rounded-xl border border-surface-border dark:border-dark-border">
                  <div className="font-bold text-sm mb-4">Follow Us</div>
                  <div className="flex gap-3">
                    {socialItems.map(({ icon, href, label, isTelegram }) => (
                      <TrackedLink
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        ariaLabel={label}
                        eventName={isTelegram ? "click_telegram" : undefined}
                        eventParams={{ location: "home_contact" }}
                        className="w-10 h-10 rounded-full border-2 border-surface-border dark:border-dark-border flex items-center justify-center hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary transition-colors"
                      >
                        {icon}
                      </TrackedLink>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
