import { createFileRoute } from "@tanstack/react-router";
import { Building2, Landmark, Mail, ScanLine, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Footer } from "@/components/sections/Rest";
import { bankDetails, donationTiers, org } from "@/data/ngo";
import hero from "@/assets/project-health.jpg";
import donateQr from "@/assets/donate-qr.jpg.asset.json";


export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Scan & Support Jivhala Sanstha (80G Exempt)" },
      {
        name: "description",
        content:
          "Scan the UPI QR code to donate to Jivhala Bahuddeshiya Samaj Vikas Sanstha. Contributions are eligible for 80G tax exemption and fund schools, plantation and health camps.",
      },
      { property: "og:title", content: "Donate to Jivhala Sanstha" },
      {
        property: "og:description",
        content: "Scan the QR from any UPI app. 12A and 80G registered rural development NGO in Narkhed, Nagpur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

function DonatePage() {
  return (
    <main>
      <PageHero
        eyebrow="Donate"
        title="Scan once. Change a life in Narkhed."
        lead="Open any UPI app, scan the code and give what feels right. Every rupee is accounted for in our audited statements."
        image={hero}
        imageAlt="Doctor examining an elderly woman at a free health camp"
      />

      <section className="section-pad bg-forest-deep">
        <div className="shell grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* QR card */}
          <Reveal>
            <div className="glass-dark rounded-4xl p-7 text-center shadow-lift lg:p-9">
              <span className="eyebrow inline-flex items-center gap-2 text-gold">
                <ScanLine className="h-3.5 w-3.5" /> Scan to donate
              </span>
              <div className="mx-auto mt-7 w-fit rounded-3xl bg-white p-5 shadow-elegant">
                <img
                  src={donateQr.url}
                  alt="UPI donation QR code for Jivhala Sanstha"
                  width={240}
                  height={240}
                  loading="lazy"
                  className="h-[240px] w-[240px] rounded-xl object-contain"
                />

              </div>
              <p className="mt-6 font-display text-lg font-semibold text-on-dark">{org.shortName}</p>
              <p className="mt-1.5 text-sm text-on-dark/60">
                Works with GPay, PhonePe, Paytm, BHIM and any UPI app
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-on-dark/10 px-4 py-2 text-xs font-semibold text-on-dark/75">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 80G exempt · {org.reg80G}
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Where it goes"
              title="A small amount travels a long way here."
              inverted
            />
            <div className="mt-10 space-y-3">
              {donationTiers.map((t, i) => (
                <Reveal key={t.amount} delay={i * 0.07}>
                  <div className="flex items-center gap-5 rounded-3xl border border-on-dark/12 bg-on-dark/5 p-5">
                    <p className="font-display text-xl font-bold text-gold">
                      ₹{t.amount.toLocaleString("en-IN")}
                    </p>
                    <p className="text-sm text-on-dark/70">{t.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-10 rounded-4xl border border-on-dark/12 bg-on-dark/5 p-7">
                <p className="eyebrow inline-flex items-center gap-2 text-gold">
                  <Landmark className="h-3.5 w-3.5" /> Bank transfer
                </p>
                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  {[
                    { k: "Bank", v: bankDetails.bank },
                    { k: "Branch", v: bankDetails.branch },
                    { k: "Account number", v: bankDetails.account },
                    { k: "IFSC", v: bankDetails.ifsc },
                    { k: "PAN", v: org.pan },
                    { k: "12A", v: org.reg12A },
                  ].map((r) => (
                    <div key={r.k}>
                      <dt className="text-[0.62rem] tracking-[0.16em] text-on-dark/45 uppercase">
                        {r.k}
                      </dt>
                      <dd className="mt-1 font-medium text-on-dark">{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap gap-4 text-sm">
                  <a
                    href={`mailto:${org.email}?subject=${encodeURIComponent("Donation receipt request")}`}
                    className="inline-flex items-center gap-2 font-semibold text-gold"
                  >
                    <Mail className="h-4 w-4" /> Request an 80G receipt
                  </a>
                  <a
                    href={`mailto:${org.email}?subject=${encodeURIComponent("CSR partnership enquiry")}`}
                    className="inline-flex items-center gap-2 font-semibold text-on-dark/75"
                  >
                    <Building2 className="h-4 w-4" /> CSR partnership
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
