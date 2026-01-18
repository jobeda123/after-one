"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchContents, deleteContent } from "@/store/contentSlice";
import toast from "react-hot-toast";
import {
  Card,
  ThinnerLoadingScreen,
} from "@/components/ui";
import { generateSearchSuggestions } from "@/lib/search";
import EmptyContent from "@/components/pages/dashboard/EmptyContent";
import ContentDetailCard from "@/components/pages/dashboard/ContentDetailCard";
import StatusList from "@/components/pages/dashboard/StatusList";
import PageActionHeader from "@/components/pages/dashboard/PageActionHeader";

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { contents, loading, pagination } = useAppSelector(
    (state) => state.content,
  );
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadContents();
  }, [filter]);

  useEffect(() => {
    // Close suggestions when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    loadContents();
  }, [filter]);

  const loadContents = () => {
    const params: any = { page: 1, limit: 20 };
    if (filter !== "all") {
      params.status = filter;
    }
    dispatch(fetchContents(params));
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this content?")) {
      try {
        await dispatch(deleteContent(id)).unwrap();
        toast.success("Content deleted successfully");
        loadContents();
      } catch (error: any) {
        toast.error(error.message || "Failed to delete content");
      }
    }
  };

  const getStatusColor = (status: string): "danger" | "default" | "success" | "warning" | "info" => {
    switch (status) {
      case "pending":
        return "warning";
      case "processing":
        return "info";
      case "completed":
        return "success";
      case "failed":
        return "danger";
      default:
        return "default";
    }
  };

  const getContentTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      blog: "Blog Post",
      product: "Product Description",
      social: "Social Media",
      other: "Other",
    };
    return labels[type] || type;
  };

  // Filter and search contents with predictive suggestions
  const filteredContents = contents.filter((content) => {
    const matchesSearch =
      content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Generate search suggestions
  const suggestions =
    searchQuery.length >= 2
      ? generateSearchSuggestions(searchQuery, contents)
      : [];

  const handleSuggestionClick = (contentId: string) => {
    setShowSuggestions(false);
    router.push(`/dashboard/content/${contentId}`);
  };

  const stats = {
    total: pagination.total || 0,
    completed: contents.filter((c) => c.status === "completed").length,
    processing: contents.filter(
      (c) => c.status === "processing" || c.status === "pending",
    ).length,
    failed: contents.filter((c) => c.status === "failed").length,
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <PageActionHeader />

        <StatusList stats={stats} />

        {/* Filters & Search */}
        <Card className="mb-6 animate-fadeIn">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {["all", "completed", "processing", "pending", "failed"].map(
                (filterType) => (
                  <button
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                      filter === filterType
                        ? "bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {filterType}
                  </button>
                ),
              )}
            </div>

            <div className="relative w-full lg:w-64" ref={searchRef}>
              <input
                type="text"
                placeholder="Search content..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(e.target.value.length >= 2);
                }}
                onFocus={() => setShowSuggestions(searchQuery.length >= 2)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>

              {/* Predictive Search Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-64 overflow-y-auto">
                  <div className="p-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase px-2 mb-2">
                      🔍 Suggestions
                    </p>
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion.id}
                        onClick={() => handleSuggestionClick(suggestion.id)}
                        className="w-full text-left px-3 py-2 hover:bg-primary-50 rounded-md transition-colors flex items-center justify-between group"
                      >
                        <span className="text-sm text-gray-700 group-hover:text-primary-600 truncate">
                          {suggestion.title}
                        </span>
                        <svg
                          className="w-4 h-4 text-gray-400 group-hover:text-primary-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Content Grid */}
        {loading ? (
          <Card className="animate-fadeIn">
            <ThinnerLoadingScreen message="Loading your content..." />
          </Card>
        ) : filteredContents.length === 0 ? (
          <EmptyContent searchQuery={searchQuery} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeInUp">
            {filteredContents.map((content, index) => (
              <ContentDetailCard
                content={content}
                index={index}
                router={router}
                getStatusColor={getStatusColor}
                getContentTypeLabel={getContentTypeLabel}
                handleDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
