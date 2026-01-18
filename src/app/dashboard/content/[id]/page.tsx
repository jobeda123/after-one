"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchContent,
  updateContent,
  deleteContent,
} from "@/store/contentSlice";
import toast from "react-hot-toast";
import { Button, Card, Badge, Spinner, ThinnerLoadingScreen } from "@/components/ui";
import axios from "axios";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import Link from "next/link";
import PromptCard from "@/components/pages/content/PromptCard";
import ContentResponseCard from "@/components/pages/content/ContentResponseCard";
import SentimentAnalysisCard from "@/components/pages/content/SentimentAnalysisCard";
import MetaDataCard from "@/components/pages/content/MetaDataCard";
import ContentHeaderAction from "@/components/pages/content/ContentHeaderAction";
import EmptyContentDetail from "@/components/pages/content/EmptyContentDetail";

interface SentimentResult {
  label: string;
  score: number;
  confidence: number;
  details: {
    positiveWords: string[];
    negativeWords: string[];
    totalWords: number;
    subjectivity: number;
  };
}

export default function ContentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const dispatch = useAppDispatch();
  const { currentContent, loading } = useAppSelector((state) => state.content);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedContent, setEditedContent] = useState("");
  const [sentiment, setSentiment] = useState<SentimentResult | null>(null);
  const [analyzingSentiment, setAnalyzingSentiment] = useState(false);

  useEffect(() => {
    if (params.id) {
      dispatch(fetchContent(params.id as string));
    }
  }, [params.id, dispatch]);

  useEffect(() => {
    if (currentContent) {
      setEditedTitle(currentContent.title);
      setEditedContent(currentContent.content || "");
    }
  }, [currentContent]);

  const analyzeSentiment = async () => {
    if (!currentContent?._id || !currentContent.content) return;

    try {
      setAnalyzingSentiment(true);
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/content/${currentContent._id}/sentiment`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setSentiment(response.data.data.sentiment);
      toast.success("Sentiment analysis complete!");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to analyze sentiment",
      );
    } finally {
      setAnalyzingSentiment(false);
    }
  };

  const handleSave = async () => {
    if (!currentContent?._id) return;

    try {
      await dispatch(
        updateContent({
          id: currentContent._id,
          data: {
            title: editedTitle,
            content: editedContent,
          },
        }),
      ).unwrap();

      toast.success("Content updated successfully!");
      setIsEditing(false);
    } catch (error: any) {
      toast.error(error.message || "Failed to update content");
    }
  };

  const handleDelete = async () => {
    if (!currentContent?._id) return;

    if (confirm("Are you sure you want to delete this content?")) {
      try {
        await dispatch(deleteContent(currentContent._id)).unwrap();
        toast.success("Content deleted successfully!");
        router.push("/dashboard");
      } catch (error: any) {
        toast.error(error.message || "Failed to delete content");
      }
    }
  };

  const handleCancel = () => {
    if (!currentContent) return;

    setIsEditing(false);
    setEditedTitle(currentContent.title);
    setEditedContent(currentContent.content || "");
  };

  if (loading && !currentContent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <ThinnerLoadingScreen  message="Loading Content"/>
      </div>
    );
  }

  if (!currentContent) {
    return <EmptyContentDetail />;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fadeInDown">
          <Link href="/dashboard">
            <Button variant="text">
              <LeftArrowIcon />
              Back to Dashboard
            </Button>
          </Link>
          <ContentHeaderAction
            handleDelete={handleDelete}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            editedTitle={editedTitle}
            setEditedTitle={setEditedTitle}
            handleSave={handleSave}
            loading={loading}
            currentContent={currentContent}
            setEditedContent={setEditedContent}
            editedContent={editedContent}
            handleCancel={handleCancel}
          />
        </div>

        <MetaDataCard currentContent={currentContent} />

        <PromptCard prompt={currentContent.prompt} />

        <ContentResponseCard
          isEditing={isEditing}
          currentContent={currentContent}
          editedContent={editedContent}
          setEditedContent={setEditedContent}
          router={router}
        />

        {/* Sentiment Analysis Card */}
        {currentContent.status === "completed" && currentContent.content && (
          <SentimentAnalysisCard
            analyzeSentiment={analyzeSentiment}
            analyzingSentiment={analyzingSentiment}
            sentiment={sentiment}
          />
        )}
      </div>
    </div>
  );
}
