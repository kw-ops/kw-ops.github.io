import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="gold-gradient-text font-heading text-sm font-semibold uppercase tracking-[0.2em]">
        404
      </p>
      <h1 className="font-heading mt-4 text-3xl font-bold text-foreground sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">
          Back to Home <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Container>
  );
}
