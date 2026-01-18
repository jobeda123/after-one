import DateIcon from "@/components/icons/DateIcon";
import DeleteIcon from "@/components/icons/DeleteIcon";
import ViewIcon from "@/components/icons/ViewIcon";
import { Badge, Card } from "@/components/ui";
import { getContentCreatedDate } from "@/utils/datetimeFormate";
import Link from "next/link";
import React from "react";

type ContentDetailCardProps = {
  content: any;
  index: number;
  router: any;
  getStatusColor: (status: string) => "danger" | "default" | "success" | "warning" | "info";
  getContentTypeLabel: (contentType: string) => string;
  handleDelete: (id: string) => void;
};

export default function ContentDetailCard({
  content,
  index,
  router,
  getStatusColor,
  getContentTypeLabel,
  handleDelete,
}: ContentDetailCardProps) {
  return (
    <Link
      key={content._id}
      className="cursor-pointer"
      style={{ animationDelay: `${index * 50}ms` }}
      href={`/dashboard/content/${content._id}`}
    >
      <Card
        className="content-detail-card hover:shadow-xl transition-all duration-300 group h-full"
        padding="sm"
      >
        <div className="flex justify-between items-start mb-3">
          <div className="flex gap-2 flex-wrap">
            <Badge variant={getStatusColor(content.status)}>
              {content.status}
            </Badge>
            <Badge variant="default">
              {getContentTypeLabel(content.contentType)}
            </Badge>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {content.title}
        </h3>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          <span className="font-medium">Prompt:</span> {content.prompt}
        </p>

        {content.content && (
          <p className="text-sm text-gray-500 mb-4 line-clamp-3 bg-gray-50 p-3 rounded-lg">
            {content.content}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
          <span className="flex items-center">
            <DateIcon />
            {getContentCreatedDate(content.createdAt)}
          </span>

          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                router.push(`/dashboard/content/${content._id}`);
              }}
              className="p-2 text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
              title="View"
            >
              <ViewIcon />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleDelete(content._id);
              }}
              className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Delete"
            >
              <DeleteIcon />
            </button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
