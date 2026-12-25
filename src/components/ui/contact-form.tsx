"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/constants";

type Status = "idle" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const topic = String(form.get("subject") ?? "").trim();
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(topic || `New enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  const fieldClasses =
    "gold-outline-focus w-full rounded-lg border border-surface-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-gold";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
          Full Name
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" className={fieldClasses} placeholder="Your name" />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
          Email Address
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={fieldClasses} placeholder="you@example.com" />
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-foreground">
          Subject
        </label>
        <input id="subject" name="subject" type="text" autoComplete="off" className={fieldClasses} placeholder="How can we help?" />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClasses}
          placeholder="Tell us about your project or enquiry"
        />
      </div>

      <button
        type="submit"
        className="gold-outline-focus gold-gradient w-full rounded-full px-7 py-3 text-sm font-semibold text-charcoal transition-transform hover:scale-[1.02]"
      >
        Send Message
      </button>

      <p role="status" aria-live="polite" className="text-sm text-muted">
        {status === "sent"
          ? "Your email client has been opened with your message ready to send."
          : `We typically respond within 1 business day. You can also email us directly at ${siteConfig.email}.`}
      </p>
    </form>
  );
}
