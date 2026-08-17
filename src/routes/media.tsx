import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { PressClippings } from "@/components/sections/PressClippings";
import { Footer, MediaCenter, Voices } from "@/components/sections/Rest";
import hero from "@/assets/project-women.jpg";


export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media & Voices — Jivhala Sanstha in the Press" },
      {
        name: "description",
        content:
          "News coverage, video stories and voices from the Jivhala Sanstha community — beneficiaries, resource persons and partners across Nagpur district.",
      },
      { property: "og:title", content: "Media Centre — Jivhala Sanstha" },
      {
        property: "og:description",
        content: "Press coverage, videos and first-hand voices from the field.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/media" }],
  }),
  component: MediaPage,
});

function MediaPage() {
  return (
    <main>
      <PageHero
        eyebrow="Media"
        title="Our work, in other people's words."
        lead="Coverage, videos and voices from the villages where Jivhala Sanstha works."
        image={hero}
        imageAlt="Rural women at a tailoring skill training centre"
      />
      <MediaCenter />
      <PressClippings />

      <Voices />
      <Footer />
    </main>
  );
}
