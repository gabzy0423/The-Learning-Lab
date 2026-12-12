import Image from "next/image";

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
    </main>
  );
}
