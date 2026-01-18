import { Card } from "@/components/ui";
import React from "react";

export default function PromptCard({ prompt }: { prompt: string }) {
  return (
    <Card className="mb-6 animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        Original Prompt
      </h3>
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-gray-700">{prompt}</p>
      </div>
    </Card>
  );
}
