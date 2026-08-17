import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { VideoSection } from "@/components/sections/VideoSection";
import { About } from "@/components/sections/About";
import { StoryCarousel } from "@/components/sections/StoryCarousel";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import {
  Beneficiaries,
  Contact,
  DonateBlock,
  Footer,
  FutureGoals,
  Gallery,
  ImpactMap,
  MediaCenter,
  PartnersCSR,
  People,
  Timeline,
  Voices,
  Volunteer,
} from "@/components/sections/Rest";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jivhala Sanstha — Rural Development NGO in Narkhed, Nagpur" },
      {
        name: "description",
        content:
          "Jivhala Bahuddeshiya Samaj Vikas Sanstha works on education, environment, farmer welfare and healthcare across Narkhed and Katol, Nagpur. 12A & 80G registered.",
      },
      {
        property: "og:title",
        content: "Jivhala Sanstha — Rural Development NGO in Narkhed, Nagpur",
      },
      {
        property: "og:description",
        content:
          "Sixteen years of grassroots work in education, plantation, farmer support and rural healthcare across Nagpur district.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <VideoSection />
      <Stats />
      <About />
      <StoryCarousel />
      <ProjectsShowcase />
      <ImpactMap />
      <Beneficiaries />
      <Gallery />
      <MediaCenter />
      <Voices />
      <Timeline />
      <DonateBlock />
      <Volunteer />
      <PartnersCSR />
      <People />
      <FutureGoals />
      <Contact />
      <Footer />
    </main>
  );
}
