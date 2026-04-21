import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { GraduationCap, Lock, Shield } from "lucide-react";
import { useEffect } from "react";

export default function AdminLoginPage() {
  const { login, isAuthenticated, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/admin/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="dark min-h-screen bg-[oklch(0.10_0.01_250)] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.75 0.18 195 / 0.06), transparent)",
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Logo + title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[oklch(0.75_0.18_195)] rounded-2xl mb-4 shadow-xl">
            <GraduationCap className="w-9 h-9 text-[oklch(0.1_0.01_250)]" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)]">
            SRMS Admin
          </h1>
          <p className="text-[oklch(0.5_0.01_250)] text-sm mt-1">
            Student Result Management System
          </p>
        </div>

        {/* Card */}
        <div
          className="bg-[oklch(0.15_0.015_250)] rounded-2xl border border-[oklch(0.28_0.02_250)] p-8 shadow-2xl"
          data-ocid="admin.login.card"
        >
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-[oklch(0.75_0.18_195)]" />
            <h2 className="font-display font-semibold text-[oklch(0.92_0.01_250)] text-sm">
              Admin Authentication Required
            </h2>
          </div>
          <p className="text-[oklch(0.5_0.01_250)] text-sm leading-relaxed mb-6">
            Sign in with Internet Identity to access the admin dashboard. Only
            authorized administrators can manage students, results, and notices.
          </p>

          <Button
            onClick={() => login()}
            disabled={isInitializing || isLoggingIn}
            data-ocid="admin.login.submit_button"
            className="w-full bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold py-2.5"
          >
            <Lock className="w-4 h-4 mr-2" />
            {isInitializing
              ? "Loading..."
              : isLoggingIn
                ? "Opening II..."
                : "Sign in with Internet Identity"}
          </Button>
        </div>

        <p className="text-center text-xs text-[oklch(0.35_0.01_250)] mt-6">
          Protected by Internet Identity · Admin access only
        </p>
      </div>
    </div>
  );
}
