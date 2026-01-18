import CheckIcon from "@/components/icons/CheckIcon";
import EditIcon from "@/components/icons/EditIcon";
import RedDeleteIcon from "@/components/icons/RedDeleteIcon";
import { Badge, Button } from "@/components/ui";
import React from "react";

export default function ContentHeaderAction({
  currentContent,
  isEditing,
  editedTitle,
  setEditedTitle,
  setIsEditing,
  handleSave,
  handleDelete,
  loading,
  handleCancel,
}: {
  currentContent: { status: string; contentType: string; title: string };
  isEditing: boolean;
  editedTitle: string;
  setEditedTitle: (title: string) => void;
  setIsEditing: (editing: boolean) => void;
  handleSave: () => void;
  handleDelete: () => void;
  loading: boolean;
  handleCancel: () => void;
}) {
  const getStatusColor = (
    status: string,
  ): "default" | "success" | "warning" | "danger" | "info" => {
    const colors: {
      [key: string]: "default" | "success" | "warning" | "danger" | "info";
    } = {
      pending: "warning",
      processing: "info",
      completed: "success",
      failed: "danger",
    };
    return colors[status] || "default";
  };

  const getContentTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      blog: "📝 Blog Post",
      product: "🛍️ Product Description",
      social: "📱 Social Media",
      other: "✨ Other",
    };
    return labels[type] || type;
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Badge variant={getStatusColor(currentContent.status)}>
            {currentContent.status}
          </Badge>
          <Badge variant="default">
            {getContentTypeLabel(currentContent.contentType)}
          </Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          ) : (
            currentContent.title
          )}
        </h1>
      </div>

      <div className="flex gap-2 flex-wrap">
        {isEditing ? (
          <>
            <Button onClick={handleSave} disabled={loading}>
              <CheckIcon />
              Save
            </Button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)}>
              <EditIcon />
            </button>

            <button onClick={handleDelete}>
              <RedDeleteIcon />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
