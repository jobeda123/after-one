import { Button, Card } from "@/components/ui";
import Link from "next/link";
import React from "react";

export default function EmptyContentDetail() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <Card className="text-center py-12 px-8">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Content not found
        </h3>
        <p className="text-gray-500 mb-6">
          The content you're looking for doesn't exist or has been deleted.
        </p>
        <Link href="/dashboard">
          <Button variant="primary">Back to Dashboard</Button>
        </Link>
      </Card>
    </div>
  );
}
