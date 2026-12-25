import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Target, Eye } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { coreValues, siteConfig } from "@/lib/constants";
import founderAvatar from "@/assets/founder-avatar.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Amanitex Enterprise is a Ghanaian technology company founded by Kwaku Amanin, focused on software engineering, digital transformation, and innovative business solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Amanitex Enterprise"
        description="A Ghanaian technology company building scalable solutions for Africa and beyond."
      />

      <section className="py-20">
        <Container className="max-w-3xl">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              Amanitex Enterprise is a Ghanaian technology company focused on software
              engineering, digital transformation, intelligent systems, and innovative
              business solutions.
            </p>
            <p>
              The company develops platforms that solve real-world problems across
              transportation, education, commerce, and digital infrastructure.
            </p>
            <p>
              Founded by <strong className="text-foreground">{siteConfig.founder}</strong>,
              Amanitex Enterprise combines engineering excellence, entrepreneurship, and
              emerging technologies to build scalable solutions for Africa and beyond.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-surface-border bg-surface py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-surface-border bg-background p-8">
              <div className="gold-gradient flex h-12 w-12 items-center justify-center rounded-xl">
                <Target className="h-6 w-6 text-charcoal" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-6 text-2xl font-bold text-foreground">Mission</h2>
              <p className="mt-4 text-muted">
                To leverage technology and innovation to create impactful solutions that
                improve lives and accelerate digital growth.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-surface-border bg-background p-8">
              <div className="gold-gradient flex h-12 w-12 items-center justify-center rounded-xl">
                <Eye className="h-6 w-6 text-charcoal" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-6 text-2xl font-bold text-foreground">Vision</h2>
              <p className="mt-4 text-muted">
                To become a leading African technology enterprise recognized for innovation,
                reliability, and transformative digital products.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
              What Drives Us
            </p>
            <h2 className="font-heading mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Core Values
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => (
              <Reveal
                key={value.title}
                delay={i * 0.05}
                className="rounded-2xl border border-surface-border bg-surface p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-gold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-surface-border bg-surface py-20">
        <Container>
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
            <Image
              src={founderAvatar}
              alt={`Portrait of ${siteConfig.founder}`}
              unoptimized
              className="h-32 w-32 shrink-0 rounded-full object-cover ring-2 ring-gold"
            />
            <div>
              <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
                Founder &amp; CEO
              </p>
              <h2 className="font-heading mt-2 text-2xl font-bold text-foreground">
                {siteConfig.founder}
              </h2>
              <p className="mt-4 text-muted">
                Kwaku Amanin is a software engineer and Computer Science graduate of Kwame
                Nkrumah University of Science and Technology. He built and runs Plug Rides and
                Campus Stay Ghana, both live on the App Store, Google Play and the web, and
                founded Amanitex Enterprise to build technology that solves real problems for
                businesses, students, and communities across Africa.
              </p>
              <div className="mt-6">
                <ButtonLink href="/founder" variant="outline">
                  Full Profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
