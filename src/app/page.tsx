import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { StatCounter } from "@/components/ui/stat-counter";
import { ServiceCard } from "@/components/ui/service-card";
import { ProjectCard } from "@/components/ui/project-card";
import { projects, services, siteConfig, stats } from "@/lib/constants";
import founderAvatar from "@/assets/founder-avatar.jpg";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Software Engineering & Digital Solutions` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-surface-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-128 w-lg -translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
        />
        <Container className="relative py-28 sm:py-36">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
                {siteConfig.name}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                Building Digital Solutions for{" "}
                <span className="gold-gradient-text">Africa&apos;s Future</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                {siteConfig.description}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <ButtonLink href="/contact">
                  Contact Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/services" variant="outline">
                  Our Services
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-surface-border bg-surface py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
              What We Do
            </p>
            <h2 className="font-heading mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Technology Services Built for Growth
            </h2>
            <p className="mt-4 text-muted">
              From custom software to intelligent systems, we design and build technology
              that moves businesses and communities forward.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={i * 0.05} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <ButtonLink href="/services" variant="outline">
              View All Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="border-y border-surface-border bg-surface py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
              Featured Work
            </p>
            <h2 className="font-heading mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Projects Driving Real Impact
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {projects.slice(0, 4).map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={i * 0.05} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <ButtonLink href="/projects" variant="outline">
              View All Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="border-b border-surface-border py-24">
        <Container>
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
            <Image
              src={founderAvatar}
              alt={`Portrait of ${siteConfig.founder}`}
              unoptimized
              className="h-32 w-32 shrink-0 rounded-full object-cover ring-2 ring-gold"
            />
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Meet {siteConfig.founder}
              </h2>
              <p className="mt-4 text-muted">
                Software engineer, KNUST Computer Science graduate, and solo founder of Plug Rides
                and Campus Stay Ghana. He designs, builds and runs each platform from start to
                finish.
              </p>
              <div className="mt-6">
                <ButtonLink href="/founder" variant="outline">
                  View Profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal className="gold-gradient relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
            <h2 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              Ready to Build Something Great?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-charcoal/80">
              Let&apos;s discuss how Amanitex Enterprise can bring your next digital product to
              life.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink
                href="/contact"
                variant="ghost"
                className="border border-charcoal/20 bg-charcoal text-white hover:text-white"
              >
                Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
