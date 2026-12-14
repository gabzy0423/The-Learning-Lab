import Image from "next/image";
import GalleryMasonry from "./GalleryMasonry";

const galleryReels = [
  { title: "Coaching & Mentoring Highlights", file: "coaching-mentoring-highlights", width: 720, height: 960 },
  { title: "Group Activities", file: "group-activities", width: 720, height: 1280 },
  { title: "Actions over Words", file: "actions-over-words", width: 720, height: 1280 },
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
        <div className="about-banner-copy relative z-10">
          <p className="flex items-center justify-center gap-3 text-sm font-bold">
            <span aria-hidden="true" className="h-1 w-8 rounded-full bg-brand-mint-green" />
            About The Learning Lab
          </p>
          <h1 id="gallery-heading" className="mt-4 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[clamp(3rem,4.7vw,4rem)]">
            Moments of learning, <span className="text-brand-mint-green">growth, and connection.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-white/85">
            Explore moments of learning and collaboration from The Learning Lab.
          </p>
        </div>
      </section>

      <GalleryMasonry />

      <section className="mt-10 sm:mt-12" aria-labelledby="gallery-videos-heading">
        <h2 id="gallery-videos-heading" className="font-heading text-4xl font-extrabold tracking-tight text-brand-charcoal sm:text-5xl">
          Learning <span className="text-brand-mint-green">in motion</span>
        </h2>
        <div className="mt-5 grid max-w-4xl items-start gap-4 md:grid-cols-3">
          {galleryReels.map(({ title, file, width, height }) => (
            <figure key={file} className="overflow-hidden rounded-2xl border border-brand-charcoal/10 bg-white shadow-sm">
              <figcaption id={`${file}-title`} className="px-4 py-3 font-heading text-base font-bold text-brand-charcoal">
                {title}
              </figcaption>
              <video
                aria-labelledby={`${file}-title`}
                className="block h-auto w-full bg-brand-charcoal"
                width={width}
                height={height}
                poster={`/assets/pages/gallery/${file}.jpg`}
                controls
                playsInline
                preload="none"
              >
                <source src={`/assets/mp4/${file}.mp4`} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
