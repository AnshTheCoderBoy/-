import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { maskIds, OrganicMaskDefs } from "@/components/OrganicMask";
import kitsNight from "@/assets/story-kits-night.jpg.asset.json";
import blankets from "@/assets/story-blankets.jpg.asset.json";
import shoes from "@/assets/story-shoes.jpg.asset.json";
import handover from "@/assets/story-handover.jpg.asset.json";
import plantation from "@/assets/story-plantation.jpg.asset.json";

const videoUrl = "https://www.youtube.com/embed/vGL8OOhsp2M?si=PwTIUWHZv92WA5Ou";

const photos = [
  { src: kitsNight.url, caption: "Evening kit distribution with children at Bharsingi" },
  { src: blankets.url, caption: "Warm clothing handed over to students" },
  { src: shoes.url, caption: "School shoes for children in Narkhed block" },
  { src: handover.url, caption: "Blanket drive on the school ground" },
  { src: plantation.url, caption: "Volunteers planting saplings on campus" },
];

export function VideoSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px" });
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setActive(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const scroll = useCallback(
    (dir: -1 | 1) => (dir === 1 ? embla?.scrollNext() : embla?.scrollPrev()),
    [embla],
  );

  return (
    <section ref={ref} className="section-pad relative overflow-hidden bg-forest-deep">
      <OrganicMaskDefs />

      <div className="pointer-events-none absolute inset-0">
        <div
          aria-hidden
          className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-32 -bottom-40 h-[32rem] w-[32rem] rounded-full bg-leaf/10 blur-3xl"
        />
      </div>

      <div className="shell relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="eyebrow inline-flex items-center gap-2.5 text-gold-soft"
          >
            <span className="h-px w-8 bg-gold/50" />
            Watch our story
            <span className="h-px w-8 bg-gold/50" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-5 font-display text-[clamp(2rem,5vw,3.2rem)] leading-[1.05] font-semibold text-on-dark"
          >
            Jivhala in action
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-4 text-lg leading-relaxed text-on-dark/70"
          >
            A glimpse of the field work, community bonds and grassroots impact we are building
            together across Narkhed and Katol.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 max-w-5xl md:mt-16"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {/* slide 1 — video */}
              <div className="min-w-0 shrink-0 basis-full">
                <div
                  className="relative aspect-video w-full bg-black/30"
                  style={{ clipPath: `url(#${maskIds.cloud})` }}
                >
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={videoUrl}
                    title="Jivhala Sanstha — YouTube video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* photo slides */}
              {photos.map((p) => (
                <div key={p.src} className="min-w-0 shrink-0 basis-full">
                  <div
                    className="relative aspect-video w-full bg-black/30"
                    style={{ clipPath: `url(#${maskIds.cloud})` }}
                  >
                    <img
                      src={p.src}
                      alt={p.caption}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 to-transparent px-8 pt-16 pb-10 text-center">
                      <p className="text-sm text-on-dark/85">{p.caption}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => scroll(-1)}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors hover:bg-on-dark/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {[{ key: "video" }, ...photos.map((p) => ({ key: p.src }))].map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => embla?.scrollTo(i)}
                  aria-label={i === 0 ? "Show video" : `Show photo ${i}`}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === active ? "w-9 bg-gold" : "w-4 bg-on-dark/25 hover:bg-on-dark/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => scroll(1)}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors hover:bg-on-dark/10"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            {active === 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs text-on-dark/55">
                <Play className="h-3 w-3" /> Film
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
