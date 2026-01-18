import { Card } from "@/components/ui";
import React from "react";

export default function Timer({ countdown }: { countdown: number }) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Card className="mb-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white animate-fadeInUp">
      <div className="flex flex-col items-center justify-center py-8">
        <div className="relative">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="white"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - countdown / 60)}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold">{formatTime(countdown)}</div>
              <div className="text-sm mt-1 opacity-90">remaining</div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <h3 className="text-xl font-semibold mb-2">🤖 AI is Working...</h3>
          <p className="text-white/90">
            {countdown > 45
              ? "Preparing your request..."
              : countdown > 30
                ? "Processing with AI..."
                : countdown > 15
                  ? "Generating content..."
                  : "Almost done..."}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div
            className="w-2 h-2 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>
    </Card>
  );
}
