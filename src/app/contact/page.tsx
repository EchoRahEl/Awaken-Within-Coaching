'use client';

/**
 * Contact Page - Book Discovery Call
 *
 * Contact form for discovery calls and inquiries
 */

import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MessageCircle, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission
    setTimeout(() => {
      toast.success("Thank you! I'll reach out within 24 hours to schedule your discovery call.");
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-light tracking-wide text-foreground mb-6">
              Let's Connect
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Book a free 15-minute discovery call to explore which coaching path is right for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-border shadow-md">
              <CardContent className="pt-8 pb-8">
                <h2 className="text-2xl font-heading font-light tracking-wide text-foreground mb-6">
                  Send a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground/80 mb-2">
                      Phone (optional)
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell me a bit about what you're looking for..."
                      rows={6}
                      className="resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {isSubmitting ? 'Sending...' : 'Request Discovery Call'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info Cards */}
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="pt-8 pb-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <Calendar className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-light tracking-wide text-foreground mb-2">
                        Discovery Call
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        A free 15-minute call to discuss your goals, answer questions, and explore which
                        coaching package aligns with your journey.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-8 pb-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <MessageCircle className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-light tracking-wide text-foreground mb-2">
                        Response Time
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        I typically respond within 24 hours during weekdays. For urgent inquiries, please
                        mention it in your message.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-8 pb-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <Mail className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-light tracking-wide text-foreground mb-2">
                        Email Directly
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        Prefer email? Reach out directly at:
                      </p>
                      <a
                        href="mailto:hello@awakenwithin.com"
                        className="text-primary hover:text-primary/80 font-medium"
                      >
                        hello@awakenwithin.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
