import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, GraduationCap, Search } from "lucide-react";
import { useState } from "react";
import { useClasses } from "../hooks/useBackend";

export default function StudentsPage() {
  const { data: classes, isLoading } = useClasses();
  const [rollId, setRollId] = useState("");
  const [classId, setClassId] = useState("");
  const [errors, setErrors] = useState<{ rollId?: string; classId?: string }>(
    {},
  );
  const navigate = useNavigate();

  const validate = () => {
    const errs: { rollId?: string; classId?: string } = {};
    if (!rollId.trim()) errs.rollId = "Please enter your Roll ID.";
    if (!classId) errs.classId = "Please select a class.";
    return errs;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    navigate({ to: "/results", search: { rollId: rollId.trim(), classId } });
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.13 0.08 265) 0%, oklch(0.20 0.12 255) 40%, oklch(0.15 0.09 240) 100%)",
      }}
    >
      {/* Decorative dots background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo/Brand above card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 border border-white/20 mb-4">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            School Result Management System
          </h1>
          <p className="text-white/55 text-sm mt-1">
            Enter your details to view your academic results
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form
            onSubmit={handleSearch}
            noValidate
            className="flex flex-col gap-5"
          >
            {/* Roll ID */}
            <div>
              <label
                className="block text-sm font-semibold text-[oklch(0.18_0.015_230)] mb-1.5"
                htmlFor="rollId"
              >
                Enter your Roll Id
              </label>
              <input
                id="rollId"
                data-ocid="students.roll_id.input"
                type="text"
                value={rollId}
                onChange={(e) => {
                  setRollId(e.target.value);
                  if (errors.rollId)
                    setErrors((p) => ({ ...p, rollId: undefined }));
                }}
                placeholder="e.g. 21B784"
                className={`w-full px-3.5 py-2.5 bg-[oklch(0.97_0.008_230)] border rounded-lg text-[oklch(0.18_0.015_230)] placeholder-[oklch(0.65_0.01_230)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.15_250)] focus:border-transparent transition-smooth text-sm ${
                  errors.rollId
                    ? "border-red-400 bg-red-50/50"
                    : "border-[oklch(0.88_0.01_230)]"
                }`}
              />
              {errors.rollId && (
                <p
                  data-ocid="students.roll_id.field_error"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.rollId}
                </p>
              )}
            </div>

            {/* Class */}
            <div>
              <label
                className="block text-sm font-semibold text-[oklch(0.18_0.015_230)] mb-1.5"
                htmlFor="classSelect"
              >
                Class
              </label>
              {isLoading ? (
                <Skeleton className="h-10 w-full rounded-lg" />
              ) : (
                <select
                  id="classSelect"
                  data-ocid="students.class.select"
                  value={classId}
                  onChange={(e) => {
                    setClassId(e.target.value);
                    if (errors.classId)
                      setErrors((p) => ({ ...p, classId: undefined }));
                  }}
                  className={`w-full px-3.5 py-2.5 bg-[oklch(0.97_0.008_230)] border rounded-lg text-[oklch(0.18_0.015_230)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.15_250)] focus:border-transparent transition-smooth text-sm ${
                    errors.classId
                      ? "border-red-400 bg-red-50/50"
                      : "border-[oklch(0.88_0.01_230)]"
                  }`}
                >
                  <option value="">Select a class...</option>
                  {classes?.map((cls) => (
                    <option key={cls.id.toString()} value={cls.id.toString()}>
                      {cls.name}
                    </option>
                  ))}
                </select>
              )}
              {errors.classId && (
                <p
                  data-ocid="students.class.field_error"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.classId}
                </p>
              )}
            </div>

            <Button
              type="submit"
              data-ocid="students.search.submit_button"
              className="w-full bg-[oklch(0.45_0.18_155)] hover:bg-[oklch(0.40_0.18_155)] text-white font-semibold py-2.5 text-sm gap-2 mt-1 rounded-lg"
            >
              <CheckCircle2 className="w-4 h-4" />
              Search
            </Button>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center mt-5">
          <Link
            to="/"
            data-ocid="students.back_home_link"
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-smooth"
          >
            <Search className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
