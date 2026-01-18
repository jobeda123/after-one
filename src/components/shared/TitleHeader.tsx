import { APP_CONFIG } from "@/config/app.config";
import React from "react";

export default function TitleHeader({ type }: { type?: "login" | "register" }) {
  const title =
    type === "register"
      ? APP_CONFIG.content.register.title
      : APP_CONFIG.content.login.title;
  const subtitle =
    type === "register"
      ? APP_CONFIG.content.register.subtitle
      : APP_CONFIG.content.login.subtitle;

  return (
    <div className="text-center mb-8 animate-fade-in-down">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
      <p className="text-gray-600">{subtitle}</p>
    </div>
  );
}
