import { Button, Card } from "@/components/ui";
import { useRouter } from "next/navigation";
import React from "react";

export default function EmptyContent({
  searchQuery,
}: {
  searchQuery?: string;
}) {
  const router = useRouter();

  return (
    <Card className="animate-fadeIn">
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No content found
        </h3>
        <p className="text-gray-500 mb-6">
          {searchQuery
            ? "Try adjusting your search"
            : "Get started by creating your first AI-generated content"}
        </p>
        
        <Button onClick={() => router.push("/dashboard/create")}>
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Create Content
        </Button>
      </div>
    </Card>
  );
}
