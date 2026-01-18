"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { generateContent, checkJobStatus } from "@/store/contentSlice";
import { initSocket } from "@/lib/socket";
import toast from "react-hot-toast";
import { Button, Card, Input, Select, Textarea } from "@/components/ui";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import PromptExampleList from "@/components/pages/content/PromptExampleList";
import Timer from "@/components/pages/content/Timer";


export default function CreateContentPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.content);
  const { user } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState<{
    title: string;
    prompt: string;
    contentType: 'blog' | 'product' | 'social' | 'other';
  }>({
    title: "",
    prompt: "",
    contentType: "blog",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [jobId, setJobId] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isGenerating && jobId) {
      interval = setInterval(async () => {
        try {
          const result = await dispatch(checkJobStatus(jobId)).unwrap();
          
          if (result.status === "completed") {
            toast.success("Content generated successfully!");
            setIsGenerating(false);
            setCountdown(0);
            router.push(`/dashboard/content/${result.contentId}`);
          } else if (result.status === "failed") {
            toast.error(result.error || "Generation failed");
            setIsGenerating(false);
            setCountdown(0);
          }
          // If pending/processing, continue polling
        } catch (error) {
          console.error("Polling error:", error);
        }
      }, 3000); // Poll every 3 seconds
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isGenerating, jobId, dispatch, router]);

  useEffect(() => {
    if (user) {
      const socket = initSocket();

      socket.on(`content:${user?.id}`, (data: any) => {
        if (data.type === "completed") {
          toast.success("Content generated successfully!");
          setIsGenerating(false);
          setCountdown(0);
          router.push(`/dashboard/content/${data.contentId}`);
        } else if (data.type === "error") {
          toast.error(data.message || "Generation failed");
          setIsGenerating(false);
          setCountdown(0);
        } else if (data.type === "status") {
          toast(data.message);
        }
      });

      return () => {
        socket.off(`content:${user?.id}`);
      };
    }
  }, [user, router]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'contentType' ? value as 'blog' | 'product' | 'social' | 'other' : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.prompt.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setIsGenerating(true);
      setCountdown(60); // Start 60-second countdown

      const result = await dispatch(generateContent(formData)).unwrap();
      setJobId(result.jobId);

      toast.success("Content generation started! Please wait 60 seconds...");
    } catch (error: any) {
      toast.error(error.message || "Failed to start generation");
      setIsGenerating(false);
      setCountdown(0);
    }
  };

  const contentTypes = [
    { value: "blog", label: "📝 Blog Post" },
    { value: "product", label: "🛍️ Product Description" },
    { value: "social", label: "📱 Social Media" },
    { value: "other", label: "✨ Other" },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fadeInDown">
          <Button variant="text" onClick={() => router.push("/dashboard")}>
            <LeftArrowIcon />
            Back to Dashboard
          </Button>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Create AI Content
          </h1>
          <p className="text-gray-600 mt-2">
            Generate high-quality content using AI in just 60 seconds
          </p>
        </div>

        {/* Countdown Timer (if generating) */}
        {isGenerating && countdown > 0 && <Timer countdown={countdown} />}

        {/* Form */}
        <Card className="animate-fadeInUp">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Content Title *
              </label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="e.g., The Future of Artificial Intelligence"
                value={formData.title}
                onChange={handleChange}
                disabled={isGenerating}
                className="w-full"
              />
            </div>

            {/* Content Type */}
            <div>
              <label
                htmlFor="contentType"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Content Type *
              </label>
              <Select
                id="contentType"
                name="contentType"
                value={formData.contentType}
                onChange={handleChange}
                disabled={isGenerating}
                options={contentTypes}
                className="w-full"
              />
            </div>

            {/* Prompt */}
            <div>
              <label
                htmlFor="prompt"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Prompt / Description *
              </label>
              <Textarea
                id="prompt"
                name="prompt"
                rows={6}
                placeholder="Describe what you want to generate. Be as specific as possible..."
                value={formData.prompt}
                onChange={handleChange}
                disabled={isGenerating}
                className="w-full"
              />
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">
                  💡 Tip: Provide clear instructions for better results
                </p>
                <p
                  className={`text-xs font-medium ${
                    formData.prompt.length < 20
                      ? "text-red-500"
                      : formData.prompt.length < 50
                        ? "text-yellow-500"
                        : "text-green-500"
                  }`}
                >
                  {formData.prompt.length} characters
                </p>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <svg
                  className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0"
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
                  <p className="font-medium mb-1">How it works:</p>
                  <ul className="list-disc list-inside space-y-1 text-blue-800">
                    <li>
                      Your request is queued with a 60-second delay (as per
                      requirements)
                    </li>
                    <li>
                      AI processes your prompt using advanced language models
                    </li>
                    <li>You'll receive real-time updates via WebSocket</li>
                    <li>
                      Once complete, you'll be redirected to view your content
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                disabled={isGenerating || loading}
                className="flex-1"
              >
                {isGenerating ? (
                  <>
                    <svg
                      className="animate-spin w-5 h-5 mr-2"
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
                    Generating...
                  </>
                ) : (
                  <>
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
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Generate Content
                    <span className="ml-2 text-xs opacity-75">
                      (Ctrl+Enter)
                    </span>
                  </>
                )}
              </Button>

              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                disabled={isGenerating}
                className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>

        {/* Examples Section */}
        {!isGenerating && <PromptExampleList setFormData={setFormData} />}
      </div>
    </div>
  );
}
