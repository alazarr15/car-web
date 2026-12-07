"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BiSolidSun, BiSolidMoon } from "react-icons/bi";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { TrackedLink } from "./TrackedLink";
import { getSite } from "@/lib/content";

export function Navbar() {
  const site = getSite();
  const pathname = usePathname();
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "CARS", href: "/cars/" },
    ...(site.servicesVerified ? [{ name: "CONSULTANCY", href: "/consultancy/" }] : []),
    { name: "ABOUT", href: "/about/" },
    { name: "CONTACT", href: "/contact/" },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    if (theme === "dark") {
      el.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      el.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-dark/95 backdrop-blur-md shadow-lg border-b border-gray-100 dark:border-dark-border"
          : "bg-white/80 dark:bg-dark/80 backdrop-blur-sm"
      }`}
    >
      <div className="container py-3 md:py-0">
        <div className="flex justify-between items-center">
          <Link href="/" aria-label={`${site.name} Home`}>
            <Image
              src="/images/mogess.webp"
              alt={site.name}
              width={115}
              height={56}
              className="h-12 md:h-14 w-auto object-contain"
              priority
            />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {navLinks.map(({ name, href }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname?.startsWith(href);
                return (
                  <li key={href} className="py-4">
                    <Link
                      href={href}
                      className={`text-xs font-semibold tracking-widest transition-colors duration-300 relative group ${
                        isActive
                          ? "text-secondary dark:text-primary"
                          : "text-black dark:text-white hover:text-secondary dark:hover:text-primary"
                      }`}
                    >
                      {name}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-secondary dark:bg-primary transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
              <li>
                <TrackedLink
                  href={`tel:${site.phones[0].e164}`}
                  eventName="click_call"
                  eventParams={{ location: "navbar" }}
                  className="ml-2 bg-primary text-black text-xs font-bold px-5 py-2.5 rounded-full hover:bg-primary-dark transition-all duration-300 tracking-wide"
                >
                  CALL NOW
                </TrackedLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="p-1.5 text-xl text-black dark:text-white hover:text-primary transition-colors"
                >
                  {theme === "dark" ? <BiSolidSun /> : <BiSolidMoon />}
                </button>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="text-xl text-black dark:text-white"
            >
              {theme === "dark" ? <BiSolidSun /> : <BiSolidMoon />}
            </button>
            <button
              type="button"
              onClick={() => setShowMenu((prev) => !prev)}
              aria-label={showMenu ? "Close menu" : "Open menu"}
              className="text-black dark:text-white"
            >
              {showMenu ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
            </button>
          </div>
        </div>
      </div>

      {showMenu && (
        <div className="lg:hidden bg-white dark:bg-dark-card border-t border-gray-100 dark:border-dark-border px-6 py-6 space-y-4">
          <nav aria-label="Mobile Navigation">
            <ul className="space-y-3">
              {navLinks.map(({ name, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setShowMenu(false)}
                    className="block py-2 text-sm font-semibold tracking-widest text-black dark:text-white hover:text-primary"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            {site.phones.map((phone) => (
              <TrackedLink
                key={phone.e164}
                href={`tel:${phone.e164}`}
                eventName="click_call"
                eventParams={{ location: "mobile_menu", phone: phone.e164 }}
                className="text-center bg-primary text-black font-bold py-2.5 rounded-full text-sm"
              >
                Call {phone.display}
              </TrackedLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
