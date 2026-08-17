import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Contact, Footer } from "@/components/sections/Rest";
import hero from "@/assets/project-education.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Jivhala Sanstha — Narkhed, Nagpur Office" },
      {
        name: "description",
        content:
          "Reach Jivhala Bahuddeshiya Samaj Vikas Sanstha in Narkhed, Nagpur. Office address, phone, email and a message form for volunteering, CSR and partnership enquiries.",
      },
      { property: "og:title", content: "Contact Jivhala Sanstha" },
      {
        property: "og:description",
        content:
          "Office address, phone, email and enquiry form for volunteering, CSR and partnership with Jivhala Sanstha, Narkhed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Come and see the work for yourself."
        lead="Write to us, call the office, or walk into Bharsingi. We answer every enquiry — volunteers, students, CSR teams and government partners alike."
        image={hero}
        imageAlt="Children studying at a Jivhala Sanstha supported school"
      />
      <Contact />
      <Footer />
    </main>
  );
}
