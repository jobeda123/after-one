import { APP_CONFIG } from "@/config/app.config";
import React from "react";

export default function Footer() {
  return (
    <div className="w-full mx-auto">
      <p className="text-center text-sm text-gray-600">
        © {APP_CONFIG.copyright.year}{" "}
        <a
          href={APP_CONFIG.copyright.link}
          target="_blank"
          className="font-bold text-primary-600 hover:underline"
        >
          {APP_CONFIG.copyright.name}.
        </a>{" "}
        All rights reserved.
      </p>
    </div>
  );
}
