import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/ngo";

export function StoryCarousel() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setActive(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    const id = setInterval(() => embla.scrollNext(), 5200);
    return () => {
      clearInterval(id);
      embla.off("select", onSelect);
    };
  }, [embla]);

  const scroll = useCallback(
    (dir: -1 | 1) => (dir === 1 ? embla?.scrollNext() : embla?.scrollPrev()),
    [embla],
  );

  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 lg:py-32">
      <AnimatePresence>
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.24, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={projects[active]?.image}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/85 to-transparent" />

      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Impact stories"
            title="Seven programmes. One social family."
            inverted
          />
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Previous story"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors hover:bg-on-dark/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Next story"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors hover:bg-on-dark/10"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {projects.map((p, i) => (
              <article
                key={p.id}
                className={`group relative min-w-0 shrink-0 basis-[82%] overflow-hidden rounded-3xl transition-all duration-700 sm:basis-[52%] lg:basis-[33%] ${
                  i === active ? "scale-100 opacity-100" : "scale-[0.96] opacity-60"
                }`}
              >
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl">
                  <img
                    src={p.image}
                    alt={p.summary}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="eyebrow text-gold-soft">{p.kicker}</span>
                    <h3 className="mt-2 font-display text-xl leading-tight font-semibold text-on-dark">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-on-dark/70">
                      {p.summary}
                    </p>
                    <div className="mt-5 flex items-center gap-4">
                      <a
                        href="https://www.youtube.com/watch?v=vGL8OOhsp2M"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-on-dark/12 px-4 py-2 text-xs font-semibold text-on-dark backdrop-blur-md transition-colors hover:bg-on-dark/20"
                      >
                        <Play className="h-3 w-3" /> Watch story
                      </a>
                      <a
                        href={`/projects#${p.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold"
                      >
                        Read more <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
