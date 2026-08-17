import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, ChevronDown, Heart, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Counter } from "@/components/Counter";
import { MagneticButton } from "@/components/MagneticButton";
import { heroSlides, org } from "@/data/ngo";
import { useI18n } from "@/lib/i18n";

const leaves = [
  { left: "8%", delay: 0, size: 26, dur: 15 },
  { left: "22%", delay: 3, size: 18, dur: 19 },
  { left: "41%", delay: 6, size: 30, dur: 17 },
  { left: "63%", delay: 1.5, size: 20, dur: 21 },
  { left: "78%", delay: 4.5, size: 24, dur: 16 },
  { left: "91%", delay: 8, size: 16, dur: 23 },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5600);
    return () => clearInterval(id);
  }, []);

  const slide = heroSlides[index]!;

  return (
    <section
      ref={ref}
      onMouseMove={(e) =>
        setPointer({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        })
      }
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep pt-32 pb-24 lg:items-center lg:pb-28"
    >
      {/* cinematic backdrop */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <AnimatePresence mode="sync">
          <motion.img
            key={slide.image}
            src={slide.image}
            alt={slide.caption}
            width={1600}
            height={1008}
            initial={{ opacity: 0, scale: 1.16, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1.04, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(14px)" }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep via-forest-deep/78 to-navy/55" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_20%_70%,transparent,oklch(0.19_0.04_158/0.78))]" />
      </motion.div>

      {/* floating leaves + particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {leaves.map((l, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            className="absolute text-leaf/35"
            style={{ left: l.left, width: l.size, height: l.size }}
            initial={{ top: "-8%", rotate: 0, opacity: 0 }}
            animate={{ top: "108%", rotate: 420, opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: l.dur, delay: l.delay, repeat: Infinity, ease: "linear" }}
          >
            <path
              d="M12 2C6 4 3 9 3 14c0 4 3 8 9 8 0-7 3-13 9-16-3-3-6-4-9-4Z"
              className="fill-current"
            />
          </motion.svg>
        ))}
        {[...Array(18)].map((_, i) => (
          <motion.span
            key={`p-${i}`}
            className="absolute h-1 w-1 rounded-full bg-gold/50"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ opacity: [0.1, 0.7, 0.1], scale: [1, 1.8, 1] }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <motion.div
        className="shell relative z-10 grid items-end gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
        style={{ y: contentY, opacity: fade }}
      >
        {/* left */}
        <div
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
            transition: "transform 400ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-on-dark/20 bg-on-dark/5 px-4 py-2 text-gold-soft backdrop-blur-md"
          >
            <BadgeCheck className="h-3.5 w-3.5" />
            {t("label.registered")} · 12A · 80G
          </motion.span>

          <h1 className="mt-7 font-display text-[clamp(2.5rem,7.2vw,5.6rem)] leading-[0.96] font-semibold text-on-dark">
            {[t("hero.line1"), t("hero.line2"), t("hero.line3")].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: 0.45 + i * 0.14, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  {i === 2 ? <span className="text-gradient-gold">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9 }}
            className="mt-7 max-w-xl text-[1.03rem] leading-relaxed text-on-dark/72"
          >
            {org.tagline} — from Bharsingi, Narkhed in Nagpur district, Jivhala Sanstha has served rural
            women, farmers, children and elders since {org.established}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton to="/donate" variant="gold">
              <Heart className="h-4 w-4" /> {t("hero.cta.donate")}
            </MagneticButton>
            <MagneticButton to="/projects" variant="glass">
              {t("hero.cta.projects")} <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/volunteer" variant="glass">
              <Play className="h-3.5 w-3.5" /> {t("hero.cta.volunteer")}
            </MagneticButton>
          </motion.div>

          <div className="mt-12 flex items-center gap-3">
            {heroSlides.map((s, i) => (
              <button
                key={s.kicker}
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.kicker}`}
                className="group flex items-center gap-2"
              >
                <span
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === index ? "w-10 bg-gold" : "w-4 bg-on-dark/25 group-hover:bg-on-dark/50"
                  }`}
                />
              </button>
            ))}
            <AnimatePresence mode="wait">
              <motion.span
                key={slide.kicker}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="ml-2 font-display text-[0.7rem] font-semibold tracking-[0.2em] text-on-dark/60 uppercase"
              >
                {slide.kicker}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* right — credentials glass card */}
        <motion.aside
          initial={{ opacity: 0, y: 44, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.2, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transform: `translate3d(${pointer.x * 14}px, ${pointer.y * 12}px, 0)`,
          }}
          className="glass-dark rounded-3xl p-7 shadow-lift lg:p-8"
        >
          <p className="eyebrow text-gold-soft">Trust & Compliance</p>
          <div className="mt-6 space-y-4">
            {[
              { k: "Registration", v: org.registration },
              { k: "12A", v: org.reg12A },
              { k: "80G", v: org.reg80G },
              { k: "PAN", v: org.pan },
              { k: "CSR-1 (MCA)", v: org.csrNumber },
              { k: org.iso.standard, v: `Cert. ${org.iso.certificateNo}` },
            ].map((row) => (

              <div key={row.k} className="border-b border-on-dark/10 pb-3">
                <p className="text-[0.62rem] tracking-[0.2em] text-on-dark/50 uppercase">{row.k}</p>
                <p className="mt-1 font-display text-[0.95rem] font-semibold break-all text-on-dark">
                  {row.v}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 grid grid-cols-2 gap-4">
            <div>
              <p className="font-display text-4xl font-bold text-gold">
                <Counter value={16} suffix="+" />
              </p>
              <p className="mt-1 text-[0.7rem] tracking-wide text-on-dark/60 uppercase">
                {t("label.years")}
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold text-on-dark">
                <Counter value={17} />
              </p>
              <p className="mt-1 text-[0.7rem] tracking-wide text-on-dark/60 uppercase">
                Working Areas
              </p>
            </div>
          </div>
        </motion.aside>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 lg:flex"
      >
        <span className="text-[0.6rem] tracking-[0.28em] text-on-dark/45 uppercase">
          {t("hero.scroll")}
        </span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown className="h-4 w-4 text-on-dark/60" />
        </motion.span>
      </motion.div>
    </section>
  );
}
