import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Compass, Eye, Target } from "lucide-react";
import { useRef, useState } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { org, workingAreas } from "@/data/ngo";
import hero from "@/assets/hero-plantation.jpg";

const pillars = [
  { Icon: Eye, label: "Vision", body: org.vision },
  { Icon: Target, label: "Mission", body: org.mission },
  { Icon: Compass, label: "Objective", body: org.objective },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "8%"]);

  return (
    <section ref={ref} className="section-pad relative overflow-hidden">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* organic image */}
        <Reveal>
          <div className="relative">
            <motion.div
              aria-hidden
              className="absolute -inset-6 bg-primary/10"
              style={{ animation: "var(--animate-blob)" }}
            />
            <div
              className="relative aspect-4/5 overflow-hidden"
              style={{ clipPath: "url(#mask-organic)" }}
            >
              <motion.img
                src={hero}
                alt="Villagers of Bharsingi planting a sapling together"
                loading="lazy"
                width={1600}
                height={1008}
                style={{ y }}
                className="h-[112%] w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-6 left-4 rounded-2xl px-5 py-4 shadow-elegant">
              <p className="font-display text-3xl font-bold text-primary">2010</p>
              <p className="text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase">
                Registered at Bharsingi
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About the Sanstha"
            title="A village institution built for the long horizon."
          />

          <div className="mt-7 space-y-4 text-[1.02rem] leading-relaxed text-muted-foreground">
            <p>{org.about[0]}</p>
            <motion.div
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 overflow-hidden"
            >
              <p>{org.about[1]}</p>
              <p>{org.about[2]}</p>
            </motion.div>
          </div>

          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
          >
            {expanded ? "Read less" : "Read more"}
            <ArrowRight
              className={`h-4 w-4 transition-transform duration-500 ${expanded ? "-rotate-90" : ""}`}
            />
          </button>

          <div className="mt-12 space-y-3">
            {pillars.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.08}>
                <div className="group flex gap-4 rounded-3xl border bg-card p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <p.Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-primary">{p.label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10">
              <p className="eyebrow text-muted-foreground">17 Working Areas</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {workingAreas.map((w) => (
                  <span
                    key={w}
                    className="rounded-full border bg-secondary px-3.5 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10">
            <MagneticButton to="/about" variant="outline">
              Full organisation profile <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
