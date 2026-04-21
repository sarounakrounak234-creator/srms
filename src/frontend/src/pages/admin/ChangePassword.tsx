import { Button } from "@/components/ui/button";
import { KeyRound, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";

export default function ChangePasswordPage() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{
    current?: string;
    next?: string;
    confirm?: string;
  }>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!current.trim()) errs.current = "Current password is required.";
    if (next.length < 6)
      errs.next = "New password must be at least 6 characters.";
    if (next !== confirm) errs.confirm = "Passwords do not match.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    toast.info("Password management is handled via Internet Identity.");
    setCurrent("");
    setNext("");
    setConfirm("");
  };

  return (
    <AdminLayout>
      <div className="max-w-md">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-lg bg-[oklch(0.75_0.18_195)]/15 flex items-center justify-center">
            <KeyRound className="w-4.5 h-4.5 text-[oklch(0.75_0.18_195)]" />
          </div>
          <div>
            <h1 className="font-display font-bold text-[oklch(0.92_0.01_250)] text-xl">
              Change Password
            </h1>
            <p className="text-[oklch(0.5_0.01_250)] text-xs">
              Update your admin account credentials
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-[oklch(0.15_0.015_250)] border border-[oklch(0.25_0.02_250)] rounded-xl p-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            {/* Current Password */}
            <div>
              <label
                htmlFor="current"
                className="block text-xs font-semibold text-[oklch(0.65_0.01_250)] uppercase tracking-wide mb-1.5"
              >
                Current Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.4_0.01_250)]" />
                <input
                  id="current"
                  data-ocid="admin.change_password.current_input"
                  type="password"
                  value={current}
                  onChange={(e) => {
                    setCurrent(e.target.value);
                    if (errors.current)
                      setErrors((p) => ({ ...p, current: undefined }));
                  }}
                  placeholder="Enter current password"
                  className={`w-full pl-9 pr-3.5 py-2.5 bg-[oklch(0.12_0.01_250)] border rounded-lg text-[oklch(0.88_0.01_250)] placeholder-[oklch(0.35_0.01_250)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]/40 focus:border-[oklch(0.75_0.18_195)]/60 transition-smooth text-sm ${errors.current ? "border-red-500/60" : "border-[oklch(0.25_0.02_250)]"}`}
                />
              </div>
              {errors.current && (
                <p
                  data-ocid="admin.change_password.current_field_error"
                  className="text-red-400 text-xs mt-1.5"
                >
                  {errors.current}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label
                htmlFor="next"
                className="block text-xs font-semibold text-[oklch(0.65_0.01_250)] uppercase tracking-wide mb-1.5"
              >
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.4_0.01_250)]" />
                <input
                  id="next"
                  data-ocid="admin.change_password.new_input"
                  type="password"
                  value={next}
                  onChange={(e) => {
                    setNext(e.target.value);
                    if (errors.next)
                      setErrors((p) => ({ ...p, next: undefined }));
                  }}
                  placeholder="Min. 6 characters"
                  className={`w-full pl-9 pr-3.5 py-2.5 bg-[oklch(0.12_0.01_250)] border rounded-lg text-[oklch(0.88_0.01_250)] placeholder-[oklch(0.35_0.01_250)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]/40 focus:border-[oklch(0.75_0.18_195)]/60 transition-smooth text-sm ${errors.next ? "border-red-500/60" : "border-[oklch(0.25_0.02_250)]"}`}
                />
              </div>
              {errors.next && (
                <p
                  data-ocid="admin.change_password.new_field_error"
                  className="text-red-400 text-xs mt-1.5"
                >
                  {errors.next}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirm"
                className="block text-xs font-semibold text-[oklch(0.65_0.01_250)] uppercase tracking-wide mb-1.5"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.4_0.01_250)]" />
                <input
                  id="confirm"
                  data-ocid="admin.change_password.confirm_input"
                  type="password"
                  value={confirm}
                  onChange={(e) => {
                    setConfirm(e.target.value);
                    if (errors.confirm)
                      setErrors((p) => ({ ...p, confirm: undefined }));
                  }}
                  placeholder="Repeat new password"
                  className={`w-full pl-9 pr-3.5 py-2.5 bg-[oklch(0.12_0.01_250)] border rounded-lg text-[oklch(0.88_0.01_250)] placeholder-[oklch(0.35_0.01_250)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]/40 focus:border-[oklch(0.75_0.18_195)]/60 transition-smooth text-sm ${errors.confirm ? "border-red-500/60" : "border-[oklch(0.25_0.02_250)]"}`}
                />
              </div>
              {errors.confirm && (
                <p
                  data-ocid="admin.change_password.confirm_field_error"
                  className="text-red-400 text-xs mt-1.5"
                >
                  {errors.confirm}
                </p>
              )}
            </div>

            <Button
              type="submit"
              data-ocid="admin.change_password.submit_button"
              className="w-full bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.70_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold py-2.5 text-sm mt-1 rounded-lg"
            >
              Update Password
            </Button>
          </form>
        </div>

        <p className="text-[oklch(0.4_0.01_250)] text-xs mt-4">
          Note: This app uses Internet Identity for authentication. Password
          management is handled externally.
        </p>
      </div>
    </AdminLayout>
  );
}
