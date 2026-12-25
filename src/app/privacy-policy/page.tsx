import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}, covering how we collect, use, and protect data across our websites, mobile applications, and payment integrations.`,
  alternates: { canonical: "/privacy-policy" },
};

const lastUpdated = "July 1, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Last updated: ${lastUpdated}`}
      />

      <section className="py-20">
        <Container className="max-w-3xl">
          <div className="prose dark:prose-invert prose-headings:font-heading prose-a:text-gold prose-a:no-underline hover:prose-a:underline max-w-none">
            <p>
              {siteConfig.name} (&quot;{siteConfig.name}&quot;, &quot;Company&quot;,
              &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates this website and
              related mobile and web applications, including but not limited to Plug Rides and
              Campus Stay Ghana (collectively, the &quot;Services&quot;). This Privacy Policy
              explains how we collect, use, disclose, and safeguard information when you use
              our Services.
            </p>
            <p>
              By accessing or using our Services, you agree to the collection and use of
              information in accordance with this policy. If you do not agree with this
              policy, please do not use our Services.
            </p>

            <h2>1. Information We Collect</h2>
            <h3>1.1 Information You Provide</h3>
            <ul>
              <li>Account information such as name, email address, and phone number</li>
              <li>Profile information, including photos and identity verification documents where required for services such as courier or vendor onboarding</li>
              <li>Content you submit, such as messages, reviews, and support requests</li>
              <li>Payment information processed through third-party payment providers</li>
            </ul>
            <h3>1.2 Information Collected Automatically</h3>
            <ul>
              <li>Device information (device type, operating system, unique device identifiers)</li>
              <li>Location data, including GPS coordinates, where required for delivery, ride, or verification features</li>
              <li>Usage data and analytics, such as pages visited, features used, and interaction timestamps</li>
              <li>Log data, including IP address, browser type, and access times</li>
            </ul>
            <h3>1.3 Biometric and Verification Data</h3>
            <p>
              Certain applications, such as our biometric attendance systems, may collect
              fingerprint data, OTP verification codes, and GPS location for identity
              verification purposes. This data is processed solely for the stated verification
              purpose and is not shared with third parties except as required to provide the
              service.
            </p>

            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>To provide, operate, and maintain our Services</li>
              <li>To process transactions and facilitate payments</li>
              <li>To verify identity and prevent fraud</li>
              <li>To provide real-time tracking, logistics, and location-based features</li>
              <li>To communicate with you about updates, support, and service-related notices</li>
              <li>To analyze usage trends and improve our Services</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2>3. Payment Processing</h2>
            <p>
              We use third-party payment processors, including Paystack and mobile money
              providers, to process payments. We do not store full payment card numbers on
              our servers. Payment data is handled in accordance with the applicable payment
              processor&apos;s own privacy and security standards, including PCI-DSS
              compliance where applicable.
            </p>

            <h2>4. Analytics and Cookies</h2>
            <p>
              We may use analytics tools and similar technologies to understand how our
              Services are used. These tools may collect information such as pages visited,
              time spent, and general usage patterns. You can control cookie preferences
              through your browser or device settings.
            </p>

            <h2>5. Sharing of Information</h2>
            <p>We do not sell your personal information. We may share information with:</p>
            <ul>
              <li>Service providers who perform functions on our behalf (e.g., payment processing, hosting, analytics)</li>
              <li>Vendors, couriers, or service partners as necessary to fulfill a transaction you initiate</li>
              <li>Law enforcement or regulators, where required by law</li>
              <li>A successor entity in the event of a merger, acquisition, or asset sale</li>
            </ul>

            <h2>6. Data Retention</h2>
            <p>
              We retain personal information for as long as necessary to provide our
              Services, comply with legal obligations, resolve disputes, and enforce our
              agreements. When no longer needed, data is securely deleted or anonymized.
            </p>

            <h2>7. Data Security</h2>
            <p>
              We implement reasonable administrative, technical, and physical safeguards,
              including role-based access control and encryption where appropriate, to
              protect your information from unauthorized access, alteration, disclosure, or
              destruction. No method of transmission or storage is completely secure, and we
              cannot guarantee absolute security.
            </p>

            <h2>8. Your Rights</h2>
            <p>You may have the right to:</p>
            <ul>
              <li>Access, correct, or update your personal information</li>
              <li>Request deletion of your personal information</li>
              <li>Withdraw consent for optional data processing, such as marketing communications</li>
              <li>Request a copy of the data we hold about you</li>
            </ul>
            <p>
              To exercise these rights, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>

            <h2>9. Children&apos;s Privacy</h2>
            <p>
              Our Services are not directed to children under the age of 13, and we do not
              knowingly collect personal information from children under 13. If we become
              aware of such collection, we will take steps to delete the information.
            </p>

            <h2>10. International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than
              your own, including Ghana and countries where our service providers operate.
              We take steps to ensure appropriate safeguards are in place for such transfers.
            </p>

            <h2>11. Third-Party Links and Services</h2>
            <p>
              Our Services may contain links to third-party websites or integrate with
              third-party services such as Google Maps and payment processors. We are not
              responsible for the privacy practices of these third parties, and we encourage
              you to review their privacy policies.
            </p>

            <h2>12. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify users of
              material changes by updating the &quot;Last updated&quot; date at the top of
              this page. Continued use of our Services after changes take effect constitutes
              acceptance of the revised policy.
            </p>

            <h2>13. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us:</p>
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
