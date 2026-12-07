import Link from "next/link";
import Image from "next/image";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
  FaTelegram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { getSite, isEvHubPublished } from "@/lib/content";
import { TrackedLink } from "./TrackedLink";

export function Footer() {
  const site = getSite();

  const quickLinks = [
    { title: "Home", href: "/" },
    { title: "Cars for Sale", href: "/cars/" },
    ...(isEvHubPublished() ? [{ title: "Electric Cars Guide", href: "/ev/" }] : []),
    ...(site.servicesVerified ? [{ title: "Car Consultancy", href: "/consultancy/" }] : []),
    { title: "About Moges Motors", href: "/about/" },
    ...(site.expert.name ? [{ title: "Who is Moges", href: "/about/moges/" }] : []),
    { title: "Socials & Reels", href: "/socials/" },
    { title: "Contact Us", href: "/contact/" },
  ];

  const socialItems = [
    site.social.telegram && {
      icon: <FaTelegram />,
      href: site.social.telegram,
      label: "Telegram",
      eventName: "click_telegram" as const,
    },
    site.social.facebook && {
      icon: <FaFacebook />,
      href: site.social.facebook,
      label: "Facebook",
      eventName: undefined,
    },
    site.social.instagram && {
      icon: <FaInstagram />,
      href: site.social.instagram,
      label: "Instagram",
      eventName: undefined,
    },
    site.social.youtube && {
      icon: <FaYoutube />,
      href: site.social.youtube,
      label: "YouTube",
      eventName: undefined,
    },
    site.social.tiktok && {
      icon: <FaTiktok />,
      href: site.social.tiktok,
      label: "TikTok",
      eventName: undefined,
    },
    site.social.linkedin && {
      icon: <FaLinkedin />,
      href: site.social.linkedin,
      label: "LinkedIn",
      eventName: undefined,
    },
  ].filter(Boolean) as Array<{
    icon: React.ReactNode;
    href: string;
    label: string;
    eventName?: "click_telegram";
  }>;

  return (
    <footer className="bg-dark text-white mt-auto border-t border-dark-border">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <Image
              src="/images/mogess.webp"
              alt={site.name}
              width={115}
              height={56}
              className="h-14 w-auto object-contain"
            />
            <p className="text-gray-400 text-sm leading-relaxed">{site.positioning}</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <FaLocationArrow className="text-primary shrink-0" />
                <span>
                  {site.address.area}, {site.address.city}
                </span>
              </div>
              {site.phones.map((phone) => (
                <div key={phone.e164} className="flex items-center gap-3 text-sm text-gray-400">
                  <FaMobileAlt className="text-primary shrink-0" />
                  <TrackedLink
                    href={`tel:${phone.e164}`}
                    eventName="click_call"
                    eventParams={{ location: "footer", phone: phone.e164 }}
                    className="hover:text-primary transition-colors"
                  >
                    {phone.display}
                  </TrackedLink>
                </div>
              ))}
              {site.email ? (
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <FaEnvelope className="text-primary shrink-0" />
                  <a href={`mailto:${site.email}`} className="hover:text-primary transition-colors">
                    {site.email}
                  </a>
                </div>
              ) : null}
            </div>
            <div className="flex gap-3 pt-2">
              {socialItems.map(({ icon, href, label, eventName }) => (
                <TrackedLink
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel={label}
                  eventName={eventName}
                  eventParams={{ location: "footer" }}
                  className="w-9 h-9 rounded-full border border-dark-border hover:border-primary hover:text-primary flex items-center justify-center transition-all duration-200"
                >
                  {icon}
                </TrackedLink>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold mb-5 text-white font-[family-name:var(--font-display)] tracking-wider">
              QUICK LINKS
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-gray-600 group-hover:bg-primary group-hover:w-6 transition-all duration-200" />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold mb-5 text-white font-[family-name:var(--font-display)] tracking-wider">
              FIND US
            </h2>
            <div className="rounded-xl overflow-hidden border border-dark-border h-44">
              <iframe
                src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&hl=en&z=16&output=embed`}
                title={`${site.name} Location`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
            <a
              href={`https://maps.google.com/?q=${site.geo.lat},${site.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-primary hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-border">
        <div className="container py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.address.area}, {site.address.city}</p>
        </div>
      </div>
    </footer>
  );
}
