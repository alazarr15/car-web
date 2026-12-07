"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type TrackingEventName } from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  eventName?: TrackingEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function TrackedLink({
  href,
  eventName,
  eventParams,
  className,
  target,
  rel,
  ariaLabel,
  children,
}: TrackedLinkProps) {
  const isExternal =
    href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

  const handleClick = () => {
    if (eventName) {
      trackEvent(eventName, eventParams);
    }
  };

  if (isExternal) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
