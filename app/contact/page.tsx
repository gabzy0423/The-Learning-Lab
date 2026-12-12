import Image from "next/image";
import { PhoneIcon } from "@heroicons/react/24/outline";
import { Mail } from "lucide-react";
import { LogoMarquee } from "@/components/home/LogoMarquee";

const fieldStyle = "mt-2 block min-h-11 w-full rounded-lg border border-brand-charcoal/20 bg-white px-3 py-2 disabled:cursor-not-allowed";

export default function ContactPage() {
  return (
    <main className="min-h-[70vh] bg-brand-white text-brand-charcoal">
      <section className="relative isolate overflow-hidden border-b border-brand-charcoal/10 text-brand-white">
        <Image
          src="/assets/pages/contact/contact-banner.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none absolute inset-0 -z-20 size-full object-cover opacity-40"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-charcoal/85 sm:bg-brand-charcoal/80 lg:bg-brand-charcoal/70" />
        <div className="relative z-10 mx-auto max-w-[80rem] px-7 py-20 sm:px-10 sm:py-24 lg:px-0 lg:py-28">
          <p className="flex items-center gap-3 text-sm font-bold text-brand-white">
            <span aria-hidden="true" className="h-1 w-8 rounded-full bg-brand-mint-green" />
            Let&apos;s Connect
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Get in <span className="text-brand-mint-green">Touch</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-brand-white/85">
            Have a question or want to explore how we can support your learning needs? We&apos;d be glad to hear from you.
          </p>
        </div>
      </section>
      <section aria-labelledby="contact-help" className="mx-auto grid max-w-[80rem] gap-10 px-7 pb-10 pt-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-0 lg:pb-12 lg:pt-20">
        <div id="contact-details">
          <h2 id="contact-help" className="max-w-md font-heading text-5xl font-extrabold tracking-tight sm:text-6xl">How can we <span className="block text-brand-mint-green">help you <span className="text-brand-charcoal">today?</span></span></h2>
          <p className="mt-5 max-w-md leading-relaxed text-brand-charcoal/75">Questions about our learning programs or services? Email or call us using the details below.</p>
          <address className="mt-8 grid w-fit gap-5 not-italic">
            {[
              { label: "Email", value: "info@learninglabph.com", href: "mailto:info@learninglabph.com", Icon: Mail },
              { label: "Phone", value: "+63 919 910 6434", href: "tel:+639199106434", Icon: PhoneIcon },
            ].map(({ label, value, href, Icon }) => (
              <a key={label} href={href} className="group flex w-full items-center gap-4 rounded-2xl border border-brand-charcoal/10 bg-brand-charcoal/[0.03] p-4 pr-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-blue">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-mint-green/20"><Icon aria-hidden="true" className="size-6" /></span>
                <span><span className="block text-sm text-brand-charcoal/70">{label}</span><strong className="group-hover:underline">{value}</strong></span>
              </a>
            ))}
            <a href="https://www.facebook.com/thelearninglabph" target="_blank" rel="noreferrer" className="group flex w-full items-center gap-4 rounded-2xl border border-brand-charcoal/10 bg-brand-charcoal/[0.03] p-4 pr-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-blue">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-mint-green/20"><Image src="/assets/icons/facebook.svg" alt="" width={24} height={24} aria-hidden="true" className="brightness-0" /></span>
              <span><span className="block text-sm text-brand-charcoal/70">Facebook</span><strong className="group-hover:underline">The Learning Lab</strong></span>
            </a>
          </address>
        </div>
        <div className="rounded-2xl border border-brand-charcoal/15 bg-brand-charcoal/[0.03] p-6 sm:p-8">
          <p id="form-status" className="mb-6 border-l-4 border-brand-mint-green pl-4 text-sm leading-relaxed">
            Form submissions aren&apos;t available yet. Please email or call us using the <a href="#contact-details" className="font-bold underline">contact details here</a>.
          </p>
          <fieldset disabled aria-describedby="form-status" className="grid min-w-0 gap-5 text-sm font-semibold sm:grid-cols-2">
            <legend className="sr-only">Contact form preview</legend>
            <label>First name *<input type="text" required className={fieldStyle} /></label>
            <label>Last name *<input type="text" required className={fieldStyle} /></label>
            <label className="sm:col-span-2">Email *<input type="email" required className={fieldStyle} /></label>
            <label className="sm:col-span-2">Phone (optional)<input type="tel" className={fieldStyle} /></label>
            <label className="sm:col-span-2">Message *<textarea required rows={4} className={fieldStyle} /></label>
          </fieldset>
        </div>
      </section>
      <div className="pb-10">
        <LogoMarquee showLabel={false} />
      </div>
    </main>
  );
}
