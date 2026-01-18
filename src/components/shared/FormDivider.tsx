import { APP_CONFIG } from "@/config/app.config";
import React from "react";

export default function FormDivider({type}: {type?: "login" | "register"
}) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200"></div>
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-4 bg-white text-gray-500">
          {type === "login" ? APP_CONFIG.content.login.signupLink.split("?")[0] : APP_CONFIG.content.register.loginLink.split("?")[0]}
        </span>
      </div>
    </div>
  );
}
