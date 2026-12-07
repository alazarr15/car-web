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
    { title: "Cars", href: "/cars/" },
    ...(isEvHubPublished() ? [{ title: "EV Guide", href: "/ev/" }] : []),
    ...(site.servicesVerified ? [{ title: "Consultancy", href: "/consultancy/" }] : []),
    { title: "About", href: "/about/" },
    ...(site.expert.name ? [{ title: "Moges", href: "/about/moges/" }] : []),
    { title: "Socials", href: "/socials/" },
    { title: "Contact", href: "/contact/" },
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
      <div className="container py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-4 space-y-3">
            <Image
              src="/images/mogess.webp"
              alt={site.name}
              width={115}
              height={56}
              className="h-11 w-auto object-contain"
            />
            <p className="hidden md:block text-gray-400 text-sm leading-relaxed max-w-xs">
              {site.positioning}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialItems.map(({ icon, href, label, eventName }) => (
                <TrackedLink
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel={label}
                  eventName={eventName}
                  eventParams={{ location: "footer" }}
                  className="w-8 h-8 rounded-full border border-dark-border hover:border-primary hover:text-primary flex items-center justify-center text-sm transition-colors"
                >
                  {icon}
                </TrackedLink>
              ))}
            </div>
          </div>

          {/* Quick Links (compact 2-col on mobile & desktop) */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold mb-3 text-white font-[family-name:var(--font-display)] tracking-wider uppercase">
              Pages
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary text-sm transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact Contact Info (no duplicate map iframe) */}
          <div className="md:col-span-4 space-y-2.5">
            <h2 className="text-sm font-bold mb-3 text-white font-[family-name:var(--font-display)] tracking-wider uppercase">
              Showroom
            </h2>
            <a
              href={`https://maps.google.com/?q=${site.geo.lat},${site.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-primary transition-colors"
            >
              <FaLocationArrow className="text-primary shrink-0 text-xs" />
              <span>
                {site.address.area}, {site.address.city}
              </span>
            </a>
            <div className="flex items-center gap-2.5 text-sm text-gray-400">
              <FaMobileAlt className="text-primary shrink-0 text-xs" />
              <TrackedLink
                href={`tel:${site.phones[0].e164}`}
                eventName="click_call"
                eventParams={{ location: "footer", phone: site.phones[0].e164 }}
                className="hover:text-primary transition-colors"
              >
                {site.phones[0].display}
              </TrackedLink>
            </div>
            {site.email ? (
              <div className="flex items-center gap-2.5 text-sm text-gray-400">
                <FaEnvelope className="text-primary shrink-0 text-xs" />
                <a href={`mailto:${site.email}`} className="hover:text-primary transition-colors truncate">
                  {site.email}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-t border-dark-border">
        <div className="container py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.address.area}, {site.address.city}</p>
        </div>
      </div>
    </footer>
  );
}
