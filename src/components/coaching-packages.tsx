import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

interface PackageFeature {
  text: string;
}

interface Package {
  name: string;
  price: number;
  features: PackageFeature[];
  highlighted?: boolean;
  cta: string;
  ctaLink: string;
}

const packages: Package[] = [
  {
    name: 'Clarity Session',
    price: 127,
    features: [
      { text: '80-minute deep dive' },
      { text: 'Personalized meditation practice' },
      { text: '2-week email support' },
    ],
    cta: 'Book Discovery Call',
    ctaLink: '/contact',
  },
  {
    name: 'Soul Alignment',
    price: 597,
    features: [
      { text: '12 weeks of transformation' },
      { text: 'Weekly 60-min sessions' },
      { text: 'Custom meditation library' },
      { text: 'Telegram support' },
      { text: 'Life purpose workbook' },
    ],
    highlighted: true,
    cta: 'Start Your Journey',
    ctaLink: '/contact',
  },
  {
    name: 'Complete Awakening',
    price: 1497,
    features: [
      { text: '6 months of guidance' },
      { text: 'Bi-weekly sessions' },
      { text: 'All Soul Alignment benefits' },
      { text: 'Quarterly in-person retreat' },
      { text: 'Priority access' },
    ],
    cta: 'Book Discovery Call',
    ctaLink: '/contact',
  },
];

export function CoachingPackages() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-light tracking-wide text-foreground mb-4">
            Choose Your Path
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three transformative packages designed to meet you wherever you are on your journey
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative flex flex-col ${
                pkg.highlighted
                  ? 'border-primary shadow-lg scale-105 md:scale-110 z-10'
                  : 'border-border'
              } transition-all hover:shadow-md`}
            >
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-heading font-light tracking-wide mb-4">
                  {pkg.name}
                </CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-heading font-light">${pkg.price.toLocaleString()}</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                {/* Features */}
                <ul className="space-y-4 mb-8 flex-1">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  asChild
                  variant={pkg.highlighted ? 'default' : 'outline'}
                  className={`w-full ${
                    pkg.highlighted
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'border-primary text-primary hover:bg-primary/5'
                  }`}
                >
                  <Link href={pkg.ctaLink}>{pkg.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
