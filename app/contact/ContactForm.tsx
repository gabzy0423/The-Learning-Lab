"use client";

import { useState, type FormEvent } from "react";

const fieldStyle = "mt-2 block min-h-11 w-full rounded-lg border border-brand-charcoal/20 bg-white px-3 py-2 disabled:cursor-not-allowed";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"sent" | "error" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });

      if (!response.ok) throw new Error("Contact form submission failed");

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="relative">
      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-5 text-sm font-semibold sm:grid-cols-2">
        <legend className="sr-only">Contact form</legend>
        <label>First name *<input type="text" name="firstName" autoComplete="given-name" maxLength={80} required className={fieldStyle} /></label>
        <label>Last name *<input type="text" name="lastName" autoComplete="family-name" maxLength={80} required className={fieldStyle} /></label>
        <label className="sm:col-span-2">Company name (optional)<input type="text" name="companyName" autoComplete="organization" maxLength={160} className={fieldStyle} /></label>
        <label className="sm:col-span-2">Email *<input type="email" name="email" autoComplete="email" maxLength={254} required className={fieldStyle} /></label>
        <label className="sm:col-span-2">Phone (optional)<input type="tel" name="phone" autoComplete="tel" maxLength={40} className={fieldStyle} /></label>
        <label className="sm:col-span-2">Message *<textarea name="message" rows={4} maxLength={5000} required className={fieldStyle} /></label>
      </fieldset>
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={isSubmitting} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-mint-green px-5 text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-mint-green/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-blue disabled:cursor-wait disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Submit"}
      </button>
      {status === "sent" && <p role="status" className="mt-5 border-l-4 border-brand-mint-green bg-brand-mint-green/15 p-4 text-sm leading-relaxed">Thanks—your message has been sent.</p>}
      {status === "error" && <p role="alert" className="mt-5 border-l-4 border-rose-700 bg-rose-50 p-4 text-sm leading-relaxed text-rose-900">We couldn&apos;t send your message. Please try again or email info@learninglabph.com.</p>}
    </form>
  );
}
