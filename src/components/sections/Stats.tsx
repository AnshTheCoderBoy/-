import { motion } from "framer-motion";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { stats } from "@/data/ngo";

export function Stats() {
  return (
    <section className="section-pad relative overflow-hidden bg-secondary">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 h-[34rem] w-[34rem] bg-primary/8 blur-3xl"
        style={{ animation: "var(--animate-blob)" }}
      />
      <div className="shell relative">
        <SectionHeading
          eyebrow="Impact at a glance"
          title="Numbers audited, reported and answerable."
          lead="Every figure below is drawn from the official NGO Profile 2026–27 and the audited accounts of FY 2022–23 to 2024–25."
        />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="group relative">
                <span className="absolute -top-4 left-0 h-px w-full bg-border transition-colors duration-500 group-hover:bg-primary/50" />
                <p className="font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-none font-bold text-primary tabular-nums">
                  <Counter
                    value={s.value}
                    prefix={s.prefix ?? ""}
                    suffix={s.suffix ?? ""}
                    raw={s.raw ?? false}
                  />
                </p>
                <p className="mt-3 font-display text-sm font-semibold text-foreground">{s.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
