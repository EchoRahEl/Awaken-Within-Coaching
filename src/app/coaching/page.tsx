/**
 * Coaching Page - Detailed Package Information
 *
 * Full details on all coaching packages
 */

import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { CoachingPackages } from '@/components/coaching-packages';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Coaching Packages - Awaken Within',
  description: 'Explore our three transformative coaching packages: Clarity Session, Soul Alignment, and Complete Awakening.',
};

export default function CoachingPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20">
        {/* Header */}
        <section className="container mx-auto px-4 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-light tracking-wide text-foreground mb-6">
              Transform Your Journey
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Three pathways to self-love and purpose, each designed to meet you exactly where you are
            </p>
          </div>
        </section>

        {/* Packages */}
        <CoachingPackages />

        {/* FAQ / Additional Info */}
        <section className="container mx-auto px-4 mt-24">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-secondary to-white rounded-2xl p-12 shadow-sm border border-border text-center">
            <h2 className="text-3xl font-heading font-light tracking-wide text-foreground mb-4">
              Not Sure Which Package is Right?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Take our 5-minute discovery quiz or book a free call to explore your options together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/quiz">Take the Quiz</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                <Link href="/contact">Book Discovery Call</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
