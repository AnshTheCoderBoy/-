import { Newspaper } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import clip1 from "@/assets/press-school-supplies.jpg.asset.json";
import clip2 from "@/assets/press-tiffin-boxes.jpg.asset.json";

const clippings = [
  {
    src: clip1.url,
    alt: "Marathi newspaper clipping: Jivhala Sanstha distributes school stationery to students in Bharsingi",
    title: "'जिव्हाळा'तर्फे विद्यार्थ्यांना शालेय साहित्य वितरित",
    body: "Stw. Shakuntalatai Potode Public School, Bharsingi — school stationery distributed to students with Aasman Foundation, in the presence of Secretary Sudarshan Potode.",
    meta: "Bharsingi · Local daily",
  },
  {
    src: clip2.url,
    alt: "Lokmat newspaper clipping: tiffin boxes distributed to Ashramshala students by Jivhala Sanstha",
    title: "आश्रमशाळेत विद्यार्थ्यांना टिफिन बॉक्सचे वाटप",
    body: "Government Ashramshala, Moragad — tiffin boxes handed to students along with guidance on hygiene, discipline and the value of education.",
    meta: "Lokmat · 21 April 2026",
  },
];

export function PressClippings() {
  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Press archive"
          title="Newspaper clippings from the field."
          lead="Coverage of Jivhala Sanstha's programmes in regional dailies, reproduced as published."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {clippings.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <figure className="glass group h-full overflow-hidden rounded-3xl p-4 shadow-soft sm:p-5">
                <div className="overflow-hidden rounded-2xl bg-secondary">
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="mx-auto max-h-[30rem] w-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-2 pt-5 pb-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-primary uppercase">
                    <Newspaper className="h-3 w-3" /> {c.meta}
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-snug font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
