import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Beneficiaries, Footer, ImpactMap } from "@/components/sections/Rest";
import hero from "@/assets/project-environment.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Plantation, Education, Farmers & Health Camps" },
      {
        name: "description",
        content:
          "Explore Jivhala Sanstha projects: tree plantation in Katol, a school running since 2021, farmer cluster development with AFC India, women's skill training and rural health camps.",
      },
      { property: "og:title", content: "Jivhala Sanstha Projects & Field Programmes" },
      {
        property: "og:description",
        content: "Programme-by-programme detail with achievements and measured impact across Narkhed and Katol.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="Programmes that put villages first."
        lead="Every project below is run from Bharsingi with local volunteers, government scheme convergence and CSR partners."
        image={hero}
        imageAlt="Volunteers and children planting saplings along a village road"
      />
      <ProjectsShowcase />
      <ImpactMap />
      <Beneficiaries />
      <Footer />
    </main>
  );
}
