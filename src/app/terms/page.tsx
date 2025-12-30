/**
 * Terms of Service Page
 */

import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Terms of Service - Awaken Within',
  description: 'Terms and conditions for using Awaken Within coaching services.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-heading font-light tracking-wide text-foreground mb-6">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Agreement to Terms
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                By accessing or using Awaken Within's website and services, you agree to be bound by these
                Terms of Service. If you disagree with any part of these terms, you may not access our services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Services Description
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                Awaken Within provides spiritual coaching, meditation guidance, and life purpose coaching
                services. Our services are designed to support personal growth and self-discovery but are
                not a substitute for professional mental health treatment.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Payment and Refunds
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Payment for coaching packages is due at the time of booking. Our refund policy:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Full refund if canceled within 48 hours of purchase (before first session)</li>
                <li>Partial refunds considered on a case-by-case basis for ongoing packages</li>
                <li>No refunds for completed sessions or packages</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Client Responsibilities
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                As a client, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Provide accurate information during registration and coaching</li>
                <li>Attend scheduled sessions or provide 24-hour notice for cancellations</li>
                <li>Engage authentically in the coaching process</li>
                <li>Respect the coach's time and boundaries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Confidentiality
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                All information shared during coaching sessions is confidential and will not be disclosed
                without your consent, except as required by law or to prevent harm.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Limitation of Liability
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                Awaken Within and its coach are not liable for any indirect, incidental, or consequential
                damages arising from the use of our services. Coaching is not therapy and is not intended
                to diagnose or treat mental health conditions.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Changes to Terms
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                We reserve the right to modify these terms at any time. Changes will be effective immediately
                upon posting to the website. Your continued use of our services constitutes acceptance of
                the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Contact
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                Questions about these Terms of Service? Contact us at hello@awakenwithin.com.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
