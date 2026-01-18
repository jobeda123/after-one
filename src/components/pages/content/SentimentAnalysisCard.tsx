import { Badge, Button, Card } from "@/components/ui";
import React from "react";

export default function SentimentAnalysisCard({
  analyzeSentiment,
  analyzingSentiment,
  sentiment,
}: {
  analyzeSentiment: () => void;
  analyzingSentiment: boolean;
  sentiment: {
    label: string;
    score: number;
    confidence: number;
    details: {
      positiveWords: string[];
      negativeWords: string[];
      totalWords: number;
      subjectivity: number;
    };
  } | null;
}) {
  return (
    <Card className="my-6 animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          🧠 AI Sentiment Analysis
        </h3>
        <Button
          onClick={analyzeSentiment}
          disabled={analyzingSentiment}
          size="sm"
        >
          {analyzingSentiment ? (
            <>
              <svg
                className="animate-spin w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Analyzing...
            </>
          ) : (
            "Analyze Content Sentiment"
          )}
        </Button>
      </div>

      {sentiment && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Overall Sentiment
                </span>
                <Badge
                  variant={
                    sentiment.label === "positive"
                      ? "success"
                      : sentiment.label === "negative"
                        ? "danger"
                        : "default"
                  }
                >
                  {sentiment.label.toUpperCase()}
                </Badge>
              </div>
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`absolute h-full transition-all duration-500 ${
                    sentiment.label === "positive"
                      ? "bg-green-500"
                      : sentiment.label === "negative"
                        ? "bg-red-500"
                        : "bg-gray-500"
                  }`}
                  style={{
                    width: `${Math.abs(sentiment.score) * 100}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Score: {sentiment.score.toFixed(2)}</span>
                <span>
                  Confidence: {(sentiment.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-green-900 mb-2">
                ✅ Positive Words ({sentiment.details.positiveWords.length})
              </h4>
              <div className="flex flex-wrap gap-1">
                {sentiment.details.positiveWords.slice(0, 10).map((word, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
                  >
                    {word}
                  </span>
                ))}
                {sentiment.details.positiveWords.length > 10 && (
                  <span className="px-2 py-1 text-green-600 text-xs">
                    +{sentiment.details.positiveWords.length - 10} more
                  </span>
                )}
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-red-900 mb-2">
                ❌ Negative Words ({sentiment.details.negativeWords.length})
              </h4>
              <div className="flex flex-wrap gap-1">
                {sentiment.details.negativeWords.slice(0, 10).map((word, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded"
                  >
                    {word}
                  </span>
                ))}
                {sentiment.details.negativeWords.length > 10 && (
                  <span className="px-2 py-1 text-red-600 text-xs">
                    +{sentiment.details.negativeWords.length - 10} more
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="text-sm text-blue-900">
                <p>
                  <strong>Total Words:</strong> {sentiment.details.totalWords}
                </p>
                <p>
                  <strong>Subjectivity:</strong>{" "}
                  {(sentiment.details.subjectivity * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
