import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Bell, BookOpen, GraduationCap, Search, X } from "lucide-react";
import { useState } from "react";
import PublicLayout from "../components/PublicLayout";
import { useNotices } from "../hooks/useBackend";
import type { Notice } from "../types";

function NoticeModal({
  notice,
  onClose,
}: {
  notice: Notice;
  onClose: () => void;
}) {
  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-0 w-full h-full max-w-none max-h-none flex items-center justify-center bg-black/50 px-4 bg-transparent p-0"
      onClose={onClose}
      data-ocid="home.notice.dialog"
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative">
        <button
          type="button"
          className="absolute top-4 right-4 text-[oklch(0.5_0.012_230)] hover:text-[oklch(0.18_0.015_230)] transition-smooth"
          onClick={onClose}
          aria-label="Close notice"
          data-ocid="home.notice.close_button"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-[oklch(0.28_0.15_250)]" />
          <Badge className="text-xs bg-[oklch(0.28_0.15_250)]/10 text-[oklch(0.28_0.15_250)] border-0">
            Notice
          </Badge>
        </div>
        <h3 className="font-display text-xl font-bold text-[oklch(0.18_0.015_230)] mb-3">
          {notice.title}
        </h3>
        <p className="text-sm text-[oklch(0.45_0.012_230)] leading-relaxed whitespace-pre-wrap">
          {notice.content}
        </p>
        <p className="text-xs text-[oklch(0.55_0.01_230)] mt-4 border-t border-[oklch(0.92_0.008_230)] pt-3">
          Posted:{" "}
          {new Date(Number(notice.createdAt) / 1_000_000).toLocaleDateString(
            "en-US",
            { year: "numeric", month: "long", day: "numeric" },
          )}
        </p>
      </div>
    </dialog>
  );
}

export default function HomePage() {
  const { data: notices, isLoading } = useNotices();
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  return (
    <PublicLayout>
      {/* Hero */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.13 0.08 265) 0%, oklch(0.22 0.14 265) 50%, oklch(0.18 0.12 240) 100%)",
        }}
      >
        {/* Decorative diagonal stripe */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-xs font-medium mb-6">
              <GraduationCap className="w-3.5 h-3.5" />
              Student Result Management System
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6 tracking-tight">
              CHECK YOUR{" "}
              <span
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.75 0.2 195), oklch(0.7 0.18 170))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                RESULTS
              </span>
            </h1>
            <p className="text-white/65 text-lg mb-8 max-w-md leading-relaxed">
              Access your academic results quickly and securely. Enter your Roll
              ID to view detailed subject-wise scores and performance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/students" data-ocid="home.search_results_button">
                <Button
                  size="lg"
                  className="bg-[oklch(0.55_0.2_195)] hover:bg-[oklch(0.5_0.2_195)] text-white font-semibold gap-2 px-6"
                >
                  <Search className="w-4 h-4" />
                  Search Your Results
                </Button>
              </Link>
              <a href="#notice-board">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/25 text-white bg-transparent hover:bg-white/10 gap-2 px-6"
                >
                  <Bell className="w-4 h-4" />
                  Notice Board
                </Button>
              </a>
            </div>
          </div>
        </div>
        {/* Decorative bottom wave */}
        <div
          className="absolute bottom-0 left-0 right-0 h-8 bg-[oklch(0.97_0.01_230)]"
          style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
        />
      </section>

      {/* Feature strip */}
      <section className="bg-[oklch(0.97_0.01_230)] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: Search,
                title: "Search Results",
                desc: "Find results instantly by entering your Roll ID and selecting your class.",
              },
              {
                icon: BookOpen,
                title: "Subject-wise Scores",
                desc: "View marks for every subject with grade and overall percentage.",
              },
              {
                icon: Bell,
                title: "Announcements",
                desc: "Stay updated with the latest notices from the administration.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm p-6 hover:shadow-md transition-smooth"
              >
                <div className="w-10 h-10 bg-[oklch(0.13_0.08_265)]/8 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[oklch(0.28_0.15_250)]" />
                </div>
                <h3 className="font-display font-semibold text-[oklch(0.18_0.015_230)] mb-1.5">
                  {title}
                </h3>
                <p className="text-sm text-[oklch(0.5_0.012_230)] leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Board */}
      <section
        id="notice-board"
        className="py-14 px-4 bg-[oklch(0.93_0.012_230)]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[oklch(0.13_0.08_265)] rounded-lg flex items-center justify-center">
                <Bell className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-[oklch(0.18_0.015_230)] leading-tight">
                  Notice Board
                </h2>
                <p className="text-xs text-[oklch(0.5_0.012_230)]">
                  Latest announcements from administration
                </p>
              </div>
            </div>
            {notices && notices.length > 0 && (
              <Badge className="bg-[oklch(0.13_0.08_265)] text-white border-0 text-xs">
                {notices.length} notice{notices.length !== 1 ? "s" : ""}
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-36 rounded-xl" />
              ))}
            </div>
          ) : notices && notices.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {notices.map((notice, i) => (
                <button
                  type="button"
                  key={notice.id.toString()}
                  data-ocid={`home.notice.item.${i + 1}`}
                  className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] shadow-sm p-5 text-left hover:shadow-md hover:border-[oklch(0.28_0.15_250)]/30 transition-smooth group w-full"
                  onClick={() => setSelectedNotice(notice)}
                >
                  <div className="flex items-start gap-2 mb-3">
                    <Bell className="w-4 h-4 text-[oklch(0.28_0.15_250)] mt-0.5 flex-shrink-0" />
                    <h3 className="font-display font-semibold text-[oklch(0.18_0.015_230)] text-sm leading-snug line-clamp-2 group-hover:text-[oklch(0.28_0.15_250)] transition-smooth">
                      {notice.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[oklch(0.5_0.012_230)] leading-relaxed line-clamp-3">
                    {notice.content}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-[oklch(0.93_0.008_230)]">
                    <span className="text-xs text-[oklch(0.6_0.01_230)]">
                      {new Date(
                        Number(notice.createdAt) / 1_000_000,
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-xs font-medium text-[oklch(0.28_0.15_250)] group-hover:underline">
                      Read more →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div
              data-ocid="home.notices.empty_state"
              className="bg-white rounded-xl border border-[oklch(0.9_0.008_230)] p-14 text-center"
            >
              <Bell className="w-10 h-10 mx-auto mb-4 text-[oklch(0.28_0.15_250)]/30" />
              <p className="font-display font-semibold text-[oklch(0.35_0.012_230)] mb-1">
                No announcements yet
              </p>
              <p className="text-sm text-[oklch(0.55_0.01_230)]">
                Check back later for updates from the administration.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Notice modal */}
      {selectedNotice && (
        <NoticeModal
          notice={selectedNotice}
          onClose={() => setSelectedNotice(null)}
        />
      )}
    </PublicLayout>
  );
}
