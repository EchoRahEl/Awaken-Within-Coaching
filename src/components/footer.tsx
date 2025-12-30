import Link from 'next/link';
import { Instagram, Music2 } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Social Links */}
        <div className="flex justify-center items-center gap-6 mb-8">
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
            aria-label="TikTok"
          >
            <Music2 className="w-6 h-6" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-6 text-sm">
          <Link
            href="/privacy"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-muted-foreground">·</span>
          <Link
            href="/terms"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Terms of Service
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground">
          © {currentYear} Awaken Within. All rights reserved
        </div>
      </div>
    </footer>
  );
}
