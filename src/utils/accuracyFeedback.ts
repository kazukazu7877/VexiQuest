import type { KrisExpression } from '../types/expedition';

export type AccuracyCategoryId =
  | 'no-attempts'
  | 'needs-exploration'
  | 'finding-your-way'
  | 'doing-well'
  | 'excellent';

export interface AccuracyCalculation {
  correct: number;
  incorrect: number;
  attempts: number;
  rawAccuracy: number | null;
  displayAccuracy: number | null;
}

export interface AccuracyFeedback {
  category: AccuracyCategoryId;
  categoryLabel: string;
  headline: string;
  supporting: string;
  ctaLabel: string;
  krisExpression: KrisExpression;
}

/**
 * Computes exact unrounded gameplay accuracy from valid submitted attempts only.
 * Unanswered flags and hints are never treated as wrong answers.
 */
export function computeGameplayAccuracy(
  correctCount: number,
  incorrectCount: number
): AccuracyCalculation {
  const correct = Math.max(0, Math.floor(correctCount));
  const incorrect = Math.max(0, Math.floor(incorrectCount));
  const attempts = correct + incorrect;

  if (attempts === 0) {
    return {
      correct: 0,
      incorrect: 0,
      attempts: 0,
      rawAccuracy: null,
      displayAccuracy: null,
    };
  }

  const rawAccuracy = (correct / attempts) * 100;
  return {
    correct,
    incorrect,
    attempts,
    rawAccuracy,
    displayAccuracy: Math.round(rawAccuracy),
  };
}

/**
 * Classifies performance using the unrounded accuracy value so borderline values
 * are never misclassified due to display rounding.
 */
export function getAccuracyFeedback(calc: AccuracyCalculation): AccuracyFeedback {
  if (calc.attempts === 0 || calc.rawAccuracy === null) {
    return {
      category: 'no-attempts',
      categoryLabel: 'Ready to begin',
      headline: 'Your expedition has only just begun!',
      supporting:
        'Start exploring countries in Learning Expedition with Mr. Kris. Discover flags, histories and geography one country at a time.',
      ctaLabel: 'LEARN WITH MR. KRIS',
      krisExpression: 'friendly',
    };
  }

  if (calc.rawAccuracy < 50) {
    return {
      category: 'needs-exploration',
      categoryLabel: 'Needs more exploration',
      headline: "There's still a whole world waiting to be discovered!",
      supporting:
        'Take a trip through Learning Expedition with Mr. Kris. Explore countries, their flags, histories and geography, and build your knowledge one discovery at a time.',
      ctaLabel: 'LEARN WITH MR. KRIS',
      krisExpression: 'curious',
    };
  }

  if (calc.rawAccuracy < 70) {
    return {
      category: 'finding-your-way',
      categoryLabel: 'Finding your way',
      headline: "You're finding your way! Keep exploring.",
      supporting:
        "Get to know the countries behind the flags. There's plenty more to discover, and Mr. Kris would love to show you around.",
      ctaLabel: 'EXPLORE LEARNING EXPEDITION',
      krisExpression: 'explaining',
    };
  }

  if (calc.rawAccuracy < 90) {
    return {
      category: 'doing-well',
      categoryLabel: 'Doing well',
      headline: "You're doing great! Your knowledge is growing.",
      supporting:
        "Keep building on what you know. Explore the stories, geography and interesting facts behind the world's flags.",
      ctaLabel: 'DISCOVER MORE WITH MR. KRIS',
      krisExpression: 'happy',
    };
  }

  return {
    category: 'excellent',
    categoryLabel: 'Excellent',
    headline: "Excellent work! You've got a great eye for flags.",
    supporting:
      "Ready to go beyond guessing? Discover the histories, geography and fascinating details behind each country's flag.",
    ctaLabel: 'EXPLORE THE WORLD',
    krisExpression: 'proud',
  };
}
