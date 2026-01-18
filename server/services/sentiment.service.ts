import nlp from 'compromise';

export interface SentimentResult {
  score: number; // -1 to 1
  label: 'positive' | 'negative' | 'neutral';
  confidence: number; // 0 to 1
  details: {
    positiveWords: string[];
    negativeWords: string[];
    totalWords: number;
    subjectivity: number;
  };
}

// Expanded sentiment word dictionaries
const POSITIVE_WORDS = [
  'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like',
  'best', 'better', 'perfect', 'awesome', 'beautiful', 'brilliant', 'happy', 'joy',
  'success', 'successful', 'win', 'winner', 'positive', 'impressive', 'outstanding',
  'superb', 'delightful', 'pleasant', 'nice', 'enjoy', 'enjoyed', 'helpful', 'useful',
  'valuable', 'benefit', 'advantage', 'recommend', 'recommended', 'efficient', 'effective',
  'satisfied', 'satisfaction', 'quality', 'premium', 'innovative', 'creative', 'powerful',
];

const NEGATIVE_WORDS = [
  'bad', 'terrible', 'awful', 'horrible', 'poor', 'worst', 'hate', 'dislike',
  'worse', 'disappointing', 'disappointed', 'sad', 'angry', 'fail', 'failed',
  'failure', 'problem', 'issue', 'bug', 'error', 'wrong', 'broken', 'useless',
  'waste', 'scam', 'fraud', 'fake', 'lie', 'difficult', 'hard', 'complicated',
  'confusing', 'slow', 'expensive', 'overpriced', 'unreliable', 'unstable',
  'unprofessional', 'unacceptable', 'inadequate', 'inferior', 'mediocre',
];

const NEGATION_WORDS = ['not', 'no', 'never', 'none', 'nobody', 'nothing', 'neither', 'nowhere', "n't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't"];

/**
 * Analyzes the sentiment of a given text
 * @param text The text to analyze
 * @returns SentimentResult object with score, label, and details
 */
export const analyzeSentiment = (text: string): SentimentResult => {
  if (!text || text.trim().length === 0) {
    return {
      score: 0,
      label: 'neutral',
      confidence: 0,
      details: {
        positiveWords: [],
        negativeWords: [],
        totalWords: 0,
        subjectivity: 0,
      },
    };
  }

  const doc = nlp(text.toLowerCase());
  const words = doc.terms().out('array') as string[];
  const sentences = doc.sentences().out('array') as string[];

  let positiveScore = 0;
  let negativeScore = 0;
  const foundPositive: string[] = [];
  const foundNegative: string[] = [];
  
  // Analyze each word with context
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const prevWord = i > 0 ? words[i - 1] : '';
    const isNegated = NEGATION_WORDS.includes(prevWord);

    if (POSITIVE_WORDS.includes(word)) {
      if (isNegated) {
        negativeScore++;
        foundNegative.push(`${prevWord} ${word}`);
      } else {
        positiveScore++;
        foundPositive.push(word);
      }
    }

    if (NEGATIVE_WORDS.includes(word)) {
      if (isNegated) {
        positiveScore++;
        foundPositive.push(`${prevWord} ${word}`);
      } else {
        negativeScore++;
        foundNegative.push(word);
      }
    }
  }

  // Calculate scores
  const totalSentimentWords = positiveScore + negativeScore;
  const totalWords = words.length;
  
  // Normalize score to -1 to 1 range
  let score = 0;
  if (totalSentimentWords > 0) {
    score = (positiveScore - negativeScore) / totalSentimentWords;
  }

  // Calculate confidence based on sentiment word density
  const confidence = Math.min(totalSentimentWords / Math.max(totalWords * 0.3, 1), 1);

  // Calculate subjectivity (how opinionated vs factual)
  const subjectivity = totalSentimentWords / Math.max(totalWords, 1);

  // Determine label with more nuanced thresholds
  let label: 'positive' | 'negative' | 'neutral';
  if (score > 0.15) {
    label = 'positive';
  } else if (score < -0.15) {
    label = 'negative';
  } else {
    label = 'neutral';
  }

  return {
    score: Math.round(score * 100) / 100,
    label,
    confidence: Math.round(confidence * 100) / 100,
    details: {
      positiveWords: [...new Set(foundPositive)],
      negativeWords: [...new Set(foundNegative)],
      totalWords,
      subjectivity: Math.round(subjectivity * 100) / 100,
    },
  };
};

/**
 * Batch analyze sentiment for multiple texts
 */
export const batchAnalyzeSentiment = (texts: string[]): SentimentResult[] => {
  return texts.map(text => analyzeSentiment(text));
};

/**
 * Get an overall sentiment from multiple text samples
 */
export const getOverallSentiment = (texts: string[]): SentimentResult => {
  const results = batchAnalyzeSentiment(texts);
  
  const avgScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;
  const avgConfidence = results.reduce((sum, r) => sum + r.confidence, 0) / results.length;
  
  const allPositive = results.flatMap(r => r.details.positiveWords);
  const allNegative = results.flatMap(r => r.details.negativeWords);
  const totalWords = results.reduce((sum, r) => sum + r.details.totalWords, 0);
  const avgSubjectivity = results.reduce((sum, r) => sum + r.details.subjectivity, 0) / results.length;

  let label: 'positive' | 'negative' | 'neutral';
  if (avgScore > 0.15) {
    label = 'positive';
  } else if (avgScore < -0.15) {
    label = 'negative';
  } else {
    label = 'neutral';
  }

  return {
    score: Math.round(avgScore * 100) / 100,
    label,
    confidence: Math.round(avgConfidence * 100) / 100,
    details: {
      positiveWords: [...new Set(allPositive)],
      negativeWords: [...new Set(allNegative)],
      totalWords,
      subjectivity: Math.round(avgSubjectivity * 100) / 100,
    },
  };
};

export default {
  analyzeSentiment,
  batchAnalyzeSentiment,
  getOverallSentiment,
};
