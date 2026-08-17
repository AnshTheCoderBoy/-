import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Clock,
  Download,
  Factory,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  Newspaper,
  Quote,
  Sprout,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Counter } from "@/components/Counter";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { LogoLockup } from "@/components/Logo";
import {
  bankDetails,
  beneficiaries,
  financials,
  futureGoals,
  galleryCategories,
  galleryImages,
  majorAssignments,
  org,
  partners,
  resourcePersons,
  socialWorkers,
  staff,
  team,
  timeline,
  voices,
} from "@/data/ngo";

/* ---------------------------------------------------------------- Impact map */

const pins = [
  { id: "bharsingi", name: "Bharsingi", note: "Head office & school", x: 52, y: 46 },
  { id: "narkhed", name: "Narkhed", note: "Taluka operations", x: 44, y: 38 },
  { id: "katol", name: "Katol", note: "100 trees planted · kit camps", x: 60, y: 55 },
  { id: "indarwada", name: "Indarwada (Rithi)", note: "School support programme", x: 38, y: 58 },
  { id: "nagpur", name: "Nagpur", note: "District Agriculture Dept.", x: 70, y: 40 },
];

export function ImpactMap() {
  const [active, setActive] = useState(pins[0]!);

  return (
    <section className="section-pad bg-secondary">
      <div className="shell">
        <SectionHeading
          eyebrow="Where we work"
          title="Rooted in Narkhed. Reaching across Nagpur district."
          lead="Maharashtra · Nagpur district · Narkhed taluka. Select a location to see what runs there."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative aspect-4/3 overflow-hidden rounded-4xl border bg-card p-6 shadow-elegant">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <path
                  d="M18 30 L36 20 L58 22 L74 30 L86 44 L80 62 L64 76 L44 80 L26 70 L14 52 Z"
                  className="fill-primary/10 stroke-primary/40"
                  strokeWidth="0.6"
                />
                <path
                  d="M40 34 L62 34 L74 48 L64 66 L44 68 L34 52 Z"
                  className="fill-primary/20 stroke-primary/60"
                  strokeWidth="0.5"
                />
              </svg>
              {pins.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p)}
                  aria-label={p.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span className="relative flex h-4 w-4 items-center justify-center">
                    {active.id === p.id && (
                      <motion.span
                        className="absolute h-9 w-9 rounded-full bg-accent/30"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    <span
                      className={`h-3 w-3 rounded-full ring-2 ring-card transition-colors ${
                        active.id === p.id ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </span>
                  <span className="mt-1 block font-display text-[0.6rem] font-semibold whitespace-nowrap text-foreground">
                    {p.name}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center rounded-4xl border bg-card p-8 shadow-elegant">
              <MapPin className="h-6 w-6 text-accent" />
              <h3 className="mt-5 font-display text-2xl font-semibold">{active.name}</h3>
              <p className="mt-2 text-muted-foreground">{active.note}</p>
              <div className="mt-8 space-y-3">
                {pins.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActive(p)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                      active.id === p.id
                        ? "border-primary/40 bg-primary/8 text-primary"
                        : "text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    {p.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Gallery */

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = galleryImages.filter((g) => filter === "All" || g.category === filter);

  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from the field."
          lead="Plantation drives, classrooms, health camps and kit distributions across Narkhed and Katol."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                filter === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:border-primary/40 hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {items.map((g, i) => (
            <motion.button
              key={g.alt}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              onClick={() => setLightbox(i)}
              className="group relative block w-full overflow-hidden rounded-3xl"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-1000 group-hover:scale-110 ${
                  g.span === "tall" ? "aspect-3/4" : "aspect-square"
                }`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 translate-y-3 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="eyebrow text-gold-soft">{g.category}</span>
                <span className="mt-1 block max-w-[16rem] text-sm font-medium text-on-dark">
                  {g.alt}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-forest-deep/95 p-6 backdrop-blur-xl"
          onClick={() => setLightbox(null)}
        >
          <motion.img
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            src={items[lightbox]!.src}
            alt={items[lightbox]!.alt}
            className="max-h-[86vh] max-w-full rounded-3xl object-contain shadow-lift"
          />
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------- Media centre */

const mediaItems = [
  {
    tag: "Press",
    title: "Public school at Bharsingi completes four years of operation",
    body: "The Sanstha's educational institute for boys, girls and small children has run successfully since 2021.",
  },
  {
    tag: "Partnership",
    title: "Empanelled with AFC India for agri project work",
    body: "Collaboration covering social development, social innovation and awareness programmes.",
  },
  {
    tag: "Environment",
    title: "100 trees planted at Katol City colony",
    body: "A plantation and awareness drive on air pollution, water pollution and biodiversity conservation.",
  },
  {
    tag: "Compliance",
    title: "12A and 80G certifications secured",
    body: "Donations to Jivhala Sanstha are now eligible for tax exemption under 80G.",
  },
  {
    tag: "Community",
    title: "Essential kit distribution across Katol block",
    body: "Reading books, tiffin and clothing distributed to slum children and elderly beneficiaries.",
  },
];

export function MediaCenter() {
  return (
    <section className="section-pad overflow-hidden bg-navy">
      <div className="shell">
        <SectionHeading
          eyebrow="Media centre"
          title="News, press and public record."
          inverted
        />
      </div>
      <div className="relative mt-14 flex overflow-hidden">
        <div className="flex shrink-0 gap-5" style={{ animation: "var(--animate-marquee)" }}>
          {[...mediaItems, ...mediaItems].map((m, i) => (
            <article
              key={i}
              className="glass-dark w-[22rem] shrink-0 rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-on-dark/10 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-gold-soft uppercase">
                <Newspaper className="h-3 w-3" /> {m.tag}
              </span>
              <h3 className="mt-4 font-display text-lg leading-snug font-semibold text-on-dark">
                {m.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-on-dark/65">{m.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Voices */

export function Voices() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="shell">
        <SectionHeading eyebrow="Voices" title="From the people who run it." align="center" />
      </div>
      <div className="mt-14 flex overflow-hidden">
        <div className="flex shrink-0 gap-5" style={{ animation: "var(--animate-marquee-rev)" }}>
          {[...voices, ...voices].map((v, i) => (
            <figure
              key={i}
              className="glass w-[24rem] shrink-0 rounded-3xl p-7 shadow-soft"
            >
              <Quote className="h-6 w-6 text-accent" />
              <blockquote className="mt-4 text-[0.95rem] leading-relaxed text-foreground">
                "{v.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 font-display text-sm font-bold text-primary">
                  {v.name.split(" ").slice(-2, -1)[0]?.[0]}
                  {v.name.split(" ").slice(-1)[0]?.[0]}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-sm font-semibold">{v.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{v.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Volunteer */

const volunteerWays = [
  { title: "Become a Volunteer", body: "Join field drives for plantation, health camps and kit distribution across Narkhed and Katol.", Icon: Users },
  { title: "Join an Internship", body: "MSW and BSW students work alongside our eight-member social work team.", Icon: GraduationCap },
  { title: "CSR Partnership", body: "Fund a skill centre, a mobile medical unit or an agri-cluster under your CSR mandate.", Icon: Building2 },
  { title: "Donate Materials", body: "Reading books, clothing, tiffins and assistive devices for children and elders.", Icon: Sprout },
  { title: "Sponsor a Child", body: "Support a child at our Bharsingi school with education and personality development.", Icon: HeartPulse },
  { title: "Offer Expertise", body: "Doctors, lawyers, agri-scientists and trainers strengthen our resource-person panel.", Icon: Factory },
];

export function Volunteer() {
  return (
    <section className="section-pad bg-secondary">
      <div className="shell">
        <SectionHeading
          eyebrow="Get involved"
          title="Six ways to stand with Jivhala."
          lead="Whether you give an afternoon or a CSR budget, there is a defined role waiting."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {volunteerWays.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <div className="group h-full rounded-4xl border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <w.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{w.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
                <a
                  href={`mailto:${org.email}?subject=${encodeURIComponent(w.title)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Apply <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Partners & CSR */

export function PartnersCSR() {
  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Partnerships & governance"
          title="Audited, empanelled and accountable."
          lead="Collaborations, completed assignments and three years of financial record — the documents CSR committees and government departments ask for."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="h-full rounded-4xl border bg-card p-7 shadow-soft">
                <span className="eyebrow text-accent">{p.type}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-4xl border bg-card p-7 shadow-soft">
              <span className="eyebrow text-accent">
                MCA CSR-1 Registered · {org.csrRegisteredOn}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">
                CSR Registration No. {org.csrNumber}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Registered with the Ministry of Corporate Affairs, Office of the Registrar of
                Companies, for undertaking CSR activities — so corporates can route CSR funds to the
                Sanstha directly and compliantly.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="h-full rounded-4xl border bg-card p-7 shadow-soft">
              <span className="eyebrow text-accent">
                {org.iso.body} · Cert. {org.iso.certificateNo}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">
                {org.iso.standard} — {org.iso.system}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Certified {org.iso.issued} for {org.iso.scope.toLowerCase()}. Valid through
                recertification due {org.iso.recertification}, subject to annual surveillance
                audits.
              </p>
            </div>
          </Reveal>
        </div>


        <Reveal>
          <div className="mt-12 overflow-hidden rounded-4xl border bg-card shadow-soft">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary">
                <tr className="font-display text-xs tracking-wide text-muted-foreground uppercase">
                  <th className="px-5 py-4">Assignment</th>
                  <th className="px-5 py-4">Client</th>
                  <th className="hidden px-5 py-4 sm:table-cell">Duration</th>
                  <th className="px-5 py-4">Value</th>
                </tr>
              </thead>
              <tbody>
                {majorAssignments.map((a) => (
                  <tr key={a.title} className="border-t">
                    <td className="px-5 py-4 font-medium">{a.title}</td>
                    <td className="px-5 py-4 text-muted-foreground">{a.client}</td>
                    <td className="hidden px-5 py-4 text-muted-foreground sm:table-cell">{a.duration}</td>
                    <td className="px-5 py-4 font-semibold text-primary">{a.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[
            { label: "3-Year Turnover", value: financials.turnoverThreeYears },
            { label: "Average Annual Turnover", value: financials.averageAnnualTurnover },
            { label: "Positive Net Worth", value: financials.netWorthThreeYears },
          ].map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07}>
              <div className="rounded-4xl bg-primary p-7 text-primary-foreground shadow-elegant">
                <p className="text-[0.62rem] tracking-[0.2em] uppercase opacity-70">{f.label}</p>
                <p className="mt-3 font-display text-3xl font-bold">{f.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <MagneticButton href={`mailto:${org.email}?subject=NGO%20Profile%20Request`} variant="solid">
              <Download className="h-4 w-4" /> Request NGO Profile
            </MagneticButton>
            <MagneticButton href={`mailto:${org.email}?subject=Annual%20Report%20Request`} variant="outline">
              Annual reports & certificates
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- People */

export function People() {
  return (
    <section className="section-pad bg-secondary">
      <div className="shell">
        <SectionHeading
          eyebrow="Team & governance"
          title="Thirty people behind every programme."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.05}>
              <div className="h-full rounded-3xl border bg-card p-6 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 font-display font-bold text-primary">
                  {m.name.split(" ")[0]?.[0]}
                  {m.name.split(" ").slice(-1)[0]?.[0]}
                </span>
                <p className="mt-4 font-display text-sm font-semibold">{m.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            { title: "Resource Persons", rows: resourcePersons.map((r) => [r.name, `${r.education} · ${r.experience}`]) },
            { title: "Social Workers", rows: socialWorkers.map((r) => [r.name, `${r.education} · ${r.experience}`]) },
            { title: "Staff", rows: staff.map((r) => [r.name, `${r.post} · ${r.experience}`]) },
          ].map((g) => (
            <Reveal key={g.title}>
              <div className="h-full rounded-4xl border bg-card p-7 shadow-soft">
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                <ul className="mt-5 space-y-3">
                  {g.rows.map(([name, meta]) => (
                    <li key={name} className="border-b pb-3 last:border-0">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Donation */

export function DonateBlock() {
  const goal = 500000;
  const raised = 229629;


  return (
    <section id="donate" className="section-pad relative overflow-hidden bg-forest-deep">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <img
          src={galleryImages[1]!.src}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/92 to-forest-deep/70" />

      <div className="shell relative grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Give with intent"
            title="Every contribution changes a life in Narkhed."
            inverted
          />
          <p className="mt-6 max-w-lg leading-relaxed text-on-dark/70">
            Donations to Jivhala Bahuddeshiya Samaj Vikas Sanstha are eligible for tax exemption under
            80G ({org.reg80G}). Funds go directly into school support, plantation drives, kit
            distribution, health camps and women's skill training.
          </p>

          <div className="mt-10 max-w-md">
            <div className="flex items-end justify-between text-on-dark">
              <p className="font-display text-3xl font-bold">
                ₹<Counter value={raised} />
              </p>
              <p className="text-sm text-on-dark/60">of ₹{goal.toLocaleString("en-IN")} goal</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-on-dark/15">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ width: 0 }}
                whileInView={{ width: `${(raised / goal) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="mt-3 text-xs text-on-dark/50">
              Recent supporters: AFC India · Grampanchayat Bharsingi · Katol Block · individual donors
            </p>
          </div>
        </div>

        <Reveal>
          <div className="glass-dark rounded-4xl p-7 shadow-lift lg:p-9">
            <p className="eyebrow text-gold-soft">Scan &amp; support</p>
            <p className="mt-4 text-sm leading-relaxed text-on-dark/70">
              Give any amount you like from any UPI app — no forms, no fixed slabs. Bank transfer
              details are below.
            </p>



            <div className="mt-6 rounded-3xl bg-on-dark/8 p-5">
              <p className="eyebrow text-gold-soft">Bank transfer / UPI</p>
              <dl className="mt-4 space-y-2.5 text-sm">
                {[
                  ["Bank", bankDetails.bank],
                  ["Branch", bankDetails.branch],
                  ["Account", bankDetails.account],
                  ["IFSC", bankDetails.ifsc],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-20 shrink-0 text-on-dark/50">{k}</dt>
                    <dd className="min-w-0 font-medium break-words text-on-dark">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 grid-cols-6 gap-px rounded-xl bg-on-dark p-1.5">
                  {[...Array(36)].map((_, i) => (
                    <span
                      key={i}
                      className={`rounded-[1px] ${[0, 1, 2, 5, 6, 8, 11, 13, 14, 17, 18, 20, 23, 24, 27, 29, 30, 33, 35].includes(i) ? "bg-forest-deep" : "bg-transparent"}`}
                    />
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-on-dark/60">
                  Scan to pay by UPI, or use the account details above. Email{" "}
                  <a href={`mailto:${org.email}`} className="text-gold underline">
                    {org.email}
                  </a>{" "}
                  for your 80G receipt.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <MagneticButton variant="gold" className="w-full" href="/donate">
                Open donation QR
              </MagneticButton>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Timeline */

export function Timeline() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="shell">
        <SectionHeading eyebrow="Milestones" title="Sixteen years, told in sequence." />
      </div>
      <div className="mt-14 overflow-x-auto pb-6">
        <div className="shell flex min-w-max gap-5">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05}>
              <div className="relative w-[19rem] shrink-0">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" />
                  <span className="h-px flex-1 bg-border" />
                </div>
                <p className="mt-5 font-display text-3xl font-bold text-primary">{t.year}</p>
                <h3 className="mt-2 font-display text-base font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Future goals */

const iconMap = { Sprout, GraduationCap, Factory, HeartPulse } as const;

export function FutureGoals() {
  return (
    <section className="section-pad bg-secondary">
      <div className="shell">
        <SectionHeading
          eyebrow="Future goals"
          title="What CSR funding unlocks next."
          lead="Four committed initiatives from the NGO Profile 2026–27, ready for partner support."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {futureGoals.map((g, i) => {
            const Icon = iconMap[g.icon as keyof typeof iconMap];
            return (
              <Reveal key={g.title} delay={i * 0.07}>
                <div className="group h-full overflow-hidden rounded-4xl border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold">{g.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Beneficiaries */

export function Beneficiaries() {
  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading eyebrow="Who we serve" title="The social family of Jivhala Sanstha." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {beneficiaries.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06}>
              <div className="h-full rounded-4xl border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant">
                <h3 className="font-display text-lg font-semibold">{b.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Contact */

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="section-pad bg-secondary">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Contact" title="Come and see the work." />
          <ul className="mt-9 space-y-5">
            {[
              { Icon: MapPin, label: "Address", value: org.address },
              { Icon: Mail, label: "Email", value: org.email, href: `mailto:${org.email}` },
              { Icon: Clock, label: "Working hours", value: "Monday – Saturday, 10:00 – 18:00 IST" },
              { Icon: Building2, label: "Registration", value: `${org.registration} · ${org.registrationDate}` },
            ].map((row) => (
              <li key={row.label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <row.Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.62rem] tracking-[0.18em] text-muted-foreground uppercase">
                    {row.label}
                  </p>
                  {row.href ? (
                    <a href={row.href} className="mt-1 block font-medium break-words text-primary">
                      {row.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium break-words">{row.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 overflow-hidden rounded-4xl border shadow-soft">
            <iframe
              title="Jivhala Sanstha location — Bharsingi, Narkhed, Nagpur"
              src="https://www.google.com/maps?q=Bharsingi,%20Narkhed,%20Nagpur,%20Maharashtra&output=embed"
              loading="lazy"
              className="h-64 w-full border-0"
            />
          </div>
        </div>

        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-4xl border bg-card p-8 shadow-elegant"
          >
            <h3 className="font-display text-2xl font-semibold">Send a message</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Volunteering, CSR, donations or media — we reply within two working days.
            </p>
            <div className="mt-7 space-y-4">
              {[
                { name: "name", label: "Full name", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="text-xs font-medium text-muted-foreground" htmlFor={f.name}>
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    required
                    className="mt-1.5 w-full rounded-2xl border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              ))}
              <div>
                <label className="text-xs font-medium text-muted-foreground" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1.5 w-full rounded-2xl border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-primary py-4 font-display text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.01]"
            >
              {sent ? "Thank you — we'll be in touch" : "Send message"}
            </button>
            {sent && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                You can also write directly to {org.email}.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- Footer */

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="relative overflow-hidden bg-forest-deep pt-20 pb-28 lg:pb-14">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <LogoLockup inverted />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-on-dark/60">
              {org.tagline}. Registered {org.registrationDate} at Bharsingi, Tah. Narkhed, Dist.
              Nagpur, Maharashtra.
            </p>
          </div>

          <div>
            <p className="eyebrow text-gold-soft">Quick links</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                ["/about", "About"],
                ["/projects", "Projects"],
                ["/gallery", "Gallery"],
                ["/media", "Media"],
                ["/volunteer", "Volunteer"],
                ["/donate", "Donate"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <a href={to!} className="text-on-dark/60 transition-colors hover:text-on-dark">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold-soft">Certificates</p>
            <ul className="mt-5 space-y-2.5 text-sm text-on-dark/60">
              <li>Reg. {org.registration}</li>
              <li>12A · {org.reg12A}</li>
              <li>80G · {org.reg80G}</li>
              <li>PAN · {org.pan}</li>
              <li>CSR-1 · {org.csrNumber}</li>
              <li>
                {org.iso.standard} · {org.iso.certificateNo}
              </li>

            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold-soft">Newsletter</p>
            <p className="mt-5 text-sm text-on-dark/60">
              Field updates, camp schedules and annual reports.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="mt-4 flex overflow-hidden rounded-full border border-on-dark/20"
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-on-dark placeholder:text-on-dark/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-accent px-5 text-accent-foreground"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-3 text-xs text-gold-soft">
                Thank you — you are on the update list.
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-on-dark/10 pt-7 text-xs text-on-dark/45">
          <p>
            © {new Date().getFullYear()} {org.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <a href="/about" className="hover:text-on-dark">Privacy Policy</a>
            <a href="/about" className="hover:text-on-dark">Terms of Use</a>
            <a href={`mailto:${org.email}`} className="hover:text-on-dark">
              {org.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
