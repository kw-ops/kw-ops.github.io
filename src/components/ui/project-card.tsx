import { ExternalLink } from "lucide-react";
import { Icon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/lib/constants";

const statusStyles: Record<string, string> = {
  "In Development": "bg-gold/15 text-gold",
  Live: "bg-emerald-500/15 text-emerald-500",
  Active: "bg-emerald-500/15 text-emerald-500",
  Completed: "bg-sky-500/15 text-sky-500",
};

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="flex h-full flex-col rounded-2xl border border-surface-border bg-surface p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="gold-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
              <Icon name={project.icon} className="h-6 w-6 text-charcoal" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                {project.name}
              </h3>
              <p className="text-sm text-muted">{project.role}</p>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[project.status] ?? "bg-gold/15 text-gold"
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.features && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.features.map((f) => (
              <span
                key={f}
                className="rounded-full border border-surface-border px-3 py-1 text-xs text-foreground/80"
              >
                {f}
              </span>
            ))}
          </div>
        )}

        {project.tech && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {project.links && (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name}: ${link.label} (opens in a new tab)`}
                className="gold-outline-focus inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
              >
                {link.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}
