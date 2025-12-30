/**
 * Privacy Policy Page
 */

import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Privacy Policy - Awaken Within',
  description: 'Our commitment to protecting your privacy and personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-heading font-light tracking-wide text-foreground mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Our Commitment to Privacy
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                At Awaken Within, we are committed to protecting your privacy and handling your personal
                information with care and respect. This Privacy Policy explains how we collect, use, and
                safeguard your information when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Information We Collect
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Name and contact information (email, phone number)</li>
                <li>Information provided through forms, quizzes, and communications</li>
                <li>Payment and billing information for coaching services</li>
                <li>Communications between you and Awaken Within</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                How We Use Your Information
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Provide, maintain, and improve our coaching services</li>
                <li>Send you updates, newsletters, and promotional materials (with your consent)</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Process payments and manage billing</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Data Security
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction. However,
                no method of transmission over the internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Your Rights
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                You have the right to access, correct, or delete your personal information. You may also
                opt out of receiving marketing communications at any time. To exercise these rights,
                please contact us at hello@awakenwithin.com.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
                Contact Us
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at
                hello@awakenwithin.com.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
