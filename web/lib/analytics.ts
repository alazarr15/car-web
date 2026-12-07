"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackingEventName =
  | "click_call"
  | "click_telegram"
  | "click_whatsapp"
  | "submit_inquiry"
  | "view_vehicle";

export function trackEvent(
  eventName: TrackingEventName,
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params ?? {});
}
