import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function TransformationSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white via-secondary to-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-light tracking-wide text-foreground mb-6">
            Transformation Isn't Overnight—
            <br />
            But It Starts Today
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/generated/transformation-journey-visual.png"
              alt="Transformation journey"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-foreground/80">
              For three years, I searched for purpose through every self-help book and meditation app.
              What I discovered changed everything: self-love isn't found, it's cultivated daily through
              intention practice and gentle guidance.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex-1 text-center p-4 bg-white rounded-lg border border-border">
                <p className="text-sm text-muted-foreground">Meditation in nature</p>
              </div>
              <div className="flex-1 text-center p-4 bg-white rounded-lg border border-border">
                <p className="text-sm text-muted-foreground">Peaceful moments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz CTA */}
        <div className="text-center bg-white rounded-2xl p-12 shadow-sm border border-border">
          <h3 className="text-2xl md:text-3xl font-heading font-light tracking-wide text-foreground mb-4">
            Not sure which path is yours?
          </h3>
          <p className="text-lg text-muted-foreground mb-8">
            Take the 5-minute discovery quiz
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
            <Link href="/quiz">
              Take the Quiz
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
