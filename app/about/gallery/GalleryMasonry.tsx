"use client";

import Image from "next/image";
import MasonryGrid from "@/components/ui/masonry-grid";

const galleryItems = [
  { src: "/assets/pages/gallery/0c1e5cc0-c90f-4c86-a966-acfa7a2a78a9.jpg", width: 1571, height: 2048, alt: "The Learning Lab team at their event booth." },
  { src: "/assets/pages/gallery/48265c6e-2247-408b-96a0-6e9379fa0b4c.jpg", width: 2048, height: 1152, alt: "Participants posing together after a learning session." },
  { src: "/assets/pages/gallery/757b989b-dd1f-41f4-a37a-a992f1929892.jpg", width: 2048, height: 1354, alt: "A facilitator speaking with participants during a workshop activity." },
  { src: "/assets/pages/gallery/50c00263-397d-470a-bb75-66f0d9f37f0a.jpg", width: 1270, height: 618, alt: "Participants gathered for a training on negotiation and communication." },
  { src: "/assets/pages/gallery/e51ea2a3-43d7-4a14-9aed-15b4eb6b1476.jpg", width: 1536, height: 2048, alt: "Participants talking in small groups during a learning activity." },
  { src: "/assets/pages/gallery/519637e3-e7c0-4914-9705-f492bb3d4bcc.jpg", width: 2048, height: 1366, alt: "Workshop participants posing together in a training room." },
  { src: "/assets/pages/gallery/dd77ede9-09e7-4fcf-a547-65bb11ff6174.jpg", width: 1376, height: 913, alt: "A participant sharing with a seated group during a session." },
  { src: "/assets/pages/gallery/a2323968-6c74-4953-8218-e16f942d6361.jpg", width: 2048, height: 1536, alt: "A group posing together in a conference room." },
  { src: "/assets/pages/gallery/c4e548ae-0428-4050-9c5f-f69b55b57e38.jpg", width: 2048, height: 1150, alt: "Participants listening together at tables during a workshop." },
];

export default function GalleryMasonry() {
  return (
    <section className="mt-12 sm:mt-16" aria-labelledby="gallery-photos-heading">
      <div className="mb-8">
        <p className="flex items-center gap-3 text-sm font-bold text-brand-charcoal">
          <span aria-hidden="true" className="h-1 w-8 rounded-full bg-brand-mint-green" />
          Gallery highlights
        </p>
        <h2 id="gallery-photos-heading" className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-brand-charcoal sm:text-5xl">
          Learning <span className="text-brand-mint-green">in action</span>
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-charcoal/70">
          A look at our workshops, events, and shared learning experiences.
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
          </figure>
        )}
      />
    </section>
  );
}
