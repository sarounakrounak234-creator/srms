import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BarChart2, BookOpen, GraduationCap, Users } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { useDashboardStats } from "../../hooks/useBackend";

const STAT_CARDS = [
  {
    key: "totalStudents" as const,
    label: "Registered Students",
    icon: Users,
    from: "oklch(0.45 0.2 250)",
    to: "oklch(0.35 0.22 265)",
    border: "oklch(0.55 0.18 250 / 0.4)",
  },
  {
    key: "totalSubjects" as const,
    label: "Subjects Listed",
    icon: BookOpen,
    from: "oklch(0.55 0.22 25)",
    to: "oklch(0.42 0.24 20)",
    border: "oklch(0.6 0.22 25 / 0.4)",
  },
  {
    key: "totalClasses" as const,
    label: "Total Classes",
    icon: GraduationCap,
    from: "oklch(0.62 0.18 55)",
    to: "oklch(0.5 0.2 45)",
    border: "oklch(0.65 0.18 55 / 0.4)",
  },
  {
    key: "totalResults" as const,
    label: "Results Declared",
    icon: BarChart2,
    from: "oklch(0.55 0.18 145)",
    to: "oklch(0.43 0.2 150)",
    border: "oklch(0.58 0.18 145 / 0.4)",
  },
];

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useDashboardStats();

  const statValue = (key: keyof NonNullable<typeof stats>): string => {
    if (!stats) return "0";
    return stats[key].toString();
  };

  return (
    <AdminLayout>
      <div data-ocid="admin.dashboard.page">
        <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)] mb-1">
          Dashboard
        </h1>
        <p className="text-[oklch(0.5_0.01_250)] text-sm mb-8">
          Overview of your institution's data
        </p>

        {/* Stat cards */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          data-ocid="admin.dashboard.stats"
        >
          {STAT_CARDS.map(({ key, label, icon: Icon, from, to, border }, i) => (
            <div
              key={key}
              data-ocid={`admin.dashboard.stat_card.${i + 1}`}
              className="relative overflow-hidden rounded-xl p-5 text-white"
              style={{
                background: `linear-gradient(135deg, ${from}, ${to})`,
                border: `1px solid ${border}`,
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-white/80 leading-tight max-w-[80%]">
                  {label}
                </p>
                <Icon className="w-4 h-4 text-white/50 shrink-0" />
              </div>
              {isLoading ? (
                <Skeleton className="h-9 w-16 bg-white/20" />
              ) : (
                <p className="font-display text-3xl font-bold leading-tight">
                  {statValue(key)}
                </p>
              )}
              {/* Decorative circles */}
              <div className="absolute -right-3 -bottom-3 w-16 h-16 rounded-full bg-white/5" />
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-white/5" />
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="font-display text-base font-semibold text-[oklch(0.92_0.01_250)] mb-4">
          Quick Actions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              label: "Manage Students",
              desc: "Add, edit, or remove students",
              to: "/admin/students",
              icon: Users,
            },
            {
              label: "Manage Results",
              desc: "Publish and update results",
              to: "/admin/results",
              icon: BarChart2,
            },
            {
              label: "Post Notices",
              desc: "Announce important updates",
              to: "/admin/notices",
              icon: BookOpen,
            },
          ].map(({ label, desc, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              data-ocid={`admin.dashboard.quicklink.${label.toLowerCase().replace(/\s/g, "_")}_link`}
              className="bg-[oklch(0.16_0.015_250)] border border-[oklch(0.28_0.02_250)] rounded-xl p-5 hover:border-[oklch(0.75_0.18_195)] transition-smooth group block"
            >
              <div className="w-8 h-8 bg-[oklch(0.75_0.18_195)]/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-[oklch(0.75_0.18_195)]/20 transition-smooth">
                <Icon className="w-4 h-4 text-[oklch(0.75_0.18_195)]" />
              </div>
              <p className="font-display font-semibold text-[oklch(0.92_0.01_250)] text-sm">
                {label}
              </p>
              <p className="text-xs text-[oklch(0.5_0.01_250)] mt-1">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
