import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, rise } from "@/components/universe/PageShell";
import { PhotoFrame, useLightbox } from "@/components/universe/Photos";
import { galleryPhotos, photos } from "@/content/photos";
import { memories } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/memories")({
  head: () => pageHead("Little Moments, Big Memories — For Hanss", "A small scrapbook of pictures, each with its own little charm."),
  component: MemoriesPage,
});

function MemoriesPage() {
  const lightbox = useLightbox(galleryPhotos);
  return (
    <PageShell path="/memories" intro={memories.intro}>
      {/* Layered polaroids */}
      <motion.section className="relative mx-auto h-[25.5rem] w-full max-w-sm sm:h-[30rem]" {...rise} aria-label="Scrapbook">
        <div className="absolute left-0 top-6 w-[54%]">
          <PhotoFrame photo={photos.oldMemory} onOpen={lightbox.open} rotate={-6} priority />
        </div>
        <div className="absolute right-0 top-0 w-[54%]">
          <PhotoFrame photo={photos.nightSparkle} onOpen={lightbox.open} rotate={5} priority />
        </div>
        <div className="absolute bottom-0 left-1/2 w-[56%] -translate-x-1/2">
          <PhotoFrame photo={photos.peachPortrait} onOpen={lightbox.open} rotate={-2} />
        </div>
        <span aria-hidden="true" className="absolute left-[44%] top-1 h-6 w-16 -rotate-6 bg-gold/40 backdrop-blur-sm" />
      </motion.section>
      <p className="mt-4 text-center text-xs text-muted-foreground">Tap any picture to see it properly.</p>

      {/* Vintage cards */}
      <section className="mt-14 grid grid-cols-2 gap-3 sm:gap-5">
        <motion.div className="pt-8" {...rise}>
          <PhotoFrame photo={photos.happyMoment} onOpen={lightbox.open} variant="vintage" aspect="3 / 4" />
        </motion.div>
        <motion.div {...rise}>
          <PhotoFrame photo={photos.nightLights} onOpen={lightbox.open} variant="vintage" aspect="3 / 4" />
        </motion.div>
        <motion.div className="col-span-2 mx-auto w-full max-w-xs" {...rise}>
          <PhotoFrame photo={photos.glasses} onOpen={lightbox.open} variant="vintage" aspect="4 / 5" />
        </motion.div>
      </section>

      {/* Keepsakes */}
      <motion.section className="glass mt-14 rounded-3xl p-5" {...rise}>
        <h2 className="text-center font-script text-5xl font-normal text-gold">{memories.keepsakesTitle}</h2>
        <p className="mt-1 text-center font-display text-lg italic text-muted-foreground">{memories.keepsakesLine}</p>
        <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:gap-5">
          <PhotoFrame photo={photos.class8Letter} onOpen={lightbox.open} variant="plain" />
          <PhotoFrame photo={photos.lockets} onOpen={lightbox.open} variant="plain" aspect={String(photos.class8Letter.ratio)} />
        </div>
      </motion.section>
      {lightbox.element}
    </PageShell>
  );
}
