import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing the use of ${siteConfig.name} websites, mobile applications, and services.`,
  alternates: { canonical: "/terms-and-conditions" },
};

const lastUpdated = "July 1, 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Last updated: ${lastUpdated}`}
      />

      <section className="py-20">
        <Container className="max-w-3xl">
          <div className="prose dark:prose-invert prose-headings:font-heading prose-a:text-gold prose-a:no-underline hover:prose-a:underline max-w-none">
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of
              the websites, mobile applications, and services operated by{" "}
              {siteConfig.name} (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot;), including our products such as Plug Rides, Campus Stay Ghana, and
              Plug Doctor (collectively, the &quot;Services&quot;). By accessing or using our
              Services, you agree to be bound by these Terms.
            </p>

            <h2>1. Services</h2>
            <p>
              {siteConfig.name} provides software development, mobile and web application
              development, AI and intelligent systems, cloud solutions, engineering solutions,
              and IT consulting services, along with proprietary digital platforms. We reserve
              the right to modify, suspend, or discontinue any part of our Services at any
              time, with or without notice.
            </p>

            <h2>2. Eligibility and Accounts</h2>
            <p>
              You must be at least 18 years old, or the age of majority in your jurisdiction,
              to create an account or enter into a contract with us. You are responsible for
              maintaining the confidentiality of your account credentials and for all
              activity that occurs under your account.
            </p>

            <h2>3. User Obligations</h2>
            <p>By using our Services, you agree that you will not:</p>
            <ul>
              <li>Use the Services for any unlawful purpose or in violation of these Terms</li>
              <li>Attempt to gain unauthorized access to our systems, data, or networks</li>
              <li>Interfere with or disrupt the integrity or performance of the Services</li>
              <li>Upload false, misleading, or fraudulent information</li>
              <li>Infringe on the intellectual property or privacy rights of others</li>
            </ul>

            <h2>4. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, source code, designs, and materials associated
              with {siteConfig.name} and its products, including Plug Rides, Campus Stay Ghana,
              and Plug Doctor, are the exclusive property of {siteConfig.name} or its
              licensors and are protected by applicable intellectual property laws. No part of
              the Services may be copied, reproduced, modified, or distributed without our
              prior written consent.
            </p>

            <h2>5. Payments and Fees</h2>
            <p>
              Certain Services may require payment of fees. All payments are processed
              through approved third-party payment processors. Fees are non-refundable except
              as required by law or as expressly stated at the time of purchase.
            </p>

            <h2>6. Third-Party Services</h2>
            <p>
              Our Services may integrate with third-party services, including mapping,
              payment, and cloud infrastructure providers. We are not responsible for the
              availability, accuracy, or practices of these third-party services.
            </p>

            <h2>7. Disclaimer of Warranties</h2>
            <p>
              The Services are provided on an &quot;as is&quot; and &quot;as available&quot;
              basis, without warranties of any kind, whether express or implied, including but
              not limited to warranties of merchantability, fitness for a particular purpose,
              and non-infringement. We do not guarantee that the Services will be
              uninterrupted, secure, or error-free.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, {siteConfig.name} shall not be liable
              for any indirect, incidental, special, consequential, or punitive damages, or
              any loss of profits, revenue, data, or goodwill, arising from or related to your
              use of the Services, even if we have been advised of the possibility of such
              damages. Our total liability for any claim arising from these Terms or the
              Services shall not exceed the amount you paid to us, if any, in the twelve
              months preceding the claim.
            </p>

            <h2>9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless {siteConfig.name}, its founder,
              employees, and affiliates from any claims, damages, liabilities, and expenses
              arising from your use of the Services or your violation of these Terms.
            </p>

            <h2>10. Termination</h2>
            <p>
              We may suspend or terminate your access to the Services at any time, with or
              without cause or notice, including for violation of these Terms. You may stop
              using the Services at any time.
            </p>

            <h2>11. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of
              the Republic of Ghana, without regard to its conflict of law principles. Any
              disputes arising from these Terms or the Services shall be subject to the
              exclusive jurisdiction of the courts of Ghana.
            </p>

            <h2>12. Changes to These Terms</h2>
            <p>
              We may revise these Terms from time to time. Updates will be posted on this
              page with a revised &quot;Last updated&quot; date. Continued use of the
              Services after changes take effect constitutes acceptance of the revised Terms.
            </p>

            <h2>13. Contact Information</h2>
            <p>For questions about these Terms, please contact us:</p>
            <ul>
              <li>Company: {siteConfig.name}</li>
              <li>Founder: {siteConfig.founder}</li>
              <li>
                Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>Phone: {siteConfig.phone}</li>
              <li>Country: {siteConfig.country}</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
