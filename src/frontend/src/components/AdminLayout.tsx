import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  ClipboardList,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useIsAdmin } from "../hooks/useBackend";

const NAV_SECTIONS = [
  {
    label: "MAIN CATEGORY",
    items: [
      { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "APPEARANCE",
    items: [
      { label: "Student Classes", to: "/admin/classes", icon: GraduationCap },
      { label: "Subjects", to: "/admin/subjects", icon: BookOpen },
      { label: "Students", to: "/admin/students", icon: Users },
      { label: "Result", to: "/admin/results", icon: ClipboardList },
      { label: "Notices", to: "/admin/notices", icon: Bell },
    ],
  },
  {
    label: "ADMIN",
    items: [
      { label: "Change Password", to: "/admin/password", icon: KeyRound },
    ],
  },
];

export default function AdminLayout({
  children,
}: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const navigate = useNavigate();
  const { clear } = useInternetIdentity();
  const qc = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();

  useEffect(() => {
    if (!adminLoading && isAdmin === false) {
      navigate({ to: "/admin" });
    }
  }, [isAdmin, adminLoading, navigate]);

  const handleLogout = () => {
    clear();
    qc.clear();
    navigate({ to: "/admin" });
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[oklch(0.10_0.01_250)] border-r border-[oklch(0.25_0.02_250)]">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 h-14 border-b border-[oklch(0.25_0.02_250)]">
        <div className="w-8 h-8 bg-[oklch(0.75_0.18_195)] rounded-lg flex items-center justify-center shrink-0">
          <GraduationCap className="w-4 h-4 text-[oklch(0.1_0.01_250)]" />
        </div>
        <div>
          <p className="font-display font-bold text-[oklch(0.92_0.01_250)] text-sm leading-tight">
            SRMS
          </p>
          <p className="text-[0.6rem] text-[oklch(0.45_0.01_250)] uppercase tracking-widest">
            Admin
          </p>
        </div>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="text-[oklch(0.4_0.01_250)] text-[0.6rem] font-semibold tracking-widest uppercase px-2 mb-1.5">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = currentPath === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setSidebarOpen(false)}
                      data-ocid={`admin.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                        isActive
                          ? "bg-[oklch(0.75_0.18_195)] text-[oklch(0.1_0.01_250)]"
                          : "text-[oklch(0.65_0.01_250)] hover:bg-[oklch(0.22_0.02_250)] hover:text-[oklch(0.92_0.01_250)]"
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer link */}
      <div className="px-3 py-3 border-t border-[oklch(0.25_0.02_250)]">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[oklch(0.5_0.01_250)] hover:bg-[oklch(0.22_0.02_250)] hover:text-[oklch(0.92_0.01_250)] transition-smooth"
        >
          <User className="w-4 h-4" />
          Student Portal
        </Link>
      </div>
    </div>
  );

  return (
    <div className="dark min-h-screen flex bg-[oklch(0.12_0.01_250)]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0">
        <div className="fixed top-0 left-0 h-screen w-56">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60"
            role="button"
            tabIndex={0}
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          />
          <div className="relative w-56 shrink-0">
            <SidebarContent />
          </div>
          <button
            type="button"
            className="absolute top-3 right-3 z-50 p-1.5 rounded-full bg-[oklch(0.22_0.02_250)] text-[oklch(0.75_0.01_250)]"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-56">
        {/* Top bar */}
        <header className="sticky top-0 z-40 h-14 bg-[oklch(0.15_0.015_250)] border-b border-[oklch(0.25_0.02_250)] flex items-center px-4 sm:px-6 gap-4">
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-md text-[oklch(0.55_0.01_250)] hover:bg-[oklch(0.22_0.02_250)] transition-smooth"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <span className="font-display font-bold text-[oklch(0.92_0.01_250)] text-sm tracking-wide">
            SRMS{" "}
            <span className="text-[oklch(0.45_0.01_250)] font-normal">
              | Admin
            </span>
          </span>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Profile"
              className="p-1.5 rounded-md text-[oklch(0.55_0.01_250)] hover:text-[oklch(0.92_0.01_250)] hover:bg-[oklch(0.22_0.02_250)] transition-smooth"
            >
              <User className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="relative p-1.5 rounded-md text-[oklch(0.55_0.01_250)] hover:text-[oklch(0.92_0.01_250)] hover:bg-[oklch(0.22_0.02_250)] transition-smooth"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="admin.logout_button"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[oklch(0.55_0.22_25)] hover:bg-[oklch(0.5_0.22_25)] text-white rounded-md text-xs font-semibold transition-smooth"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
