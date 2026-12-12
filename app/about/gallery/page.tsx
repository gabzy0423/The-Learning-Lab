import Image from "next/image";

export default function GalleryPage() {
  return (
    <main className="about-page mx-auto min-h-[70vh] w-full max-w-7xl px-7 py-20 sm:px-10 2xl:px-0">
      <section
        className="relative isolate overflow-hidden rounded-2xl bg-brand-charcoal px-7 py-16 text-center text-brand-white sm:px-10 sm:py-20 lg:py-24"
        aria-labelledby="gallery-heading"
      >
        <Image
          src="/assets/pages/about/gallery-banner.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="pointer-events-none absolute inset-0 -z-20 size-full object-cover opacity-40"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-charcoal/85 sm:bg-brand-charcoal/80 lg:bg-brand-charcoal/70" />
        <div className="relative z-10">
        <p className="flex items-center justify-center gap-3 text-sm font-bold">
          <span aria-hidden="true" className="h-1 w-8 rounded-full bg-brand-mint-green" />
          About The Learning Lab
        </p>
        <h1 id="gallery-heading" className="mt-4 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[clamp(3rem,4.7vw,4rem)]">
          Moments of learning, <span className="text-brand-mint-green">growth, and connection.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-white/85">
          A look at our workshops, events, and shared learning moments.
        </p>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-brand-charcoal/10 bg-brand-charcoal/[0.03] px-6 py-16 text-center sm:mt-16 sm:px-10 sm:py-20" aria-labelledby="gallery-empty-heading">
        <h2 id="gallery-empty-heading" className="font-heading text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
          Gallery coming soon
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-charcoal/70">
          We&apos;re preparing approved photos from The Learning Lab&apos;s workshops, events, and learning experiences. Check back soon for a closer look.
        </p>
      </section>
    </main>
  );
}
