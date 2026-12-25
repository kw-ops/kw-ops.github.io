import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Award, GraduationCap, Mic } from "lucide-react";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, socialLinks } from "@/lib/constants";
import { certificates, community, education, experience, founderIntro, skills } from "@/lib/founder";
import founderPortrait from "@/assets/founder-portrait.jpg";

export const metadata: Metadata = {
  title: "Kwaku Amanin, Founder",
  description:
    "Kwaku Amanin is a software engineer and the founder of Plug Rides and Campus Stay Ghana. Experience, skills, education and projects.",
  alternates: { canonical: "/founder" },
  openGraph: {
    type: "profile",
    url: `${siteConfig.url}/founder/`,
    title: "Kwaku Amanin, Software Engineer & Founder",
    description: "Founder of Plug Rides and Campus Stay Ghana. Experience, skills, education and projects.",
    images: [`${siteConfig.url}/og.png`],
  },
};

function SectionHeading({ children }: { children: string }) {
  return (
    <Reveal>
      <h2 className="font-heading text-3xl font-bold text-foreground">{children}</h2>
    </Reveal>
  );
}

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder & CEO"
        title={siteConfig.founder}
        description="Software engineer building and running mobile and web platforms in Ghana."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/projects">
            See My Work <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          {socialLinks.map((social) => (
            <ButtonAnchor key={social.label} href={social.href} variant="outline">
              {social.label}
            </ButtonAnchor>
          ))}
        </div>
      </PageHero>

      <section className="py-20">
        <Container className="grid max-w-5xl items-center gap-12 md:grid-cols-[20rem_1fr]">
          <Reveal>
            <Image
              src={founderPortrait}
              alt={`${siteConfig.founder} speaking on stage in a red suit, holding a microphone and an award`}
              unoptimized
              className="mx-auto w-full max-w-xs rounded-2xl border border-surface-border"
            />
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            {founderIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-surface-border bg-surface py-20">
        <Container className="max-w-5xl">
          <SectionHeading>Experience</SectionHeading>
          <ol className="mt-10 divide-y divide-surface-border">
            {experience.map((role) => (
              <li key={`${role.organisation}-${role.period}`} className="py-8 first:pt-0 last:pb-0">
                <Reveal className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <p className="text-sm font-medium text-muted">{role.period}</p>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">{role.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {role.organisation}, {role.place}
                    </p>
                    {role.points.length > 0 && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-gold">
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-5xl">
          <SectionHeading>Skills</SectionHeading>
          <dl className="mt-10 space-y-6">
            {skills.map((skill) => (
              <Reveal key={skill.group}>
                <div className="grid gap-3 md:grid-cols-[12rem_1fr] md:gap-8">
                  <dt className="font-heading font-semibold text-foreground">{skill.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-surface-border px-3 py-1 text-sm text-foreground/80"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-surface-border bg-surface py-20">
        <Container className="grid max-w-5xl gap-14 md:grid-cols-2">
          <Reveal>
            <h2 className="font-heading flex items-center gap-3 text-2xl font-bold text-foreground">
              <GraduationCap className="h-6 w-6 text-gold" aria-hidden="true" /> Education
            </h2>
            <ul className="mt-6 space-y-6">
              {education.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  {item.detail && <p className="text-sm text-muted">{item.detail}</p>}
                  <p className="text-sm text-muted">{item.organisation}</p>
                  <p className="text-sm text-muted">{item.period}</p>
                </li>
              ))}
            </ul>

            <h2 className="font-heading mt-12 flex items-center gap-3 text-2xl font-bold text-foreground">
              <Mic className="h-6 w-6 text-gold" aria-hidden="true" /> Speaking &amp; Community
            </h2>
            <ul className="mt-6 space-y-6">
              {community.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading flex items-center gap-3 text-2xl font-bold text-foreground">
              <Award className="h-6 w-6 text-gold" aria-hidden="true" /> Certificates
            </h2>
            <ul className="mt-6 space-y-6">
              {certificates.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted">
                    {item.detail}, {item.year}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-surface-border py-20">
        <Container className="text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground">Want to work together?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            I am open to partnerships, projects and opportunities, especially those involving AI.
          </p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/contact">
              Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
