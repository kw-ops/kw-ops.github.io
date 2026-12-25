import { Check } from "lucide-react";
import { Icon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/lib/constants";

export function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col rounded-2xl border border-surface-border bg-surface p-8 transition-colors hover:border-gold">
        <div className="gold-gradient flex h-12 w-12 items-center justify-center rounded-xl">
          <Icon name={service.icon} className="h-6 w-6 text-charcoal" />
        </div>
        <h3 className="font-heading mt-6 text-xl font-semibold text-foreground">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
        <ul className="mt-6 space-y-2">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-muted">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
