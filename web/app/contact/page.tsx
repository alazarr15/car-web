import { FaEnvelope, FaPhone, FaLocationDot, FaTelegram, FaFacebook, FaInstagram, FaYoutube, FaTiktok, FaLinkedin } from "react-icons/fa6";
import { getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildAutoDealerSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Moges Motors",
  absoluteTitle: "Contact Moges Motors | Bole, Atlas, Addis Ababa",
  description:
    "Visit Moges Motors in Bole, Atlas, Addis Ababa, call +251 909 262 626 or +251 911 019 995, or send an inquiry online for EV sales and advisory.",
  path: "/contact/",
});

export default function ContactPage() {
  const site = getSite();

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${site.name}`,
    url: `${site.domain}/contact/`,
  };

  const socialItems = [
    site.social.telegram && { icon: <FaTelegram />, href: site.social.telegram, label: "Telegram", isTelegram: true },
    site.social.facebook && { icon: <FaFacebook />, href: site.social.facebook, label: "Facebook", isTelegram: false },
    site.social.instagram && { icon: <FaInstagram />, href: site.social.instagram, label: "Instagram", isTelegram: false },
    site.social.youtube && { icon: <FaYoutube />, href: site.social.youtube, label: "YouTube", isTelegram: false },
    site.social.tiktok && { icon: <FaTiktok />, href: site.social.tiktok, label: "TikTok", isTelegram: false },
    site.social.linkedin && { icon: <FaLinkedin />, href: site.social.linkedin, label: "LinkedIn", isTelegram: false },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; href: string; label: string; isTelegram: boolean }>;

  return (
    <>
      <JsonLd data={[contactPageSchema, buildAutoDealerSchema()]} />
      <main className="container py-14 space-y-10">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }]} />

        <div className="max-w-2xl space-y-3">
          <span className="text-secondary dark:text-primary text-sm font-bold tracking-[0.2em] uppercase">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
            Contact {site.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Visit our showroom in {site.address.area}, {site.address.city}, call us directly, or
            send us an inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="bg-surface dark:bg-dark-card rounded-2xl p-8 border border-surface-border dark:border-dark-border">
            <h2 className="text-xl font-bold mb-6 font-[family-name:var(--font-display)]">
              Send a Message
            </h2>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <div className="bg-surface dark:bg-dark-card p-5 rounded-xl border border-surface-border dark:border-dark-border flex items-start gap-4">
              <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-secondary dark:text-primary shrink-0">
                <FaPhone />
              </div>
              <div className="space-y-1">
                <div className="font-bold text-sm">Phone Numbers</div>
                {site.phones.map((phone) => (
                  <div key={phone.e164}>
                    <TrackedLink
                      href={`tel:${phone.e164}`}
                      eventName="click_call"
                      eventParams={{ location: "contact_page", phone: phone.e164 }}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                    >
                      {phone.display} ({phone.label})
                    </TrackedLink>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface dark:bg-dark-card p-5 rounded-xl border border-surface-border dark:border-dark-border flex items-start gap-4">
              <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-secondary dark:text-primary shrink-0">
                <FaLocationDot />
              </div>
              <div>
                <div className="font-bold text-sm mb-1">Showroom Location</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {site.address.street ? `${site.address.street}, ` : ""}
                  {site.address.area}, {site.address.city}
                </div>
                {site.hours ? (
                  <div className="text-xs text-gray-500 mt-1">Hours: {site.hours}</div>
                ) : null}
              </div>
            </div>

            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="bg-surface dark:bg-dark-card p-5 rounded-xl border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary transition-colors flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-secondary dark:text-primary shrink-0">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="font-bold text-sm mb-1">Email Us</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{site.email}</div>
                </div>
              </a>
            ) : null}

            <div className="bg-surface dark:bg-dark-card p-5 rounded-xl border border-surface-border dark:border-dark-border">
              <div className="font-bold text-sm mb-4">Social Channels</div>
              <div className="flex gap-3">
                {socialItems.map(({ icon, href, label, isTelegram }) => (
                  <TrackedLink
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel={label}
                    eventName={isTelegram ? "click_telegram" : undefined}
                    eventParams={{ location: "contact_page" }}
                    className="w-10 h-10 rounded-full border-2 border-surface-border dark:border-dark-border flex items-center justify-center hover:border-secondary dark:hover:border-primary hover:text-secondary dark:hover:text-primary transition-colors"
                  >
                    {icon}
                  </TrackedLink>
                ))}
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-surface-border dark:border-dark-border h-56">
              <iframe
                src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&hl=en&z=16&output=embed`}
                title={`${site.name} Location Map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
            <a
              href={`https://maps.google.com/?q=${site.geo.lat},${site.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-secondary dark:text-primary hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
