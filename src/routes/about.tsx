import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import {
  Footer,
  FutureGoals,
  PartnersCSR,
  People,
  Timeline,
} from "@/components/sections/Rest";
import hero from "@/assets/hero-plantation.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Jivhala Sanstha — Registered NGO in Bharsingi, Narkhed" },
      {
        name: "description",
        content:
          "Established in 2010 at Bharsingi, Narkhed. Vision, mission, 17 working areas, leadership team, timeline and future goals of Jivhala Bahuddeshiya Samaj Vikas Sanstha.",
      },
      { property: "og:title", content: "About Jivhala Bahuddeshiya Samaj Vikas Sanstha" },
      {
        property: "og:description",
        content: "Sixteen years of rural development work across Narkhed and Katol, Nagpur district.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About"
        title="A village institution built for the long horizon."
        lead="Registered in 2010 at Bharsingi, Tah. Narkhed — working with farmers, women, children and elders across Nagpur district."
        image={hero}
        imageAlt="Villagers planting a sapling together in Bharsingi"
      />
      <About />
      <Stats />
      <Timeline />
      <People />
      <PartnersCSR />
      <FutureGoals />
      <Footer />
    </main>
  );
}
