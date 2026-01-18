import { Card } from "@/components/ui";
import React from "react";

export default function MetaDataCard({
  currentContent,
}: {
  currentContent: { createdAt: string; updatedAt: string; content?: string };
}) {
  return (
    <Card className="mb-6 animate-fadeInUp">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Created</p>
          <p className="font-medium text-gray-900">
            {new Date(currentContent.createdAt).toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Updated</p>
          <p className="font-medium text-gray-900">
            {new Date(currentContent.updatedAt).toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Word Count</p>
          <p className="font-medium text-gray-900">
            {currentContent.content
              ? currentContent.content.split(/\s+/).length
              : 0}{" "}
            words
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Character Count</p>
          <p className="font-medium text-gray-900">
            {currentContent.content ? currentContent.content.length : 0} chars
          </p>
        </div>
      </div>
    </Card>
  );
}
