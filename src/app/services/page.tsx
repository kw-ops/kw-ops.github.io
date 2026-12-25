import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ServiceCard } from "@/components/ui/service-card";
import { ButtonLink } from "@/components/ui/button";
import { services } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development, mobile app development, web development, AI & intelligent systems, cloud solutions, engineering solutions, and IT consulting from Amanitex Enterprise.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Technology Services for Every Stage of Growth"
        description="We design, build, and support digital products across software engineering, mobile, AI, cloud, and engineering disciplines."
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={i * 0.05} />
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-surface-border bg-surface p-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Tell us about your goals and we&apos;ll recommend the right technology approach
              for your business.
            </p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href="/contact">
                Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
