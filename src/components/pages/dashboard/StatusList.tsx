import React from "react";
import StatusCard from "./StatusCard";

export default function StatusList({
  stats,
}: {
  stats: {
    total: number;
    completed: number;
    processing: number;
    failed: number;
  };
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fadeInUp">
      <StatusCard
        label="Total Content"
        statValue={stats.total}
        iconName="file"
      />

      <StatusCard
        label="Completed"
        statValue={stats.completed}
        iconName="check"
      />

      <StatusCard
        label="Processing"
        statValue={stats.processing}
        iconName="time"
      />

      <StatusCard label="Failed" statValue={stats.failed} iconName="cross" />
    </div>
  );
}
