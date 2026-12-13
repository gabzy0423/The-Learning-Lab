"use client";

import Image from "next/image";
import MasonryGrid from "@/components/ui/masonry-grid";

const galleryItems = [
  { src: "/assets/pages/about/gallery/learning-team-01.jpg", width: 1100, height: 619, alt: "Colleagues sharing ideas around a table in a bright office.", credit: "Vitaly Gariev", href: "https://unsplash.com/photos/diverse-team-collaborating-around-a-table-in-office-oiqFyLx_KDU" },
  { src: "/assets/pages/about/gallery/learning-team-02.jpg", width: 1100, height: 619, alt: "A facilitator writing on a whiteboard while colleagues follow along.", credit: "Vitaly Gariev", href: "https://unsplash.com/photos/team-collaborating-around-a-whiteboard-in-an-office-CdTQI-Nh7J4" },
  { src: "/assets/pages/about/gallery/learning-team-03.jpg", width: 1100, height: 619, alt: "Colleagues working together at a shared office desk.", credit: "Vitaly Gariev", href: "https://unsplash.com/photos/colleagues-collaborating-on-a-project-at-office-desks-Y5IPBlt2ou0" },
  { src: "/assets/pages/about/gallery/learning-team-04.jpg", width: 1100, height: 733, alt: "A group of colleagues discussing ideas around a conference table with laptops.", credit: "Ngital", href: "https://unsplash.com/photos/six-colleagues-collaborating-around-a-conference-table-with-laptops-RdEFWm0N84o" },
  { src: "/assets/pages/about/gallery/learning-team-05.jpg", width: 1100, height: 619, alt: "Business colleagues reviewing materials together at a meeting table.", credit: "Vitaly Gariev", href: "https://unsplash.com/photos/business-people-collaborating-in-a-modern-office-meeting-VRT8k7BJ7wk" },
  { src: "/assets/pages/about/gallery/learning-team-06.jpg", width: 1100, height: 619, alt: "A team sharing ideas during a collaborative office discussion.", credit: "Vitaly Gariev", href: "https://unsplash.com/photos/colleagues-collaborating-at-a-modern-office-desk-0iTp1WNlMGc" },
  { src: "/assets/pages/about/gallery/learning-team-07.jpg", width: 1100, height: 733, alt: "Coworkers working together around laptops in a bright office.", credit: "Fiqih Alfarish", href: "https://unsplash.com/photos/team-collaborating-on-laptops-in-modern-office-N3Bf0ArT5J0" },
  { src: "/assets/pages/about/gallery/learning-team-08.jpg", width: 1100, height: 1650, alt: "Colleagues taking part in a discussion around a meeting table.", credit: "Amari Shutters", href: "https://unsplash.com/photos/diverse-group-of-people-in-a-business-meeting-I-YvZzFmxVk" },
];

export default function GalleryMasonry() {
  return (
    <section className="mt-12 sm:mt-16" aria-labelledby="gallery-photos-heading">
      <div className="mb-8">
        <p className="flex items-center gap-3 text-sm font-bold text-brand-charcoal">
          <span aria-hidden="true" className="h-1 w-8 rounded-full bg-brand-mint-green" />
          Illustrative stock photography
        </p>
        <h2 id="gallery-photos-heading" className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
          Learning and collaboration
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-charcoal/70">
          These sample photos illustrate the gallery layout and do not depict actual Learning Lab events.
        </p>
      </div>
      <MasonryGrid
        items={galleryItems}
        className="columns-1 sm:columns-2 xl:columns-3"
        gap="1rem"
        renderItem={(item) => (
          <figure className="overflow-hidden rounded-2xl border border-brand-charcoal/10 bg-white shadow-sm">
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-xs text-brand-charcoal/65">
              Photo by <a href={item.href} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2">{item.credit} on Unsplash</a>
            </figcaption>
          </figure>
        )}
      />
    </section>
  );
}
