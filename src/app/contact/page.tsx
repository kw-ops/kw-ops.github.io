import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { businessHours, siteConfig, socialLinks } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Amanitex Enterprise. Email amanitexenterprise@gmail.com or call +233 (0)596 904 884. Based in Ghana.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start a Conversation"
        description="Reach out to Amanitex Enterprise for project enquiries, partnerships, or general questions."
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    {siteConfig.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">Founder: {siteConfig.founder}</p>
                </div>

                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="gold-outline-focus rounded-sm text-sm text-muted hover:text-gold"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Phone</p>
                      <a
                        href={siteConfig.phoneHref}
                        className="gold-outline-focus rounded-sm text-sm text-muted hover:text-gold"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted">
                        {siteConfig.addressLocality}, {siteConfig.country}
                      </p>
                    </div>
                  </li>
                </ul>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">Business Hours</p>
                  </div>
                  <ul className="space-y-1">
                    {businessHours.map((item) => (
                      <li key={item.day} className="flex justify-between text-sm text-muted">
                        <span>{item.day}</span>
                        <span>{item.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Follow Us</p>
                  <ul className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gold-outline-focus rounded-full border border-surface-border px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-gold hover:text-gold"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-3">
              <div className="rounded-2xl border border-surface-border bg-surface p-8">
                <h2 className="font-heading text-xl font-bold text-foreground">Send a Message</h2>
                <p className="mt-2 text-sm text-muted">
                  Fill out the form and we&apos;ll get back to you as soon as possible.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-12">
            <div className="overflow-hidden rounded-2xl border border-surface-border">
              <iframe
                title={`Map of ${siteConfig.addressLocality}, ${siteConfig.country}`}
                src="https://www.google.com/maps?q=Accra,Ghana&output=embed"
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
