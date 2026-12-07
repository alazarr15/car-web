"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { trackEvent } from "@/lib/analytics";

interface ContactFormProps {
  vehicleSlug?: string;
  vehicleLabel?: string;
}

export function ContactForm({ vehicleSlug, vehicleLabel }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inputClass =
    "w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-dark-border focus:border-primary outline-none py-3 text-sm text-black dark:text-white placeholder-gray-400 transition-colors duration-200";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const formEl = formRef.current;
    if (!formEl) return;

    const data = new FormData(formEl);
    // Honeypot check
    if (String(data.get("company_website") ?? "").trim() !== "") {
      setSent(true);
      return;
    }

    const name = String(data.get("from_name") ?? "").trim();
    const email = String(data.get("from_email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMsg(
        "Contact form email service is not configured yet. Please call or message us on Telegram."
      );
      return;
    }

    setSending(true);
    try {
      await emailjs.sendForm(serviceId, templateId, formEl, { publicKey });
      trackEvent("submit_inquiry", vehicleSlug ? { vehicle_slug: vehicleSlug } : undefined);
      setSent(true);
      formEl.reset();
    } catch {
      setErrorMsg("Something went wrong sending your message. Please try calling us directly.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          We&apos;ll get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-primary text-sm underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      {vehicleSlug ? (
        <input type="hidden" name="vehicle_slug" value={vehicleSlug} />
      ) : null}

      <div>
        <label htmlFor="from_name" className="sr-only">Your Name</label>
        <input
          id="from_name"
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="from_email" className="sr-only">Your Email</label>
        <input
          id="from_email"
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="phone" className="sr-only">Phone Number</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          placeholder="Phone Number (optional)"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="sr-only">Your Message</label>
        <textarea
          id="message"
          name="message"
          placeholder={
            vehicleLabel
              ? `I am interested in the ${vehicleLabel}. Please share availability and details.`
              : "Your Message"
          }
          defaultValue={
            vehicleLabel
              ? `I am interested in the ${vehicleLabel}. Please share availability and details.`
              : ""
          }
          rows={4}
          required
          className={`${inputClass} resize-none`}
        />
      </div>

      {errorMsg ? (
        <p role="alert" className="text-red-500 text-sm">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="w-full bg-primary hover:bg-primary-dark text-black font-bold py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 cursor-pointer"
      >
        {sending ? "Sending..." : "SEND MESSAGE"}
      </button>
    </form>
  );
}
