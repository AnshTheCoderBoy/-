import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Contact, Footer, Volunteer } from "@/components/sections/Rest";
import hero from "@/assets/project-education.jpg";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer & Partner with Jivhala Sanstha" },
      {
        name: "description",
        content:
          "Volunteer on field drives, apply for an MSW/BSW internship, sponsor a child, donate materials or fund a programme through CSR with Jivhala Sanstha, Narkhed.",
      },
      { property: "og:title", content: "Volunteer with Jivhala Sanstha" },
      {
        property: "og:description",
        content: "Six defined ways to contribute time, skills or CSR budget to rural development in Nagpur district.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/volunteer" }],
  }),
  component: VolunteerPage,
});

function VolunteerPage() {
  return (
    <main>
      <PageHero
        eyebrow="Volunteer"
        title="Stand with Jivhala, in the way that fits you."
        lead="An afternoon, a semester or a CSR mandate — there is a defined role waiting in Narkhed."
        image={hero}
        imageAlt="Rural schoolchildren reading books in a village classroom"
      />
      <Volunteer />
      <Contact />
      <Footer />
    </main>
  );
}
