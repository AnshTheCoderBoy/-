import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Reveal, RevealText } from "@/components/Reveal";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden pt-32 pb-16 lg:min-h-[70vh] lg:pb-24">
      <motion.img
        src={image}
        alt={imageAlt}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/80 to-forest-deep/35" />

      <div className="shell relative">
        <Reveal>
          <nav className="mb-6 flex items-center gap-1.5 text-[0.7rem] tracking-[0.16em] text-on-dark/60 uppercase">
            <Link to="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold">{eyebrow}</span>
          </nav>
        </Reveal>
        <h1 className="max-w-4xl text-[clamp(2.2rem,6vw,4.6rem)] leading-[1.02] font-semibold text-on-dark">
          <RevealText text={title} />
        </h1>
        {lead && (
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-on-dark/70">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
