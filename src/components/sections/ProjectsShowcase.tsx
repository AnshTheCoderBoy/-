import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Images, Play, Share2 } from "lucide-react";
import { useRef } from "react";
import { Reveal, RevealText } from "@/components/Reveal";
import { maskIds } from "@/components/OrganicMask";
import { projects, type Project } from "@/data/ngo";

function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "10%"]);
  const flip = index % 2 === 1;

  const share = () => {
    const url = `${window.location.origin}/projects#${project.id}`;
    if (navigator.share) void navigator.share({ title: project.title, url });
    else void navigator.clipboard.writeText(url);
  };

  return (
    <section
      ref={ref}
      id={project.id}
      className="relative scroll-mt-28 border-b py-20 last:border-b-0 lg:py-28"
    >
      <div
        className={`shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div>
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2.5 text-primary">
              <span className="h-px w-8 bg-primary/50" />
              {String(index + 1).padStart(2, "0")} · {project.kicker}
            </span>
          </Reveal>
          <h3 className="mt-5 text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.05] font-semibold">
            <RevealText text={project.title} />
          </h3>
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              {project.detail.map((d) => (
                <p key={d.slice(0, 24)}>{d}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-8 space-y-2.5">
              {project.achievements.map((a) => (
                <li key={a} className="flex gap-3 text-sm text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.22}>
            <dl className="mt-9 grid grid-cols-3 gap-4 rounded-3xl border bg-card p-5 shadow-soft">
              {project.impact.map((m) => (
                <div key={m.label} className="min-w-0">
                  <dt className="text-[0.6rem] tracking-[0.16em] text-muted-foreground uppercase">
                    {m.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-semibold text-primary">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.youtube.com/watch?v=vGL8OOhsp2M"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
              >
                <Play className="h-3 w-3" /> YouTube
              </a>
              <a
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Images className="h-3.5 w-3.5" /> Gallery
              </a>
              <button
                onClick={share}
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Share2 className="h-3.5 w-3.5" /> Share
              </button>
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-primary"
              >
                Partner with us <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* masked visual */}
        <Reveal delay={0.08}>
          <motion.div
            className="relative"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full bg-primary/12 blur-3xl"
            />
            <div
              className="relative aspect-square overflow-hidden"
              style={{ clipPath: `url(#${maskIds[project.mask]})` }}
            >
              <motion.img
                src={project.image}
                alt={project.summary}
                loading="lazy"
                width={1408}
                height={1408}
                style={{ y }}
                className="h-[114%] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjectsShowcase() {
  return (
    <div className="relative">
      {projects.map((p, i) => (
        <ProjectBlock key={p.id} project={p} index={i} />
      ))}
    </div>
  );
}
