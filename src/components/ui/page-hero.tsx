import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-surface-border bg-surface py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/2 h-96 w-96 translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
            {eyebrow}
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {description}
            </p>
          )}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
