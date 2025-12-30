'use client';

/**
 * Quiz Page - Discovery Quiz
 *
 * Multi-step quiz to help users find their ideal coaching path
 */

import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface Question {
  id: number;
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Where are you currently on your spiritual journey?',
    options: [
      'Just beginning to explore meditation and mindfulness',
      'I have some experience but want deeper practice',
      'I practice regularly but feel stuck or unfulfilled',
      "I'm seeking major life transformation",
    ],
  },
  {
    id: 2,
    question: "What's your biggest challenge with self-love right now?",
    options: [
      "I don't know where to start",
      'I struggle to make time for myself',
      'I have negative self-talk patterns',
      'I feel disconnected from my purpose',
    ],
  },
  {
    id: 3,
    question: 'How do you prefer to learn and grow?',
    options: [
      'Short, focused sessions that fit my schedule',
      'Regular weekly support and accountability',
      'Deep, immersive transformation over time',
      'Mix of all approaches based on my needs',
    ],
  },
  {
    id: 4,
    question: 'What would success look like for you in 6 months?',
    options: [
      'Having a consistent meditation practice',
      'Feeling more confident and self-assured',
      'Understanding my life purpose clearly',
      'Complete transformation in how I see myself',
    ],
  },
  {
    id: 5,
    question: 'How much time can you commit to your growth?',
    options: [
      '1-2 hours per week for focused work',
      '3-5 hours per week with regular practice',
      '5+ hours per week for deep transformation',
      "I'm flexible and will make time as needed",
    ],
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [email, setEmail] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const isLastQuestion = currentQuestion === questions.length - 1;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption) {
      setAnswers({ ...answers, [currentQuestion]: selectedOption });
      setSelectedOption(null);

      if (isLastQuestion) {
        // Move to results/email capture
        setShowResults(true);
      } else {
        setCurrentQuestion(currentQuestion + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mock submission
    toast.success('Thank you! Check your email for your personalized results and next steps.');

    // Reset after a delay
    setTimeout(() => {
      window.location.href = '/';
    }, 2000);
  };

  const getRecommendation = () => {
    // Simple recommendation logic based on answers
    const answerValues = Object.values(answers);
    if (answerValues.includes(questions[0].options[0]) || answerValues.includes(questions[4].options[0])) {
      return 'Clarity Session';
    } else if (answerValues.includes(questions[4].options[2]) || answerValues.includes(questions[0].options[3])) {
      return 'Complete Awakening';
    }
    return 'Soul Alignment';
  };

  if (showResults) {
    return (
      <div className="min-h-screen">
        <Navigation />

        <main className="pt-32 pb-20 px-4">
          <div className="container mx-auto max-w-2xl">
            <Card className="border-primary shadow-lg">
              <CardContent className="pt-12 pb-12 text-center space-y-6">
                <div className="flex justify-center mb-6">
                  <Sparkles className="w-16 h-16 text-primary" />
                </div>

                <h1 className="text-4xl font-heading font-light tracking-wide text-foreground">
                  Your Path is Clear
                </h1>

                <p className="text-lg text-muted-foreground">
                  Based on your answers, we recommend the{' '}
                  <span className="text-primary font-semibold">{getRecommendation()}</span> package.
                </p>

                <div className="bg-secondary rounded-lg p-6 my-8">
                  <p className="text-foreground/80 mb-4">
                    Enter your email to receive your personalized results and a special offer for your journey.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12"
                    />
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                      Get My Results
                    </Button>
                  </form>
                </div>

                <p className="text-sm text-muted-foreground">
                  You'll also receive our free meditation guide to start your practice today.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-light tracking-wide text-foreground mb-4">
              Discover Your Path
            </h1>
            <p className="text-lg text-muted-foreground">
              Answer 5 questions to find the perfect coaching journey for you
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <Card className="border-border shadow-md mb-8">
            <CardContent className="pt-12 pb-12">
              <h2 className="text-2xl md:text-3xl font-heading font-light tracking-wide text-center text-foreground mb-12">
                {questions[currentQuestion].question}
              </h2>

              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option)}
                    className={`w-full text-left p-6 rounded-lg border-2 transition-all ${
                      selectedOption === option
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50 hover:bg-secondary'
                    }`}
                  >
                    <span className="text-foreground/80">{option}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <Button
              onClick={handleBack}
              variant="outline"
              disabled={currentQuestion === 0}
              className="border-border"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!selectedOption}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLastQuestion ? 'See Results' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
