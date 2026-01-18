import { Card } from "@/components/ui";
import React from "react";
import PromptExampleCard from "./PromptExampleCard";

export default function PromptExampleList({
  setFormData,
}: {
  setFormData: Function;
}) {
  const list = [
    {
      title: "AI Revolution 2026",
      prompt:
        "Write a comprehensive blog post about the latest AI trends in 2026, including real-world applications, challenges, and future predictions",
      contentType: "blog",
      icon: "📝",
      cardTitle: "Blog Post",
    },
    {
      title: "Smart Watch Pro",
      prompt:
        "Create a compelling product description for a premium smartwatch with health tracking, GPS, and 7-day battery life",
      contentType: "product",
      icon: "🛍️",
      cardTitle: "Product Description",
    },
    {
      title: "Launch Announcement",
      prompt:
        "Write an engaging social media post announcing our new AI-powered content generator, highlighting its speed and ease of use",
      contentType: "social",
      icon: "📱",
      cardTitle: "Social Media",
    },
    {
      title: "Custom Content",
      prompt: "Your creative prompt here...",
      contentType: "other",
      icon: "✨",
      cardTitle: "Custom",
    },
  ];
  return (
    <Card className="mt-6 animate-fadeIn">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Example Prompts
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {list.map((exampleData, index) => (
          <PromptExampleCard
            key={index}
            exampleData={exampleData}
            setFormData={setFormData}
          />
        ))}
      </div>
    </Card>
  );
}
