import PlusIcon from "@/components/icons/PlusIcon";
import { Button } from "@/components/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

export default function PageActionHeader() {
  const router = useRouter();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-fadeInDown">
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 bg-gradient-to-r from-primary-400 to-secondary-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-600 mt-2">Manage your AI-generated content</p>
      </div>
      <Link href="/dashboard/create" className="w-full sm:w-auto">
        <Button
          className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow"
        >
          <PlusIcon />
          Create New Content
        </Button>
      </Link>
    </div>
  );
}
