import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Amanitex Enterprise's projects, including Plug Rides, Campus Stay Ghana, Wayacard, the YOKA KNUST App, and the Biometric Attendance System.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects"
        description="A look at the platforms and systems Amanitex Enterprise has designed and engineered."
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={i * 0.05} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
