/**
 * About Page - Meet Your Coach
 *
 * Introducing the spiritual coach and philosophy
 */

import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles, Target } from 'lucide-react';

export const metadata = {
  title: 'About - Awaken Within',
  description: 'Meet your guide on the journey to self-love and spiritual awakening through meditation and intentional practice.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-light tracking-wide text-foreground mb-6">
              Your Guide to Self-Love
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Helping young adults discover their purpose through meditation, mindfulness, and transformative coaching
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="container mx-auto px-4 mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/generated/hero-meditation-serenity.png"
                alt="Meditation and serenity"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-4xl font-heading font-light tracking-wide text-foreground">
                The Journey to Self-Love
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                For years, I believed that spiritual transformation would happen in a single moment of
                enlightenment. That one perfect meditation, one powerful insight, would change everything overnight.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80">
                What I discovered instead was more beautiful: self-love is cultivated through daily intention,
                gentle practice, and compassionate guidance. It's not about finding yourself—it's about creating
                yourself, one mindful breath at a time.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80">
                Today, I guide others on this same journey, meeting you exactly where you are and helping you
                discover the profound peace that comes from self-acceptance and inner alignment.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="container mx-auto px-4 mb-24">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-heading font-light tracking-wide text-center text-foreground mb-16">
              My Approach
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="text-center space-y-4 p-8 bg-white rounded-2xl border border-border shadow-sm">
                <div className="flex justify-center">
                  <Heart className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-light tracking-wide">Self-Love First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Everything begins with cultivating compassion and acceptance for yourself, exactly as you are today.
                </p>
              </div>

              {/* Card 2 */}
              <div className="text-center space-y-4 p-8 bg-white rounded-2xl border border-border shadow-sm">
                <div className="flex justify-center">
                  <Sparkles className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-light tracking-wide">Daily Practice</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Transformation happens in the small, consistent moments of mindfulness and intention.
                </p>
              </div>

              {/* Card 3 */}
              <div className="text-center space-y-4 p-8 bg-white rounded-2xl border border-border shadow-sm">
                <div className="flex justify-center">
                  <Target className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-light tracking-wide">Purpose-Driven</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Discover and align with your unique purpose through guided exploration and reflection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-secondary to-white rounded-2xl p-12 shadow-sm border border-border">
            <h2 className="text-3xl md:text-4xl font-heading font-light tracking-wide text-foreground mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's explore which coaching path aligns with where you are and where you want to go.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/quiz">Take the Discovery Quiz</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                <Link href="/contact">Book a Discovery Call</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
