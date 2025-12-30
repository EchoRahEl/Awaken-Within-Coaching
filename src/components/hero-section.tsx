'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

export function HeroSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call (mock for now)
    setTimeout(() => {
      toast.success('Thank you! Check your inbox for your free meditation guide.');
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 bg-gradient-to-b from-white via-cream-50 to-white">
      <div className="container mx-auto max-w-4xl text-center">
        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-light tracking-wide text-foreground mb-6 animate-fade-in">
          Your Self-Love Journey
          <br />
          Starts With One Breath
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Join 2,400+ people discovering their purpose through guided meditation and transformative coaching
        </p>

        {/* Email Capture Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-16">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 h-12 px-6 text-base border-border focus:ring-primary"
          />
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-md hover:shadow-lg transition-all"
          >
            {isSubmitting ? 'Sending...' : 'Get Free Meditation Guide'}
          </Button>
        </form>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  );
}
