import CheckIcon from "@/components/icons/CheckIcon";
import CrossIcon from "@/components/icons/CrossIcon";
import FileIcon from "@/components/icons/FileIcon";
import TimeIcon from "@/components/icons/TimeIcon";
import { Card } from "@/components/ui";
import React from "react";

export default function StatusCard({
  label,
  statValue,
  iconName,
}: {
  label: string;
  statValue: number;
  iconName: string;
}) {
  const getIconComponent = (name: string) => {
    switch (name) {
        case "check":
            return {iconName:<CheckIcon />, bgColor:"bg-gradient-to-br from-green-400 to-green-600"};
        case "file":
            return {    iconName:<FileIcon />, bgColor:"bg-gradient-to-br from-yellow-400 to-yellow-600"};
        case "cross":
            return {iconName:<CrossIcon />, bgColor:"bg-gradient-to-br from-red-400 to-red-600"};
        case "time":
            return {iconName:<TimeIcon />, bgColor:"bg-gradient-to-br from-blue-400 to-blue-600"};
        default:
            return {iconName:<FileIcon />, bgColor:"bg-gradient-to-br from-gray-400 to-gray-600"}; // Fallback icon
    }
  };

  const { iconName: IconComponent, bgColor } = getIconComponent(iconName);

  return (
    <Card className="bg-white hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{statValue}</p>
        </div>
        <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center`}>
          {IconComponent}
        </div>
      </div>
    </Card>
  );
}
