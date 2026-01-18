import CopyIcon from "@/components/icons/CopyIcon";
import DownloadIcon from "@/components/icons/DownloadIcon";
import { Button, Card } from "@/components/ui";
import React from "react";
import toast from "react-hot-toast";

export default function ContentResponseCard({
  isEditing,
  currentContent,
  editedContent,
  setEditedContent,
  router,
}: {
  isEditing: boolean;
  currentContent: { status: string; content?: string; title: string };
  editedContent: string;
  setEditedContent: (content: string) => void;
  router: any;
}) {
  const handleDownload = () => {
    if (!currentContent) return;

    const blob = new Blob([currentContent.content || ""], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentContent.title.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Content downloaded!");
  };

  const handleCopy = () => {
    if (currentContent?.content) {
      navigator.clipboard.writeText(currentContent.content);
      toast.success("Content copied to clipboard!");
    }
  };

  return (
    <Card className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Generated Content
        </h3>
        {!isEditing && currentContent.content && (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={handleCopy}
              title="Copy to clipboard"
              size="sm"
            >
              <CopyIcon />
            </Button>

            <Button
              variant="ghost"
              onClick={handleDownload}
              title="Download as text file"
              size="sm"
            >
              <DownloadIcon />
            </Button>
          </div>
        )}
      </div>

      {currentContent.status === "pending" ||
      currentContent.status === "processing" ? (
        <div className="text-center py-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg
              className="w-8 h-8 text-white animate-spin"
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
          </div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">
            {currentContent.status === "pending"
              ? "Queued for Generation"
              : "Generating Content..."}
          </h4>
          <p className="text-gray-600">
            {currentContent.status === "pending"
              ? "Your content is queued. AI will start processing in about 60 seconds."
              : "AI is working on your content. This usually takes a few moments."}
          </p>
        </div>
      ) : currentContent.status === "failed" ? (
        <div className="text-center py-12 bg-red-50 rounded-lg">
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
          <h4 className="text-lg font-semibold text-gray-900 mb-2">
            Generation Failed
          </h4>
          <p className="text-gray-600 mb-4">
            Something went wrong while generating your content. Please try
            again.
          </p>
          <Button onClick={() => router.push("/dashboard/create")}>
            Create New Content
          </Button>
        </div>
      ) : isEditing ? (
        <textarea
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
          rows={20}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
        />
      ) : (
        <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">
          <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
            {currentContent.content}
          </div>
        </div>
      )}
    </Card>
  );
}
