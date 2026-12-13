import Image from "next/image";

const galleryColumns = [
  ["-rotate-6 translate-y-8", "bg-gradient-to-br from-brand-turquoise/80 to-brand-cyan-blue/70", "bg-gradient-to-br from-brand-mint-green/75 to-brand-turquoise/70"],
  ["-rotate-3 translate-y-4", "bg-gradient-to-br from-brand-charcoal/80 to-brand-cyan-blue/70", "bg-gradient-to-br from-brand-turquoise/80 to-brand-mint-green/60"],
  ["rotate-0", "bg-gradient-to-br from-brand-mint-green/80 to-brand-turquoise/70", "bg-gradient-to-br from-brand-cyan-blue/70 to-brand-charcoal/80"],
  ["rotate-3 translate-y-4", "bg-gradient-to-br from-brand-turquoise/75 to-brand-cyan-blue/70", "bg-gradient-to-br from-brand-mint-green/80 to-brand-turquoise/60"],
  ["rotate-6 translate-y-8", "bg-gradient-to-br from-brand-cyan-blue/70 to-brand-charcoal/80", "bg-gradient-to-br from-brand-turquoise/75 to-brand-mint-green/70"],
];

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

      <section className="mt-12 sm:mt-16" aria-labelledby="gallery-empty-heading">
        <div className="relative isolate flex min-h-[28rem] items-center justify-center overflow-hidden rounded-2xl bg-brand-charcoal px-6 py-14 text-center text-brand-white sm:min-h-[34rem] sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-3 overflow-hidden px-4 py-8 opacity-70 sm:grid-cols-5 sm:gap-5 sm:px-10 sm:py-12 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
            {galleryColumns.map(([tilt, ...tiles], index) => (
              <div key={index} className={`flex min-w-0 flex-col gap-3 sm:gap-5 ${index === 0 || index === 4 ? "hidden sm:flex" : ""} ${tilt}`}>
                {tiles.map((gradient, tileIndex) => (
                  <div key={tileIndex} className={`h-48 rounded-2xl border border-white/10 ${gradient} sm:h-64`} />
                ))}
              </div>
            ))}
          </div>
          <div className="relative z-10 max-w-xl rounded-2xl border border-white/15 bg-brand-charcoal/90 px-6 py-8 shadow-xl backdrop-blur-sm sm:px-10 sm:py-10">
            <h2 id="gallery-empty-heading" className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Gallery coming soon
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-white/80">
              We&apos;re preparing approved photos from The Learning Lab&apos;s workshops, events, and learning experiences. Check back soon for a closer look.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
