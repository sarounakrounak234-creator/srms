import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useSearch } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, GraduationCap, Printer } from "lucide-react";
import PublicLayout from "../components/PublicLayout";
import { useSearchStudentResult } from "../hooks/useBackend";

function gradeLabel(marks: bigint): string {
  const n = Number(marks);
  if (n >= 90) return "A+";
  if (n >= 80) return "A";
  if (n >= 70) return "B+";
  if (n >= 60) return "B";
  if (n >= 50) return "C";
  if (n >= 40) return "D";
  return "F";
}

function gradeColor(marks: bigint): string {
  const n = Number(marks);
  if (n >= 80) return "text-emerald-600";
  if (n >= 60) return "text-[oklch(0.45_0.18_250)]";
  if (n >= 40) return "text-amber-600";
  return "text-red-600";
}

export default function ResultsPage() {
  const { rollId, classId } = useSearch({ from: "/results" });
  const classIdBigInt = classId ? BigInt(classId) : null;
  const {
    data: result,
    isLoading,
    isError,
  } = useSearchStudentResult(rollId, classIdBigInt);

  const numSubjects = result?.results.length ?? 0;
  const maxMarks = numSubjects * 100;

  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Back link */}
        <Link
          to="/students"
          data-ocid="results.back_link"
          className="inline-flex items-center gap-1.5 text-sm text-[oklch(0.5_0.012_230)] hover:text-[oklch(0.28_0.15_250)] transition-smooth mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </Link>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="results.loading_state"
            className="flex flex-col gap-4"
          >
            <Skeleton className="h-28 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div
            data-ocid="results.error_state"
            className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm p-12 text-center"
          >
            <AlertCircle className="w-10 h-10 mx-auto mb-4 text-red-500" />
            <p className="font-display font-semibold text-[oklch(0.18_0.015_230)] text-lg mb-1">
              Something went wrong
            </p>
            <p className="text-sm text-[oklch(0.5_0.012_230)]">
              Could not fetch result. Please try again.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && result === null && (
          <div
            data-ocid="results.empty_state"
            className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm p-12 text-center"
          >
            <GraduationCap className="w-12 h-12 mx-auto mb-4 text-[oklch(0.28_0.15_250)]/30" />
            <h2 className="font-display text-xl font-bold text-[oklch(0.18_0.015_230)] mb-2">
              Result Not Found
            </h2>
            <p className="text-sm text-[oklch(0.5_0.012_230)] mb-6">
              No results found for Roll ID{" "}
              <strong className="font-mono">{rollId}</strong> in the selected
              class.
            </p>
            <Link to="/students">
              <Button className="bg-[oklch(0.28_0.15_250)] hover:bg-[oklch(0.24_0.15_250)] text-white">
                Try Again
              </Button>
            </Link>
          </div>
        )}

        {/* Result card */}
        {!isLoading && result && (
          <div>
            {/* Student info header */}
            <div className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm p-6 mb-4 print:shadow-none print:border print:rounded-none">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[oklch(0.5_0.012_230)] uppercase tracking-widest mb-1">
                    Student Result Card
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[oklch(0.18_0.015_230)]">
                    {result.student.name}
                  </h2>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-[oklch(0.45_0.012_230)]">
                    <span>
                      Roll ID:{" "}
                      <span className="font-mono font-semibold text-[oklch(0.28_0.15_250)]">
                        {result.student.rollId}
                      </span>
                    </span>
                  </div>
                </div>
                <Button
                  data-ocid="results.print_button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 border-[oklch(0.88_0.01_230)] text-[oklch(0.28_0.015_230)] print:hidden"
                  onClick={() => window.print()}
                >
                  <Printer className="w-4 h-4" />
                  Print Result
                </Button>
              </div>
            </div>

            {/* Results table */}
            <div className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm overflow-hidden mb-4 print:shadow-none">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[oklch(0.13_0.08_265)] text-white">
                    <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider w-12">
                      #
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">
                      Subject
                    </th>
                    <th className="text-right px-5 py-3 font-semibold text-xs uppercase tracking-wider w-24">
                      Marks
                    </th>
                    <th className="text-right px-5 py-3 font-semibold text-xs uppercase tracking-wider w-20">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.results.map((sr, i) => (
                    <tr
                      key={sr.subject.id.toString()}
                      data-ocid={`results.subject.item.${i + 1}`}
                      className="border-t border-[oklch(0.93_0.008_230)] hover:bg-[oklch(0.97_0.008_230)] transition-smooth"
                    >
                      <td className="px-5 py-3.5 text-[oklch(0.6_0.01_230)] font-mono text-xs">
                        {i + 1}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[oklch(0.22_0.015_230)]">
                        {sr.subject.name}
                      </td>
                      <td className="px-5 py-3.5 text-right font-display font-bold text-[oklch(0.18_0.015_230)]">
                        {sr.marks.toString()}
                        <span className="text-[oklch(0.65_0.01_230)] font-normal text-xs">
                          /100
                        </span>
                      </td>
                      <td
                        className={`px-5 py-3.5 text-right font-display font-bold ${gradeColor(sr.marks)}`}
                      >
                        {gradeLabel(sr.marks)}
                      </td>
                    </tr>
                  ))}

                  {/* Summary rows */}
                  <tr className="border-t-2 border-[oklch(0.88_0.01_230)] bg-[oklch(0.97_0.008_230)]">
                    <td
                      colSpan={2}
                      className="px-5 py-3.5 font-display font-semibold text-[oklch(0.28_0.015_230)] text-xs uppercase tracking-wide"
                    >
                      Total Marks
                    </td>
                    <td
                      colSpan={2}
                      className="px-5 py-3.5 text-right font-display font-bold text-[oklch(0.18_0.015_230)]"
                    >
                      {result.total.toString()}{" "}
                      <span className="text-[oklch(0.55_0.01_230)] font-normal text-xs">
                        out of {maxMarks}
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t border-[oklch(0.9_0.008_230)] bg-[oklch(0.95_0.01_230)]">
                    <td
                      colSpan={2}
                      className="px-5 py-3.5 font-display font-semibold text-[oklch(0.28_0.015_230)] text-xs uppercase tracking-wide"
                    >
                      Percentage
                    </td>
                    <td
                      colSpan={2}
                      className="px-5 py-3.5 text-right font-display font-bold text-[oklch(0.28_0.15_250)] text-base"
                    >
                      {result.percentage.toFixed(1)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Back to search */}
            <Link
              to="/students"
              data-ocid="results.back_to_search_link"
              className="inline-flex items-center gap-1.5 text-sm text-[oklch(0.5_0.012_230)] hover:text-[oklch(0.28_0.15_250)] transition-smooth"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Search
            </Link>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
