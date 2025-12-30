/**
 * Home Page - Awaken Within Spiritual Coaching
 *
 * Main landing page with hero, coaching packages, and transformation story
 */

import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { CoachingPackages } from '@/components/coaching-packages';
import { TransformationSection } from '@/components/transformation-section';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <HeroSection />
        <CoachingPackages />
        <TransformationSection />
      </main>

      <Footer />
    </div>
  );
}