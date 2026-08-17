import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { StoryCarousel } from "@/components/sections/StoryCarousel";
import { Footer, Gallery } from "@/components/sections/Rest";
import hero from "@/assets/project-kits.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Field Moments from Narkhed & Katol" },
      {
        name: "description",
        content:
          "Photographs from Jivhala Sanstha plantation drives, village classrooms, women's training centres, health camps and school kit distributions.",
      },
      { property: "og:title", content: "Jivhala Sanstha Photo Gallery" },
      {
        property: "og:description",
        content: "Moments from the field — environment, education, women, healthcare and child welfare.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="Sixteen years, told in photographs."
        lead="Filter by theme to see the work as it happened — in classrooms, on farms and under new trees."
        image={hero}
        imageAlt="Volunteers distributing school kits to children"
      />
      <Gallery />
      <StoryCarousel />
      <Footer />
    </main>
  );
}
