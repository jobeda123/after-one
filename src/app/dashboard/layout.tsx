"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loadUser, logout } from "@/store/authSlice";
import { APP_CONFIG } from "@/config/app.config";
import { Button, ThinnerLoadingScreen } from "@/components/ui";
import Link from "next/link";
import Footer from "@/components/shared/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, loading } = useAppSelector(
    (state) => state.auth,
  );

  // Check authentication on mount
  useEffect(() => {
    if (!isAuthenticated && !loading) {
      const token = localStorage.getItem("token");
      if (token) {
        dispatch(loadUser());
      } else {
        router.push("/login");
      }
    }
  }, [isAuthenticated, loading, dispatch, router]);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
        <ThinnerLoadingScreen message="Loading Dashboard..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <Link href="/dashboard" className="flex items-center">
                  <h1 className="text-2xl font-bold text-primary-500">
                    {APP_CONFIG.branding.name}
                  </h1>
                </Link>
              </div>
              <div className="hidden md:flex space-x-4">
                <Link
                  href="/dashboard"
                  className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/create"
                  className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Create Content
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700">
                Welcome, <span className="font-medium">{user?.name}</span>
              </div>
              <Button variant="danger" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
        <Footer />
      </main>
    </div>
  );
}
