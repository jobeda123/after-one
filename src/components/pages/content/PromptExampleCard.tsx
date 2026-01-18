import React from "react";

export default function PromptExampleCard({
  setFormData,
  exampleData,
}: {
  setFormData: Function;
  exampleData: {
    title: string;
    prompt: string;
    contentType: string;
    icon: string;
    cardTitle: string;
  };
}) {
  return (
    <div
      className={`p-4 bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50 rounded-lg cursor-pointer hover:shadow-md transition-shadow`}
      onClick={() =>
        setFormData({
          title: exampleData.title,
          prompt: exampleData.prompt,
          contentType: exampleData.contentType,
        })
      }
    >
      <div className="text-2xl mb-2">{exampleData.icon}</div>
      <h4 className="font-medium text-gray-900 mb-1">{exampleData.cardTitle}</h4>
      <p className="text-sm text-gray-600">Click to use this example</p>
    </div>
  );
}
